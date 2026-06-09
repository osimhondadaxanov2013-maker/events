/* ============================================================
   JS Events — To'liq Qo'llanma | main.js
   ============================================================ */

// ─── YORDAMCHI FUNKSIYALAR ───────────────────────────────────

function log(id, msg) {
  const el = document.getElementById("log-" + id);
  if (!el) return;
  const time = new Date().toLocaleTimeString("uz-UZ", { hour12: false });
  el.textContent = `[${time}] ▶ ${msg}`;
}

function logAppend(id, msg) {
  const el = document.getElementById("log-" + id);
  if (!el) return;
  const time = new Date().toLocaleTimeString("uz-UZ", { hour12: false });
  el.textContent = `[${time}] ▶ ${msg}\n` + el.textContent;
}

// ─── NAVIGATSIYA ─────────────────────────────────────────────

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.dataset.page;

    navLinks.forEach((l) => l.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));

    link.classList.add("active");
    const page = document.getElementById("page-" + target);
    if (page) page.classList.add("active");
  });
});

/* ============================================================
   1. MOUSE EVENTS
   ============================================================ */

// 1. click
let clickCount = 0;
const mClick = document.getElementById("m-click");
if (mClick) {
  mClick.addEventListener("click", (e) => {
    clickCount++;
    log(
      "m-click",
      `click #${clickCount} | button: ${e.button} | X:${e.clientX} Y:${e.clientY}`,
    );
    mClick.style.background = "#2d1456";
    setTimeout(() => (mClick.style.background = ""), 300);
  });
}

// 2. dblclick
const mDbl = document.getElementById("m-dblclick");
if (mDbl) {
  mDbl.addEventListener("dblclick", (e) => {
    log(
      "m-dblclick",
      `dblclick! | X:${e.clientX} Y:${e.clientY} | detail: ${e.detail}`,
    );
    mDbl.style.transform = "scale(1.06)";
    setTimeout(() => (mDbl.style.transform = ""), 300);
  });
}

// 3. mousedown
const mDown = document.getElementById("m-mousedown");
if (mDown) {
  mDown.addEventListener("mousedown", (e) => {
    const btn = ["chap(0)", "o'rta(1)", "o'ng(2)"][e.button] || e.button;
    log(
      "m-mousedown",
      `mousedown | tugma: ${btn} | X:${e.clientX} Y:${e.clientY}`,
    );
  });
}

// 4. mouseup
const mUp = document.getElementById("m-mouseup");
if (mUp) {
  mUp.addEventListener("mouseup", (e) => {
    const btn = ["chap(0)", "o'rta(1)", "o'ng(2)"][e.button] || e.button;
    log("m-mouseup", `mouseup | tugma: ${btn} | X:${e.clientX} Y:${e.clientY}`);
  });
}

// 5. mousemove
const mMove = document.getElementById("m-mousemove");
if (mMove) {
  let moveThrottle = null;
  mMove.addEventListener("mousemove", (e) => {
    const rect = mMove.getBoundingClientRect();
    const rx = (e.clientX - rect.left).toFixed(0);
    const ry = (e.clientY - rect.top).toFixed(0);
    const px = ((rx / rect.width) * 100).toFixed(1);
    const py = ((ry / rect.height) * 100).toFixed(1);
    mMove.style.background = `radial-gradient(circle at ${px}% ${py}%, #2d1456 0%, #0f0f1a 70%)`;
    if (!moveThrottle) {
      moveThrottle = setTimeout(() => {
        log(
          "m-mousemove",
          `mousemove | clientX:${e.clientX} clientY:${e.clientY} | rel: ${rx}px, ${ry}px`,
        );
        moveThrottle = null;
      }, 60);
    }
  });
}

// 6. mouseenter
let enterCount = 0;
const mEnter = document.getElementById("m-mouseenter");
if (mEnter) {
  mEnter.addEventListener("mouseenter", (e) => {
    enterCount++;
    log(
      "m-mouseenter",
      `mouseenter #${enterCount} | from: ${e.relatedTarget?.tagName ?? "null"}`,
    );
    mEnter.style.background = "#0f251a";
  });
  mEnter.addEventListener("mouseleave", () => {
    mEnter.style.background = "";
  });
}

