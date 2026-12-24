"use client";

import Confetti from "react-confetti";
import { useEffect, useState } from "react";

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
