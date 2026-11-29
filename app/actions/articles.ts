"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin-session";
import { createSupabaseAdminClient } from "@/lib/supabase";

async function requireAdminAction() {
  const isAdmin = await verifyAdminSession(cookies().get("admin_session")?.value);
  if (!isAdmin) redirect("/login?error=auth");

  const supabase = createSupabaseAdminClient();
  if (!supabase) redirect("/login?error=setup");
  return supabase;
}

export async function createArticleAction(formData: FormData) {
  const supabase = await requireAdminAction();
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const profession = String(formData.get("profession") ?? "").trim();
  const language = String(formData.get("language") ?? "").trim();
  const region = String(formData.get("region") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  const intent = String(formData.get("intent") ?? "draft");
  const status = intent === "pending" ? "pending" : "draft";

  if (
    title.length < 3 ||
    author.length < 2 ||
    !language ||
    !region ||
    text.length < 20 ||
    title.length > 200 ||
    text.length > 50000
  ) {
    redirect("/articles/new?error=validation");
  }

  const uploadedFile = formData.get("cover");
  let coverImageUrl: string | null = null;
  let coverImagePath: string | null = null;

  if (uploadedFile instanceof File && uploadedFile.size > 0) {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(uploadedFile.type) || uploadedFile.size > 5 * 1024 * 1024) {
      redirect("/articles/new?error=image");
    }

    const extension = uploadedFile.type === "image/jpeg" ? "jpg" : uploadedFile.type.split("/")[1];
    coverImagePath = `${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("article-covers")
      .upload(coverImagePath, uploadedFile, {
        contentType: uploadedFile.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) redirect("/articles/new?error=upload");
    coverImageUrl = supabase.storage.from("article-covers").getPublicUrl(coverImagePath).data.publicUrl;
  }

  const { error } = await supabase.from("articles").insert({
    title,
    author,
    profession: profession || null,
    language,
    region,
    text,
    status,
    cover_image_url: coverImageUrl,
    cover_image_path: coverImagePath,
    updated_at: new Date().toISOString(),
  });
  if (error) {
    if (coverImagePath) {
      await supabase.storage.from("article-covers").remove([coverImagePath]);
    }
    redirect("/articles/new?error=save");
  }

  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/review");
  redirect(status === "pending" ? "/review?created=1" : "/articles?created=1");
}

export async function approveArticleAction(formData: FormData) {
  const supabase = await requireAdminAction();
  const id = String(formData.get("articleId") ?? "");
  if (!id) redirect("/review?error=missing-id");

  const { error } = await supabase
    .from("articles")
    .update({ status: "approved", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending");

  if (error) redirect("/review?error=update");
  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/review");
  redirect("/review?approved=1");
}

export async function returnArticleAction(formData: FormData) {
  const supabase = await requireAdminAction();
  const id = String(formData.get("articleId") ?? "");
  if (!id) redirect("/review?error=missing-id");

  const { error } = await supabase
    .from("articles")
    .update({ status: "rejected", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending");

  if (error) redirect("/review?error=update");
  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/review");
  redirect("/review?rejected=1");
}