// 7. mouseleave
let leaveCount = 0;
const mLeave = document.getElementById("m-mouseleave");
if (mLeave) {
  mLeave.addEventListener("mouseleave", (e) => {
    leaveCount++;
    log(
      "m-mouseleave",
      `mouseleave #${leaveCount} | to: ${e.relatedTarget?.tagName ?? "null"}`,
    );
  });
  mLeave.addEventListener("mouseenter", () => {
    mLeave.style.background = "#251025";
  });
}

// 8. mouseover
const mOver = document.getElementById("m-mouseover");
if (mOver) {
  mOver.addEventListener("mouseover", (e) => {
    log(
      "m-mouseover",
      `mouseover | target: <${e.target.tagName.toLowerCase()}> | relatedTarget: ${e.relatedTarget?.tagName ?? "null"}`,
    );
  });
}

// 9. mouseout
const mOut = document.getElementById("m-mouseout");
if (mOut) {
  mOut.addEventListener("mouseout", (e) => {
    log(
      "m-mouseout",
      `mouseout | target: <${e.target.tagName.toLowerCase()}> | toElement: ${e.relatedTarget?.tagName ?? "null"}`,
    );
  });
}

// 10. contextmenu
const mCtx = document.getElementById("m-contextmenu");
if (mCtx) {
  mCtx.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    log(
      "m-contextmenu",
      `contextmenu | X:${e.clientX} Y:${e.clientY} | brauzer menyusi bloklandi`,
    );
  });
}

// 11. wheel
let wheelLevel = 50;
const mWheel = document.getElementById("m-wheel");
const wheelBar = document.getElementById("wheel-bar");
if (mWheel) {
  mWheel.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      wheelLevel = Math.min(
        100,
        Math.max(0, wheelLevel + (e.deltaY > 0 ? 6 : -6)),
      );
      if (wheelBar) wheelBar.style.width = wheelLevel + "%";
      const dir = e.deltaY > 0 ? "⬇ pastga" : "⬆ tepaga";
      log(
        "m-wheel",
        `wheel | deltaY:${e.deltaY.toFixed(1)} | ${dir} | daraja: ${wheelLevel}%`,
      );
    },
    { passive: false },
  );
}

// 12. drag (mouse page)
const mDraggable = document.getElementById("m-draggable");
const mDropzone = document.getElementById("m-dropzone");
if (mDraggable && mDropzone) {
  mDraggable.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", "paket");
    log("m-drag", `dragstart — tortish boshlandi`);
  });
  mDraggable.addEventListener("dragend", (e) => {
    log(
      "m-drag",
      `dragend — qo'yib yuborildi | dropEffect: ${e.dataTransfer.dropEffect}`,
    );
    mDropzone.classList.remove("over");
  });
  mDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    mDropzone.classList.add("over");
    log("m-drag", `dragover — maqsad ustida`);
  });
  mDropzone.addEventListener("dragleave", () => {
    mDropzone.classList.remove("over");
    log("m-drag", `dragleave — maqsaddan chiqdi`);
  });
  mDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    mDropzone.classList.remove("over");
    const data = e.dataTransfer.getData("text/plain");
    mDropzone.textContent = `✅ "${data}" tushirildi!`;
    log("m-drag", `drop — muvaffaqiyatli! data: "${data}"`);
  });
}

/* ============================================================
   2. KEYBOARD EVENTS
   ============================================================ */

// keydown
const kbDown = document.getElementById("kb-keydown");
if (kbDown) {
  kbDown.addEventListener("keydown", (e) => {
    log(
      "kb-keydown",
      `keydown | key: "${e.key}" | code: ${e.code} | repeat: ${e.repeat}`,
    );
  });
}

// keyup
const kbUp = document.getElementById("kb-keyup");
if (kbUp) {
  kbUp.addEventListener("keyup", (e) => {
    log("kb-keyup", `keyup | key: "${e.key}" | code: ${e.code}`);
  });
}

