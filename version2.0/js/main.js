/* ============================================
   主要交互与渲染逻辑
   ============================================
   - 从 data/content.js 渲染动态、论文、方法、荣誉、学术服务、合作机构
   - 从 data/stats.json 读取由 GitHub Actions 自动同步的 Google Scholar 数据
   - 顶部导航随滚动高亮
   - 语言切换（同步 <html lang>、标题、邮箱悬停提示）
   - 邮箱点击复制（不使用 mailto:）
   - 折叠区块 & 代表作「显示全部」
   ============================================ */

let currentLang = 'zh';

// 辅助函数：把字符串或 { zh, en } 转成双语 HTML 片段
function bi(val) {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return `<span class="lang-zh">${val.zh}</span><span class="lang-en lang-hidden">${val.en}</span>`;
}

// 渲染最新动态
function renderNews() {
    const el = document.getElementById('news-list');
    if (!el || typeof SITE_DATA === 'undefined') return;
    el.innerHTML = SITE_DATA.news.map(item => `
        <div class="news-item">
            <div class="news-date">${item.date}</div>
            <div class="news-content">${bi(item.text)}</div>
        </div>
    `).join('');
}

// 渲染代表性论文
function renderPublications() {
    const el = document.getElementById('publications-content');
    if (!el || typeof SITE_DATA === 'undefined') return;

    const pubs = SITE_DATA.publications;
    const extraCount = pubs.filter(p => p.extra).length;

    const articlesHtml = pubs.map(p => {
        const titleContent = bi(p.title);
        const titleHtml = p.url
            ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer">${titleContent}</a>`
            : titleContent;

        const badgesHtml = (p.badges || []).map(b =>
            `<span class="badge badge-${b.type || 'cas'}">${bi(b.text)}</span>`
        ).join('');

        const pdfHtml = p.pdf
            ? `<a class="pub-link" href="${p.pdf}" target="_blank" rel="noopener noreferrer">PDF</a>`
            : '';

        const noteHtml = p.note ? `<p class="pub-note">${bi(p.note)}</p>` : '';

        return `
            <article class="pub${p.extra ? ' pub-extra' : ''}">
                <div class="pub-year">${p.year}</div>
                <div class="pub-body">
                    <h3 class="pub-title">${titleHtml}</h3>
                    <p class="pub-authors">${bi(p.authors)}</p>
                    <p class="pub-venue">${bi(p.venue)}</p>
                    <div class="pub-meta">${badgesHtml}${pdfHtml}</div>
                    ${noteHtml}
                </div>
            </article>
        `;
    }).join('');

    const moreHtml = extraCount > 0 ? `
        <div class="pub-more-wrap">
            <button class="pub-more" type="button" onclick="togglePubMore(this)" aria-expanded="false" data-extra-count="${extraCount}">
                <span class="pub-more-zh lang-zh">显示全部（${extraCount} 篇）</span>
                <span class="pub-more-en lang-en lang-hidden">Show all (${extraCount})</span>
            </button>
        </div>
    ` : '';

    el.innerHTML = articlesHtml + moreHtml;
}

// 渲染研究方法与技能
function renderSkills() {
    const el = document.getElementById('skills-list');
    if (!el || typeof SITE_DATA === 'undefined') return;
    el.innerHTML = SITE_DATA.skills.map(s => `
        <div class="skill-row">
            <dt>${bi(s.title)}</dt>
            <dd>${bi(s.desc)}</dd>
        </div>
    `).join('');
}

// 渲染荣誉与奖励
function renderHonors() {
    const el = document.getElementById('honors-list');
    if (!el || typeof SITE_DATA === 'undefined') return;
    el.innerHTML = SITE_DATA.honors.map(g => `
        <div class="honor-group">
            <h4 class="honor-group-title">${bi(g.group)}</h4>
            <ul class="honor-list">
                ${g.items.map(it => `
                    <li><span class="honor-date">${it.date}</span><span>${bi(it.text)}</span></li>
                `).join('')}
            </ul>
        </div>
    `).join('');
}

