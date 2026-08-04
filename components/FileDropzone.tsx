"use client";

import { useCallback, useRef, useState } from "react";

interface FileDropzoneProps {
  file: File | null;
  onFileSelected: (file: File | null) => void;
  label: string;
  helperText?: string;
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,application/pdf";

export function FileDropzone({ file, onFileSelected, label, helperText }: FileDropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      const picked = fileList?.[0];
      if (picked) onFileSelected(picked);
    },
    [onFileSelected]
  );

  const previewUrl = file && file.type.startsWith("image/") ? URL.createObjectURL(file) : null;

  return (
    <div className="w-full">
      <p className="mb-2 text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{label}</p>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          isDragOver
            ? "border-accent bg-accent/5"
            : "border-line-hairline dark:border-line-hairline-dark hover:border-accent/60"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="미리보기" className="mb-3 max-h-48 rounded object-contain" />
        ) : file ? (
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded bg-accent/10 text-2xl">
            📄
          </div>
        ) : (
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded bg-line-hairline/40 text-2xl dark:bg-line-hairline-dark/40">
            ⬆️
          </div>
        )}
        {file ? (
          <p className="text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{file.name}</p>
        ) : (
          <>
            <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
              클릭하거나 파일을 끌어다 놓으세요
            </p>
            {helperText && <p className="mt-1 text-xs text-ink-muted">{helperText}</p>}
          </>
        )}
        {file && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onFileSelected(null);
              if (inputRef.current) inputRef.current.value = "";
            }}
            className="mt-3 text-xs text-ink-muted underline hover:text-accent"
          >
            다른 파일 선택
          </button>
        )}
      </div>
    </div>
  );
}
