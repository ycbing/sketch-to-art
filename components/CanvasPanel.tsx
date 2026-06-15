"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import type { Editor } from "tldraw";

const Tldraw = dynamic(() => import("tldraw").then((mod) => mod.Tldraw), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-violet-950/30 dark:via-black/30 dark:to-indigo-950/30 gap-3">
      <div className="animate-spin h-10 w-10 border-[3px] border-violet-500 border-t-transparent rounded-full" />
      <span className="text-sm text-muted-foreground">画布加载中...</span>
    </div>
  ),
});

interface CanvasPanelProps {
  onSketchReady?: (base64: string | null) => void;
}

export function CanvasPanel({ onSketchReady }: CanvasPanelProps) {
  const editorRef = useRef<Editor | null>(null);
  const [hasDrawing, setHasDrawing] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const exportSketch = useCallback(async (editor: Editor): Promise<string | null> => {
    try {
      // Check if there are any shapes
      const shapeIds = editor.getCurrentPageShapeIds();
      if (shapeIds.size === 0) return null;

      const svgResult = await editor.getSvgString([...shapeIds]);
      if (!svgResult) return null;

      const svgString = typeof svgResult === "string" ? svgResult : svgResult.svg;
      if (!svgString || svgString.length < 50) return null;

      // SVG → Canvas → PNG
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      canvas.width = 1024;
      canvas.height = 1024;

      const img = new Image();
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      return await new Promise<string | null>((resolve) => {
        const timeout = setTimeout(() => {
          URL.revokeObjectURL(url);
          resolve(null);
        }, 5000);

        img.onload = () => {
          clearTimeout(timeout);
          try {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width - img.width * scale) / 2;
            const y = (canvas.height - img.height * scale) / 2;
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            const dataUrl = canvas.toDataURL("image/png");
            resolve(dataUrl.length > 100 ? dataUrl : null);
          } catch {
            resolve(null);
          } finally {
            URL.revokeObjectURL(url);
          }
        };
        img.onerror = () => {
          clearTimeout(timeout);
          URL.revokeObjectURL(url);
          resolve(null);
        };
        img.src = url;
      });
    } catch (e) {
      console.error("[CanvasPanel] exportSketch failed:", e);
      return null;
    }
  }, []);

  const scheduleExport = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      const editor = editorRef.current;
      if (!editor) return;

      const shapeIds = editor.getCurrentPageShapeIds();
      const count = shapeIds.size;

      if (count === 0) {
        setHasDrawing(false);
        onSketchReady?.(null);
        return;
      }

      const base64 = await exportSketch(editor);
      if (base64) {
        setHasDrawing(true);
        onSketchReady?.(base64);
      }
    }, 800);
  }, [exportSketch, onSketchReady]);

  const handleMount = useCallback(
    (editor: Editor) => {
      editorRef.current = editor;

      // Initial check
      setTimeout(() => scheduleExport(), 500);

      // Listen for all store changes
      const unsub = editor.store.listen(() => {
        scheduleExport();
      });

      return () => {
        unsub();
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    },
    [scheduleExport]
  );

  return (
    <div className="relative w-full h-full">
      <Tldraw onMount={handleMount} />
    </div>
  );
}
