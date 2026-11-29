"use client";

import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { ImagePlus, UploadCloud } from "lucide-react";

export function ImageDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name ?? "");
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file || !inputRef.current) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    inputRef.current.files = transfer.files;
    setFileName(file.name);
  }

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-7 text-center transition ${
        dragging
          ? "border-emerald-400 bg-emerald-500/10"
          : "border-slate-700 bg-slate-950/50 hover:border-slate-500 hover:bg-slate-950"
      }`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 text-emerald-400">
        {fileName ? <ImagePlus size={20} /> : <UploadCloud size={20} />}
      </span>
      <span className="mt-3 text-sm font-medium text-slate-200">
        {fileName || "Drop a cover image here"}
      </span>
      <span className="mt-1 text-xs text-slate-500">
        {fileName ? "Click to replace" : "or click to browse · JPG, PNG, WebP · max 5 MB"}
      </span>
      <input
        ref={inputRef}
        type="file"
        name="cover"
        accept="image/jpeg,image/png,image/webp"
        onChange={selectFile}
        className="sr-only"
      />
    </label>
  );
}
