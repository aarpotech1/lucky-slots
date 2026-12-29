(function(){
  "use strict";

  const diagSection = document.querySelector("#diagnostic-section");
  if (!diagSection) return;

  function detectGame(){
    if (typeof evaluateGrid === "function" && typeof PAYLINES !== "undefined" && typeof CONFIG !== "undefined") return "line";
    if (typeof evaluate === "function" && typeof CHERRY_PAIR_PAY !== "undefined") return "lucky";
    return null;
  }

  const gameType = detectGame();
  if (!gameType) return;

  const runBtn = document.createElement("button");
  runBtn.type = "button";
  runBtn.id = "full-test-btn";
  runBtn.className = "verify-run";
  runBtn.textContent = "Run full test";
  runBtn.style.marginBottom = "8px";
  diagSection.insertBefore(runBtn, diagSection.querySelector(".cookie-dialog-actions"));

  const dialog = document.createElement("dialog");
  dialog.className = "house-dialog";
  dialog.id = "full-test-dialog";
  dialog.setAttribute("aria-labelledby", "full-test-title");
  dialog.innerHTML =
    '<div class="house-dialog-inner">' +
      '<div class="house-dialog-head">' +
        '<h2 id="full-test-title">Full test</h2>' +
        '<button type="button" class="house-close" id="full-test-close" aria-label="Close full test">×</button>' +
      '</div>' +
      '<div class="house-dialog-body">' +
        '<p class="verify-note" id="full-test-intro">Runs this page\'s live paytable, weights, random picker and evaluator, checks the payout cases, exact return, win/loss balance, random fairness, storage, sound API and interface.</p>' +
        '<div class="verify-result" id="full-test-summary">Ready to run.</div>' +
        '<div class="verify-wrap">' +
          '<button type="button" class="verify-run" id="full-test-run">Run full test</button>' +
          '<div class="verify-grid" id="full-test-grid"></div>' +
          '<p class="verify-note" id="full-test-note"></p>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.append(dialog);

  const grid = dialog.querySelector("#full-test-grid");
  const summary = dialog.querySelector("#full-test-summary");
  const note = dialog.querySelector("#full-test-note");

  function addRow(label, pass, value){
    const div = document.createElement("div");
    div.className = "verify-row";
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("span");
    right.className = pass ? "verify-pass" : "verify-fail";
    right.textContent = (pass ? "PASS" : "FAIL") + (value ? " · " + value : "");
    div.append(left, right);
    grid.append(div);
  }

  function comb(n, k){
    if (k < 0 || k > n) return 0;
    k = Math.min(k, n - k);
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return r;
  }

  function binomialAtLeast(n, p, need){
    let total = 0;
    for (let k = need; k <= n; k++) total += comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    return total;
  }

  function checkShared(){
    const betLadder = typeof BETS !== "undefined" && BETS.length === 4 && BETS[0] === 1 && BETS[1] === 5 && BETS[2] === 10 && BETS[3] === 25;
    addRow("Bet ladder is 1 / 5 / 10 / 25", betLadder, betLadder ? "ok" : "unexpected");
    const weightTotal = SYMBOLS.reduce((a, x) => a + x.weight, 0);
    addRow("Symbol weights total 100", TOTAL_WEIGHT === 100 && weightTotal === 100, String(weightTotal));

    const randOk = typeof secureRandom === "function" && (() => {
      for (let i = 0; i < 5000; i++){
        const r = secureRandom();
        if (!(r >= 0 && r < 1)) return false;
      }
      return true;
    })();
    addRow("Crypto picker stays inside [0, 1)", randOk, randOk ? "5,000 draws" : "out of range");

    const draws = 50000;
    const counts = new Map(SYMBOLS.map(s => [s.s, 0]));
    for (let i = 0; i < draws; i++){
      const s = pickSymbol();
      counts.set(s.s, (counts.get(s.s) || 0) + 1);
    }
    let chi = 0;
    for (const s of SYMBOLS){
      const expected = draws * s.weight / TOTAL_WEIGHT;
      const observed = counts.get(s.s) || 0;
      chi += (observed - expected) * (observed - expected) / expected;
    }
    const df = SYMBOLS.length - 1;
    const chiLimit = df + 6 * Math.sqrt(2 * df) + 12;
    addRow("Symbol picker matches its weights", chi < chiLimit, "chi-square " + chi.toFixed(2) + " / limit " + chiLimit.toFixed(1));

    let storageOk = false;
    try {
      const probe = "__lucky_slots_diag__";
      localStorage.setItem(probe, "ok");
      storageOk = localStorage.getItem(probe) === "ok";
      localStorage.removeItem(probe);
    } catch (err) {}
    addRow("Local storage round-trip", storageOk, storageOk ? "available" : "unavailable");

    let stateOk = false;
    let stateValue = "none yet";
    if (typeof STORAGE_KEY !== "undefined"){
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) stateOk = true;
        else {
          const parsed = JSON.parse(raw);
          stateOk = parsed && Number.isFinite(parsed.credits) && Number.isInteger(parsed.betIdx);
          stateValue = raw;
        }
      } catch (err) { stateOk = false; }
    }
    addRow("Saved state schema", stateOk, stateValue);

    const snd = (() => { try { return typeof sound !== "undefined" ? sound : null; } catch (err) { return null; } })();
    const soundOk = !!(snd && typeof snd.setEnabled === "function" && typeof snd.isEnabled === "function" && typeof snd.isEnabled() === "boolean");
    addRow("Master sound API", soundOk, soundOk ? (snd.isEnabled() ? "ON" : "OFF") : "missing");

    const betButtons = document.querySelectorAll(".bet-btn").length;
    const hasCore = !!document.getElementById("credits") && !!document.getElementById("bet") && !!document.getElementById("spin") && !!document.getElementById("msg");
    addRow("Core controls exist", hasCore && betButtons === BETS.length, betButtons + " bet buttons");

    if (gameType === "line"){
      const columns = document.querySelectorAll(".line-reel").length;
      addRow("Reel columns match config", columns === CONFIG.reels, columns + " of " + CONFIG.reels);
    } else {
      const reels = document.querySelectorAll(".reel").length;
      addRow("Reel count is 3", reels === 3, reels + " reels");
    }
  }

  function runLucky(){
    const at = (s) => SYMBOLS.find(x => x.s === s);
    const seven = at("7️⃣"), cherry = at("🍒"), lemon = at("🍋");
    const cases = [
      ["Three 7s · bet 25 = 6,250", [seven, seven, seven], 25, 6250],
      ["Cherry pair · bet 25 = 25", [cherry, cherry, lemon], 25, 25],
      ["Dead spin · bet 25 = 0", [lemon, cherry, cherry], 25, 0],
      ["Three cherries · bet 5 = 40", [cherry, cherry, cherry], 5, 40],
    ];
    for (const [label, result, bet, expected] of cases){
      const got = evaluate(result, bet);
      addRow("Payout: " + label, got === expected, String(got));
    }

    let exactRtp = 0, exactWin = 0;
    for (const s of SYMBOLS){
      const p = s.weight / TOTAL_WEIGHT;
      exactRtp += p * p * p * s.pay;
      exactWin += p * p * p;
    }
    const pc = cherry.weight / TOTAL_WEIGHT;
    const pairProb = pc * pc * (1 - pc);
    exactRtp += pairProb * CHERRY_PAIR_PAY;
    exactWin += pairProb;
    addRow("Exact return is 97.00%", Math.abs(exactRtp * 100 - 97.0035) < 0.01, (exactRtp * 100).toFixed(4) + "%");
    addRow("Exact win rate", exactWin > 0.10 && exactWin < 0.14, (exactWin * 100).toFixed(2) + "% win / " + ((1 - exactWin) * 100).toFixed(2) + "% loss");

    const spins = 50000;
    let paid = 0, wins = 0;
    for (let i = 0; i < spins; i++){
      const w = evaluate([pickSymbol(), pickSymbol(), pickSymbol()], 1);
      paid += w;
      if (w > 0) wins++;
    }
    const winRate = wins / spins * 100;
    addRow("Sampled win / loss split", winRate > 10 && winRate < 14, winRate.toFixed(2) + "% win / " + (100 - winRate).toFixed(2) + "% loss");
    addRow("Sample RTP is stable", paid / spins * 100 > 90 && paid / spins * 100 < 104, (paid / spins * 100).toFixed(2) + "% over " + spins.toLocaleString("en-US") + " spins");

    note.textContent = "Lucky Slots keeps the Captain's original weights, paytable, cherry-pair rule and crypto picker. Exact return is computed from the paytable; the 50,000-spin sample is a live sanity check and moves with luck.";
  }

  function blankGrid(filler){
    return Array.from({length: CONFIG.reels}, () => [filler, filler, filler]);
  }

  function runLine(){
    const blank = {s: "__blank__", pay: null};
    const paying = SYMBOLS.find(s => s.pay);
    const scatter = SYMBOLS.find(s => s.s === CONFIG.scatter.s);
    const line = PAYLINES[0];
    const bet = 5;

    const three = blankGrid(blank);
    for (let i = 0; i < 3; i++) three[i][line[i]] = paying;
    const out3 = evaluateGrid(three, bet);
    addRow("Payout: three of a kind on a line", out3.lineWin === paying.pay[0] * bet && out3.winners.size >= 3, String(out3.lineWin));

    const four = blankGrid(blank);
    for (let i = 0; i < 4; i++) four[i][line[i]] = paying;
    const out4 = evaluateGrid(four, bet);
    addRow("Payout: four of a kind on a line", out4.lineWin === paying.pay[1] * bet, String(out4.lineWin));

    const five = blankGrid(blank);
    for (let i = 0; i < 5; i++) five[i][line[i]] = paying;
    const out5 = evaluateGrid(five, bet);
    addRow("Payout: five or more on a line", out5.lineWin === paying.pay[2] * bet, String(out5.lineWin));

    const dead = blankGrid(blank);
    const outDead = evaluateGrid(dead, bet);
    addRow("Dead spin pays zero", outDead.lineWin === 0 && !outDead.jackpotWon && outDead.winners.size === 0, "0");

    const jack = blankGrid(blank);
    let placed = 0;
    for (let c = 0; c < CONFIG.reels && placed < CONFIG.scatter.count; c++){
      for (let r = 0; r < 3 && placed < CONFIG.scatter.count; r++){
        jack[c][r] = scatter;
        placed++;
      }
    }
    const outJack = evaluateGrid(jack, bet);
    addRow("Progressive trigger fires at " + CONFIG.scatter.count + " scatters", outJack.jackpotWon === true, "fired");

    const short = blankGrid(blank);
    let placedShort = 0;
    for (let c = 0; c < CONFIG.reels && placedShort < CONFIG.scatter.count - 1; c++){
      for (let r = 0; r < 3 && placedShort < CONFIG.scatter.count - 1; r++){
        short[c][r] = scatter;
        placedShort++;
      }
    }
    const outShort = evaluateGrid(short, bet);
    addRow("Progressive does not fire one scatter short", outShort.jackpotWon === false, "held");

    let lineRtp = 0;
    for (const s of SYMBOLS){
      if (!s.pay) continue;
      const p = s.weight / TOTAL_WEIGHT;
      lineRtp += PAYLINES.length * (Math.pow(p, 3) * (1 - p) * s.pay[0] + Math.pow(p, 4) * (1 - p) * s.pay[1] + Math.pow(p, 5) * s.pay[2]);
    }
    const pScatter = scatter.weight / TOTAL_WEIGHT;
    const pJackpot = binomialAtLeast(CONFIG.reels * 3, pScatter, CONFIG.scatter.count);
    const jackpotRtp = pJackpot * CONFIG.jackpotSeed + CONFIG.jackpotRate;
    const exactRtp = lineRtp + jackpotRtp;
    addRow("Exact line return", lineRtp > 0.60 && lineRtp < 0.95, (lineRtp * 100).toFixed(2) + "%");
    addRow("Exact jackpot return", jackpotRtp > 0.03 && jackpotRtp < 0.20, (jackpotRtp * 100).toFixed(2) + "% · 1 in " + Math.round(1 / pJackpot).toLocaleString("en-US"));
    addRow("Exact total return is balanced", exactRtp > 0.93 && exactRtp < 0.98, (exactRtp * 100).toFixed(2) + "%");
    addRow("Progressive does not rain", pJackpot < 1 / 50000, "1 in " + Math.round(1 / pJackpot).toLocaleString("en-US") + " spins");

    const spins = 40000;
    let wins = 0, pot = CONFIG.jackpotSeed, paid = 0;
    for (let i = 0; i < spins; i++){
      pot += CONFIG.jackpotRate;
      const g = Array.from({length: CONFIG.reels}, () => [pickSymbol(), pickSymbol(), pickSymbol()]);
      const out = evaluateGrid(g, 1);
      let w = out.lineWin;
      if (out.jackpotWon){ w += Math.floor(pot); pot = CONFIG.jackpotSeed; }
      if (w > 0) wins++;
      paid += w;
    }
    const winRate = wins / spins * 100;
    const winLow = gameType === "line" && CONFIG.reels === 5 ? 18 : 24;
    const winHigh = gameType === "line" && CONFIG.reels === 5 ? 27 : 33;
    addRow("Sampled win / loss split", winRate > winLow && winRate < winHigh, winRate.toFixed(2) + "% win / " + (100 - winRate).toFixed(2) + "% loss");
    addRow("Sample RTP is in range", paid / spins * 100 > 75 && paid / spins * 100 < 115, (paid / spins * 100).toFixed(2) + "% over " + spins.toLocaleString("en-US") + " spins");

    note.textContent = "Exact line return and exact jackpot return are computed from the live paytable, weights and payline count. The sample run checks the live evaluator and win/loss split; jackpots are rare, so a short sample's RTP can swing hard even when the exact return is balanced.";
  }

  function runTests(){
    grid.replaceChildren();
    summary.textContent = "Running full test…";
    note.textContent = "";
    let passed = 0, failed = 0;
    const originalAddRow = addRow;
    const counterAddRow = (label, pass, value) => {
      if (pass) passed++; else failed++;
      originalAddRow(label, pass, value);
    };
    addRow = counterAddRow;
    try {
      checkShared();
      if (gameType === "lucky") runLucky(); else runLine();
    } catch (err) {
      addRow("Test harness completed without throwing", false, err && err.message ? err.message : String(err));
    }
    addRow = originalAddRow;
    const total = passed + failed;
    summary.textContent = (failed === 0 ? "PASS" : "FAIL") + " · " + passed + " of " + total + " checks passed" + (failed ? " · " + failed + " failed" : "");
    summary.style.color = failed === 0 ? "#a9e76a" : "#ff8c95";
    dialog.dataset.passed = String(passed);
    dialog.dataset.failed = String(failed);
  }

  function openTest(){
    if (window.LuckyHouse && typeof window.LuckyHouse.close === "function") window.LuckyHouse.close();
    if (typeof dialog.showModal === "function"){
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    summary.textContent = "Running full test…";
    summary.style.color = "";
    grid.replaceChildren();
    setTimeout(runTests, 40);
  }

  function closeTest(){
    if (typeof dialog.close === "function"){
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  runBtn.addEventListener("click", openTest);
  dialog.querySelector("#full-test-close").addEventListener("click", closeTest);
  dialog.querySelector("#full-test-run").addEventListener("click", () => {
    summary.textContent = "Running full test…";
    summary.style.color = "";
    grid.replaceChildren();
    setTimeout(runTests, 40);
  });
  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeTest();
  });
})();
