/* =====================================================================
   MAIN.JS  -  makes the page work (fills in your content, slides,
   sliders, countdown, music, RSVP). You normally do NOT need to edit
   this file. Edit js/content.js for names, dates, lists and photos.
   ===================================================================== */
(function () {
  var W = WEDDING;
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Guest name from a personal link, e.g. index.html?guest=Maria%20Santos */
  var guest = "";
  try { guest = (new URLSearchParams(window.location.search).get("guest") || "").trim().slice(0, 80); } catch (e) {}

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function fillList(id, names) {
    var ul = $(id);
    names.forEach(function (n) { ul.appendChild(el("li", "", n)); });
  }

  /* ---------- Cover, welcome, venue, footer ---------- */
  $("coverGroom").textContent = W.groom;
  $("coverBride").textContent = W.bride;
  $("coverDate").textContent = W.dateText;
  if (guest) { $("coverGuest").textContent = "Dear " + guest + ","; $("coverGuest").hidden = false; }
  $("wGroom").textContent = W.groom;
  $("wBride").textContent = W.bride;
  $("wMsg").textContent = W.message;
  $("wDate").textContent = W.dateText;
  $("wTime").textContent = W.timeText;
  $("wTime").hidden = !W.timeText;
  if (W.officiant) {
    $("offLabel").textContent = W.officiantLabel || "";
    $("offName").textContent = W.officiant;
    $("officiant").hidden = false;
  }
  $("pOffLabel").textContent = W.officiantLabel || "Officiating Minister";
  $("pOffName").textContent = W.officiant || "";
  $("vName").textContent = W.venueName;
  $("vLine2").textContent = W.venueLine2;
  $("vLine3").textContent = W.venueLine3;
  $("vMap").href = W.mapLink;
  if (W.mapEmbed) { $("vMapEmbed").src = W.mapEmbed; $("vMapEmbed").hidden = false; }
  $("foot").textContent = W.footer;

  /* ---------- Name lists ---------- */
  fillList("groomParents", W.groomParents);
  fillList("brideParents", W.brideParents);
  fillList("sponsorsMale", W.sponsorsMale);
  fillList("sponsorsFemale", W.sponsorsFemale);

  /* ---------- Entourage and Secondary Sponsors (rows of left + right boxes) ---------- */
  function renderRows(rows, container) {
    (rows || []).forEach(function (row) {
      var boxes = row.names ? [row] : [row.left, row.right];      // old one-box format still works
      boxes = boxes.filter(function (g) { return g && g.names && g.names.length; });
      if (!boxes.length) return;
      var r = el("div", "row2" + (boxes.length === 1 ? " one" : ""));
      boxes.forEach(function (g) {
        var d = el("div"), ul = el("ul", "names-list");
        d.appendChild(el("h3", "", g.title));
        if (g.subtitle) d.appendChild(el("p", "sub", g.subtitle));
        g.names.forEach(function (n) { ul.appendChild(el("li", "", n)); });
        d.appendChild(ul);
        r.appendChild(d);
      });
      container.appendChild(r);
    });
  }
  renderRows(W.entourage, $("entourage"));
  renderRows(W.secondarySponsors, $("secondary"));

  /* ---------- Schedule ---------- */
  W.schedule.forEach(function (e) {
    var li = el("li"), b = el("span", "e");
    b.appendChild(el("strong", "", e.title));
    if (e.note) b.appendChild(el("small", "", e.note));
    li.appendChild(el("span", "t", e.time));
    li.appendChild(b);
    $("schedule").appendChild(li);
  });

  /* ---------- Dress code ---------- */
  var D = W.dressCode;
  $("dcTitle").textContent = D.title;
  $("dcIntro").textContent = D.intro;
  $("dcAttire").textContent = D.attire;
  $("dcMenTitle").textContent = D.menTitle;
  $("dcMen").textContent = D.men;
  $("dcWomenTitle").textContent = D.womenTitle;
  $("dcWomen").textContent = D.women;
  $("dcNote").textContent = D.note;
  $("dcNote").hidden = !D.note;
  D.palette.forEach(function (c) {
    var li = el("li"), sw = el("span", "sw");
    sw.style.background = c.color;
    li.appendChild(sw);
    li.appendChild(el("span", "", c.name));
    $("dcPalette").appendChild(li);
  });

  /* ---------- Gift ideas ---------- */
  var G = W.gifts;
  $("gfTitle").textContent = G.title;
  $("gfIntro").textContent = G.intro;
  G.ideas.forEach(function (i) {
    var li = el("li");
    li.appendChild(el("span", "ic", i.icon));
    li.appendChild(el("strong", "", i.title));
    li.appendChild(el("small", "", i.note));
    $("gfIdeas").appendChild(li);
  });
  $("gfPayWrap").hidden = !(G.payments && G.payments.length);
  $("gfPayTitle").textContent = G.payTitle;
  (G.payments || []).forEach(function (p) {
    var li = el("li"); li.appendChild(el("b", "", p.label + ": ")); li.appendChild(document.createTextNode(p.detail));
    $("gfPay").appendChild(li);
  });

  /* ---------- Countdown (Philippine Time, with seconds) ----------
     The target is counted in Philippine Time (UTC+8), so every guest sees the
     same countdown wherever they are. */
  var c = W.countdown, cd = $("count");
  var target = Date.UTC(c.year, c.month - 1, c.day, c.hour - 8, c.minute, 0);
  function tick() {
    var d = target - Date.now();
    if (d <= 0) {
      cd.textContent = (-d < 864e5) ? "Today is the day" : "Thank you for celebrating with us";
      return;
    }
    var days = Math.floor(d / 864e5), hrs = Math.floor(d % 864e5 / 36e5),
        min = Math.floor(d % 36e5 / 6e4), sec = Math.floor(d % 6e4 / 1e3);
    cd.innerHTML = [[days, "days"], [hrs, "hours"], [min, "minutes"], [sec, "seconds"]].map(function (x) {
      return "<div><b>" + x[0] + "</b><span>" + x[1] + "</span></div>";
    }).join("");
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Photo slider panes ---------- */
  W.photos.forEach(function (p, i) {
    var f = el("figure", "pane photo"), img = el("img");
    img.src = "images/" + p.file;
    img.alt = p.caption || W.groom + " and " + W.bride + " photo " + (i + 1);
    img.decoding = "async";
    if (i > 0) img.loading = "lazy";
    f.appendChild(img);
    if (p.caption) f.appendChild(el("figcaption", "", p.caption));
    $("photoSlider").querySelector(".track").appendChild(f);
  });

  /* ---------- Generic slider (swipe, arrows, tabs, dots, keyboard) ---------- */
  function initSlider(root) {
    var track = root.querySelector(".track"), n = track.children.length;
    var tabs = [].slice.call(root.querySelectorAll(".tabs [data-go]"));
    var prev = root.querySelector(".prev"), next = root.querySelector(".next");
    var dotsBox = root.querySelector(".sdots"), dots = [], idx = 0, raf, lockUntil = 0;

    if (dotsBox) {
      for (var i = 0; i < n; i++) {
        (function (k) {
          var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Go to " + (k + 1));
          b.addEventListener("click", function () { go(k); });
          dotsBox.appendChild(b); dots.push(b);
        })(i);
      }
    }
    function mark() {
      [].forEach.call(track.children, function (p, k) {   // hidden panes can't be reached with Tab
        if (k === idx) p.removeAttribute("inert"); else p.setAttribute("inert", "");
      });
      tabs.forEach(function (t, k) { t.classList.toggle("on", k === idx); t.setAttribute("aria-selected", k === idx); });
      dots.forEach(function (d, k) { d.classList.toggle("on", k === idx); });
      if (prev) prev.disabled = idx === 0;
      if (next) next.disabled = idx === n - 1;
    }
    function go(i) {
      idx = Math.max(0, Math.min(n - 1, i));
      lockUntil = reduceMotion ? 0 : Date.now() + 700;   // let the slide animation finish before reading the position
      track.scrollTo({ left: idx * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
      mark();
    }
    tabs.forEach(function (t, k) { t.addEventListener("click", function () { go(k); }); });
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    track.addEventListener("scroll", function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        if (Date.now() < lockUntil) return;
        var i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== idx) { idx = i; mark(); }
      });
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") go(idx + 1);
      else if (e.key === "ArrowLeft") go(idx - 1);
    });
    var lastW = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastW) return;      // ignore phone address-bar height changes
      lastW = window.innerWidth;
      track.scrollTo({ left: idx * track.clientWidth, behavior: "auto" });
    });
    mark();
  }
  initSlider($("peopleSlider"));
  initSlider($("photoSlider"));

  /* ---------- Side dots: jump between slides ---------- */
  var slides = [].slice.call(document.querySelectorAll(".slide")), nav = $("pageNav"), navBtns = [];
  slides.forEach(function (s) {
    var b = el("button"); b.type = "button";
    b.setAttribute("aria-label", s.getAttribute("data-title")); b.title = s.getAttribute("data-title");
    b.addEventListener("click", function () { s.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); });
    nav.appendChild(b); navBtns.push(b);
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var k = slides.indexOf(en.target);
        navBtns.forEach(function (b, j) { b.classList.toggle("on", j === k); });
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    slides.forEach(function (s) { io.observe(s); });
  }

  /* ---------- RSVP (saves to Supabase through its REST API) ---------- */
  var R = W.rsvp, form = $("rsvpForm"), statusEl = $("rStatus"), submitBtn = $("rSubmit");
  if (guest) $("rName").value = guest;

  /* Sends one row to a Supabase table (used by the RSVP form and by visit tracking) */
  function sbPost(table, row, keepalive) {
    var headers = { "Content-Type": "application/json", "apikey": R.supabaseAnonKey, "Prefer": "return=minimal" };
    // Old-style keys (start with "eyJ") also go in Authorization.
    // New "sb_publishable_..." keys must NOT be sent there.
    if (R.supabaseAnonKey.indexOf("eyJ") === 0) headers["Authorization"] = "Bearer " + R.supabaseAnonKey;
    return fetch(R.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + table,
      { method: "POST", headers: headers, body: JSON.stringify(row), keepalive: !!keepalive });
  }
  $("rsvpDeadline").textContent = R.deadline;
  $("rsvpDeadline").hidden = !R.deadline;
  if (R.deadlineDate && Date.now() > Date.UTC(R.deadlineDate.year, R.deadlineDate.month - 1, R.deadlineDate.day, 15, 59, 59)) {
    $("rsvpDeadline").textContent = R.lateText || "Our reply date has passed, but you can still let us know.";
    $("rsvpDeadline").hidden = false;
  }
  var sel = $("rGuests");
  for (var g = 1; g <= R.maxGuests; g++) { var o = el("option", "", g); o.value = g; sel.appendChild(o); }
  function syncGuests() { $("guestsWrap").hidden = form.attending.value === "no"; }
  [].forEach.call(form.querySelectorAll('input[name="attending"]'), function (r) { r.addEventListener("change", syncGuests); });
  syncGuests();
  function say(msg, ok) { statusEl.textContent = msg; statusEl.className = "form-status " + (ok ? "ok" : "err"); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("rName").value.trim();
    if (!name) { say("Please enter your name.", false); $("rName").focus(); return; }
    if ($("rHp").value) { say("Thank you!", true); return; }          // spam trap
    if (!R.supabaseUrl || !R.supabaseAnonKey) { say("RSVP is not open yet. Please check back soon.", false); return; }
    var attending = form.attending.value === "yes";
    var row = { name: name, attending: attending, guests: attending ? parseInt(sel.value, 10) : 0, message: $("rMsg").value.trim() || null };
    submitBtn.disabled = true; say("Sending...", true);
    sbPost(R.table, row)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset(); syncGuests();
        say(attending ? "Thank you, " + name + "! We can't wait to celebrate with you." : "Thank you for letting us know, " + name + ". You will be missed.", true);
      })
      .catch(function (err) { console.error("RSVP failed:", err); say("Sorry, your RSVP could not be sent. Please try again.", false); })
      .then(function () { setTimeout(function () { submitBtn.disabled = false; }, 4000); });
  });

  /* ---------- Visitor tracking (who opened the invitation) ----------
     Records a "view" when the page loads and an "open" when the guest taps Open.
     Stored in your Supabase "visits" table. Settings: js/content.js, section 18. */
  var T = W.tracking || {};
  function visitorId() {
    try {
      var v = localStorage.getItem("vid");
      if (!v) { v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2); localStorage.setItem("vid", v); }
      return v;
    } catch (e) { return null; }
  }
  function track(eventName) {
    if (!T.enabled || !R.supabaseUrl || !R.supabaseAnonKey) return;
    if (navigator.doNotTrack === "1") return;
    var ua = navigator.userAgent || "", tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    sbPost(T.table || "visits", {
      event: eventName,
      guest: guest || null,
      visitor_id: visitorId(),
      referrer: (document.referrer || "").slice(0, 300) || null,
      device: /Mobi|Android|iPhone|iPad/i.test(ua) ? "mobile" : "desktop",
      user_agent: ua.slice(0, 300),
      language: (navigator.language || "").slice(0, 20),
      timezone: tz.slice(0, 60),
      screen: window.innerWidth + "x" + window.innerHeight
    }, true).catch(function () {});
  }
  $("privacy").textContent = (T.enabled && T.privacyNote) ? T.privacyNote : "";
  track("view");

  /* ---------- Music: starts automatically ----------
     Browsers only allow sound after the visitor taps or clicks something.
     So we try to play when the page loads, and if the browser says no, the
     music starts on the visitor's first tap/click/key press (the "Open"
     button on the cover counts). */
  /* While the cover is showing, the page behind it cannot be reached with Tab or a screen reader */
  var behind = [].slice.call(document.querySelectorAll(".slide, #pageNav"));
  behind.forEach(function (n) { n.setAttribute("inert", ""); });
  var bgm = $("bgm"), musicBtn = $("musicBtn"), wantMusic = true;
  bgm.volume = 0.6;
  function setBtn(playing) {
    musicBtn.classList.toggle("muted", !playing);
    musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
  var unlockEvents = ["pointerdown", "touchend", "click", "keydown"];
  function removeUnlock() { unlockEvents.forEach(function (ev) { document.removeEventListener(ev, startMusic, true); }); }
  function startMusic() {
    if (!wantMusic || !bgm.paused) return;
    var p = bgm.play();
    if (p && p.then) p.then(function () { setBtn(true); removeUnlock(); }).catch(function () { setBtn(false); });
  }
  unlockEvents.forEach(function (ev) { document.addEventListener(ev, startMusic, true); });
  musicBtn.hidden = false;
  startMusic();

  $("openBtn").addEventListener("click", function () {
    $("cover").classList.add("gone");
    document.body.classList.remove("locked");
    behind.forEach(function (n) { n.removeAttribute("inert"); });
    window.scrollTo(0, 0);
    var first = $("welcome"); first.setAttribute("tabindex", "-1"); first.focus({ preventScroll: true });
    startMusic();
    track("open");
    setTimeout(function () { $("cover").hidden = true; }, 1600);   // remove the cover so scrolling stays light
  });
  musicBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (bgm.paused) { wantMusic = true; bgm.play(); setBtn(true); }
    else { wantMusic = false; bgm.pause(); setBtn(false); }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) bgm.pause(); else if (wantMusic) startMusic();
  });

  /* ---------- Gentle animations (skipped when the visitor prefers reduced motion) ----------
     Sections fade up as they scroll into view, a thin line shows how far down the page you are.
     To turn all of this off, delete everything from here to the end of this file's last block. */
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim");
    var targets = [].slice.call(document.querySelectorAll(".slide > *:not(.schedule):not(.swatches):not(.cards), .schedule li, .swatches li, .cards li"));
    var welcomeT = [];
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (t) {
      var sibs = t.parentNode.children, k = Math.min([].indexOf.call(sibs, t), 6);
      t.classList.add("rv");
      if (t.closest("#welcome")) { t.style.setProperty("--d", (0.55 + k * 0.14) + "s"); welcomeT.push(t); }
      else { t.style.setProperty("--d", (k * 0.09) + "s"); ro.observe(t); }
    });
    $("openBtn").addEventListener("click", function () { welcomeT.forEach(function (t) { t.classList.add("in"); }); });

    var bar = el("div"); bar.id = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
    var ticking = false;
    function prog() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true });
  }
})();
