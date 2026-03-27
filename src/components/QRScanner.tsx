'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { machines } from '@/lib/seed';

export default function QRScanner() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const scannerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleResult = useCallback((decodedText: string) => {
    // Extract inventory number from URL or raw text
    // Expected: https://app.pozicovna.sk/stroj/NP-0001 or just NP-0001
    let inventoryNo = decodedText;
    const urlMatch = decodedText.match(/\/stroj\/([A-Z]{2}-\d{4})/);
    if (urlMatch) {
      inventoryNo = urlMatch[1];
    }

    const machine = machines.find(m => m.inventory_no === inventoryNo);
    if (machine) {
      // Stop scanner before navigating
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
      setOpen(false);
      router.push(`/stroj/${machine.id}`);
    } else {
      setError(`Stroj "${inventoryNo}" sa nenašiel`);
    }
  }, [router]);

  useEffect(() => {
    if (!open || !containerRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let html5QrCode: any = null;

    import('html5-qrcode').then(({ Html5Qrcode }) => {
      if (!containerRef.current) return;

      html5QrCode = new Html5Qrcode('qr-reader');
      scannerRef.current = html5QrCode;

      html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText: string) => {
          handleResult(decodedText);
        },
        () => {} // ignore errors during scanning
      ).catch((err: Error) => {
        setError('Nepodarilo sa spustiť kameru. Skontrolujte povolenia.');
        console.error(err);
      });
    });

    return () => {
      if (html5QrCode) {
        html5QrCode.stop().catch(() => {});
      }
    };
  }, [open, handleResult]);

  const handleManualSubmit = () => {
    const val = manualInput.trim().toUpperCase();
    if (val) {
      handleResult(val);
    }
  };

  const handleClose = () => {
    if (scannerRef.current) {
      scannerRef.current.stop().catch(() => {});
    }
    setOpen(false);
    setError(null);
    setManualInput('');
  };

  return (
    <>
      {/* Floating scan button */}
      <button
        onClick={() => { setOpen(true); setError(null); }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-mateco-red hover:bg-mateco-red/90 text-white rounded-full shadow-lg shadow-mateco-red/25 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        aria-label="Skenovať QR kód"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      </button>

      {/* Scanner modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h2 className="text-sm font-semibold text-text">Skenovať QR kód</h2>
              <button onClick={handleClose} className="text-text-muted hover:text-text">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Camera view */}
            <div className="relative bg-black">
              <div id="qr-reader" ref={containerRef} className="w-full" />
            </div>

            {/* Error */}
            {error && (
              <div className="mx-4 mt-3 p-3 bg-danger/10 border border-danger/20 rounded-lg">
                <p className="text-xs text-danger">{error}</p>
              </div>
            )}

            {/* Manual input */}
            <div className="p-4">
              <p className="text-xs text-text-muted mb-2">Alebo zadajte inventárne číslo ručne:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="napr. NP-0001"
                  value={manualInput}
                  onChange={e => setManualInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleManualSubmit()}
                  className="flex-1 bg-bg border border-border rounded-lg px-3 py-2 text-sm font-mono text-text placeholder:text-text-muted focus:outline-none focus:border-mateco-red"
                />
                <button
                  onClick={handleManualSubmit}
                  className="px-4 py-2 bg-mateco-red text-white text-sm font-medium rounded-lg hover:bg-mateco-red/90 transition-colors"
                >
                  Hľadať
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
