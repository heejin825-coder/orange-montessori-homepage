/* 홈페이지를 그려 주는 파일입니다. 내용은 content.js 에서 바꾸세요. (이 파일은 고치지 않아도 됩니다) */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = SITE;

function head(icon, title, text) {
  return `<div class="sec-head reveal"><div class="icon">${icon}</div><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
}

// 카드 한 장
const card = (p, n = 0) => `<div class="prog reveal c${n % 5}">
  <div class="prog-img${p.photo ? "" : " no-photo"}">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : `<span class="icon-bubble">${esc(p.icon)}</span>`}</div>
  <div class="prog-body"><h4>${p.photo ? esc(p.icon) + " " : ""}${esc(p.name)}${p.age ? ` <small class="age">${esc(p.age)}</small>` : ""}</h4><p>${esc(p.text)}</p>
    ${p.tags ? `<div class="prog-tags">${p.tags.map((t) => `<span>#${esc(t)}</span>`).join("")}</div>` : ""}</div>
</div>`;
// rows: [2, 3] 처럼 주면 윗줄 2장 · 아랫줄 3장으로 가운데 맞춰 나눕니다. rowLabels 로 줄 이름도 달 수 있어요
const cardRows = (items, rows, labels, cls) => {
  if (!rows) return `<div class="programs ${cls}">${items.map((p, n) => card(p, n)).join("")}</div>`;
  let i = 0;
  return rows.map((n, r) => {
    const start = i, part = items.slice(i, i + n); i += n;
    return `${labels && labels[r] ? `<p class="row-label reveal">${esc(labels[r])}</p>` : ""}<div class="card-row ${cls}">${part.map((p, k) => card(p, start + k)).join("")}</div>`;
  }).join("");
};

const sections = [];

// 맨 위 큰 사진
sections.push({
  id: "top", menu: "홈",
  html: `<section class="hero${S.hero.layout === "split" ? " split" : ""}" id="top">
    ${S.hero.layout === "split" ? "" : `<div class="hero-bg" style="background-image:url('${esc(S.hero.photo)}')"></div>`}
    <div class="wrap"><div class="hero-text">
      <h1>${esc(S.hero.title)}</h1>
      ${S.hero.tags ? `<div class="hero-tags">${S.hero.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      <p>${esc(S.hero.text)}</p>
      <div class="hero-btns">
        ${S.links.waitlist ? `<a class="btn btn-main" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">${esc(S.hero.button1)} ✏️</a>` : ""}
        ${S.enroll.show ? `<a class="btn btn-ghost" href="#enroll">${esc(S.hero.button2)} 🌿</a>` : ""}
      </div>
      ${S.links.instagram ? `<a class="hero-insta" href="${esc(S.links.instagram)}" target="_blank" rel="noopener">📷 인스타그램에서 아이들의 하루 보기 →</a>` : ""}
    </div>
    ${S.hero.layout === "split" ? `<div class="hero-photo"><img src="${esc(S.hero.photo)}" alt="${esc(S.name)} 전경"></div>` : ""}
    </div>
    <a class="scroll-hint" href="#${S.day.show ? "day" : "about"}" aria-label="아래로">⌄</a>
  </section>`,
});

if (S.day.show) sections.push({
  id: "day", menu: S.day.title,
  html: `<section class="block" id="day"><div class="wrap">
    ${head("🌱", S.day.title, S.day.text)}
    <div class="day-photos reveal">${S.day.photos.map((p) => `<img src="${esc(p)}" alt="">`).join("")}</div>
    <div class="badges reveal">${S.day.badges.map((b) => `<span class="badge">${esc(b.icon)} ${esc(b.text)}</span>`).join("")}</div>
  </div></section>`,
});

if (S.about.show) sections.push({
  id: "about", menu: S.about.title,
  html: `<section class="block" id="about"><div class="wrap">
    ${head("🏡", S.about.title)}
    <div class="about">
      <div class="about-photo reveal"><img src="${esc(S.about.photo)}" alt=""></div>
      <div class="reveal">
        <h3>${esc(S.about.headline)}</h3>
        <p class="greet">${esc(S.about.greeting)}</p>
        <p class="sign">— ${esc(S.about.sign)}</p>
        <div class="highlights">${S.about.highlights.map((h) => `<div class="hl"><b>${esc(h.big)}</b><span>${esc(h.small)}</span></div>`).join("")}</div>
      </div>
    </div>
  </div></section>`,
});

if (S.edu.show) sections.push({
  id: "edu", menu: S.edu.title,
  html: `<section class="block" id="edu"><div class="wrap">
    ${head("🌳", S.edu.title)}
    <p class="quote reveal">${esc(S.edu.quote)}</p>
    ${S.edu.quoteBy ? `<p class="quote-by reveal">${esc(S.edu.quoteBy)}</p>` : ""}
    <p class="edu-text reveal">${esc(S.edu.text)}</p>
    ${S.edu.pillars ? `<div class="pillars">${S.edu.pillars.map((p) => `<div class="pillar reveal">
      <div class="pillar-icon">${esc(p.icon)}</div>
      <span class="pillar-age">${esc(p.age)}</span>
      <h4>${esc(p.name)}</h4><p>${esc(p.text)}</p>
    </div>`).join("")}</div>` : ""}
    ${S.edu.programsTitle ? `<h3 class="sub-title reveal">${esc(S.edu.programsTitle)}</h3>` : ""}
    ${cardRows(S.edu.programs, S.edu.rows, S.edu.rowLabels, "cards-edu")}
  </div></section>`,
});

// 카드 모양 칸 (우리 반 소개, 시설 둘러보기)
const cardSection = (key, icon) => {
  const d = S[key];
  if (!d || !d.show) return;
  sections.push({
    id: key, menu: d.menu || d.title,
    html: `<section class="block" id="${key}"><div class="wrap">
      ${head(icon, d.title, d.text)}
      ${cardRows(d.items, d.rows, d.rowLabels, "cards-" + key)}
    </div></section>`,
  });
};
cardSection("classes", "🏫");
cardSection("facility", "🏡");

if (S.routine.show) sections.push({
  id: "routine", menu: "하루 일과",
  html: `<section class="block" id="routine"><div class="wrap">
    ${head("⏰", S.routine.title)}
    <div class="routine">${S.routine.items.map((r) => `<div class="r-item reveal">
      <div class="r-time">${esc(r.time)}</div><div class="r-dot"></div>
      <div class="r-body"><b>${esc(r.name)}</b><p>${esc(r.text)}</p></div>
    </div>`).join("")}</div>
  </div></section>`,
});

if (S.story.show) sections.push({
  id: "story", menu: S.story.title,
  html: `<section class="block" id="story"><div class="wrap">
    ${head("📷", S.story.title)}
    <div class="stories">${S.story.items.map((it) => `<div class="story reveal" data-src="${esc(it.photo)}" data-text="${esc(it.text)}">
      <img src="${esc(it.photo)}" alt="${esc(it.text)}"><p>${esc(it.text)}</p></div>`).join("")}</div>
    ${S.story.moreLink ? `<div class="more"><a class="btn btn-main" href="${esc(S.story.moreLink)}" target="_blank" rel="noopener">${esc(S.story.moreText)} →</a></div>` : ""}
  </div></section>`,
});

if (S.enroll.show) sections.push({
  id: "enroll", menu: S.enroll.title,
  html: `<section class="block" id="enroll"><div class="wrap">
    ${head("🎒", S.enroll.title)}
    <div class="enroll">
      <div class="e-card reveal"><h4>보육 시간</h4>
        <div class="hours">${S.enroll.hours.map((h) => `<div><span>${esc(h.name)}</span><b>${esc(h.time)}</b></div>`).join("")}</div>
      </div>
      <div class="e-card reveal"><h4>입소 절차</h4>
        <div class="steps">${S.enroll.steps.map((s) => `<span class="step">${esc(s)}</span>`).join('<span class="arrow">→</span>')}</div>
        <p class="e-note">${esc(S.enroll.note)}</p>
        <div class="call">
          ${S.phone ? `<a class="btn btn-main" href="tel:${esc(S.phone.replace(/[^0-9]/g, ""))}">📞 ${esc(S.phone)}</a>` : ""}
          ${S.links.waitlist ? `<a class="btn btn-ghost" style="border:1px solid var(--line)" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">입소대기 신청</a>` : ""}
        </div>
      </div>
    </div>
    ${S.enroll.wait && S.links.waitlist ? `<div class="wait reveal" id="wait">
      <div class="wait-text"><h3>✏️ ${esc(S.enroll.wait.title)}</h3><p>${esc(S.enroll.wait.text)}</p>
        <a class="btn btn-main wait-btn" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">${esc(S.enroll.wait.button)} →</a></div>
      <ol class="wait-steps">${S.enroll.wait.steps.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join("")}</ol>
    </div>` : ""}
  </div></section>`,
});

if (S.location.show) {
  const q = encodeURIComponent(S.address);
  sections.push({
    id: "location", menu: S.location.title,
    html: `<section class="block" id="location"><div class="wrap">
      ${head("📍", S.location.title)}
      <div class="loc">
        ${S.location.showMap ? `<div class="map reveal"><iframe loading="lazy" src="https://maps.google.com/maps?q=${q}&z=16&output=embed" title="지도"></iframe></div>` : ""}
        <div class="loc-info reveal">
          <div class="loc-row"><small>주소</small><b>${esc(S.address)}</b></div>
          <div class="loc-row"><small>전화</small><b>${esc(S.phone)}</b></div>
          <div class="map-links">
            <a href="https://map.kakao.com/?q=${q}" target="_blank" rel="noopener">카카오맵으로 보기</a>
            <a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버지도로 보기</a>
          </div>
        </div>
      </div>
    </div></section>`,
  });
}

/* ---------- 화면에 그리기 ---------- */
document.getElementById("main").innerHTML = sections.map((s) => s.html).join("");
document.getElementById("navList").innerHTML = sections.map((s) => `<li><a href="#${s.id}">${esc(s.menu)}</a></li>`).join("")
  + (S.links.instagram ? `<li><a class="nav-insta" href="${esc(S.links.instagram)}" target="_blank" rel="noopener" aria-label="인스타그램" title="인스타그램">📷<span> 인스타그램</span></a></li>` : "")
  + (S.links.waitlist ? `<li><a class="nav-cta" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">입소대기 신청</a></li>` : "");

document.title = S.name;
document.querySelector('meta[name="description"]').content = S.description;
document.querySelector('meta[property="og:title"]').content = S.name;
document.querySelector('meta[property="og:description"]').content = S.description;
document.getElementById("brandName").textContent = S.name;
document.getElementById("brandSub").textContent = S.subName;
if (S.logo) document.getElementById("brandLogo").innerHTML = `<img src="${esc(S.logo)}" alt="">`;

document.getElementById("footName").textContent = S.name;
document.getElementById("footInfo").innerHTML = `${S.address ? esc(S.address) + "<br>" : ""}☎ ${esc(S.phone)}`;
document.getElementById("footCopy").textContent = `© ${new Date().getFullYear()} ${S.name}`;
const linkNames = { blog: "블로그", instagram: "📷 인스타그램", cafe: "카페·밴드", waitlist: "아이사랑 입소대기 신청" };
document.getElementById("footLinks").innerHTML = Object.entries(S.links)
  .filter(([, u]) => u)
  .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${linkNames[k] || k}</a>`)
  .join("");

/* 휴대폰에서 언제든 누를 수 있는 전화 상담 단추 */
if (S.phone) document.body.insertAdjacentHTML("beforeend",
  `<a class="float-call" href="tel:${esc(S.phone.replace(/[^0-9]/g, ""))}" aria-label="전화 상담">📞 <span>전화 상담</span></a>`);

/* 화면 오른쪽에 늘 떠 있는 바로가기 (인스타그램 · 입소대기) */
document.body.insertAdjacentHTML("beforeend", `<div class="quick">
  ${S.links.instagram ? `<a class="quick-insta" href="${esc(S.links.instagram)}" target="_blank" rel="noopener"><i>📷</i><span>인스타그램</span></a>` : ""}
  ${S.links.waitlist ? `<a class="quick-wait" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener"><i>✏️</i><span>입소대기</span></a>` : ""}
</div>`);

/* 처음 들어오면 뜨는 안내 팝업 (content.js 의 popup) */
const P = S.popup;
const todayKey = "popupHidden-" + new Date().toISOString().slice(0, 10);
let popupHidden = false;
try { popupHidden = localStorage.getItem(todayKey) === "1"; } catch (e) {}
if (P && P.show && !popupHidden) {
  document.body.insertAdjacentHTML("beforeend", `<div class="popup" id="popup" role="dialog" aria-modal="true" aria-labelledby="popupTitle">
    <div class="popup-box">
      <button class="popup-x" aria-label="닫기">✕</button>
      <img class="popup-orange" src="images/orange.svg" alt="">
      <h3 id="popupTitle">${esc(P.title)}</h3>
      <p>${esc(P.text)}</p>
      <div class="popup-btns">
        ${S.links.instagram ? `<a class="pop-insta" href="${esc(S.links.instagram)}" target="_blank" rel="noopener">
          <i>📷</i><b>${esc(P.instaTitle)}</b><small>${esc(P.instaText)}</small></a>` : ""}
        ${S.links.waitlist ? `<a class="pop-wait" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">
          <i>✏️</i><b>${esc(P.waitTitle)}</b><small>${esc(P.waitText)}</small></a>` : ""}
      </div>
      <div class="popup-foot">
        <button class="popup-today">오늘 하루 보지 않기</button>
        <button class="popup-close">닫기</button>
      </div>
    </div>
  </div>`);
  const pop = document.getElementById("popup");
  const closePop = () => pop.classList.remove("open");
  setTimeout(() => pop.classList.add("open"), 600);
  pop.addEventListener("click", (e) => { if (e.target === pop) closePop(); });
  pop.querySelector(".popup-x").addEventListener("click", closePop);
  pop.querySelector(".popup-close").addEventListener("click", closePop);
  pop.querySelector(".popup-today").addEventListener("click", () => {
    try { localStorage.setItem(todayKey, "1"); } catch (e) {}
    closePop();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
}

/* ---------- 움직임 ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("solid", S.hero.layout === "split" || window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => {
  nav.classList.toggle("open");
  header.classList.add("solid");
});
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const lb = document.getElementById("lightbox");
document.querySelectorAll(".story").forEach((el) => el.addEventListener("click", () => {
  lb.querySelector("img").src = el.dataset.src;
  lb.querySelector("p").textContent = el.dataset.text;
  lb.classList.add("open");
}));
lb.addEventListener("click", () => lb.classList.remove("open"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });

/* ---------- 마우스를 따라오는 반짝이 (content.js 의 sparkle) ---------- */
if (S.sparkle && matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const colors = ["#ffb347", "#ff8a3d", "#ffd84d", "#ffffff", "#9fd36b"];
  const shapes = ["✦", "✧", "★", "•"];
  let last = 0;
  document.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - last < 28) return;
    last = now;
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    const size = 10 + Math.random() * 12;
    el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;font-size:${size}px;color:${colors[Math.floor(Math.random() * colors.length)]};`
      + `--dx:${(Math.random() - 0.5) * 50}px;--dy:${20 + Math.random() * 40}px;--rot:${(Math.random() - 0.5) * 240}deg;`;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }, { passive: true });
}
