import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

// Cuts away the empty space around the drawing and keeps the background transparent.
const trimmed = (canvas: HTMLCanvasElement) => {
  const { width, height } = canvas;
  const pixels = canvas.getContext("2d")!.getImageData(0, 0, width, height).data;
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!pixels[(y * width + x) * 4 + 3]) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < left) return "";
  const w = right - left + 1;
  const h = bottom - top + 1;
  const scale = Math.min(1, 600 / w);
  const out = document.createElement("canvas");
  out.width = Math.max(1, Math.round(w * scale));
  out.height = Math.max(1, Math.round(h * scale));
  out.getContext("2d")!.drawImage(canvas, left, top, w, h, 0, 0, out.width, out.height);
  return out.toDataURL("image/png");
};

export const SignaturePad = ({ value, onChange }: { value: string; onChange: (png: string) => void }) => {
  const [drawing, setDrawing] = useState(!value);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!drawing || !canvas) return;
    const ratio = Math.max(2, window.devicePixelRatio || 1);
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    const pen = canvas.getContext("2d")!;
    pen.scale(ratio, ratio);
    pen.lineWidth = 2.6;
    pen.lineCap = "round";
    pen.lineJoin = "round";
    pen.strokeStyle = "#10203a";
  }, [drawing]);

  const point = (event: React.PointerEvent): [number, number] => {
    const box = canvasRef.current!.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };
  const line = (to: [number, number]) => {
    const pen = canvasRef.current!.getContext("2d")!;
    pen.beginPath();
    pen.moveTo(...(last.current ?? to));
    pen.lineTo(...to);
    pen.stroke();
    last.current = to;
  };
  const stop = () => {
    if (!last.current) return;
    last.current = null;
    onChange(trimmed(canvasRef.current!));
  };

  if (!drawing) {
    return (
      <div className="space-y-2">
        <img src={value} alt="Your signature" className="h-28 w-full rounded-md border border-input bg-white object-contain p-3" />
        <Button type="button" variant="outline" className="h-11 w-full" onClick={() => { onChange(""); setDrawing(true); }}>
          Draw it again
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <canvas ref={canvasRef} role="img" aria-label="Box for your signature"
        className="h-44 w-full touch-none rounded-md border-2 border-dashed border-input bg-white"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          line(point(event));
        }}
        onPointerMove={(event) => { if (last.current) line(point(event)); }}
        onPointerUp={stop} onPointerCancel={stop} />
      <Button type="button" variant="outline" className="h-11 w-full"
        onClick={() => {
          const canvas = canvasRef.current!;
          canvas.getContext("2d")!.clearRect(0, 0, canvas.width, canvas.height);
          onChange("");
        }}>
        Clear
      </Button>
    </div>
  );
};
