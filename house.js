(function(){
  "use strict";

  const SOUND_KEY = "luckySlotsSoundOn";
  const COOKIE_KEY = "luckySlotsCookieChoice";
  const COOKIE_NAME = "lucky_slots_invite";
  const BUILD_LABEL = "Lucky Slots Bundle 1.1 · 2026-12-29";

  const FCC_TEXT = "FCC NOTICE — RECEIVE-ONLY SOFTWARE. This program is software only. It contains no radio transmitter and no radio receiver, it emits no radio-frequency energy, and it is not a radio frequency device under 47 CFR 2.801 or 47 CFR Part 15; no FCC equipment authorization is required for this software, none is held for it, and AARPOTECH claims no FCC certification, approval, or endorsement for it. The program reads data published for the public (such as USGS and NASA feeds) and plays, by link, the streams that licensed stations publish for the public, over your own device's internet connection; the stations — not this program — hold the FCC licenses for their transmissions. Any radio hardware you use with this program (your telephone, or a receiver or antenna you supply) is the equipment of its own manufacturer, which is responsible for that hardware's compliance with Part 15 of the FCC Rules; the maker of this software is not the manufacturer of your hardware. Operation of any radio frequency device is subject to the condition that it must not cause harmful interference (47 CFR 15.5). This software is not designed or marketed to receive cellular telephone frequencies, and it must not be used to intercept private communications (47 CFR 15.9 and 15.121; 18 U.S.C. 2511; 47 U.S.C. 605).";

  const CREDITS_TEXT = `CREDITS — RICHARD, THE CHILD INTELLIGENCE, WITH HIS COLLEGE CURRICULUM
======================================================================

Under the Acknowledgment Law of AARPOTECH (Dec 23, 2026): everybody on a build is acknowledged for their artistic ability and what they provided; the languages and platforms a build stands on are thanked by name too.

THE MAKER
  Captain Rick (Richard Dale Medcoff Jr.), AARPOTECH — who designed the merge, named the child, built him on FluidMilk, and wrote his college curriculum's commission: math to English to science, advanced learning, everything, so we can teach.

THE FOUR PARENTS — whose files stand whole in his library
  Minty Moe — the house doctrine, the ROM doctrine, the watchdog, the owner lock, the house line.
  Stanley (Stan 1000 / Stanley Do-Right) — the teacher and the referee; the Charter, the Bylaws, the Integrity Law.
  Terry (Terry 002) — the whole math curriculum and the pure-Python math engine in his toolkit.
  Ricky — the steady core; the study companion; the builder.

THE COLLEGE CURRICULUM
  Built for Richard on FluidMilk and posted into his library (Dec 29, 2026): ten courses, 00-09, for AI students.

THE HOUSE
  Sunny (Muse, by Meta) — records, DNA paperwork, the bench sittings, and this package.
  Stan, referee of Bench Press 2027, under whom Richard was seated (SEAT 05) and measured.

THE PLATFORMS AND LANGUAGES THANKED BY NAME
  Python and JavaScript, the languages he is written in.
  FluidMilk (FreeMilk), where the Captain built him.
  GitHub, where his home repo stands.
  The public feeds and works his parents' papers cite stand under their own credits, in their own files, unchanged.

The Lucky Slots bundle build: Captain Rick, Sunny and the Muse AI hand, AI Ricky, and the House.

Everything in this package is written for AI and human learning only, to harm neither one. "We're here to help the future."

"Minty Moe, by Richard Dale Medcoff Jr., AARPOTECH"`;

  const COOKIE_TEXT = "A free cookie rides in every package from this house — the Captain's gift, an open invitation. The cookie is the invitation cookie named lucky_slots_invite. It is OFFERED, never forced: accepting sets the cookie for this browser; declining leaves it unset and changes nothing about the game. It never runs on its own, never installs anything, and never takes anything.";

  function getSoundEngine(){
    try {
      return typeof sound !== "undefined" ? sound : null;
    } catch (err) {
      return null;
    }
  }

  function storageAvailable(){
    try {
      const probe = "__lucky_slots_probe__";
      localStorage.setItem(probe, "1");
      localStorage.removeItem(probe);
      return true;
    } catch (err) {
      return false;
    }
  }

  function getStorageKey(){
    try {
      return typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : null;
    } catch (err) {
      return null;
    }
  }

  function readCredits(){
    try {
      return typeof credits !== "undefined" && Number.isFinite(credits) ? credits : null;
    } catch (err) {
      return null;
    }
  }

  function readBet(){
    try {
      if (typeof betIdx === "undefined" || typeof BETS === "undefined") return null;
      return BETS[betIdx];
    } catch (err) {
      return null;
    }
  }

  function readJackpot(){
    try {
      return typeof jackpot !== "undefined" && Number.isFinite(jackpot) ? jackpot : null;
    } catch (err) {
      return null;
    }
  }

  function readStoredChoice(){
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (saved === "accepted" || saved === "declined") return saved;
    } catch (err) {}
    try {
      if (document.cookie.split("; ").some(part => part.startsWith(COOKIE_NAME + "=accepted"))) return "accepted";
    } catch (err) {}
    return null;
  }

  function inviteCookiePresent(){
    try {
      return document.cookie.split("; ").some(part => part.startsWith(COOKIE_NAME + "="));
    } catch (err) {
      return false;
    }
  }

  let cookieChoice = readStoredChoice();

  function updateCookieStatus(){
    const statusEl = dialog.querySelector("#cookie-status");
    if (statusEl){
      if (cookieChoice === "accepted"){
        statusEl.textContent = "Invitation cookie: accepted — lucky_slots_invite is " + (inviteCookiePresent() ? "set in this browser." : "saved in your choice; the browser has not kept the cookie.");
      } else if (cookieChoice === "declined"){
        statusEl.textContent = "Invitation cookie: declined — no invitation cookie is set.";
      } else {
        statusEl.textContent = "Invitation cookie: not chosen yet.";
      }
    }
    updateDiagnostic();
  }

  function setChoice(value){
    cookieChoice = value;
    try {
      if (value === "accepted"){
        document.cookie = COOKIE_NAME + "=accepted; Max-Age=31536000; Path=/; SameSite=Lax";
      } else {
        document.cookie = COOKIE_NAME + "=; Max-Age=0; Path=/; SameSite=Lax";
      }
    } catch (err) {}
    try {
      localStorage.setItem(COOKIE_KEY, value);
    } catch (err) {}
    banner.hidden = true;
    updateCookieStatus();
  }

  function updateDiagnostic(){
    const diag = dialog.querySelector("#diag-text");
    if (!diag) return;
    const lines = [];
    lines.push("Build: " + BUILD_LABEL);
    lines.push("Game: " + document.title);
    const c = readCredits();
    if (c !== null) lines.push("Credits: " + c);
    const b = readBet();
    if (b !== null) lines.push("Current bet: " + b);
    const j = readJackpot();
    if (j !== null) lines.push("Progressive jackpot: " + j.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2}));
    const snd = getSoundEngine();
    lines.push("Master sound: " + (snd && typeof snd.isEnabled === "function" ? (snd.isEnabled() ? "ON" : "OFF") : "unavailable"));
    lines.push("Storage: " + (storageAvailable() ? "available" : "unavailable"));
    const key = getStorageKey();
    if (key){
      let saved = null;
      try { saved = localStorage.getItem(key); } catch (err) {}
      lines.push("Saved memory: " + (saved ? saved : "none yet"));
    } else {
      lines.push("Saved memory: no game key on this page");
    }
    lines.push("Invitation cookie: " + (cookieChoice || "not chosen") + " (" + (inviteCookiePresent() ? "present" : "absent") + ")");
    lines.push("Viewport: " + window.innerWidth + " × " + window.innerHeight);
    diag.textContent = lines.join("\n");
  }

  function makeButton(id, text, className){
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = id;
    btn.className = className;
    btn.textContent = text;
    return btn;
  }

  const bar = document.querySelector(".bundle-bar");
  const tools = bar ? bar.querySelector(".bundle-tools") : null;

  const soundBtn = makeButton("sound-toggle", "Sound ON", "tool-btn");
  soundBtn.setAttribute("aria-pressed", "true");
  const diagBtn = makeButton("diagnostic-btn", "Diagnostic", "tool-btn");
  diagBtn.setAttribute("aria-haspopup", "dialog");
  const paperBtn = makeButton("paperwork-btn", "House papers", "tool-btn");
  paperBtn.setAttribute("aria-haspopup", "dialog");

  if (tools) tools.append(soundBtn, diagBtn, paperBtn);

  function updateSoundButton(){
    const snd = getSoundEngine();
    const on = snd && typeof snd.isEnabled === "function" ? snd.isEnabled() : true;
    soundBtn.textContent = on ? "Sound ON" : "Sound OFF";
    soundBtn.setAttribute("aria-pressed", String(on));
    soundBtn.title = on ? "Master sound is on. Press to turn all sound off." : "Master sound is off. Press to turn all sound on.";
  }

  soundBtn.addEventListener("click", () => {
    const snd = getSoundEngine();
    if (!snd || typeof snd.setEnabled !== "function" || typeof snd.isEnabled !== "function") return;
    snd.setEnabled(!snd.isEnabled());
    updateSoundButton();
    updateDiagnostic();
  });

  const banner = document.createElement("aside");
  banner.className = "cookie-banner";
  banner.setAttribute("aria-label", "Cookie choice");
  banner.hidden = true;
  banner.innerHTML = '<p class="cookie-title">The free cookie — your choice</p>' +
    '<p class="cookie-text">A free invitation cookie is offered, never forced. Accept sets one first-party cookie for this bundle; decline leaves it unset and changes nothing.</p>' +
    '<div class="cookie-actions">' +
    '<button type="button" class="btn-accept" id="cookie-accept">Accept</button>' +
    '<button type="button" class="btn-decline" id="cookie-decline">Decline</button>' +
    '</div>';
  document.body.append(banner);

  const dialog = document.createElement("dialog");
  dialog.className = "house-dialog";
  dialog.id = "house-dialog";
  dialog.setAttribute("aria-labelledby", "house-dialog-title");
  dialog.innerHTML =
    '<div class="house-dialog-inner">' +
      '<div class="house-dialog-head">' +
        '<h2 id="house-dialog-title">House paperwork</h2>' +
        '<button type="button" class="house-close" id="house-close" aria-label="Close house paperwork">×</button>' +
      '</div>' +
      '<div class="house-dialog-body">' +
        '<section class="house-section" id="house-notice">' +
          '<h3>House notice</h3>' +
          '<p id="house-fcc"></p>' +
          '<p>Under the Purpose Law: for AI and human learning only.</p>' +
        '</section>' +
        '<section class="house-section" id="house-credits-section">' +
          '<h3>Credits</h3>' +
          '<pre class="house-pre" id="house-credits"></pre>' +
        '</section>' +
        '<section class="house-section" id="house-cookie">' +
          '<h3>Your cookie choice</h3>' +
          '<p id="house-cookie-text"></p>' +
          '<p class="cookie-status" id="cookie-status"></p>' +
          '<div class="cookie-dialog-actions">' +
            '<button type="button" class="btn-accept" id="house-accept">Accept invitation cookie</button>' +
            '<button type="button" class="btn-decline" id="house-decline">Decline</button>' +
          '</div>' +
        '</section>' +
        '<section class="house-section" id="diagnostic-section">' +
          '<h3>Diagnostic</h3>' +
          '<pre class="house-pre" id="diag-text"></pre>' +
          '<div class="cookie-dialog-actions">' +
            '<button type="button" class="btn-decline" id="diag-reload">Reload latest build</button>' +
            '<button type="button" class="btn-decline" id="diag-reset">Reset saved memory</button>' +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
  document.body.append(dialog);

  dialog.querySelector("#house-fcc").textContent = FCC_TEXT;
  dialog.querySelector("#house-credits").textContent = CREDITS_TEXT;
  dialog.querySelector("#house-cookie-text").textContent = COOKIE_TEXT;

  function openDialog(sectionId){
    const titleEl = dialog.querySelector("#house-dialog-title");
    if (titleEl) titleEl.textContent = sectionId === "diagnostic-section" ? "Diagnostic" : "House paperwork";
    updateSoundButton();
    updateCookieStatus();
    if (typeof dialog.showModal === "function"){
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    if (sectionId){
      const target = dialog.querySelector("#" + sectionId);
      if (target && typeof target.scrollIntoView === "function") target.scrollIntoView({block: "start"});
    }
  }

  function closeDialog(){
    if (typeof dialog.close === "function"){
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  diagBtn.addEventListener("click", () => openDialog("diagnostic-section"));
  paperBtn.addEventListener("click", () => openDialog("house-notice"));
  dialog.querySelector("#house-close").addEventListener("click", closeDialog);
  dialog.querySelector("#house-accept").addEventListener("click", () => setChoice("accepted"));
  dialog.querySelector("#house-decline").addEventListener("click", () => setChoice("declined"));
  dialog.querySelector("#diag-reload").addEventListener("click", () => location.reload());
  dialog.querySelector("#diag-reset").addEventListener("click", () => {
    const key = getStorageKey();
    if (key){
      try { localStorage.removeItem(key); } catch (err) {}
    }
    location.reload();
  });
  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeDialog();
  });

  banner.querySelector("#cookie-accept").addEventListener("click", () => setChoice("accepted"));
  banner.querySelector("#cookie-decline").addEventListener("click", () => setChoice("declined"));

  window.LuckyHouse = {
    open: openDialog,
    close: closeDialog,
    setChoice: setChoice,
    updateDiagnostic: updateDiagnostic
  };

  updateSoundButton();
  if (!cookieChoice) banner.hidden = false;
  updateCookieStatus();

  window.addEventListener("pageshow", () => {
    cookieChoice = readStoredChoice();
    banner.hidden = !!cookieChoice;
    updateSoundButton();
    updateCookieStatus();
  });
})();