// keypress (deprecated)
const kbPress = document.getElementById("kb-keypress");
if (kbPress) {
  kbPress.addEventListener("keypress", (e) => {
    log(
      "kb-keypress",
      `keypress | key: "${e.key}" | charCode: ${e.charCode} | which: ${e.which}`,
    );
  });
}

// kombinatsiya
const kbCombo = document.getElementById("kb-combo");
if (kbCombo) {
  kbCombo.addEventListener("keydown", (e) => {
    const mods = [];
    if (e.ctrlKey) mods.push("Ctrl");
    if (e.shiftKey) mods.push("Shift");
    if (e.altKey) mods.push("Alt");
    if (e.metaKey) mods.push("Meta");
    const combo = mods.length ? mods.join("+") + "+" + e.key : e.key;
    log("kb-combo", `keydown | kombinatsiya: [${combo}] | code: ${e.code}`);
    if (e.ctrlKey && e.key === "s") {
      e.preventDefault();
      log("kb-combo", `keydown | Ctrl+S ushlandi — sahifa saqlanmadi ✅`);
    }
  });
}

/* ============================================================
   3. INPUT EVENTS
   ============================================================ */

// input
const inpInput = document.getElementById("inp-input");
if (inpInput) {
  inpInput.addEventListener("input", (e) => {
    log(
      "inp-input",
      `input | value: "${e.target.value}" | uzunlik: ${e.target.value.length}`,
    );
  });
}

// change (select)
const inpChange = document.getElementById("inp-change");
if (inpChange) {
  inpChange.addEventListener("change", (e) => {
    log(
      "inp-change",
      `change | tanlangan: "${e.target.value}" | label: "${e.target.options[e.target.selectedIndex].text}"`,
    );
  });
}

// focus
const inpFocus = document.getElementById("inp-focus");
if (inpFocus) {
  inpFocus.addEventListener("focus", (e) => {
    log("inp-focus", `focus | element: #${e.target.id} | fokus olindi`);
  });
}

// blur
const inpBlur = document.getElementById("inp-blur");
if (inpBlur) {
  inpBlur.addEventListener("blur", (e) => {
    log(
      "inp-blur",
      `blur | element: #${e.target.id} | value: "${e.target.value}" | fokus ketdi`,
    );
  });
}

// focusin
const inpFocusin = document.getElementById("inp-focusin");
if (inpFocusin) {
  inpFocusin.addEventListener("focusin", (e) => {
    log("inp-focusin", `focusin | element: #${e.target.id} | bubbling bilan`);
  });
}

// focusout
const inpFocusout = document.getElementById("inp-focusout");
if (inpFocusout) {
  inpFocusout.addEventListener("focusout", (e) => {
    log("inp-focusout", `focusout | element: #${e.target.id} | bubbling bilan`);
  });
}

// select
const inpSelect = document.getElementById("inp-select");
if (inpSelect) {
  inpSelect.addEventListener("select", (e) => {
    const sel = e.target.value.substring(
      e.target.selectionStart,
      e.target.selectionEnd,
    );
    log(
      "inp-select",
      `select | belgilangan matn: "${sel}" | start:${e.target.selectionStart} end:${e.target.selectionEnd}`,
    );
  });
}

// invalid
const inpInvalid = document.getElementById("inp-invalid");
const inpInvalidBtn = document.getElementById("inp-invalid-btn");
if (inpInvalid && inpInvalidBtn) {
  inpInvalid.addEventListener("invalid", (e) => {
    e.preventDefault();
    log(
      "inp-invalid",
      `invalid | value: "${e.target.value}" | validityState: ${JSON.stringify({
        valueMissing: e.target.validity.valueMissing,
        typeMismatch: e.target.validity.typeMismatch,
      })}`,
    );
  });
  inpInvalidBtn.addEventListener("click", () => {
    if (!inpInvalid.checkValidity()) {
      inpInvalid.dispatchEvent(new Event("invalid"));
    } else {
      log("inp-invalid", `✅ email to'g'ri: "${inpInvalid.value}"`);
    }
  });
}

