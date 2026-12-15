"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ShieldCheck, X } from "lucide-react";
import type { CertificateItem } from "@/data/portfolio";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090e11] p-5 shadow-2xl md:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: `${certificate.accent}55`,
                  color: certificate.accent,
                  backgroundColor: `${certificate.accent}14`,
                }}
              >
                {certificate.kind}
              </span>
              <span className="font-mono text-xs text-[#a9b8ae]">{certificate.date}</span>
            </div>
            <h3
              id="cert-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#eef4ee] md:text-3xl"
            >
              {certificate.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#a9b8ae]">{certificate.issuer}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-lg border border-white/10 p-2 text-[#a9b8ae] transition hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {certificate.image ? (
          <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#050708]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              className="h-auto w-full object-contain"
            />
          </div>
        ) : (
          <div className="mb-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#060a0c] px-6 py-12 text-center">
            <ShieldCheck
              className="mb-3 h-10 w-10"
              style={{ color: certificate.accent }}
            />
            <span className="font-display text-2xl font-semibold text-[#eef4ee]">
              {certificate.code}
            </span>
            <span className="mt-1 font-mono text-xs text-[#a9b8ae]">
              {certificate.issuer} · Verified Credential
            </span>
          </div>
        )}

        <p className="mb-5 text-sm leading-relaxed text-[#c6d3ca]">{certificate.details}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-2">
            {certificate.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#a9b8ae]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={copyId}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#eef4ee] transition hover:border-[#b9ff4a]/50 hover:text-[#b9ff4a]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#b9ff4a]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : certificate.credentialId}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
