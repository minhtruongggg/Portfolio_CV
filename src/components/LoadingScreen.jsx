import { useEffect, useState, useRef } from "react";
import { Howl } from "howler";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [percentage, setPercentage] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const fulltext = "Hi, welcome to my portfolio!";

  const indexRef = useRef(0);
  const percentageIntervalRef = useRef(null);
  const typeSoundRef = useRef(null);

  useEffect(() => {
    // Chỉ khởi tạo Howl một lần
    typeSoundRef.current = new Howl({
      src: [`${import.meta.env.BASE_URL}/audio/keyboard1.mp3`],
      volume: 0.5,
    });
  }, []);

  useEffect(() => {
    const typingInterval = setInterval(() => {
      setText(fulltext.substring(0, indexRef.current));
      if (
      fulltext[indexRef.current - 1] !== " " &&
      typeSoundRef.current &&
      !typeSoundRef.current.playing()
    ) {
        typeSoundRef.current.play();
      }
      indexRef.current++;
      if (indexRef.current > fulltext.length) {
        clearInterval(typingInterval);
        percentageIntervalRef.current = setInterval(() => {
          setPercentage((prev) => {
            if (prev >= 100) {
              clearInterval(percentageIntervalRef.current);
              setFadeOut(true);
              setTimeout(() => {
                if (typeSoundRef.current) typeSoundRef.current.stop();
                onComplete();
              }, 1000);
              return 100;
            }
            return prev + 1;
          });
        }, 30);
      }
    }, 80);

    return () => {
      clearInterval(typingInterval);
      if (percentageIntervalRef.current) clearInterval(percentageIntervalRef.current);
      if (typeSoundRef.current) typeSoundRef.current.stop();
    };
  }, [onComplete]);
  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0a0a0a] text-gray-100 flex flex-col items-center justify-center overflow-hidden transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Nền đen với sao và thiên thạch */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="star star-1"></div>
        <div className="star star-2"></div>
        <div className="star star-3"></div>
        <div className="star star-4"></div>
        <div className="star star-5"></div>
        <div className="star star-6"></div>
        <div className="star star-7"></div>
        <div className="star star-8"></div>
        <div className="comet comet-1"></div>
        <div className="comet comet-2"></div>
      </div>

      {/* Văn bản gõ chữ */}
      <div className="mb-6 max-w-[90%] text-4xl md:text-5xl font-mono font-bold tracking-wider text-cyan-200 drop-shadow-[0_0_15px_rgba(34,211,238,1)]">
        {text}
        <span className="animate-blink ml-1">|</span>
      </div>

      {/* Thanh loading với phần trăm */}
      <div className="w-[300px] h-[4px] bg-gray-900 rounded relative overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 shadow-[0_0_20px_rgba(34,211,238,1)] transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="mt-4 text-base font-mono font-semibold text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse">
        Đang tải... {percentage}%
      </div>

      {/* Tùy chỉnh thương hiệu */}
      <div className="absolute bottom-8 text-sm font-mono text-gray-300">
        BUI MINH TRUONG | Portfolio
      </div>
    </div>
  );
};