/* ============================================================
   4. FORM EVENTS
   ============================================================ */

// submit
const frmSubmit = document.getElementById("frm-submit");
if (frmSubmit) {
  frmSubmit.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(frmSubmit);
    const ism = data.get("ism") || "(bo'sh)";
    log("frm-submit", `submit | ism: "${ism}" | sahifa yangilanmadi ✅`);
  });
}

// reset
const frmReset = document.getElementById("frm-reset");
if (frmReset) {
  frmReset.addEventListener("reset", () => {
    log("frm-reset", `reset | barcha maydonlar tozalandi`);
  });
}

// checkbox change
["frm-cb1", "frm-cb2", "frm-cb3"].forEach((id) => {
  const cb = document.getElementById(id);
  if (cb) {
    cb.addEventListener("change", (e) => {
      const checked = [
        ...document.querySelectorAll("#frm-cb1,#frm-cb2,#frm-cb3"),
      ]
        .filter((c) => c.checked)
        .map((c) => c.nextSibling.textContent.trim());
      log(
        "frm-check",
        `change | "${e.target.nextSibling.textContent.trim()}" ${e.target.checked ? "✅ tanlandi" : "❌ bekor"} | jami: [${checked.join(", ")}]`,
      );
    });
  }
});

// radio change
document.querySelectorAll('input[name="til"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    log(
      "frm-radio",
      `change | tanlangan til: "${e.target.value}" | label: "${e.target.nextSibling.textContent.trim()}"`,
    );
  });
});

/* ============================================================
   5. WINDOW EVENTS
   ============================================================ */

// load — sahifa allaqachon yuklangan
log(
  "win-load",
  `load | sahifa to'liq yuklandi | vaqt: ${performance.now().toFixed(0)}ms`,
);

// DOMContentLoaded — allaqachon o'tgan, shuning uchun qaydini ko'rsatamiz
log("win-dom", `DOMContentLoaded | DOM tayyor | resurslar kutilmaydi`);

// resize
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    log(
      "win-resize",
      `resize | innerWidth:${window.innerWidth}px innerHeight:${window.innerHeight}px`,
    );
  }, 100);
});

// scroll
let scrollTimer;
window.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    log(
      "win-scroll",
      `scroll | scrollY:${window.scrollY.toFixed(0)}px scrollX:${window.scrollX.toFixed(0)}px`,
    );
  }, 80);
});

// beforeunload
window.addEventListener("beforeunload", (e) => {
  log("win-unload", `beforeunload | foydalanuvchi sahifani tark etmoqda`);
  // e.preventDefault(); // uncomment qilsangiz brauzer dialog chiqaradi
});

// online / offline
const onlineBox = document.getElementById("win-online-box");
function updateOnlineStatus() {
  const status = navigator.onLine ? "🟢 Online" : "🔴 Offline";
  if (onlineBox) onlineBox.textContent = status;
  log(
    "win-online",
    `${navigator.onLine ? "online" : "offline"} | navigator.onLine: ${navigator.onLine}`,
  );
}
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
updateOnlineStatus();

// focus / blur (window)
window.addEventListener("focus", () => {
  log("win-focus", `focus | oyna faollashdi — foydalanuvchi qaytdi`);
});
window.addEventListener("blur", () => {
  log("win-focus", `blur | oyna nofaol — foydalanuvchi boshqa joyga o'tdi`);
});

// error
const winErrBtn = document.getElementById("win-error-btn");
if (winErrBtn) {
  winErrBtn.addEventListener("click", () => {
    try {
      null.xato(); // ataylab xato
    } catch (err) {
      log("win-error", `error ushlandi | ${err.name}: ${err.message}`);
    }
  });
}

window.addEventListener("error", (e) => {
  log("win-error", `window error | ${e.message} | ${e.filename}:${e.lineno}`);
});

/* ============================================================
   6. DOCUMENT EVENTS
   ============================================================ */

// click delegation
document.addEventListener("click", (e) => {
  if (e.target.dataset.action) {
    log(
      "doc-click",
      `click delegation | Tugma: "${e.target.dataset.action}" | target: <${e.target.tagName.toLowerCase()}>`,
    );
  }
});

