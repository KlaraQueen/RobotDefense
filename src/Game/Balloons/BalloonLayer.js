import { useLayoutEffect, useRef } from "react";
import styled, { useTheme } from "styled-components";

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
`;

const colors = [
  "red",
  "teal",
  "yellow",
  "violet",
  "orange",
  "blue",
  "pink",
  "lime",
  "indigo",
  "coral",
];

const layerSizes = [1, 1.18, 1.36, 1.55, 1.75];
const padding = 6;

function getSizeMultiplier(layers) {
  return layerSizes[layers - 1] ?? Math.min(2.2, 1.75 + (layers - 5) * 0.09);
}

function createSprite({
  width,
  ratio,
  color,
  edge,
  highlight,
  labelColor,
  vip,
}) {
  const height = width / 0.84;
  const sprite = document.createElement("canvas");

  sprite.width = Math.ceil((width + padding * 2) * ratio);
  sprite.height = Math.ceil((height * 1.12 + padding * 2) * ratio);

  const ctx = sprite.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.translate(padding, padding);

  // Knot below the balloon.
  ctx.fillStyle = edge;
  ctx.beginPath();
  ctx.ellipse(
    width / 2,
    height * 1.02,
    width * 0.09,
    height * 0.06,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();

  const gradient = ctx.createRadialGradient(
    width * 0.31,
    height * 0.25,
    0,
    width * 0.43,
    height * 0.42,
    height * 0.69,
  );
  gradient.addColorStop(0, highlight);
  gradient.addColorStop(0.25, color);
  gradient.addColorStop(0.62, color);
  gradient.addColorStop(1, edge);

  ctx.fillStyle = gradient;
  ctx.shadowColor = "rgba(23, 24, 15, 0.45)";
  ctx.shadowBlur = 3 * ratio;
  ctx.shadowOffsetY = 2 * ratio;

  ctx.beginPath();
  ctx.ellipse(width / 2, height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  if (vip) {
    ctx.shadowColor = "transparent";

    ctx.lineWidth = Math.max(1.6, width * 0.045);
    ctx.strokeStyle = "#ffda65";
    ctx.stroke();
    ctx.save();
    ctx.scale(width, height);
    ctx.fillStyle = "#ffe27e";
    ctx.beginPath();
    ctx.moveTo(.27, .29);
    ctx.lineTo(.40, .36);
    ctx.lineTo(.50, .20);
    ctx.lineTo(.60, .36);
    ctx.lineTo(.73, .29);
    ctx.lineTo(.67, .46);
    ctx.lineTo(.33, .46);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.font = "900 " + Math.round(width * .32) + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = labelColor;
    ctx.fillText("VIP", width / 2, height * .64, width * .78);
  }

  return { sprite, height };
}

export default function BalloonLayer({ balloons }) {
  const canvasRef = useRef(null);
  const drawRef = useRef(null);
  const latestBalloons = useRef(balloons);
  const theme = useTheme();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return undefined;
    }

    const sprites = new Map();
    let width = 0;
    let height = 0;
    let ratio = 1;

    function draw() {
      if (width === 0 || height === 0) {
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const vipPass of [false, true]) {
      for (const balloon of latestBalloons.current) {
        if ((balloon.type === "vip") !== vipPass) continue;
        const { id = 1, x, y, layers = 1, type } = balloon;

        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          continue;
        }

        const colorIndex = (id - 1) % colors.length;
        const vip = type === "vip";
        const showVipLabel = vip;
        const baseWidth = Math.max(14, Math.min(34, width * 0.025));
        const spriteWidth = baseWidth * (vip ? 2.65 : getSizeMultiplier(layers));
        const key = `${vip ? "vip" : colorIndex}:${spriteWidth}:${showVipLabel}`;

        let image = sprites.get(key);

        if (!image) {
          image = createSprite({
            width: spriteWidth,
            ratio,
            color: vip
              ? "#51118c"
              : theme.colors.balloons[colors[colorIndex]],
            edge: vip ? "#190531" : theme.colors.hud.menuBottom,
            highlight: vip ? "#da99ff" : theme.colors.ui.text,
            labelColor: "#fff9db",
            vip: showVipLabel,
          });
          sprites.set(key, image);
        }

        if (balloon.effect) {
          ctx.save();
          ctx.strokeStyle = balloon.effect === "ice" ? "#8deeff" : "#caffa2";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x * width / 100, y * height / 100 - spriteWidth * 0.2, spriteWidth * 0.67, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.drawImage(
          image.sprite,
          (x / 100) * width - spriteWidth / 2 - padding,
          (y / 100) * height - image.height * 0.68 - padding,
          image.sprite.width / ratio,
          image.sprite.height / ratio,
        );
      }
      }
    }

    function resize() {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      const nextRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      if (nextWidth === width && nextHeight === height && nextRatio === ratio) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      ratio = nextRatio;

      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sprites.clear();
      draw();
    }

    drawRef.current = draw;
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      drawRef.current = null;
    };
  }, [theme]);

  useLayoutEffect(() => {
    latestBalloons.current = balloons;
    drawRef.current?.();
  }, [balloons]);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
}
