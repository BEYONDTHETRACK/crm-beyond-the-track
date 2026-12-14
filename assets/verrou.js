// Verrou provisoire : protege uniquement des donnees d'exemple.
// A remplacer par la vraie connexion (code e-mail + Google Authenticator) avant tout import de donnees reelles.
(function () {
  var EMPREINTE = '9578c39c088edca4452d34ed4dc09ca678b8f18cd6c031bf17658a0d25a324ff';
  var CLE = 'btt-crm-acces';
  var DUREE = 24 * 60 * 60 * 1000;
  function ouvert() {
    try { var t = parseInt(localStorage.getItem(CLE), 10); return t && Date.now() - t < DUREE; } catch (e) { return false; }
  }
  if (ouvert()) return;
  var cache = document.createElement('style');
  cache.textContent = 'body > *:not(#verrou){display:none !important}';
  document.head.appendChild(cache);
  function empreinte(code) {
    var data = new TextEncoder().encode('btt-crm:' + code);
    return crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var v = document.createElement('div');
    v.id = 'verrou';
    v.style.cssText = 'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box';
    v.innerHTML = '<form style="background:#FFFFFF;border:1px solid #E5DACB;border-radius:12px;padding:28px;max-width:360px;width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:14px">' +
      '<div style="font-family:Oswald,sans-serif;font-weight:600;font-size:20px;letter-spacing:.04em;color:#A86000">BEYOND THE TRACK</div>' +
      '<label for="code" style="font-weight:700">Code d\'acc\u00e8s</label>' +
      '<input id="code" type="password" inputmode="numeric" autocomplete="off" style="font:inherit;min-height:48px;padding:0 14px;border:1px solid #6B5A4E;border-radius:8px">' +
      '<button type="submit" style="font:inherit;min-height:48px;border:0;border-radius:8px;background:#F0A014;color:#2A1408;font-weight:700;cursor:pointer">Entrer</button>' +
      '<div id="err" role="alert" style="color:#8A2A0C;min-height:20px"></div>' +
      '<div style="color:#6B5A4E;font-size:13px">Version de d\u00e9monstration, donn\u00e9es d\'exemple.</div></form>';
    document.body.appendChild(v);
    var champ = v.querySelector('#code');
    champ.focus();
    v.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      empreinte(champ.value.trim()).then(function (h) {
        if (h === EMPREINTE) {
          try { localStorage.setItem(CLE, String(Date.now())); } catch (x) {}
          v.remove(); cache.remove();
        } else {
          v.querySelector('#err').textContent = 'Code incorrect.';
          champ.value = ''; champ.focus();
        }
      });
    });
  });
})();
