import { useEffect, useState } from "react";
import "./LoadingScreen.css";

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((currentProgress) => {
        if (currentProgress >= 100) {
          window.clearInterval(interval);
          return 100;
        }

        return currentProgress + 1;
      });
    }, 25);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = window.setTimeout(onComplete, 300);
      return () => window.clearTimeout(timeout);
    }

    return undefined;
  }, [progress, onComplete]);

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div
        className="loading-progress"
        style={{ "--loading-progress": `${progress * 3.6}deg` }}
      >
        <div className="loading-center">
          <span className="loading-percentage">{progress}%</span>
          <span className="loading-label">Loading</span>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
