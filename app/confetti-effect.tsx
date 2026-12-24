"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(
  () => import("react-confetti").then((module) => module.default),
  { ssr: false },
);

export default function ConfettiEffect() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function updateDimensions() {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  if (!dimensions.width || !dimensions.height) {
    return null;
  }

  return (
    <Confetti
      className="confetti"
      width={dimensions.width}
      height={dimensions.height}
      numberOfPieces={180}
      recycle={false}
      tweenDuration={2500}
    />
  );
}
