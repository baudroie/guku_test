/* ===== 背景色をセクションごとに変える ===== */
const initialBgColor = "#E0F4FF";
document.body.style.background = initialBgColor;

/* ===== 背景色をセクションごとに変える（中央判定） ===== */
const sections = document.querySelectorAll("section");

function updateSectionBackground() {

    /* ---- 一番上に戻ったら初期色 ---- */
    if (window.scrollY < 50) {   // ← 50は余裕を持たせた値（0でもOK）
        document.body.style.background = initialBgColor;
        return;
    }

    const triggerPoint = window.innerHeight * 0.6; 
    let currentSection = null;

    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();

        if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
            currentSection = sec;
        }
    });

    if (currentSection) {
        const color = currentSection.dataset.bgcolor;
        if (color) {
            document.body.style.background = color;
        }
    }
}

window.addEventListener("scroll", updateSectionBackground);
window.addEventListener("resize", updateSectionBackground);
updateSectionBackground();

/* ===== フェードイン ===== */
const fadeElements = document.querySelectorAll('.event-fade');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('show');
    });
}, { threshold: 0.2 });
fadeElements.forEach(el => observer.observe(el));


// script.js (ご提示のファイルと同じ)
const main = document.getElementById("main");
const foot_banner = document.querySelector('.js-foot-banner');

function scrollAdd() {
    const scrollY = window.scrollY;

    if (scrollY > 200) {
        foot_banner.classList.add("active");
    } else {
        foot_banner.classList.remove("active");
    }
}

// スクロール時
window.addEventListener('scroll', scrollAdd);

// DOM構築完了時
window.addEventListener('DOMContentLoaded', scrollAdd);

// 完全読み込み後
window.addEventListener('load', () => {
    main.classList.add("active");
    scrollAdd();
});

// ★ 念のため即時実行
scrollAdd();