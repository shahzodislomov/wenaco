"use client";
import { useEffect, useRef } from "react";

type Kind =
  | "intelligence"
  | "twin"
  | "strategy"
  | "build"
  | "ventures"
  | "emblem"
  | "wordmark";

export default function PixelArt({
  kind,
  className = "",
}: {
  kind: Kind;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = 0;
    const pointer = { x: -1000, y: -1000 };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      width = r.width;
      height = r.height;
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    size();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const leave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    const source = document.createElement("canvas");
    source.width = 600;
    source.height = 640;
    const s = source.getContext("2d")!;

    if (kind === "emblem") {
      s.strokeStyle = "#17343c";
      s.fillStyle = "#17343c";
      s.lineJoin = "round";
      s.lineCap = "round";
      s.lineWidth = 24;
      s.beginPath();
      s.moveTo(300, 42);
      s.lineTo(555, 544);
      s.lineTo(45, 544);
      s.closePath();
      s.stroke();
      s.lineWidth = 15;
      s.beginPath();
      s.arc(300, 350, 150, 0, Math.PI * 2);
      s.stroke();
      for (const [x, y] of [
        [300, 257],
        [225, 390],
        [375, 390],
      ]) {
        s.beginPath();
        s.arc(x, y, 48, 0, Math.PI * 2);
        s.fill();
      }
    }

    let samples: { x: number; y: number; tone: number; seed: number }[] = [];
    if (kind === "emblem") {
      const data = s.getImageData(0, 0, 600, 640).data;
      for (let y = 0; y < 640; y += 4) {
        for (let x = 0; x < 600; x += 4) {
          const i = (y * 600 + x) * 4;
          if (data[i + 3] > 0) {
            samples.push({
              x,
              y,
              tone: data[i],
              seed: ((x * 17 + y * 31) % 101) / 101,
            });
          }
        }
      }
    }

    let wordWidth = 0;
    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      if (!visible || time - last < (reduced.matches ? 180 : 40)) return;
      last = time;
      ctx!.clearRect(0, 0, width, height);
      const t = reduced.matches ? 0 : time * 0.0006;

      if (kind === "wordmark") {
        if (wordWidth !== width) {
          wordWidth = width;
          source.width = 1000;
          source.height = 280;
          s.fillStyle = "#fff";
          s.font = "bold 280px Arial";
          s.textAlign = "center";
          s.fillText("wenaco", 500, 220, 990);
          const d = s.getImageData(0, 0, 1000, 280).data;
          samples = [];
          for (let y = 0; y < 280; y += 4) {
            for (let x = 0; x < 1000; x += 4) {
              if (d[(y * 1000 + x) * 4 + 3] > 120) {
                samples.push({ x, y, tone: 0, seed: 0 });
              }
            }
          }
        }
        ctx!.fillStyle = "#e1e8e7";
        const scale = width / 1000;
        for (const p of samples) {
          let x = p.x * scale;
          let y = (p.y * height) / 280;
          const d = Math.hypot(x - pointer.x, y - pointer.y);
          if (!reduced.matches && d < 90) {
            x += ((x - pointer.x) * (90 - d)) / 230;
            y += ((y - pointer.y) * (90 - d)) / 230;
          }
          ctx!.fillRect(x, y, 3.2 * scale, (3.2 * height) / 280);
        }
        return;
      }

      if (kind === "emblem") {
        const section = canvas?.closest("section");
        const rect = section?.getBoundingClientRect();
        const progress =
          reduced.matches || !rect
            ? 1
            : Math.max(
                0.04,
                Math.min(
                  1,
                  (-rect.top / Math.max(1, rect.height - window.innerHeight)) *
                    1.65,
                ),
              );
        const scale = Math.min(width / 600, height / 640);
        const dx = (width - 600 * scale) / 2;
        for (const p of samples) {
          if (p.seed > progress) continue;
          const scatter = (1 - progress) * 24;
          const x = dx + p.x * scale + Math.sin(p.seed * 55) * scatter;
          const y = p.y * scale + Math.cos(p.seed * 77) * scatter;
          ctx!.fillStyle = `rgba(20,52,60,${0.55 + progress * 0.45})`;
          ctx!.fillRect(
            x,
            y,
            Math.max(1, 2.9 * scale),
            Math.max(1, 2.9 * scale),
          );
        }
        return;
      }

      if (kind === "ventures") {
        const tiles = [
          [0.29, 0.3, 0.49, -0.12],
          [0.76, 0.38, 0.36, 0.09],
          [0.49, 0.78, 0.38, -0.06],
        ];
        for (let n = 0; n < 3; n++) {
          const [cx, cy, sz, angle] = tiles[n];
          const sizePx = Math.min(width * sz, height * 0.5);
          ctx!.save();
          ctx!.translate(width * cx, height * cy + Math.sin(t + n) * 7);
          ctx!.rotate(
            angle + (reduced.matches ? 0 : Math.sin(t * 0.4 + n) * 0.025),
          );
          const grid = 58;
          const unit = sizePx / grid;
          for (let y = 0; y < grid; y++) {
            for (let x = 0; x < grid; x++) {
              const nx = (x - grid / 2) / (grid / 2);
              const ny = (y - grid / 2) / (grid / 2);
              if (Math.pow(Math.abs(nx), 6) + Math.pow(Math.abs(ny), 6) > 1) {
                continue;
              }
              let mark = false;
              if (n === 0) {
                mark =
                  Math.abs(Math.hypot(nx, ny) - 0.45) < 0.1 ||
                  (Math.abs(nx) < 0.07 && ny > 0.1);
              }
              if (n === 1) {
                mark = Math.abs(ny - nx * 0.65) < 0.12 && Math.abs(nx) < 0.55;
              }
              if (n === 2) {
                mark =
                  Math.abs(
                    Math.hypot(nx, ny) - (0.16 + Math.atan2(ny, nx) * 0.06),
                  ) < 0.09 || Math.abs(Math.hypot(nx, ny) - 0.6) < 0.05;
              }
              ctx!.fillStyle = mark ? "#dde6e9" : "#1d343c";
              ctx!.fillRect(
                (x - grid / 2) * unit,
                (y - grid / 2) * unit,
                unit * (mark ? 0.94 : 0.45),
                unit * (mark ? 0.94 : 0.45),
              );
            }
          }
          ctx!.restore();
        }
        return;
      }

      const grid = 17;
      const unit = Math.min(width, height) * 0.043;
      const ox = (width - grid * unit) / 2;
      const oy = (height - grid * unit) / 2;
      for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
          const nx = x - 8;
          const ny = y - 8;
          let on = false;
          if (kind === "intelligence") {
            on =
              (((Math.sin(x * 127.1 + y * 311.7 + Math.floor(t * 1.5)) *
                43758.5453) %
                1) +
                1) %
                1 >
                0.8 && nx * nx + ny * ny < 65;
          }
          if (kind === "twin") {
            on =
              Math.abs(Math.abs(nx) - Math.abs(ny) * 0.55) < 1.2 ||
              (x === 8 && y % 2 === 0);
          }
          if (kind === "strategy") {
            on =
              (x % 3 === 0 || y % 4 === 0) &&
              (x < 10 || Math.sin(x * 5 + y * 3 + t) > 0.2);
          }
          if (kind === "build") {
            on = Math.abs(nx) < 5 && Math.abs(ny) < 5;
          }
          if (on) {
            ctx!.fillStyle =
              x === 8 || (x + y + Math.floor(t)) % 17 === 0
                ? "#6e9fa8"
                : canvas?.closest(".article-1")
                  ? "#e8ecec"
                  : "#142b33";
            const d = Math.hypot(
              ox + x * unit - pointer.x,
              oy + y * unit - pointer.y,
            );
            const sh = !reduced.matches && d < 65 ? Math.sin(t * 6 + x) * 3 : 0;
            ctx!.fillRect(
              ox + x * unit + sh,
              oy + y * unit,
              unit * 0.75,
              unit * 0.75,
            );
          }
        }
      }
    }

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [kind]);

  return (
    <canvas ref={ref} className={`pixel-art ${className}`} aria-hidden="true" />
  );
}
