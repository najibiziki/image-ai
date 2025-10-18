import React, { useRef, useEffect, useState } from "react";

const DrawingCanvas = ({ width, height, imageSrc, onDrawComplete }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!imageSrc || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Clear and draw the background image
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, width, height);
    };
    img.src = imageSrc;
  }, [imageSrc, width, height]);

  const startDrawing = (e) => {
    setIsDrawing(true);
    draw(e); // draw a dot where click starts
  };

  const endDrawing = () => {
    setIsDrawing(false);
    const dataUrl = canvasRef.current.toDataURL("image/png");
    if (onDrawComplete) onDrawComplete(dataUrl);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.fillStyle = "rgba(255, 255, 255, 1)"; // white brush for mask
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2); // brush size = 10
    ctx.fill();
  };

  return (
    <div style={{ position: "relative", marginTop: "10px" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ border: "1px solid #ccc", cursor: "crosshair" }}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={endDrawing}
        onMouseLeave={endDrawing}
      />
      <p style={{ fontSize: "0.9em", marginTop: "5px" }}>
        🖌️ Draw over areas you want to edit.
      </p>
    </div>
  );
};

export default DrawingCanvas;
