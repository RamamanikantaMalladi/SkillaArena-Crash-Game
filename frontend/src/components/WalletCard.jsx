import { useEffect, useState } from "react";
import { getWallet } from "../api/api";

function WalletCard() {
  const [wallet, setWallet] = useState(null);

  useEffect(() => {
    const loadWallet = () => {
      getWallet()
        .then(setWallet)
        .catch(console.error);
    };

    loadWallet();

    const interval = setInterval(loadWallet, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card">
      <h3>Wallet</h3>

      {wallet ? (
        <>
          <p>Balance: ₹{wallet.balance}</p>
          <p>Coins: {wallet.coins}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default WalletCard;