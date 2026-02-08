import { useEffect, useState } from "react";
import "./TypingHeader.css";

function TypingHeader() {
  const text = "I  Love You Seetha Mahalakshmi";
  const speed = 290; // moderate slow speed

  const [letters, setLetters] = useState([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setLetters((prev) => [...prev, text[index]]);
      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="typing-container">
      {letters.map((char, i) => (
        <span key={i} className="typing-letter">
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}

export default TypingHeader;
