import React, { useEffect, useRef, useState } from 'react';

type Lang = 'en' | 'ar';

const ICON_PATHS: Record<string, string> = {
    facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
    instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    discord: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z',
};

function Icon({ id }: { id: string }) {
    return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" style={{ position: 'absolute', top: '50%', left: '50%', margin: '-12px 0 0 -12px', width: '24px', height: '24px', display: 'block' }}>
            <path d={ICON_PATHS[id]} />
        </svg>
    );
}

const T = {
    en: {
        intro: 'Student, coder and content creator from Egypt.',
        aboutLabel: 'About me',
        about: 'Hi, I am Ahmed. I am a high school student from Egypt who loves programming and code. I run Discord servers, make designs, and create small YouTube videos about Among Us as a hobby. I am always learning something new.',
        about2: 'I am into engineering, electronics and technology. I enjoy learning about computer hardware, processors, graphics cards, electrical circuits, energy, robotics, and artificial intelligence. I like watching people build electronic circuits.',
        about3: 'I started coding in my first year of high school, and I am learning HTML, Python and JavaScript. My goal is to study engineering at university.',
        interestsLabel: 'What I am into',
        interests: ['Engineering', 'Electronics', 'Computer hardware', 'Processors and graphics cards', 'Electrical circuits', 'Energy', 'Robotics', 'Artificial intelligence', 'Studying'],
        gamesLabel: 'Games I play',
        games: ['Among Us', 'Free Fire', 'Mortal Kombat', 'GTA', "Garry's Mod", 'God of War', 'Red Dead Redemption 2'],
        factsLabel: 'Quick facts',
        facts: [
            { label: 'Age', value: '17' },
            { label: 'From', value: 'Egypt' },
            { label: 'Student', value: 'High school' },
            { label: 'Coding', value: 'HTML, Python and JavaScript' },
            { label: 'Goal', value: 'Study engineering' },
        ],
        linksLabel: 'Find me online',
        open: 'Open',
        copy: 'Copy',
        discordNote: 'Discord username',
        closing: 'Tap an icon to open my page in the app, or in your browser if the app is not installed.',
        switchTo: 'العربية',
    },
    ar: {
        intro: 'طالب ومبرمج وصانع محتوى من مصر.',
        aboutLabel: 'نبذة عني',
        about: 'أهلاً، أنا أحمد، طالب في المرحلة الثانوية من مصر، أحب البرمجة والأكواد. أدير سيرفرات ديسكورد، وأصنع تصاميم، وأنشر فيديوهات صغيرة على يوتيوب عن لعبة Among Us كهواية. وأتعلم شيئاً جديداً كل يوم.',
        about2: 'أهتم بالهندسة والإلكترونيات والتكنولوجيا، وأحب التعرف على مكونات الكمبيوتر والمعالجات وكروت الشاشة والدوائر الكهربائية والطاقة والروبوتات والذكاء الاصطناعي. وأكتر حاجة بحبها إني أتفرج على ناس بتركب دوائر إلكترونية.',
        about3: 'بدأت أتعلم البرمجة من أولى ثانوي، وبدرس HTML وبايثون وجافاسكريبت. وهدفي إني أدخل كلية هندسة.',
        interestsLabel: 'اللي بحبه',
        interests: ['الهندسة', 'الإلكترونيات', 'مكونات الكمبيوتر', 'المعالجات وكروت الشاشة', 'الدوائر الكهربائية', 'الطاقة', 'الروبوتات', 'الذكاء الاصطناعي', 'الدراسة'],
        gamesLabel: 'ألعاب بلعبها',
        games: ['أمونج أس', 'فري فاير', 'مورتال كومبات', 'جي تي إيه', 'جاريز مود', 'جود أوف وار', 'ريدد ديد ريدمبشن 2'],
        factsLabel: 'معلومات سريعة',
        facts: [
            { label: 'السن', value: '١٧ سنة' },
            { label: 'البلد', value: 'مصر' },
            { label: 'الدراسة', value: 'طالب ثانوي' },
            { label: 'البرمجة', value: 'HTML وبايثون وجافاسكريبت' },
            { label: 'هدفي', value: 'كلية هندسة' },
        ],
        linksLabel: 'تابعني على',
        open: 'فتح',
        copy: 'نسخ',
        discordNote: 'اسم المستخدم على ديسكورد',
        closing: 'اضغط على الأيقونة لفتح صفحتي في التطبيق، أو في المتصفح لو التطبيق غير مثبّت.',
        switchTo: 'English',
    },
};