// 渲染学术服务
function renderService() {
    const el = document.getElementById('service-list');
    if (!el || typeof SITE_DATA === 'undefined') return;
    el.innerHTML = SITE_DATA.service.map(s => `
        <div class="service-row">
            <strong>${bi(s.label)}</strong>${s.breakLine ? '<br>' : ' — '}${bi(s.content)}
        </div>
    `).join('');
}

// 渲染合作机构列表
function renderPartners() {
    const el = document.getElementById('partners-list');
    if (!el || typeof SITE_DATA === 'undefined') return;
    const title = `<h3 class="partners-title"><span class="lang-zh">合作机构</span><span class="lang-en lang-hidden">Partner Institutions</span></h3>`;
    const groups = SITE_DATA.institutions.map(g => `
        <div class="partner-group">
            <div class="partner-group-title">${bi(g.group)}</div>
            <ul class="partner-list">
                ${g.items.map(it => `<li${g.isCurrent ? ' class="current"' : ''}>${bi(it)}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    el.innerHTML = title + groups;
}

// 同步统计数字（先应用 content.js 默认值，再异步尝试读取 data/stats.json）
function applyStats(stats) {
    if (!stats) return;
    document.querySelectorAll('[data-stat]').forEach(el => {
        const key = el.getAttribute('data-stat');
        if (key === 'citationsText' && stats.citations != null) {
            el.textContent = stats.citations;
        } else if (stats[key] != null) {
            el.textContent = stats[key];
        }
    });
}

async function syncStats() {
    if (typeof SITE_DATA !== 'undefined' && SITE_DATA.stats) {
        applyStats(SITE_DATA.stats);
    }
    try {
        const resp = await fetch('data/stats.json', { cache: 'no-store' });
        if (!resp.ok) return;
        const liveStats = await resp.json();
        applyStats(liveStats);
    } catch (_) {
        // 本地直接双击打开 HTML 或离线时静默回退到静态数字
    }
}

// 更新邮箱悬停提示文案
function updateEmailTooltip(toEn) {
    const box = document.getElementById('sidebar-email');
    if (!box) return;
    const title = toEn ? box.getAttribute('data-title-en') : box.getAttribute('data-title-zh');
    if (title) box.setAttribute('title', title);
}

// 语言切换
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    const toEn = currentLang === 'en';

    document.querySelectorAll('.lang-zh').forEach(el => el.classList.toggle('lang-hidden', toEn));
    document.querySelectorAll('.lang-en').forEach(el => el.classList.toggle('lang-hidden', !toEn));

    document.documentElement.lang = toEn ? 'en' : 'zh-CN';
    document.title = toEn
        ? 'Xiaoyan Chu | GenAI in Education Researcher'
        : '楚肖燕 Xiaoyan Chu - GenAI in Education Researcher';

    updateEmailTooltip(toEn);

    const box = document.getElementById('publications-content');
    const btn = document.querySelector('.pub-more');
    if (box && btn) updatePubMoreLabel(btn, box.classList.contains('show-all'));

    if (typeof window.refreshMapLabels === 'function') window.refreshMapLabels();
}

