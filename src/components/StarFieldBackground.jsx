import { useEffect, useRef } from "react";

export function StarFieldBackground() {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }
    resize();
    window.addEventListener("resize", resize);

    // Tạo các ngôi sao
    const stars = Array.from({ length: 200 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.3,
      alpha: Math.random(),
      dx: Math.random() * 0.05,
      twinkle: Math.random() * 0.05 + 0.01,
    }));

    function draw() {
      // Nền vũ trụ
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#08081dff");
      gradient.addColorStop(1, "#272736ff");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Vẽ sao lấp lánh
      for (let star of stars) {
        ctx.save();
        ctx.globalAlpha = 0.7 + 0.3 * Math.sin(star.alpha);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff";
        ctx.shadowColor = "#fff";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();

        // Hiệu ứng lấp lánh
        star.alpha += star.twinkle;
        if (star.alpha > Math.PI * 2) star.alpha = 0;
      }

      animationId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}