const links = [
    { id: 'facebook', name: 'Facebook', handle: 'My profile', href: 'https://www.facebook.com/share/1TTVz2hrDS/', color: '#1877f2' },
    { id: 'instagram', name: 'Instagram', handle: '@ahmed_dibrahem00', href: 'https://www.instagram.com/ahmed_dibrahem00/', color: '#d6249f' },
    { id: 'tiktok', name: 'TikTok', handle: '@mr.x.yt.au', href: 'https://www.tiktok.com/@mr.x.yt.au', color: '#111111' },
    { id: 'youtube', name: 'YouTube', handle: '@mrx_yt_au', href: 'https://youtube.com/@mrx_yt_au', color: '#e11d2e' },
    { id: 'discord', name: 'Discord', handle: 'im_shadow_0', href: '', color: '#5865f2' },
];

// Styles for the matrix background, the moving gradient name and the interest chips.
// They live here so this file works on its own, without touching style.css.
const ADDED_STYLES = `
/* Complete styling for this page, written to survive old browsers too:
   no CSS variables, no flex gap, no inset, no logical properties, no grid.
   Everything the page uses is spelled out here, so a leftover rule in style.css
   cannot repaint a block. */
:root { --ds-page: #040a06; --ds-ink: #e6f5ea; --ds-ink-2: #8fae9c; --ds-hairline: #1e4d33; --ds-raised: #071009; --ds-accent: #00c853; }
body { margin: 0; background: #040a06; color: #e6f5ea; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
.page { position: relative; max-width: 680px; margin: 0 auto; padding: 24px 20px 64px; background: transparent; }
.page > * { position: relative; z-index: 1; }
.page * { border-color: #1e4d33; }
.page hr { border: 0; border-top: 1px solid #2ecc71; background: transparent; }
.page section, .page .group { border-top-color: #2ecc71; }
.page section + section, .page .group + .group { border-top-color: #2ecc71; }
.page section, .page .facts, .page .group { background-color: transparent; }
.ah-matrix { position: fixed; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; opacity: .6; }
.ah-prompt { margin: 8px 0 0; font: 12px/1 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .15em; text-transform: uppercase; color: #7f9c8b; }
.ah-top { margin: -20px 0 0; text-align: right; }
[dir="rtl"] .ah-top { text-align: left; }
.ah-lang { display: inline-block; min-height: 44px; padding: 0 14px; border: 1px solid #1e4d33; background: #071009; color: #6dffa6; font: 13px/42px ui-monospace, Menlo, Consolas, monospace; letter-spacing: .08em; cursor: pointer; border-radius: 0; -webkit-appearance: none; appearance: none; }
.ah-name { margin: 40px 0 0; font-family: "Arial Black", "Arial Bold", Impact, sans-serif; font-weight: 900; font-size: 44px; line-height: .95; letter-spacing: .02em; color: #e8fff0; text-transform: uppercase; }
.ah-name span { display: block; }
@media (min-width: 400px) { .ah-name { font-size: 60px; } }
@media (min-width: 560px) { .ah-name { font-size: 76px; } }
@media (min-width: 680px) { .ah-name { font-size: 96px; } }
.ah-name .ah-grad { color: #00ff6a; }
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .ah-name .ah-grad { background-image: linear-gradient(90deg, #00ff6a, #a8ffc8, #17d65a, #e9ffd9, #00ff6a); background-size: 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: ah-flow 10s linear infinite; }
}
@keyframes ah-flow { from { background-position: 0% 50%; } to { background-position: 300% 50%; } }
@media (prefers-reduced-motion: reduce) { .ah-name .ah-grad { animation: none; } .ah-matrix { opacity: .3; } }
.ah-tag { margin: 18px 0 0; font: 15px/1.5 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .12em; text-transform: uppercase; color: #9dbfa9; }
.ah-arrow { display: inline-block; margin-right: 6px; }
[dir="rtl"] .ah-arrow { margin-right: 0; margin-left: 6px; }
.group { margin-top: 30px; background: transparent; }
.group h2 { margin: 0 0 10px; font: 12px/1 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .15em; text-transform: uppercase; color: #8fae9c; }
.group p { margin: 0 0 12px; font-size: 15px; line-height: 1.7; color: #d6ead9; }
.ah-chips { display: block; margin: 14px 0 -8px; padding: 0; list-style: none; }
.ah-chip { display: inline-block; margin: 0 8px 8px 0; padding: 9px 11px; border: 1px solid #1e4d33; background: #071009; color: #6dffa6; font: 12px/1 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .08em; text-transform: uppercase; }
[dir="rtl"] .ah-chip { margin: 0 0 8px 8px; }
/* Quick facts: dark cards with a green edge, all values spelled out so no older
   rule can repaint them. */
.facts { display: block; margin: 0; }
.facts:after { content: ""; display: table; clear: both; }
.fact { float: left; width: 49%; box-sizing: border-box; margin: 0 2% 10px 0; padding: 12px 14px; border: 1px solid #1e4d33; border-left: 3px solid #00c853; background: #071009; color: #e6f5ea; box-shadow: none; box-shadow: inset 0 0 12px rgba(0, 255, 106, 0.05); }
.fact:nth-child(2n) { margin-right: 0; }
.fact strong { display: block; margin: 0 0 6px; font: 11px/1.4 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .14em; text-transform: uppercase; color: #8fae9c; }
.fact span { color: #e6f5ea; font-size: 14px; line-height: 1.4; }
[dir="rtl"] .fact { float: right; margin: 0 0 10px 2%; border-left: 1px solid #1e4d33; border-right: 3px solid #00c853; }
[dir="rtl"] .fact:nth-child(2n) { margin-left: 0; }
@media (max-width: 380px) { .fact { float: none; width: 100%; margin-right: 0; } [dir="rtl"] .fact { margin-left: 0; } }
.ah-links { display: block; }
.ah-link { display: block; box-sizing: border-box; margin: 0 0 12px; padding: 14px; border: 1px solid #1e4d33; background: #071009; color: #e6f5ea; text-decoration: none; opacity: 1; filter: none; }
.ah-link:after { content: ""; display: table; clear: both; }
a.ah-link:hover { border-color: #00ff6a; background: #0b1a10; }
.ah-icon { float: left; width: 44px; height: 44px; margin: 0 14px 0 0; border-radius: 4px; color: #fff; opacity: 1; filter: none; }
.ah-icon svg { display: block; width: 24px; height: 24px; margin: 10px auto 0; }
.ah-text { display: block; overflow: hidden; }
.ah-text strong { display: block; color: #e6f5ea; text-transform: uppercase; letter-spacing: .1em; font-size: 13px; }
.ah-handle { display: block; color: #9dbfa9; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 13px; word-wrap: break-word; }
.ah-go { float: right; height: 44px; margin-left: 12px; color: #6dffa6; font: 12px/44px ui-monospace, Menlo, Consolas, monospace; letter-spacing: .1em; text-transform: uppercase; }
.ah-go:before { content: "[ "; }
.ah-go:after { content: " ]"; }
.copy-button { float: right; height: 44px; margin-left: 12px; padding: 0 14px; border: 1px solid #1e4d33; background: #071009; color: #6dffa6; font: 12px/42px ui-monospace, Menlo, Consolas, monospace; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; border-radius: 0; -webkit-appearance: none; appearance: none; }
.copy-button:hover { border-color: #00ff6a; color: #9dffc4; }
[dir="rtl"] .ah-icon { float: right; margin: 0 0 0 14px; }
[dir="rtl"] .ah-go, [dir="rtl"] .copy-button { float: left; margin-left: 0; margin-right: 12px; }
.closing { margin: 32px 0 0; font-size: 13px; line-height: 1.7; color: #8fae9c; }
@media (max-width: 400px) { .ah-go { display: none; } }
`;

