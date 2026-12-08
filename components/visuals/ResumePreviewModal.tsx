"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, Download, FileText, X } from "lucide-react";

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_HREF = "/Darwin_Ernest_Cruz_Resume_DEC%202026.pdf";
const RESUME_FILENAME = "Darwin_Ernest_Cruz_Resume_DEC_2026.pdf";

export default function ResumePreviewModal({
  isOpen,
  onClose,
}: ResumePreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/40 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#FFFFFF] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-[#2563EB]" />
            <h2
              id="resume-modal-title"
              className="font-mono text-xs sm:text-sm font-bold text-[#111111]"
            >
              Darwin Ernest Cruz — Resume (DEC 2026)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={RESUME_HREF}
              download={RESUME_FILENAME}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 font-mono text-xs font-bold text-[#FFFFFF] hover:bg-[#2563EB] transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs font-bold text-[#111111] hover:border-[#111111] transition"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FFFFFF] text-[#52525B] hover:border-[#111111] hover:text-[#111111] transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Preview */}
        <div className="relative flex-1 bg-[#F8F9FA]">
          <iframe
            src={RESUME_HREF}
            title="Darwin Ernest Cruz Resume Preview"
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
