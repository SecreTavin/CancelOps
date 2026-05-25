"use client";

import React, { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Eraser } from "lucide-react";

interface SignaturePadProps {
  onSignatureChange: (signature: string | null) => void;
}

export default function SignaturePad({ onSignatureChange }: SignaturePadProps) {
  const sigCanvas = useRef<SignatureCanvas>(null);

  const clearSignature = () => {
    sigCanvas.current?.clear();
    onSignatureChange(null);
  };

  const handleEnd = () => {
    if (sigCanvas.current?.isEmpty()) {
      onSignatureChange(null);
    } else {
      onSignatureChange(sigCanvas.current?.getTrimmedCanvas().toDataURL("image/png") || null);
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-2">
      <div className="border-2 border-dashed border-slate-700 rounded-xl bg-slate-800/50 overflow-hidden hover:border-blue-500/50 transition-colors relative group">
        <SignatureCanvas
          ref={sigCanvas}
          penColor="#3b82f6" /* Azul Neon do Tailwind */
          canvasProps={{
            className: "w-full h-40 cursor-crosshair touch-none",
          }}
          onEnd={handleEnd}
        />
        {/* Hint visual que some ao passar o mouse */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20 group-hover:opacity-5 transition-opacity">
          <span className="text-slate-400 font-medium tracking-widest uppercase">Área de Assinatura</span>
        </div>
      </div>
      <div className="flex justify-between items-center px-2">
        <span className="text-xs text-slate-500">Desenhe sua assinatura digital acima</span>
        <button
          type="button"
          onClick={clearSignature}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 font-medium transition-colors bg-slate-800/50 hover:bg-slate-800 py-1.5 px-3 rounded-md"
        >
          <Eraser size={14} />
          Limpar Quadro
        </button>
      </div>
    </div>
  );
}