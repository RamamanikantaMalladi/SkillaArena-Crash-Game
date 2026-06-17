import { useEffect, useState } from "react";
import { getCrash } from "../api/api";

function CrashCard() {
  const [crash, setCrash] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      getCrash()
        .then(setCrash)
        .catch(console.error);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card multiplier-card">
      <h2>Current Multiplier</h2>

      <h1>
  {crash
    ? crash.crashed
      ? "💥 CRASHED"
      : `${crash.multiplier}x`
    : "Loading..."}
      </h1>
    </div>
  );
}

export default CrashCard;