// visibilitychange
document.addEventListener("visibilitychange", () => {
  const state = document.visibilityState;
  log(
    "doc-vis",
    `visibilitychange | holat: "${state}" | hidden: ${document.hidden}`,
  );
});

// readystatechange — qayd qilingan (quyida)
log("doc-ready", `readystatechange | hozirgi holat: "${document.readyState}"`);
document.addEventListener("readystatechange", () => {
  log("doc-ready", `readystatechange | yangi holat: "${document.readyState}"`);
});

// selectionchange
document.addEventListener("selectionchange", () => {
  const sel = document.getSelection();
  if (sel && sel.toString().length > 0) {
    log(
      "doc-sel",
      `selectionchange | belgilangan: "${sel.toString().substring(0, 40)}" | uzunlik: ${sel.toString().length}`,
    );
  }
});

// fullscreen
const btnFull = document.getElementById("btn-fullscreen");
if (btnFull) {
  btnFull.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        log("doc-full", `fullscreen xato: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });
}
document.addEventListener("fullscreenchange", () => {
  log(
    "doc-full",
    `fullscreenchange | fullscreenElement: ${document.fullscreenElement ? document.fullscreenElement.tagName : "null"}`,
  );
});

/* ============================================================
   7. DRAG & DROP EVENTS (alohida sahifa)
   ============================================================ */

// dragstart
const ddItem1 = document.getElementById("dd-item1");
if (ddItem1) {
  ddItem1.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", "item1");
    log(
      "dd-start",
      `dragstart | element: #${e.target.id} | dataTransfer sozlandi`,
    );
  });
}

// drag
const ddItem2 = document.getElementById("dd-item2");
if (ddItem2) {
  let dragLogThrottle = null;
  ddItem2.addEventListener("drag", (e) => {
    if (!dragLogThrottle) {
      dragLogThrottle = setTimeout(() => {
        log(
          "dd-drag",
          `drag | X:${e.clientX} Y:${e.clientY} | element harakatda`,
        );
        dragLogThrottle = null;
      }, 200);
    }
  });
}

// dragend
const ddItem3 = document.getElementById("dd-item3");
if (ddItem3) {
  ddItem3.addEventListener("dragend", (e) => {
    log(
      "dd-end",
      `dragend | dropEffect: "${e.dataTransfer.dropEffect}" | tortish tugadi`,
    );
  });
}

// dragenter
const ddEnterZone = document.getElementById("dd-enter-zone");
if (ddEnterZone) {
  ddEnterZone.addEventListener("dragenter", (e) => {
    e.preventDefault();
    ddEnterZone.classList.add("over");
    log("dd-enter", `dragenter | element zonaga kirdi`);
  });
  ddEnterZone.addEventListener("dragleave", () =>
    ddEnterZone.classList.remove("over"),
  );
  ddEnterZone.addEventListener("drop", (e) => {
    e.preventDefault();
    ddEnterZone.classList.remove("over");
  });
}

// dragover
const ddOverZone = document.getElementById("dd-over-zone");
if (ddOverZone) {
  let overThrottle = null;
  ddOverZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    ddOverZone.classList.add("over");
    if (!overThrottle) {
      overThrottle = setTimeout(() => {
        log(
          "dd-over",
          `dragover | zona ustida | X:${e.clientX} Y:${e.clientY}`,
        );
        overThrottle = null;
      }, 150);
    }
  });
  ddOverZone.addEventListener("dragleave", () =>
    ddOverZone.classList.remove("over"),
  );
  ddOverZone.addEventListener("drop", (e) => {
    e.preventDefault();
    ddOverZone.classList.remove("over");
  });
}

// dragleave
const ddLeaveZone = document.getElementById("dd-leave-zone");
if (ddLeaveZone) {
  ddLeaveZone.addEventListener("dragleave", () => {
    ddLeaveZone.classList.remove("over");
    log("dd-leave", `dragleave | element zonadan chiqdi`);
  });
  ddLeaveZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    ddLeaveZone.classList.add("over");
  });
  ddLeaveZone.addEventListener("drop", (e) => {
    e.preventDefault();
    ddLeaveZone.classList.remove("over");
  });
}