// 折叠区块（方法 / 荣誉 / 学术服务）
function toggleSection(contentId) {
    const content = document.getElementById(contentId);
    const icon = document.getElementById(contentId.replace('-content', '-icon'));
    if (!content) return;

    const open = content.classList.toggle('open');
    if (icon) icon.classList.toggle('open', open);

    const header = content.previousElementSibling;
    if (header && header.hasAttribute('aria-expanded')) {
        header.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
}

// 代表作：显示全部 / 收起
function updatePubMoreLabel(btn, on) {
    const count = btn.getAttribute('data-extra-count') || document.querySelectorAll('.pub-extra').length;
    const zh = btn.querySelector('.pub-more-zh');
    const en = btn.querySelector('.pub-more-en');
    if (zh) zh.textContent = on ? '收起' : `显示全部（${count} 篇）`;
    if (en) en.textContent = on ? 'Show less' : `Show all (${count})`;
}

function togglePubMore(btn) {
    const box = document.getElementById('publications-content');
    if (!box) return;

    const on = box.classList.toggle('show-all');
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    updatePubMoreLabel(btn, on);
}

// 邮箱点击复制（不触发 mailto:）
function initEmailCopy() {
    const box = document.getElementById('sidebar-email');
    if (!box) return;
    const status = box.querySelector('.sidebar-email-copied');
    let timer;

    box.addEventListener('click', async function () {
        const email = box.getAttribute('data-email');
        if (!email) return;
        try {
            await navigator.clipboard.writeText(email);
            if (status) {
                status.textContent = currentLang === 'zh' ? '已复制' : 'Copied';
                clearTimeout(timer);
                timer = setTimeout(() => { status.textContent = ''; }, 1800);
            }
        } catch (_) {
            // 浏览器不支持剪贴板 API 时仍可通过选中文本复制
        }
    });
}

// 顶部导航：滚动时高亮当前区块
function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.topbar-nav a[href^="#"]'));
    const items = links
        .map(a => ({ a, el: document.querySelector(a.getAttribute('href')) }))
        .filter(x => x.el);
    if (!items.length) return;

    let ticking = false;
    function update() {
        ticking = false;
        const offset = window.innerWidth <= 820 ? 88 : 84;
        let current = items[0];
        for (const it of items) {
            if (it.el.getBoundingClientRect().top - offset <= 0) current = it;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            current = items[items.length - 1];
        }
        items.forEach(it => it.a.classList.toggle('active', it === current));
    }
    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
}

document.addEventListener('DOMContentLoaded', function () {
    renderNews();
    renderPublications();
    renderSkills();
    renderHonors();
    renderService();
    renderPartners();
    syncStats();
    initEmailCopy();
    updateEmailTooltip(currentLang === 'en');

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href.length < 2) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    initScrollSpy();
    initHeroNetwork();
});

/* ---------- 首屏背景：会跟随鼠标的网络节点 ---------- */
function initHeroNetwork() {
    const canvas = document.querySelector('.hero-net');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, nodes = [], rgb = '18,87,168';
    const mouse = { x: -9999, y: -9999, on: false };
    const LINK = 130, REACH = 170;

    function readColor() {
        const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
        const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
        if (!m) return;
        let hex = m[1];
        if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
        rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',');
    }

    function resize() {
        const r = canvas.getBoundingClientRect();
        w = r.width; h = r.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.max(18, Math.min(60, Math.round(w * h / 14000)));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
            r: 2 + Math.random() * 3.5
        }));
    }

    function step() {
        for (const n of nodes) {
            if (mouse.on) {
                const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
                if (d < REACH && d > 1) { n.vx += dx / d * 0.012; n.vy += dy / d * 0.012; }
            }
            n.vx *= 0.985; n.vy *= 0.985;
            const sp = Math.hypot(n.vx, n.vy);
            if (sp < 0.06) { n.vx += (Math.random() - 0.5) * 0.02; n.vy += (Math.random() - 0.5) * 0.02; }
            n.x += n.vx; n.y += n.vy;
            if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
            if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
        }
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < LINK) {
                    ctx.strokeStyle = `rgba(${rgb},${0.2 * (1 - d / LINK)})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            if (mouse.on) {
                const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
                if (d < REACH) {
                    ctx.strokeStyle = `rgba(${rgb},${0.38 * (1 - d / REACH)})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
        }
        for (const n of nodes) {
            let boost = 0;
            if (mouse.on) { const d = Math.hypot(n.x - mouse.x, n.y - mouse.y); if (d < REACH) boost = 1 - d / REACH; }
            ctx.fillStyle = `rgba(${rgb},${0.22 + boost * 0.35})`;
            ctx.beginPath(); ctx.arc(n.x, n.y, n.r + boost * 1.5, 0, Math.PI * 2); ctx.fill();
        }
    }

    let raf = 0, visible = true;
    function loop() {
        step(); draw();
        raf = (visible && !document.hidden) ? requestAnimationFrame(loop) : 0;
    }
    function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }

    readColor();
    resize();
    draw();
    if (reduce) { window.addEventListener('resize', () => { resize(); draw(); }); return; }

    window.addEventListener('mousemove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
        mouse.on = mouse.y > -80 && mouse.y < r.height + 80;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { mouse.on = false; });
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(resize, 150); });
    document.addEventListener('visibilitychange', start);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); }).observe(canvas);
    }
    start();
}
