import React, { useState } from 'react';

type Lang = 'en' | 'ar';

const T = {
  en: {
    fact: '17 years old · Egypt',
    intro: 'Student, coder and content creator from Egypt.',
    aboutLabel: 'About me',
    about: 'Hi, I am Ahmed. I am a high school student from Egypt who loves programming and code. I run Discord servers, make designs, and create small YouTube videos about Among Us as a hobby. I am always learning something new.',
    factsLabel: 'Quick facts',
    facts: [
      ['Age', '17'],
      ['From', 'Egypt'],
      ['Student', 'High school'],
      ['Into', 'Coding, Discord servers, design, Among Us'],
    ],
    linksLabel: 'Find me online',
    open: 'Open',
    copy: 'Copy',
    discordNote: 'Discord username',
    closing: 'Tap an icon to open my page in the app, or in your browser if the app is not installed.',
    switchTo: 'العربية',
  },
  ar: {
    fact: '١٧ سنة · مصر',
    intro: 'طالب ومبرمج وصانع محتوى من مصر.',
    aboutLabel: 'نبذة عني',
    about: 'أهلاً، أنا أحمد، طالب في المرحلة الثانوية من مصر، أحب البرمجة والأكواد. أدير سيرفرات ديسكورد، وأصنع تصاميم، وأنشر فيديوهات صغيرة على يوتيوب عن لعبة Among Us كهواية. وأتعلم شيئاً جديداً كل يوم.',
    factsLabel: 'معلومات سريعة',
    facts: [
      ['السن', '١٧ سنة'],
      ['البلد', 'مصر'],
      ['الدراسة', 'طالب ثانوي'],
      ['اهتماماتي', 'البرمجة، سيرفرات ديسكورد، التصميم، Among Us'],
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
  { id: 'facebook', name: 'Facebook', handle: 'My profile', href: 'https://www.facebook.com/share/1TTVz2hrDS/', color: '#1877f2', icon: 'f' },
  { id: 'instagram', name: 'Instagram', handle: '@ahmed_dibrahem00', href: 'https://www.instagram.com/ahmed_dibrahem00/', color: '#d6249f', icon: '◎' },
  { id: 'tiktok', name: 'TikTok', handle: '@mr.x.yt.au', href: 'https://www.tiktok.com/@mr.x.yt.au', color: '#111111', icon: '♪' },
  { id: 'youtube', name: 'YouTube', handle: '@mrx_yt_au', href: 'https://youtube.com/@mrx_yt_au', color: '#e11d2e', icon: '▶' },
  { id: 'discord', name: 'Discord', handle: 'im_shadow_0', href: '', color: '#5865f2', icon: '◉' },
];

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const t = T[lang];
  const rtl = lang === 'ar';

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
      <div className="ah-prompt">[ahmed@shadow ~]#</div>
      <div className="ah-top">
        <button type="button" className="ah-lang" onClick={() => setLang(rtl ? 'en' : 'ar')}>
          [ {t.switchTo} ]
        </button>
      </div>

      <h1 className="ah-name" dir="ltr">
        <span>AHMED</span>
        <span className="ah-grad">IBRAHIM</span>
      </h1>
      <p className="ah-tag">&gt; {t.intro}</p>
      <p className="ah-meta">{t.fact}</p>

      <section className="group">
        <h2>{t.aboutLabel}</h2>
        <p>{t.about}</p>
      </section>

      <section className="group">
        <h2>{t.factsLabel}</h2>
        <div className="facts">
          {t.facts.map(([label, value]) => (
            <div className="fact" key={label}>
              <strong>{label}</strong>
              <span>{value}</span>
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
                <span className="ah-icon" style={{ background: link.color }}>{link.icon}</span>
                <span className="ah-text">
                  <strong>{link.name}</strong>
                  <span dir="ltr" className="ah-handle">{link.handle}</span>
                </span>
              </>
            );
            return link.href ? (
              <a key={link.id} className="ah-link" href={link.href} target="_blank" rel="noopener noreferrer">
                {content}<span className="ah-go">{t.open}</span>
              </a>
            ) : (
              <div key={link.id} className="ah-link">
                {content}
                <button className="copy-button" onClick={() => copyText(link.handle)}>{t.copy}</button>
              </div>
            );
          })}
        </div>
      </section>

      <p className="closing">{t.closing}</p>
    </main>
  );
}