// drop — to'liq misol
const ddFullDrop = document.getElementById("dd-full-drop");
const ddSource = document.getElementById("dd-source");
if (ddSource && ddFullDrop) {
  ddSource.querySelectorAll(".draggable-item").forEach((item) => {
    item.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", item.dataset.val);
      log("dd-full", `dragstart | "${item.dataset.val}" tortilmoqda…`);
    });
  });
  ddFullDrop.addEventListener("dragover", (e) => {
    e.preventDefault();
    ddFullDrop.classList.add("over");
  });
  ddFullDrop.addEventListener("dragleave", () =>
    ddFullDrop.classList.remove("over"),
  );
  ddFullDrop.addEventListener("drop", (e) => {
    e.preventDefault();
    ddFullDrop.classList.remove("over");
    const val = e.dataTransfer.getData("text/plain");
    const chip = document.createElement("span");
    chip.textContent = val;
    chip.style.cssText =
      "display:inline-block;padding:4px 10px;background:var(--accent);color:#fff;border-radius:6px;margin:3px;font-size:0.78rem;";
    if (ddFullDrop.textContent.includes("yerga")) ddFullDrop.textContent = "";
    ddFullDrop.appendChild(chip);
    log("dd-full", `drop ✅ | "${val}" tushirildi`);
  });
}

/* ============================================================
   8. CLIPBOARD EVENTS
   ============================================================ */

// copy
const cbCopy = document.getElementById("cb-copy");
if (cbCopy) {
  cbCopy.addEventListener("copy", (e) => {
    const sel = window.getSelection()?.toString() || cbCopy.value;
    log("cb-copy", `copy | nusxalandi: "${sel.substring(0, 40)}"`);
  });
}

// cut
const cbCut = document.getElementById("cb-cut");
if (cbCut) {
  cbCut.addEventListener("cut", (e) => {
    const sel = cbCut.value.substring(cbCut.selectionStart, cbCut.selectionEnd);
    log(
      "cb-cut",
      `cut | kesib olindi: "${sel || "(hamma)"}" | qolgan: "${cbCut.value}"`,
    );
  });
}

// paste
const cbPaste = document.getElementById("cb-paste");
if (cbPaste) {
  cbPaste.addEventListener("paste", (e) => {
    const pastedText = e.clipboardData.getData("text");
    log(
      "cb-paste",
      `paste | joylashtirildi: "${pastedText.substring(0, 50)}" | uzunlik: ${pastedText.length}`,
    );
  });
}

// custom copy — katta harfga o'zgartirish
const cbCustomBox = document.querySelector("#page-clipboard .demo");
if (cbCustomBox) {
  cbCustomBox.addEventListener("copy", (e) => {
    e.preventDefault();
    const selected = window.getSelection().toString();
    const upper = selected.toUpperCase();
    e.clipboardData.setData("text/plain", upper);
    log(
      "cb-custom",
      `copy (maxsus) | asl: "${selected}" | buferga: "${upper}"`,
    );
  });
}

/* ============================================================
   9. MEDIA EVENTS
   ============================================================ */

