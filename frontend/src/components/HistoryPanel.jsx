import { useEffect, useState } from "react";
import { getHistory } from "../api/api";

function HistoryPanel() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const loadHistory = () => {
      getHistory()
        .then(setHistory)
        .catch(console.error);
    };

    loadHistory();

    const interval = setInterval(loadHistory, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card">
      <h2>Round History</h2>

      {history.map((item) => (
        <p key={item.id}>
          {item.multiplier}x
        </p>
      ))}
    </div>
  );
}

export default HistoryPanel;