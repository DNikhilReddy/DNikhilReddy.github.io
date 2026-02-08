import React, { useEffect, useState } from "react";
import "./Hero.css";

const Hero = () => {

  const [startBackFall, setStartBackFall] = useState(false);
  const [startFrontFall, setStartFrontFall] = useState(false);
  const [startPopUp, setStartPopUp] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {

    const popupTimer = setTimeout(() => setStartPopUp(true), 10000);
    const timer1 = setTimeout(() => setStartBackFall(true), 12000);
    const timer2 = setTimeout(() => setStartFrontFall(true), 21000);

    // Heart appears at last stage
    const heartTimer = setTimeout(() => setShowHeart(true), 30000);

    return () => {
      clearTimeout(popupTimer);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(heartTimer);
    };

  }, []);

  return (
    <div className="hero">

      {/* Fireflies */}
      <div className="fireflies">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="firefly"></div>
        ))}
      </div>


      {/* ❤️ Heart Outside Glass */}
      {showHeart && (
        <div className="heart-container">
          <svg className="heart-svg" viewBox="0 0 512 512">
            <path
              d="M256 448s-32-28-64-56C96 320 32 256 32 176
              32 112 80 64 144 64c48 0 80 32 112 64
              32-32 64-64 112-64
              64 0 112 48 112 112
              0 80-64 144-160 216
              -32 28-64 56-64 56z"
            />
          </svg>
        </div>
      )}


      {/* Glass Dome */}
      <div className="glass-dome">

        <div className="flower">

          <div className="stem"></div>
          <div className="leaf leaf-left"></div>
          <div className="leaf leaf-right"></div>

          <div className="rose-bud">

            <div
              className={`petal falling back-petal ${
                startBackFall ? "fall-back-start" : ""
              }`}
            ></div>

            <div
              className={`petal falling front-petal ${
                startFrontFall ? "fall-front-start" : ""
              }`}
            ></div>


            {/* Main petals */}
            <div className="petal center-petal"></div>

            <div
              className={`petal side-petal left p1 ${
                startPopUp ? "pop-up" : ""
              }`}
            ></div>

            <div
              className={`petal side-petal left p2 ${
                startPopUp ? "pop-up" : ""
              }`}
            ></div>

            <div className="petal side-petal left p3"></div>

            <div
              className={`petal side-petal right p1 ${
                startPopUp ? "pop-up-right" : ""
              }`}
            ></div>

            <div
              className={`petal side-petal right p2 ${
                startPopUp ? "pop-up-right" : ""
              }`}
            ></div>

            <div className="petal side-petal right p3"></div>

          </div>
        </div>
      </div>


      {/* Base */}
      <div className="brown"></div>

    </div>
  );
};

export default Hero;