const vid = document.getElementById("media-video");
if (vid) {
  vid.addEventListener("play", () =>
    log(
      "med-play",
      `play | ijro boshlandi | currentTime: ${vid.currentTime.toFixed(2)}s`,
    ),
  );
  vid.addEventListener("pause", () =>
    log(
      "med-pause",
      `pause | to'xtatildi | currentTime: ${vid.currentTime.toFixed(2)}s`,
    ),
  );
  vid.addEventListener("ended", () =>
    log(
      "med-ended",
      `ended | video tugadi | duration: ${vid.duration.toFixed(2)}s`,
    ),
  );
  vid.addEventListener("volumechange", () =>
    log(
      "med-vol",
      `volumechange | volume: ${vid.volume.toFixed(2)} | muted: ${vid.muted}`,
    ),
  );
  vid.addEventListener("seeked", () =>
    log("med-seek", `seeked | yangi pozitsiya: ${vid.currentTime.toFixed(2)}s`),
  );
  vid.addEventListener("seeking", () =>
    log("med-seek", `seeking | qidirilmoqda: ${vid.currentTime.toFixed(2)}s…`),
  );
  vid.addEventListener("loadeddata", () =>
    log(
      "med-loaded",
      `loadeddata | birinchi kadr yuklandi | duration: ${vid.duration?.toFixed(2) ?? "?"}s`,
    ),
  );
  vid.addEventListener("error", () =>
    log("med-error", `error | video yuklanmadi | code: ${vid.error?.code}`),
  );
  let timeThrottle = null;
  vid.addEventListener("timeupdate", () => {
    if (!timeThrottle) {
      timeThrottle = setTimeout(() => {
        const pct = vid.duration
          ? ((vid.currentTime / vid.duration) * 100).toFixed(1)
          : 0;
        log(
          "med-time",
          `timeupdate | ${vid.currentTime.toFixed(2)}s / ${vid.duration?.toFixed(2) ?? "?"}s | ${pct}%`,
        );
        timeThrottle = null;
      }, 250);
    }
  });
}

/* ============================================================
   10. ANIMATION EVENTS
   ============================================================ */

// CSS animatsiyasini qo'shamiz (style tagi orqali dinamik)
const animStyle = document.createElement("style");
animStyle.textContent = `
  @keyframes spin-scale {
    0%   { transform: rotate(0deg)   scale(1);    background: #7c3aed; }
    50%  { transform: rotate(180deg) scale(1.4);  background: #06b6d4; }
    100% { transform: rotate(360deg) scale(1);    background: #7c3aed; }
  }
  @keyframes bounce-iter {
    0%, 100% { transform: translateY(0);    background: #7c3aed; }
    50%       { transform: translateY(-30px); background: #f59e0b; }
  }
  .do-anim-once {
    animation: spin-scale 1s ease forwards;
  }
  .do-anim-iter {
    animation: bounce-iter 0.8s ease infinite;
  }
`;
document.head.appendChild(animStyle);

// animationstart
const animBox1 = document.getElementById("anim-box1");
const btnAnim1 = document.getElementById("btn-anim1");
if (animBox1 && btnAnim1) {
  animBox1.addEventListener("animationstart", (e) => {
    log(
      "anim-start",
      `animationstart | animationName: "${e.animationName}" | elapsedTime: ${e.elapsedTime.toFixed(2)}s`,
    );
  });
  animBox1.addEventListener("animationend", () => {
    animBox1.classList.remove("do-anim-once");
  });
  btnAnim1.addEventListener("click", () => {
    animBox1.classList.remove("do-anim-once");
    void animBox1.offsetWidth; // reflow — reset
    animBox1.classList.add("do-anim-once");
  });
}

// animationend
const animBox2 = document.getElementById("anim-box2");
const btnAnim2 = document.getElementById("btn-anim2");
if (animBox2 && btnAnim2) {
  animBox2.addEventListener("animationend", (e) => {
    log(
      "anim-end",
      `animationend | animationName: "${e.animationName}" | elapsedTime: ${e.elapsedTime.toFixed(2)}s ✅`,
    );
    animBox2.classList.remove("do-anim-once");
  });
  animBox2.addEventListener("animationstart", () => {
    log("anim-end", `animatsiya boshlandi — tugashini kuting…`);
  });
  btnAnim2.addEventListener("click", () => {
    animBox2.classList.remove("do-anim-once");
    void animBox2.offsetWidth;
    animBox2.classList.add("do-anim-once");
  });
}