function MatrixRain() {
    const ref = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const context = el.getContext('2d');
        if (!context) return;
        const canvas: HTMLCanvasElement = el;
        const ctx: CanvasRenderingContext2D = context;

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const glyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>[]{}=+*/#$'.split('');
        const colors = ['#00ff6a', '#22e06a', '#8dffb8', '#00a844'];
        const step = 1.15;
        let width = 0;
        let height = 0;
        let size = 16;
        let columns = 0;
        let drops: number[] = [];
        let speeds: number[] = [];
        let raf = 0;
        let last = 0;

        function setup() {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = Math.floor(width);
            canvas.height = Math.floor(height);
            size = width < 520 ? 14 : 16;
            columns = Math.ceil(width / (size * step));
            drops = Array.from({ length: columns }, () => Math.random() * (height / size));
            speeds = Array.from({ length: columns }, () => 0.5 + Math.random() * 0.9);
            ctx.font = size + 'px ui-monospace, Menlo, Consolas, monospace';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#040a06';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            for (let k = 0; k < 45; k++) frame();
        }

        function frame() {
            ctx.fillStyle = 'rgba(4, 10, 6, 0.10)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < columns; i++) {
                const x = i * size * step + 2;
                const y = drops[i] * size;
                ctx.fillStyle = colors[i % colors.length];
                ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], x, y);
                drops[i] += speeds[i];
                if (y > height && Math.random() > 0.975) drops[i] = Math.random() * -20;
            }
        }

        function loop(now: number) {
            raf = requestAnimationFrame(loop);
            if (now - last < 1000 / 20) return;
            last = now;
            frame();
        }

        function start() {
            cancelAnimationFrame(raf);
            if (still) {
                frame();
                return;
            }
            last = 0;
            raf = requestAnimationFrame(loop);
        }

        setup();
        start();

        const onResize = () => {
            setup();
            if (still) frame();
        };
        const onVisibility = () => {
            if (document.hidden) cancelAnimationFrame(raf);
            else start();
        };
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    return <canvas ref={ref} className="ah-matrix" aria-hidden="true" />;
}

