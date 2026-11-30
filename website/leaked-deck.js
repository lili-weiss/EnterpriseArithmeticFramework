/**
 * EnterpriseCorp (enterprisecorp.org) - Leaked Sales Battlecard Shredder Panic & Yacht Commission Simulator
 * 100% client-side satire; zero network calls.
 */

(function initLeakedDeck() {
  const shared = window.EAF_SHARED;
  if (!shared) return;

  const { eurFormatter, intFormatter, syncRangeSliderCssVars } = shared;

  // 1. Panic Shredder Button -> Throws Paywall Exception!
  const shredBtn = document.getElementById("panic-shred-btn");
  const shredBox = document.getElementById("shred-exception-box");

  if (shredBtn && shredBox) {
    shredBtn.addEventListener("click", () => {
      shredBox.hidden = false;
      shredBtn.textContent = "❌ Shred Failed (Upgrade Required!)";
    });
  }

  // 2. Account Executive Monaco Yacht Commission Slider
  const devsSlider = document.getElementById("rep-devs-slider");
  const loopsSlider = document.getElementById("rep-loops-slider");

  if (!devsSlider || !loopsSlider) return;

  function recalcCommission() {
    const devs = Number(devsSlider.value);
    const loopsPerDev = Number(loopsSlider.value);

    const devsText = `${intFormatter.format(devs)} devs`;
    document.getElementById("rep-devs-output").textContent = devsText;
    syncRangeSliderCssVars(devsSlider, devsText);

    const loopsText = `${intFormatter.format(loopsPerDev)} ops / dev`;
    document.getElementById("rep-loops-output").textContent = loopsText;
    syncRangeSliderCssVars(loopsSlider, loopsText);

    const totalShadowOps = devs * loopsPerDev;
    const shadowThreat = totalShadowOps * 58470.0;

    const basePods = Math.max(1, Math.ceil(devs / 30));
    const annualCelestialAcv = basePods * 19829618.48 * 12;
    const repCommission = annualCelestialAcv * 0.14 * 3.5;

    document.getElementById("rep-shadow-threat").textContent = eurFormatter.format(shadowThreat);
    document.getElementById("rep-recommended-acv").textContent = eurFormatter.format(annualCelestialAcv);
    document.getElementById("rep-commission-payout").textContent = eurFormatter.format(repCommission);

    let yachtLabel = "42m Gold-Plated Daycruiser";
    if (repCommission >= 500_000_000) {
      yachtLabel = "160m Orbital-Ready Megayacht + Private L2 Telemetry Dish";
    } else if (repCommission >= 150_000_000) {
      yachtLabel = "88m Twin-Helipad Superyacht + Salt-Mine Mini-Sub";
    }
    document.getElementById("rep-yacht-tier").textContent = yachtLabel;
  }

  devsSlider.addEventListener("input", recalcCommission);
  loopsSlider.addEventListener("input", recalcCommission);
  recalcCommission();
})();
