// Can't Afford Food ($FOOD) site settings. Claude fills these in at launch.
window.FOOD = {
  CA: "EaQF4c6qWzUZQMPUA9bzhFzzsMkfWazLkqXvJ8mpump",
  TICKER: "$FOOD",
  X_URL: "",              // e.g. "https://x.com/cantaffordpf"
  TREND_URL: "https://x.com/i/trending/2135243185651949882",
  // creator fees split four ways (25% each) through pump.fun Charity Coins / donate.gg
  CHARITIES: [
    { name: "Feeding America", url: "https://www.feedingamerica.org/" },
    { name: "Meals on Wheels America", url: "https://www.mealsonwheelsamerica.org/" },
    { name: "No Kid Hungry", url: "https://www.nokidhungry.org/" },
    { name: "Food For The Poor", url: "https://foodforthepoor.org/" },
  ],
  GOAL_USD: 30000,
  // Live meals counter (on-chain). Set at launch from the coin's fee-sharing config.
  DONATION_PDAS: [        // donate.gg donation addresses, 25% each (fee-sharing config Gg6LnYXJoFYAU3feuMVVitbxxrN32bJwbGaXJsAAPFcu, admin revoked)
    "C2vyjYJQWFmRrif1GFMDKHWH47hbFfPjvWVJ5zsEApnW",
    "DrQZFyRtM7ULwN7DHDtVKK1BDuVUCDmbQy9DaaUt7F3q",
    "9RH1o4t37EcT5rWgHuK3kbuhB3eD6EeurG2RkUUtsZUN",
    "8CTFre1cRHCRFWEN1agA61vrTPnszohRUsTQ9Cu3QHnh",
  ],
  VAULT: "3qRDacWwjqHpEFWYSitzHn1DZXXppmme54m5abWXX1ge",
  AMM_VAULT_WSOL: "AxoTxEMbYGwEARS4gwNNznYf8DQyssxJFZr1RJ4q9rrE",
  RPC: "https://solana-rpc.publicnode.com",
};