export default function App() {
    const [lang, setLang] = useState<Lang>('en');
    const t = T[lang];
    const rtl = lang === 'ar';

    useEffect(() => {
        const root = document.documentElement;
        root.lang = rtl ? 'ar' : 'en';
        root.dir = rtl ? 'rtl' : 'ltr';
        document.title = rtl ? 'أحمد إبراهيم — طالب ومبرمج' : 'Ahmed Ibrahim — Student, coder and content creator';
    }, [rtl]);

    async function copyText(value: string) {
        try {
            await navigator.clipboard.writeText(value);
        } catch {
            const field = document.createElement('textarea');
            field.value = value;
            document.body.appendChild(field);
            field.select();
            document.execCommand('copy');
            field.remove();
        }
    }

    return (
        <main className="page" dir={rtl ? 'rtl' : 'ltr'}>
            <style>{ADDED_STYLES}</style>
            <MatrixRain />
            <div className="ah-prompt" dir="ltr">[ahmed@shadow ~]#</div>
            <div className="ah-top">
                <button type="button" className="ah-lang" onClick={() => setLang(rtl ? 'en' : 'ar')}>
                    [ {t.switchTo} ]
                </button>
            </div>

            <h1 className="ah-name" dir="ltr">
                <span className="ah-grad">AHMED</span>
                <span className="ah-grad">IBRAHIM</span>
            </h1>
            <p className="ah-tag"><span className="ah-arrow" dir="ltr">&gt;</span> {t.intro}</p>
    
            <section className="group">
                <h2>{t.aboutLabel}</h2>
                <p>{t.about}</p>
                <p>{t.about2}</p>
                <p>{t.about3}</p>
            </section>

            <section className="group">
                <h2>{t.interestsLabel}</h2>
                <ul className="ah-chips">
                    {t.interests.map((item) => (
                        <li className="ah-chip" key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section className="group">
                <h2>{t.gamesLabel}</h2>
                <ul className="ah-chips">
                    {t.games.map((game) => (
                        <li className="ah-chip" key={game}>{game}</li>
                    ))}
                </ul>
            </section>

            <section className="group">
                <h2>{t.factsLabel}</h2>
                <div className="facts">
                    {t.facts.map((f) => (
                        <div className="fact" key={f.label}>
                            <strong>{f.label}</strong>
                            <span>{f.value}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="group">
                <h2>{t.linksLabel}</h2>
                <div className="ah-links">
                    {links.map((link) => {
                        const content = (
                            <>
                                <span className="ah-icon" style={{ background: link.color, position: 'relative', display: 'block', padding: 0, lineHeight: 0 }}><Icon id={link.id} /></span>
                                {link.href
                                    ? <span className="ah-go">{t.open}</span>
                                    : <button type="button" className="copy-button" onClick={() => copyText(link.handle)}>{t.copy}</button>}
                                <span className="ah-text">
                                    <strong>{link.name}</strong>
                                    <span dir="ltr" className="ah-handle">{link.handle}</span>
                                </span>
                            </>
                        );
                        return link.href ? (
                            <a key={link.id} className="ah-link" href={link.href} target="_blank" rel="noopener noreferrer">{content}</a>
                        ) : (
                            <div key={link.id} className="ah-link">{content}</div>
                        );
                    })}
                </div>
            </section>

            <p className="closing">{t.closing}</p>
        </main>
    );
}
