/* =====================================================================
   MAIN.JS  -  makes the page work (fills in your content, countdown,
   music, photo viewer). You normally do NOT need to edit this file.
   Edit js/content.js for names, date, venue and photos instead.
   ===================================================================== */
(function () {
  var W = WEDDING;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Fill in text from content.js ---------- */
  $("coverGroom").textContent = W.groom;
  $("coverBride").textContent = W.bride;
  $("coverDate").textContent = W.dateText;
  $("wGroom").textContent = W.groom;
  $("wBride").textContent = W.bride;
  $("wMsg").textContent = W.message;
  $("wDate").textContent = W.dateText;
  $("wTime").textContent = W.timeText;
  $("wTime").hidden = !W.timeText;
  $("vName").textContent = W.venueName;
  $("vLine2").textContent = W.venueLine2;
  $("vLine3").textContent = W.venueLine3;
  $("vMap").href = W.mapLink;
  $("foot").textContent = W.footer;

  /* ---------- Name lists ---------- */
  function fillList(id, names) {
    var ul = $(id);
    names.forEach(function (n) {
      var li = document.createElement("li");
      li.textContent = n;
      ul.appendChild(li);
    });
  }
  fillList("groomParents", W.groomParents);
  fillList("brideParents", W.brideParents);
  fillList("sponsorsMale", W.sponsorsMale);
  fillList("sponsorsFemale", W.sponsorsFemale);
  fillList("guests", W.guests);

  /* ---------- Countdown ---------- */
  var c = W.countdown;
  var target = new Date(c.year, c.month - 1, c.day, c.hour, c.minute, 0);
  var cd = $("count");
  function tick() {
    var d = target - new Date();
    if (d <= 0) { cd.textContent = "Today is the day"; return; }
    var days = Math.floor(d / 864e5),
        hrs = Math.floor(d % 864e5 / 36e5),
        min = Math.floor(d % 36e5 / 6e4);
    cd.innerHTML = [[days, "days"], [hrs, "hours"], [min, "minutes"]].map(function (x) {
      return "<div><b>" + x[0] + "</b><span>" + x[1] + "</span></div>";
    }).join("");
  }
  tick();
  setInterval(tick, 30000);

  /* ---------- Entourage ---------- */
  var ent = $("entourage");
  W.entourage.forEach(function (g) {
    if (!g.names || !g.names.length) return;
    var d = document.createElement("div");
    var h = document.createElement("h3"); h.textContent = g.title;
    var ul = document.createElement("ul"); ul.className = "names-list";
    g.names.forEach(function (n) { var li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
    d.appendChild(h); d.appendChild(ul); ent.appendChild(d);
  });

  /* ---------- Schedule ---------- */
  var sch = $("schedule");
  W.schedule.forEach(function (e) {
    var li = document.createElement("li");
    var t = document.createElement("span"); t.className = "t"; t.textContent = e.time;
    var b = document.createElement("span"); b.className = "e";
    var s = document.createElement("strong"); s.textContent = e.title; b.appendChild(s);
    if (e.note) { var n = document.createElement("small"); n.textContent = e.note; b.appendChild(n); }
    li.appendChild(t); li.appendChild(b); sch.appendChild(li);
  });

  /* ---------- RSVP (saves to Supabase through its REST API) ---------- */
  var R = W.rsvp, form = $("rsvpForm"), statusEl = $("rStatus"), submitBtn = $("rSubmit");
  $("rsvpDeadline").textContent = R.deadline;
  $("rsvpDeadline").hidden = !R.deadline;
  var sel = $("rGuests");
  for (var g = 1; g <= R.maxGuests; g++) { var o = document.createElement("option"); o.value = g; o.textContent = g; sel.appendChild(o); }
  var radios = form.querySelectorAll('input[name="attending"]');
  function syncGuests() { $("guestsWrap").hidden = form.attending.value === "no"; }
  radios.forEach(function (r) { r.addEventListener("change", syncGuests); });
  syncGuests();

  function say(msg, ok) { statusEl.textContent = msg; statusEl.className = "form-status " + (ok ? "ok" : "err"); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("rName").value.trim();
    if (!name) { say("Please enter your name.", false); $("rName").focus(); return; }
    if ($("rHp").value) { say("Thank you!", true); return; }          // spam trap
    if (!R.supabaseUrl || !R.supabaseAnonKey) { say("RSVP is not open yet. Please check back soon.", false); return; }
    var attending = form.attending.value === "yes";
    var row = {
      name: name,
      attending: attending,
      guests: attending ? parseInt(sel.value, 10) : 0,
      message: $("rMsg").value.trim() || null
    };
    submitBtn.disabled = true; say("Sending...", true);
    var headers = {
      "Content-Type": "application/json",
      "apikey": R.supabaseAnonKey,
      "Prefer": "return=minimal"
    };
    // Old-style keys (start with "eyJ") also go in Authorization.
    // New "sb_publishable_..." keys must NOT be sent there.
    if (R.supabaseAnonKey.indexOf("eyJ") === 0) headers["Authorization"] = "Bearer " + R.supabaseAnonKey;
    fetch(R.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + R.table, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(row)
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      form.reset(); syncGuests();
      say(attending ? "Thank you, " + name + "! We can't wait to celebrate with you." : "Thank you for letting us know, " + name + ". You will be missed.", true);
    }).catch(function (err) {
      console.error("RSVP failed:", err);
      say("Sorry, your RSVP could not be sent. Please try again.", false);
      submitBtn.disabled = false;
    }).then(function () { setTimeout(function () { submitBtn.disabled = false; }, 4000); });
  });

  /* ---------- Gallery + photo viewer ---------- */
  var gal = $("gallery"), lb = $("lightbox"), lbImg = $("lbImg"), lbCap = $("lbCap");
  W.photos.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Open photo " + (i + 1));
    var img = document.createElement("img");
    img.src = "images/" + p.file;
    img.alt = p.caption || W.groom + " and " + W.bride + " photo " + (i + 1);
    img.loading = "lazy";
    b.appendChild(img);
    b.addEventListener("click", function () {
      lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = p.caption;
      lb.hidden = false;
      $("lbClose").focus();
    });
    gal.appendChild(b);
  });
  function closeLb() { lb.hidden = true; lbImg.src = ""; }
  $("lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });

  /* ---------- Music: starts automatically ----------
     Browsers only allow sound after the visitor taps or clicks something.
     So: we try to play the moment the page loads, and if the browser says no,
     the music starts on the visitor's very first tap/click/key press
     (the "Open" button on the cover counts). */
  var bgm = $("bgm"), musicBtn = $("musicBtn");
  var wantMusic = true;           // becomes false if the visitor pauses it themselves
  bgm.volume = 0.6;

  function setBtn(playing) {
    musicBtn.classList.toggle("muted", !playing);
    musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
  function startMusic() {
    if (!wantMusic || !bgm.paused) return;
    var p = bgm.play();
    if (p && p.then) p.then(function () { setBtn(true); removeUnlock(); }).catch(function () { setBtn(false); });
  }
  var unlockEvents = ["pointerdown", "touchend", "click", "keydown"];
  function removeUnlock() { unlockEvents.forEach(function (ev) { document.removeEventListener(ev, startMusic, true); }); }
  unlockEvents.forEach(function (ev) { document.addEventListener(ev, startMusic, true); });
  musicBtn.hidden = false;
  startMusic();                   // try right away (works on some browsers)

  $("openBtn").addEventListener("click", function () {
    $("cover").classList.add("gone");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    startMusic();
  });
  musicBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (bgm.paused) { wantMusic = true; bgm.play(); setBtn(true); }
    else { wantMusic = false; bgm.pause(); setBtn(false); }
  });
  // pause when the tab/phone screen is hidden, resume when back
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) bgm.pause(); else if (wantMusic) startMusic();
  });
})();
