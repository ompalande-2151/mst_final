// components/CaptchaCanvas.jsx
import React, { useEffect, useRef } from "react";

const CaptchaCanvas = ({
  captcha,
  captchaStyles,
  refreshString,
  reactIcons
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Clear previous content
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background image
    const background = new Image();
    background.src = "/captcha.png";
    background.onload = () => {
      ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

      // Draw characters
      let x = 10;
      captcha.split("").forEach((char, index) => {
        const style = captchaStyles[index] || {};
        ctx.font = `${style.fontSize || 22}px Arial`;
        ctx.fillStyle = "black";
        ctx.textBaseline = "middle";
        ctx.fillText(char, x, canvas.height / 2);
        x += style.marginRight || 15;
      });
    };
  }, [captcha, captchaStyles]);

  return (
    <div className="flex items-center gap-3 mt-4">
      <canvas
        ref={canvasRef}
        width={175}
        height={50}
        className="rounded-lg border justify-center flex border-gray-300"
      />
      <button
        type="button"
        className="text-white pt-[10px] text-[26px]"
        onClick={refreshString}
      >
        {reactIcons.refresh}
      </button>
    </div>
  );
};

export default CaptchaCanvas;
