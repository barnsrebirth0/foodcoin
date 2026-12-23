// Can't Afford Food ($FOOD) site settings. Claude fills these in at launch.
window.FOOD = {
  CA: "",                 // shows "Dropping soon" until set
  TICKER: "$FOOD",
  X_URL: "",              // e.g. "https://x.com/cantaffordpf"
  TREND_URL: "https://x.com/i/trending/2135243185651949882",
  // creator fees split four ways (25% each) through pump.fun Charity Coins / donate.gg
  CHARITIES: [
    { name: "Feeding America", url: "https://www.feedingamerica.org/" },
    { name: "Meals on Wheels America", url: "https://www.mealsonwheelsamerica.org/" },
    { name: "No Kid Hungry", url: "https://www.nokidhungry.org/" },
    { name: "Action Against Hunger", url: "https://www.actionagainsthunger.org/" },
  ],
  GOAL_USD: 30000,
  // Live meals counter (on-chain). Set at launch from the coin's fee-sharing config.
  DONATION_PDAS: [],      // donate.gg donation addresses (one per charity), from the fee-sharing config
  VAULT: "",              // bonding-curve creator vault (fees waiting to be donated)
  AMM_VAULT_WSOL: "",     // PumpSwap creator vault WSOL account (after bonding)
  RPC: "https://solana-rpc.publicnode.com",
};
