import { useState } from "react";
import { placeBet, cashOut } from "../api/api";

function BetPanel() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [betPlaced, setBetPlaced] = useState(false);

  const handleBet = async () => {
    const result = await placeBet(Number(amount));

    setMessage(result.message);
    setBetPlaced(true);
  };

  const handleCashOut = async () => {
    const result = await cashOut(
      Number(amount),
      2.0
    );

    alert(result.message);

    setMessage(result.message);
    setBetPlaced(false);
  };

  return (
    <div className="card">
      <h2>Place Bet</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter Coins"
      />

      <button onClick={handleBet}>
        Place Bet
      </button>

      <button
        disabled={!betPlaced}
        onClick={handleCashOut}
      >
        Cash Out
      </button>

      <p>{message}</p>
    </div>
  );
}

export default BetPanel;