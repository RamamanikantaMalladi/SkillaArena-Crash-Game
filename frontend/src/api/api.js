export async function getWallet() {
  const response = await fetch("/api/wallet");

  if (!response.ok) {
    throw new Error("Failed to fetch wallet");
  }

  return response.json();
}

export async function getHistory() {
  const response = await fetch("/api/history");

  if (!response.ok) {
    throw new Error("Failed to fetch history");
  }

  return response.json();
}

export async function getCrash() {
  const response = await fetch("/api/crash");

  if (!response.ok) {
    throw new Error("Failed to fetch crash data");
  }

  return response.json();
}

export async function placeBet(amount) {
  const response = await fetch("/api/bet", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ amount })
  });

  if (!response.ok) {
    throw new Error("Failed to place bet");
  }

  return response.json();
}
export async function cashOut(betAmount, multiplier) {
  const response = await fetch("/api/cashout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      betAmount,
      multiplier
    })
  });

  return response.json();
}