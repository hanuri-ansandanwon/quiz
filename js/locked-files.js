// "선생님 자료" 받기 (첫 화면·중등·고등): 비밀번호(1919)를 넣어야 파일을 풀어서 내려받아요.
// 첫 화면은 #filePw 칸에 넣은 비밀번호, 중등·고등은 페이지를 열 때 넣은 비밀번호를 써요.
// 파일은 files/locked/*.bin 에 잠겨 있고, 목록은 data/files-mid.js · data/files-high.js 에 있어요.
(function () {
  "use strict";
  var LIST = window.LOCKED_FILES || [], box = document.getElementById("fileList");
  if (!box || !LIST.length) return;
  var PWKEY = (window.HANJA_CONF && window.HANJA_CONF.pwKey) || "hanuri-hanja-pw";
  var form = document.getElementById("filePwForm");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
  function b64(s) { var bin = atob(s), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
  function mb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + "MB" : Math.round(n / 1024) + "KB"; }
  LIST.forEach(function (f) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "fileBtn";
    var b = document.createElement("b"); b.textContent = f.label; btn.appendChild(b);
    var s = document.createElement("span"); s.textContent = f.name + " · " + mb(f.size); btn.appendChild(s);
    btn.addEventListener("click", function () {
      var input = document.getElementById("filePw"), pw = null;
      try { pw = localStorage.getItem(PWKEY); } catch (e) {}
      if (input && input.value.trim()) pw = input.value.trim();
      if (!pw) { if (input) { input.focus(); alert("선생님 비밀번호를 넣어 주세요."); } else alert("먼저 비밀번호로 페이지를 열어 주세요."); return; }
      b.textContent = "여는 중…"; btn.disabled = true;
      Promise.all([
        fetch(f.path).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }),
        crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]).then(function (k) {
          return crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(f.salt), iterations: f.it, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        })
      ]).then(function (r) {
        return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(f.iv) }, r[1], r[0]);
      }).then(function (data) {
        var type = /\.pdf$/i.test(f.name) ? "application/pdf" : "application/octet-stream";
        var url = URL.createObjectURL(new Blob([data], { type: type }));
        var a = document.createElement("a"); a.href = url; a.download = f.name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        b.textContent = f.label + " ✓";
        try { localStorage.setItem(PWKEY, pw); } catch (e) {}
      }).catch(function (err) {
        b.textContent = f.label;
        alert(err && err.name === "OperationError" ? "비밀번호가 맞지 않아요." : "파일을 열지 못했어요. 잠시 뒤 다시 눌러 주세요.");
      }).then(function () { btn.disabled = false; });
    });
    box.appendChild(btn);
  });
})();