// animationiteration
const animBox3 = document.getElementById("anim-box3");
const btnAnim3Start = document.getElementById("btn-anim3-start");
const btnAnim3Stop = document.getElementById("btn-anim3-stop");
if (animBox3) {
  let iterCount = 0;
  animBox3.addEventListener("animationiteration", (e) => {
    iterCount++;
    log(
      "anim-iter",
      `animationiteration #${iterCount} | elapsedTime: ${e.elapsedTime.toFixed(2)}s`,
    );
  });
  btnAnim3Start?.addEventListener("click", () => {
    iterCount = 0;
    animBox3.classList.add("do-anim-iter");
  });
  btnAnim3Stop?.addEventListener("click", () => {
    animBox3.classList.remove("do-anim-iter");
    log("anim-iter", `animatsiya to'xtatildi`);
  });
}

// animationcancel
const animBox4 = document.getElementById("anim-box4");
const btnAnim4Start = document.getElementById("btn-anim4-start");
const btnAnim4Cancel = document.getElementById("btn-anim4-cancel");
if (animBox4) {
  animBox4.addEventListener("animationcancel", (e) => {
    log(
      "anim-cancel",
      `animationcancel | animationName: "${e.animationName}" | bekor qilindi!`,
    );
  });
  animBox4.addEventListener("animationstart", () => {
    log("anim-cancel", `animatsiya boshlandi — bekor qilish tugmasini bosing`);
  });
  btnAnim4Start?.addEventListener("click", () => {
    animBox4.classList.remove("do-anim-iter");
    void animBox4.offsetWidth;
    animBox4.classList.add("do-anim-iter");
  });
  btnAnim4Cancel?.addEventListener("click", () => {
    animBox4.style.display = "none"; // animationcancel ni ishga tushiradi
    setTimeout(() => {
      animBox4.style.display = "";
      animBox4.classList.remove("do-anim-iter");
    }, 50);
  });
}

/* ============================================================
   11. TRANSITION EVENTS
   ============================================================ */

function setupTransition(boxId, btnId, logStart, logEnd, logRun, logCancel) {
  const box = document.getElementById(boxId);
  const btn = document.getElementById(btnId);
  if (!box || !btn) return;

  if (logStart) {
    box.addEventListener("transitionstart", (e) => {
      log(
        logStart,
        `transitionstart | property: "${e.propertyName}" | duration: ${e.elapsedTime.toFixed(2)}s`,
      );
    });
  }
  if (logEnd) {
    box.addEventListener("transitionend", (e) => {
      log(
        logEnd,
        `transitionend | property: "${e.propertyName}" | elapsedTime: ${e.elapsedTime.toFixed(2)}s ✅`,
      );
    });
  }
  if (logRun) {
    box.addEventListener("transitionrun", (e) => {
      log(
        logRun,
        `transitionrun | property: "${e.propertyName}" | (delay oldidan ham ishlaydi)`,
      );
    });
  }

  btn.addEventListener("click", () => {
    box.classList.toggle("moved");
  });
}

setupTransition("trans-box1", "btn-trans1", "trans-start", null, null, null);
setupTransition("trans-box2", "btn-trans2", null, "trans-end", null, null);
setupTransition("trans-box3", "btn-trans3", null, null, "trans-run", null);

// transitioncancel
const transBox4 = document.getElementById("trans-box4");
const btnTrans4Start = document.getElementById("btn-trans4-start");
const btnTrans4Cancel = document.getElementById("btn-trans4-cancel");
if (transBox4) {
  transBox4.addEventListener("transitioncancel", (e) => {
    log(
      "trans-cancel",
      `transitioncancel | property: "${e.propertyName}" | o'rtada bekor qilindi!`,
    );
  });
  transBox4.addEventListener("transitionstart", () => {
    log(
      "trans-cancel",
      `transitionstart | 0.5s dan keyin bekor qilish tugmasini bosing`,
    );
  });
  transBox4.addEventListener("transitionend", () => {
    log("trans-cancel", `transitionend | to'liq tugadi (bekor qilinmadi)`);
  });
  btnTrans4Start?.addEventListener("click", () => {
    transBox4.classList.add("moved");
  });
  btnTrans4Cancel?.addEventListener("click", () => {
    // transition o'rtasida display o'zgartirish — transitioncancel ni ishga tushiradi
    transBox4.style.display = "none";
    setTimeout(() => {
      transBox4.style.display = "";
      transBox4.classList.remove("moved");
    }, 30);
  });
}
