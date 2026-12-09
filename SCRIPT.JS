/* =====================================================
   श्री हनुमान वानर सेवा – extra features (script.js)
   - Welcome popup (alert ki jagah, session me ek baar)
   - Scroll progress bar
   - Back-to-top button
   - Active menu highlight
   - Scroll reveal animation
   - WhatsApp / Share button
   Is file me apna CSS bhi hai, alag style.css ki zarurat nahi.
   ===================================================== */
document.addEventListener("DOMContentLoaded", function () {
  console.log("Shri Hanuman Vanar Seva Website Started!");

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SITE_TEXT = "🚩 जय श्री राम! श्री हनुमान वानर सेवा – बंदरों के लिए फल, भोजन और पानी की सेवा में आप भी जुड़ें।";

  /* ---------- CSS inject ---------- */
  const css = document.createElement("style");
  css.textContent = `
  #progress{position:fixed;top:0;left:0;height:4px;width:0;z-index:100;background:linear-gradient(90deg,#ffd27a,#ff9d1c,#e63b1f)}
  #toTop{position:fixed;left:18px;bottom:18px;z-index:55;width:50px;height:50px;border-radius:50%;border:1px solid rgba(255,210,122,.4);background:rgba(26,11,4,.9);color:#ffd27a;font-size:1.3rem;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(10px);transition:.25s}
  #toTop.show{opacity:1;pointer-events:auto;transform:none}
  nav a.active:not(.cta){background:rgba(224, 102, 26, 0.16);color:#ffd27a;opacity:1}
  .rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
  .rv.in{opacity:1;transform:none}
  #welcome{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:20px;background:rgba(10,4,1,.78);backdrop-filter:blur(6px)}
  #welcome[hidden]{display:none}
  .w-box{position:relative;width:min(460px,100%);text-align:center;padding:38px 28px 30px;border-radius:28px;color:#fff4e2;
    background:radial-gradient(400px 260px at 50% 0,rgba(255,157,28,.45),transparent 70%),#26110a;border:1px solid rgba(255,210,122,.35);box-shadow:0 30px 80px -20px rgba(255,157,28,.55);animation:wpop .5s cubic-bezier(.2,.8,.2,1)}
  @keyframes wpop{from{opacity:0;transform:scale(.9) translateY(20px)}to{opacity:1;transform:none}}
  .w-box .flag{font-size:3.4rem;line-height:1}
  .w-box h3{font-family:"Yatra One",Hind,serif;font-weight:400;font-size:1.9rem;color:#ffd27a;margin:10px 0 6px}
  .w-box p{color:#e8cfae;font-size:1.05rem;line-height:1.6;margin-bottom:14px}
  .w-quote{border-top:1px dashed rgba(255,210,122,.35);border-bottom:1px dashed rgba(255,210,122,.35);padding:12px 6px;margin:14px 0 22px;color:#ffd27a;font-size:1.1rem}
  .w-btns{display:grid;gap:10px}
  .w-btns a,.w-btns button{padding:14px;border-radius:99px;border:0;font:700 1.02rem Hind,sans-serif;cursor:pointer;text-decoration:none;display:block}
  .w-go{background:linear-gradient(135deg,#ff9d1c,#e63b1f);color:#fff}
  .w-skip{background:transparent;color:#d8bd9a;border:1px solid rgba(255,210,122,.3)!important}
  .w-x{position:absolute;top:12px;right:14px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:1.1rem;cursor:pointer}
  .share{display:inline-flex;gap:8px;align-items:center;margin-top:18px;padding:12px 24px;border-radius:99px;background:#25d366;color:#05260f;font:700 1rem Hind,sans-serif;text-decoration:none;border:0;cursor:pointer}
  @media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.w-box{animation:none}}
  `;
  document.head.appendChild(css);

  /* ---------- Welcome popup (alert ki jagah) ---------- */
  const quotes = [
    "जीव सेवा ही सच्ची प्रभु सेवा है।",
    "दया ही धर्म का मूल है।",
    "छोटी-सी सेवा भी बड़ा पुण्य बनती है।",
    "जहाँ करुणा है, वहीं भक्ति है।"
  ];
  let seen = false;
  try { seen = sessionStorage.getItem("welcomeSeen") === "1"; } catch (e) {}

  if (!seen) {
    const w = document.createElement("div");
    w.id = "welcome";
    w.setAttribute("role", "dialog");
    w.setAttribute("aria-modal", "true");
    w.setAttribute("aria-label", "स्वागत");
    w.innerHTML = `
      <div class="w-box">
        <button class="w-x" aria-label="बंद करें">✕</button>
        <div class="flag">🚩</div>
        <h3>जय श्री राम!</h3>
        <p>वानर सेवा में आपका स्वागत है।<br>आपका छोटा-सा सहयोग किसी जीव के लिए उम्मीद बन सकता है।</p>
        <div class="w-quote">“${quotes[Math.floor(Math.random() * quotes.length)]}”</div>
        <div class="w-btns">
          <a class="w-go" href="#donate">❤️ सेवा के लिए सहयोग करें</a>
          <button class="w-skip" type="button">वेबसाइट देखें</button>
        </div>
      </div>`;
    document.body.appendChild(w);

    const close = () => {
      w.hidden = true;
      document.body.style.overflow = "";
      try { sessionStorage.setItem("welcomeSeen", "1"); } catch (e) {}
      document.removeEventListener("keydown", onKey);
    };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    w.querySelector(".w-x").onclick = close;
    w.querySelector(".w-skip").onclick = close;
    w.querySelector(".w-go").onclick = close;
    w.addEventListener("click", e => { if (e.target === w) close(); });
    w.querySelector(".w-go").focus();
  }

  /* ---------- Scroll progress + back to top ---------- */
  const bar = document.createElement("div");
  bar.id = "progress";
  document.body.appendChild(bar);

  const toTop = document.createElement("button");
  toTop.id = "toTop";
  toTop.type = "button";
  toTop.setAttribute("aria-label", "ऊपर जाएँ");
  toTop.textContent = "↑";
  toTop.onclick = () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  document.body.appendChild(toTop);

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    toTop.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active menu highlight ---------- */
  const links = [...document.querySelectorAll("nav a[href^='#']")];
  if ("IntersectionObserver" in window) {
    const map = new Map();
    links.forEach(a => {
      const sec = document.querySelector(a.getAttribute("href"));
      if (sec) map.set(sec, a);
    });
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove("active"));
          map.get(en.target).classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, sec) => spy.observe(sec));

    /* ---------- Scroll reveal ---------- */
    if (!reduceMotion) {
      const items = document.querySelectorAll(".card, .val, .gal div, .lead, section h2");
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      items.forEach(el => {
        if (el.closest(".hero")) return;
        el.classList.add("rv");
        io.observe(el);
      });
    }
  }

  /* ---------- WhatsApp / Share button (footer me) ---------- */
  const footer = document.querySelector("footer .wrap");
  if (footer) {
    const s = document.createElement("button");
    s.type = "button";
    s.className = "share";
    s.textContent = "📲 दोस्तों के साथ शेयर करें";
    s.onclick = async () => {
      const data = { title: document.title, text: SITE_TEXT, url: location.href };
      if (navigator.share) {
        try { await navigator.share(data); } catch (e) {}
      } else {
        window.open("https://wa.me/?text=" + encodeURIComponent(SITE_TEXT + " " + location.href), "_blank", "noopener");
      }
    };
    footer.appendChild(s);
  }
});
