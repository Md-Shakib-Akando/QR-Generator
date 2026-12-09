"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadPng, downloadSvg } from "./qr-utils";

export function DownloadButtons({ png, svg, name }: { png: string; svg: string; name: string }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Button variant="secondary" onClick={() => downloadPng(png, name)}>
        <Download /> PNG
      </Button>
      <Button variant="outline" onClick={() => downloadSvg(svg, name)}>
        <Download /> SVG
      </Button>
    </div>
  );
}
