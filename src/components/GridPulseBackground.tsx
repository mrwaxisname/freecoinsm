import { useEffect, useRef } from "react";

const GridPulseBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;
    const gridSize = 40;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.008;

      const cols = Math.ceil(canvas.width / gridSize) + 1;
      const rows = Math.ceil(canvas.height / gridSize) + 1;

      // Draw grid lines
      for (let i = 0; i < cols; i++) {
        const x = i * gridSize;
        const wave = Math.sin(time + i * 0.15) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.strokeStyle = `hsla(152, 100%, 50%, ${0.03 + wave * 0.04})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      for (let j = 0; j < rows; j++) {
        const y = j * gridSize;
        const wave = Math.sin(time + j * 0.15) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.strokeStyle = `hsla(152, 100%, 50%, ${0.03 + wave * 0.04})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Pulsing intersection dots
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          const dist = Math.sqrt(
            Math.pow(x - canvas.width / 2, 2) + Math.pow(y - canvas.height / 2, 2)
          );
          const pulse = Math.sin(time * 2 - dist * 0.005) * 0.5 + 0.5;

          if (pulse > 0.6) {
            ctx.beginPath();
            ctx.arc(x, y, 1.5 + pulse * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(152, 100%, 50%, ${pulse * 0.35})`;
            ctx.fill();
          }
        }
      }

      // Moving energy beams along grid
      for (let b = 0; b < 3; b++) {
        const beamTime = (time * 0.5 + b * 2.1) % (cols + rows);
        if (beamTime < cols) {
          const x = beamTime * gridSize;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.strokeStyle = `hsla(152, 100%, 50%, 0.12)`;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          const y = (beamTime - cols) * gridSize;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.strokeStyle = `hsla(152, 100%, 50%, 0.12)`;
          ctx.lineWidth = 2;
          ctx.stroke();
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

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default GridPulseBackground;
