import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const faces = [
  { text: "   Aerodynamics", big: true },
  { text: " Propulsion", big: true },
  { text: "Flight Mechanics", big: false },
  { text: "Aerospace Structures", big: false },
];

export function RotatingCuboid() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{`
        .cube-wrapper {
          transform-style: preserve-3d;
          width: 100%; height: 100%;
          position: relative;
        }
        .cube-face {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        /* translateZ = exactly half the container height */
        .face-0 { transform: rotateX(  0deg) translateZ(40px); }
        .face-1 { transform: rotateX(-90deg) translateZ(40px); }
        .face-2 { transform: rotateX(180deg) translateZ(40px); }
        .face-3 { transform: rotateX( 90deg) translateZ(40px); }

        @media (min-width: 640px) {
          .face-0 { transform: rotateX(  0deg) translateZ(48px); }
          .face-1 { transform: rotateX(-90deg) translateZ(48px); }
          .face-2 { transform: rotateX(180deg) translateZ(48px); }
          .face-3 { transform: rotateX( 90deg) translateZ(48px); }
        }
        @media (min-width: 768px) {
          .face-0 { transform: rotateX(  0deg) translateZ(56px); }
          .face-1 { transform: rotateX(-90deg) translateZ(56px); }
          .face-2 { transform: rotateX(180deg) translateZ(56px); }
          .face-3 { transform: rotateX( 90deg) translateZ(56px); }
        }
        @media (min-width: 1024px) {
          .face-0 { transform: rotateX(  0deg) translateZ(64px); }
          .face-1 { transform: rotateX(-90deg) translateZ(64px); }
          .face-2 { transform: rotateX(180deg) translateZ(64px); }
          .face-3 { transform: rotateX( 90deg) translateZ(64px); }
        }

        /* shimmer sweep across text */
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .face-text {
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 40%,
            #e0f2fe 50%,
            #ffffff 60%,
            #ffffff 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }

        /* accent underline bar */
        .face-underline {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          height: 2px;
          border-radius: 99px;
          background: linear-gradient(90deg, transparent, rgba(103,232,249,0.7), transparent);
        }
      `}</style>

      <div
        className="relative flex h-20 w-[18rem] sm:h-24 sm:w-[26rem] md:h-28 md:w-[32rem] lg:h-32 lg:w-[40rem] items-center justify-center"
        style={{ perspective: "900px" }}
      >
        <motion.div
          className="cube-wrapper"
          animate={{ rotateX: index * 90 }}
          transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {faces.map(({ text, big }, i) => {
            const isActive = ((index % 4) + 4) % 4 === i;

            return (
              <div key={i} className={`cube-face face-${i}`}>
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, delay: 0.12 }}
                      className="relative flex flex-col items-center justify-center w-full h-full"
                    >
                      {/* main text */}
                      <span
                        className={`face-text font-black uppercase px-4 text-center leading-tight tracking-[0.18em] sm:tracking-[0.22em] ${
                          big
                            ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
                            : "text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                        }`}
                      >
                        {text}
                      </span>

                      {/* animated underline accent */}
                      <motion.div
                        className="face-underline"
                        initial={{ width: "0%" }}
                        animate={{ width: "60%" }}
                        transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
}