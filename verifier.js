(function(){
  "use strict";

  const tools = document.querySelector(".bundle-tools");
  if (!tools || typeof window.evaluate !== "function" || typeof window.pickSymbol !== "function") return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "math-check-btn";
  btn.className = "tool-btn";
  btn.textContent = "Math check";
  btn.setAttribute("aria-haspopup", "dialog");
  tools.append(btn);

  const dialog = document.createElement("dialog");
  dialog.className = "house-dialog";
  dialog.id = "verify-dialog";
  dialog.setAttribute("aria-labelledby", "verify-dialog-title");
  dialog.innerHTML =
    '<div class="house-dialog-inner">' +
      '<div class="house-dialog-head">' +
        '<h2 id="verify-dialog-title">Math check</h2>' +
        '<button type="button" class="house-close" id="verify-close" aria-label="Close math check">×</button>' +
      '</div>' +
      '<div class="house-dialog-body">' +
        '<p class="verify-note">Runs the untouched Lucky Slots payout logic: the four tested payout cases, then a fresh 200,000-spin return-to-player sample using the same crypto picker and paytable.</p>' +
        '<div class="verify-wrap">' +
          '<button type="button" class="verify-run" id="verify-run">Run check</button>' +
          '<div class="verify-grid" id="verify-grid"></div>' +
          '<div class="verify-result" id="verify-result">No check run yet.</div>' +
          '<p class="verify-note" id="verify-note"></p>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.append(dialog);

  const grid = dialog.querySelector("#verify-grid");
  const result = dialog.querySelector("#verify-result");
  const note = dialog.querySelector("#verify-note");

  function row(label, value, pass){
    const div = document.createElement("div");
    div.className = "verify-row";
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("span");
    right.className = pass ? "verify-pass" : "verify-fail";
    right.textContent = pass ? "PASS · " + value : "FAIL · " + value;
    div.append(left, right);
    return div;
  }

  function runCheck(){
    const symbol = (s, pay) => ({s, pay, weight:0});
    const cases = [
      {label: "Three 7s · bet 25 · expected 6,250", result: [symbol("7️⃣", 250), symbol("7️⃣", 250), symbol("7️⃣", 250)], bet: 25, expected: 6250},
      {label: "Cherry pair · bet 25 · expected 25", result: [symbol("🍒", 8), symbol("🍒", 8), symbol("🍋", 15)], bet: 25, expected: 25},
      {label: "Dead spin · bet 25 · expected 0", result: [symbol("🍋", 15), symbol("🍒", 8), symbol("🍒", 8)], bet: 25, expected: 0},
      {label: "Three cherries · bet 5 · expected 40", result: [symbol("🍒", 8), symbol("🍒", 8), symbol("🍒", 8)], bet: 5, expected: 40},
    ];

    grid.replaceChildren();
    note.textContent = "";
    let allPass = true;
    for (const item of cases){
      const got = window.evaluate(item.result, item.bet);
      const pass = got === item.expected;
      if (!pass) allPass = false;
      grid.append(row(item.label, String(got), pass));
    }

    result.textContent = "Running 200,000 simulated spins…";
    const spins = 200000;
    let paid = 0;
    for (let i = 0; i < spins; i++){
      paid += window.evaluate([window.pickSymbol(), window.pickSymbol(), window.pickSymbol()], 1);
    }
    const rtp = paid / spins * 100;
    result.textContent = "200,000-spin sample RTP: " + rtp.toFixed(2) + "% · payout cases " + (allPass ? "all pass." : "have a failure.");
    note.textContent = "The untouched source math has a theoretical return of about 97.00%. The Captain's recorded 200,000-spin sample was 98.63%; random samples move around the theoretical figure. No weights, paytable values, or payout rules are changed by this check.";
  }

  function openDialog(){
    if (typeof dialog.showModal === "function"){
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    runCheck();
  }

  function closeDialog(){
    if (typeof dialog.close === "function"){
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  btn.addEventListener("click", openDialog);
  dialog.querySelector("#verify-close").addEventListener("click", closeDialog);
  dialog.querySelector("#verify-run").addEventListener("click", runCheck);
  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeDialog();
  });
})();
