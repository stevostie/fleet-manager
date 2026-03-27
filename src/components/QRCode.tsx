'use client';

import { QRCodeSVG } from 'qrcode.react';

interface QRCodeProps {
  url: string;
  size?: number;
}

export default function QRCode({ url, size = 160 }: QRCodeProps) {
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-xl">
      <QRCodeSVG
        value={url}
        size={size}
        bgColor="#ffffff"
        fgColor="#0f1117"
        level="M"
      />
      <p className="text-xs text-gray-500 font-mono break-all text-center max-w-[200px]">
        {url}
      </p>
    </div>
  );
}
