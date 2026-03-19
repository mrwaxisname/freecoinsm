import { useEffect, useRef } from "react";

const MatrixRainBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const fontSize = 14;
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ₿Ξ◊∞◆";
    let columns: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / fontSize);
      columns = Array.from({ length: cols }, () => Math.floor(Math.random() * -40));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < columns.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = columns[i] * fontSize;

        // Head character is brighter
        if (columns[i] > 0) {
          ctx.fillStyle = `hsla(152, 100%, 65%, ${0.9})`;
          ctx.fillText(char, x, y);

          // Trail characters
          for (let t = 1; t < 5; t++) {
            const trailY = y - t * fontSize;
            if (trailY > 0) {
              ctx.fillStyle = `hsla(152, 100%, 50%, ${0.3 - t * 0.06})`;
              ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, trailY);
            }
          }
        }

        columns[i]++;
        if (columns[i] * fontSize > canvas.height && Math.random() > 0.975) {
          columns[i] = Math.floor(Math.random() * -20);
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-40" />;
};

export default MatrixRainBackground;
