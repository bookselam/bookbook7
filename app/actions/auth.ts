"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminSessionToken, SESSION_COOKIE_MAX_AGE } from "@/lib/admin-session";

export async function signInAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) redirect("/login?error=setup");
  if (!password || password.length !== adminPassword.length) {
    redirect("/login?error=credentials");
  }
  let mismatch = 0;
  for (let index = 0; index < adminPassword.length; index += 1) {
    mismatch |= adminPassword.charCodeAt(index) ^ password.charCodeAt(index);
  }
  if (mismatch !== 0) redirect("/login?error=credentials");

  const token = await createAdminSessionToken();
  cookies().set("admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE,
  });
  redirect("/");
}

export async function signOutAction() {
  cookies().delete("admin_session");
  redirect("/login");
}
