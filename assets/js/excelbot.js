/* ExcelBot widget — Excel with Eddie · Learn Smarter. Excel Faster.
   Talks to Eddie's Cloudflare Worker; no external dependencies. */
(function () {
  "use strict";
  var ENDPOINT = "https://excelbot.eddie-f81.workers.dev";
  var STARTERS = ["Fix my formula error", "What do you charge?", "Teach me a trick"];
  var history = []; // {role, content}, capped at 10
  var busy = false;

  var css = [
    "#excelbot-panel{position:fixed;bottom:24px;right:24px;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100dvh - 48px));background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,48,107,.28);display:none;flex-direction:column;overflow:hidden;z-index:10000;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
    "#excelbot-panel.open{display:flex}",
    "#excelbot-head{background:#00306B;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}",
    "#excelbot-head .t{font-weight:700;font-size:17px;line-height:1.2}",
    "#excelbot-head .s{font-size:12px;opacity:.85}",
    "#excelbot-close{margin-left:auto;background:none;border:0;color:#fff;font-size:22px;cursor:pointer;padding:4px 8px;line-height:1}",
    "#excelbot-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f6f9f7}",
    ".eb-msg{max-width:85%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word}",
    ".eb-bot{background:#fff;border:1px solid #dde7e0;align-self:flex-start;border-bottom-left-radius:4px;color:#1c2b33}",
    ".eb-user{background:#009563;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}",
    ".eb-msg a{color:#00754d;font-weight:600}",
    ".eb-typing{align-self:flex-start;color:#5a6b72;font-size:14px;padding:4px 6px}",
    ".eb-typing span{display:inline-block;width:7px;height:7px;margin-right:3px;border-radius:50%;background:#009563;animation:ebblink 1.2s infinite}",
    ".eb-typing span:nth-child(2){animation-delay:.2s}.eb-typing span:nth-child(3){animation-delay:.4s}",
    "@keyframes ebblink{0%,80%,100%{opacity:.25}40%{opacity:1}}",
    "#excelbot-starters{display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 10px;background:#f6f9f7}",
    ".eb-starter{border:1.5px solid #009563;color:#00754d;background:#fff;border-radius:999px;padding:7px 12px;font-size:13px;cursor:pointer}",
    ".eb-starter:hover{background:#e6f4ee}",
    "#excelbot-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e3e8ec;background:#fff}",
    "#excelbot-input{flex:1;border:1.5px solid #ccd6dd;border-radius:999px;padding:10px 16px;font-size:15px;outline:none;min-width:0}",
    "#excelbot-input:focus{border-color:#009563}",
    "#excelbot-send{background:#009563;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:600;cursor:pointer}",
    "#excelbot-send:disabled{opacity:.55;cursor:default}",
    "@media (max-width:480px){#excelbot-panel{right:16px;bottom:16px}}"
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var panel = document.createElement("div");
  panel.id = "excelbot-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "ExcelBot chat");
  panel.innerHTML =
    '<div id="excelbot-head"><div><div class="t">ExcelBot</div>' +
    '<div class="s">Learn Smarter. Excel Faster.</div></div>' +
    '<button id="excelbot-close" aria-label="Close chat">&times;</button></div>' +
    '<div id="excelbot-msgs" aria-live="polite"></div>' +
    '<div id="excelbot-starters"></div>' +
    '<form id="excelbot-form"><input id="excelbot-input" type="text" ' +
    'placeholder="Ask an Excel question..." autocomplete="off" maxlength="500" aria-label="Your question">' +
    '<button id="excelbot-send" type="submit">Send</button></form>';
  document.body.appendChild(panel);

  var msgs = panel.querySelector("#excelbot-msgs");
  var startersEl = panel.querySelector("#excelbot-starters");
  var form = panel.querySelector("#excelbot-form");
  var input = panel.querySelector("#excelbot-input");
  var sendBtn = panel.querySelector("#excelbot-send");
  var greeted = false;

  function linkify(text) {
    var esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.replace(/(https?:\/\/[^\s<]+)/g, function (u) {
      var trail = "";
      while (/[.,;:!?)]$/.test(u)) { trail = u.slice(-1) + trail; u = u.slice(0, -1); }
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>" + trail;
    });
  }
  function addMsg(role, text) {
    var d = document.createElement("div");
    d.className = "eb-msg " + (role === "user" ? "eb-user" : "eb-bot");
    if (role === "user") d.textContent = text; else d.innerHTML = linkify(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function showStarters() {
    startersEl.innerHTML = "";
    STARTERS.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "eb-starter"; b.textContent = s;
      b.addEventListener("click", function () { ask(s); });
      startersEl.appendChild(b);
    });
  }
  function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true; sendBtn.disabled = true;
    startersEl.innerHTML = "";
    addMsg("user", text);
    history.push({ role: "user", content: text });
    history = history.slice(-10);
    var typing = document.createElement("div");
    typing.className = "eb-typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    }).then(function (r) { return r.json(); }).then(function (data) {
      var reply = (data && data.reply) || "I hit a snag. Try again in a minute, or reach Eddie through the contact form.";
      history.push({ role: "assistant", content: reply });
      history = history.slice(-10);
      typing.remove();
      addMsg("assistant", reply);
    }).catch(function () {
      typing.remove();
      addMsg("assistant", "I couldn't connect just now. Try again in a minute, or reach Eddie through the contact form on this site.");
    }).finally(function () {
      busy = false; sendBtn.disabled = false; input.focus();
    });
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value; input.value = "";
    ask(v);
  });
  panel.querySelector("#excelbot-close").addEventListener("click", function () {
    panel.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") panel.classList.remove("open");
  });

  window.ExcelBot = {
    open: function () {
      panel.classList.add("open");
      if (!greeted) {
        greeted = true;
        addMsg("assistant", "Hey, I'm ExcelBot. Ask me an Excel question, or ask about Eddie's sessions, workbooks, and free resources.");
        showStarters();
      }
      input.focus();
    }
  };
})();
