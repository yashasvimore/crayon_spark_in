import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Eraser, Pencil } from 'lucide-react';
import { playPop } from '../../utils/sound';

const COLORS = [
  '#FF6B35',
  '#FFD166',
  '#2EC4B6',
  '#3B82F6',
  '#EC4899',
  '#8B5CF6',
  '#22C55E',
  '#1E293B',
];

export const FreeDrawing: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(10);
  const [isEraser, setIsEraser] = useState(false);

  // Match canvas internal resolution to its displayed full-screen container size
  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Preserve existing drawing on resize
      const temp = document.createElement('canvas');
      temp.width = canvas.width;
      temp.height = canvas.height;
      const tempCtx = temp.getContext('2d');
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);

      const ctx = canvas.getContext('2d');
      if (ctx && temp.width > 0 && temp.height > 0) {
        ctx.drawImage(temp, 0, 0, canvas.width, canvas.height);
      }
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, []);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = isEraser ? '#FFFFFF' : color;
    ctx.lineWidth = isEraser ? 28 : size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    playPop(380);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-96px)] bg-white rounded-3xl border-4 border-pink-200 p-2.5 sm:p-3 shadow-md gap-2.5 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setIsEraser(false);
              playPop(540);
            }}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 ${
              !isEraser ? 'bg-pink-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            Crayon
          </button>
          <button
            onClick={() => {
              setIsEraser(true);
              playPop(460);
            }}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 ${
              isEraser ? 'bg-slate-800 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" />
            Eraser
          </button>
          {[6, 12, 22].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 cursor-pointer ${
                size === s && !isEraser ? 'border-slate-800 bg-slate-100' : 'border-slate-200'
              }`}
              aria-label={`Brush size ${s}`}
            >
              <span
                className="rounded-full bg-slate-800"
                style={{ width: Math.max(4, s * 0.65), height: Math.max(4, s * 0.65) }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={clearCanvas}
          className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-200 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear Pad
        </button>
      </div>

      <div
        ref={containerRef}
        className="flex-1 min-h-0 w-full rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-inner"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={startDraw}
          onPointerMove={moveDraw}
          onPointerUp={endDraw}
          onPointerCancel={endDraw}
          className="w-full h-full block touch-none cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-2 shrink-0 py-0.5">
        {COLORS.map((hex) => (
          <button
            key={hex}
            onClick={() => {
              setIsEraser(false);
              setColor(hex);
              playPop(620);
            }}
            style={{ backgroundColor: hex }}
            className={`w-10 h-10 rounded-full border-4 transition-transform cursor-pointer ${
              color === hex && !isEraser ? 'border-slate-900 scale-115 shadow-sm' : 'border-slate-200'
            }`}
            aria-label={`Select color ${hex}`}
          />
        ))}
      </div>
    </div>
  );
};
