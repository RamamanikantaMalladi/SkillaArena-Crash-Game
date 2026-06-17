import Navbar from "../components/Navbar";
import WalletCard from "../components/WalletCard";
import CrashCard from "../components/CrashCard";
import BetPanel from "../components/BetPanel";
import HistoryPanel from "../components/HistoryPanel";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="container">
        <WalletCard />
        <CrashCard />
        <BetPanel />
        <HistoryPanel />
      </div>
    </>
  );
}

export default Dashboard;