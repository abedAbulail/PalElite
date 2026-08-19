"use client";

import { QRCodeCanvas } from "qrcode.react";
import { useEffect, useRef, useState } from "react";
import { DownloadIcon, ShareIcon } from "@/components/icons";
import { publicUrl, site } from "@/lib/site";

export function QrBlock() {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const canvasBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUrl(publicUrl("/"));
  }, []);

  function download() {
    const canvas = canvasBoxRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "palelite-linktree-qr.png";
    link.click();
  }

  async function share() {
    const shareUrl = url || publicUrl("/");
    const payload = {
      title: site.nameEn,
      text: `${site.nameEn} — ${site.taglineAr}`,
      url: shareUrl,
    };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(payload);
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("انسخ الرابط", shareUrl);
    }
  }

  return (
    <div className="qr-block rise" style={{ "--d": "860ms" } as React.CSSProperties}>
      <div className="qr-frame" ref={canvasBoxRef}>
        {url ? (
          <QRCodeCanvas
            value={url}
            size={168}
            bgColor="#fffaf0"
            fgColor="#1a1408"
            level="H"
            includeMargin
            imageSettings={{
              src: "/logo.png",
              height: 36,
              width: 36,
              excavate: true,
            }}
          />
        ) : (
          <div className="h-[168px] w-[168px] animate-pulse bg-[#2a2418]" />
        )}
      </div>
      <p className="mt-3 text-[13px] font-bold text-[#e8d7a3]">امسح للينك تري</p>
      <p className="mt-0.5 text-[11px] font-semibold text-[#c9b27a]">{site.nameEn}</p>
      <div className="qr-actions">
        <button type="button" className="qr-action" onClick={download} disabled={!url}>
          <DownloadIcon className="h-3.5 w-3.5" />
          تحميل
        </button>
        <button type="button" className="qr-action" onClick={share} disabled={!url}>
          <ShareIcon className="h-3.5 w-3.5" />
          {copied ? "تم النسخ" : "مشاركة"}
        </button>
      </div>
    </div>
  );
}
