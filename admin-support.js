(function () {
  var creds = null;

  function post(url, obj) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj)
    }).then(function (r) { return r.json(); });
  }

  var btn = document.createElement("button");
  btn.textContent = "Support";
  btn.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:9999;padding:12px 18px;border:0;border-radius:24px;background:#3b82f6;color:#fff;font-size:16px;font-weight:bold;";
  var badge = document.createElement("span");
  badge.style.cssText = "margin-left:8px;background:#ef4444;border-radius:12px;padding:2px 8px;font-size:13px;display:none;";
  btn.appendChild(badge);

  var panel = document.createElement("div");
  panel.style.cssText = "position:fixed;inset:0;z-index:10000;background:#0b1220;color:#fff;overflow:auto;padding:16px;display:none;font-family:sans-serif;";

  var top = document.createElement("div");
  top.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;";
  var title = document.createElement("h2");
  title.textContent = "Support inbox";
  var closeBtn = document.createElement("button");
  closeBtn.textContent = "Close";
  closeBtn.style.cssText = "padding:8px 14px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:15px;";
  top.appendChild(title);
  top.appendChild(closeBtn);

  var list = document.createElement("div");
  panel.appendChild(top);
  panel.appendChild(list);

  function say(text) {
    list.textContent = "";
    var p = document.createElement("p");
    p.textContent = text;
    list.appendChild(p);
  }

  function ask() {
    if (creds) return true;
    var e = prompt("Admin email");
    if (!e) return false;
    var p = prompt("Admin password");
    if (!p) return false;
    creds = { email: e.trim(), password: p };
    return true;
  }

  function setStatus(id, status) {
    post("/api/admin-action", {
      email: creds.email,
      password: creds.password,
      kind: "support",
      id: id,
      status: status
    }).then(function (res) {
      if (res.ok) { load(); } else { alert("Could not update."); }
    }).catch(function () { alert("Network problem."); });
  }

  function render(items) {
    list.textContent = "";
    var open = 0;
    items.forEach(function (m) { if (m.status === "open") open++; });
    badge.textContent = open;
    badge.style.display = open ? "inline-block" : "none";
    if (!items.length) { say("No messages yet."); return; }
    items.forEach(function (m) {
      var card = document.createElement("div");
      card.style.cssText = "background:#16203a;border-radius:12px;padding:14px;margin-bottom:12px;";
      var h = document.createElement("div");
      h.style.cssText = "font-weight:bold;font-size:16px;margin-bottom:4px;";
      h.textContent = m.subject || "(no subject)";
      var who = document.createElement("div");
      who.style.cssText = "color:#94a3b8;font-size:13px;margin-bottom:8px;";
      who.textContent = (m.name || "") + " | " + (m.email || "") + " | " + (m.created_at || "");
      var msg = document.createElement("div");
      msg.style.cssText = "margin-bottom:10px;white-space:pre-wrap;";
      msg.textContent = m.message || "";
      var st = document.createElement("span");
      st.textContent = m.status === "solved" ? "Solved" : "Open";
      st.style.cssText = "margin-right:12px;font-weight:bold;color:" + (m.status === "solved" ? "#22c55e" : "#f59e0b") + ";";
      var act = document.createElement("button");
      act.textContent = m.status === "solved" ? "Reopen" : "Mark solved";
      act.style.cssText = "padding:8px 14px;border:0;border-radius:8px;background:#3b82f6;color:#fff;font-size:15px;";
      act.onclick = function () {
        setStatus(m.id, m.status === "solved" ? "open" : "solved");
      };
      card.appendChild(h);
      card.appendChild(who);
      card.appendChild(msg);
      card.appendChild(st);
      card.appendChild(act);
      list.appendChild(card);
    });
  }

  function load() {
    if (!ask()) { say("Cancelled."); return; }
    say("Loading...");
    post("/api/admin-data", creds).then(function (data) {
      if (data.ok) {
        render(data.support || []);
      } else {
        creds = null;
        say("Wrong email or password. Tap Close, then Support to try again.");
      }
    }).catch(function () { say("Network problem. Try again."); });
  }

  btn.onclick = function () { panel.style.display = "block"; load(); };
  closeBtn.onclick = function () { panel.style.display = "none"; };

  document.body.appendChild(btn);
  document.body.appendChild(panel);
})();
