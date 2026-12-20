const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

gsap.registerPlugin(ScrollTrigger);

/* =============== 0) CZ / EN Lokalizace =============== */
const I18N = {
  cs: {
    navWork: 'Ukázka tvorby',
    navServices: 'Služby',
    navAbout: 'O mně',
    navContact: 'Ozvi se',
    heroEdLeft: 'ZACHYCUJEME NOVOU<br>ÉRU SPORTOVNÍHO<br>VIZUÁLU A POHYBU',
    heroMicro: 'SPORTOVNÍ FOTOGRAFIE A VIZUÁLNÍ TVORBA PRO TY, KTEŘÍ NECHTĚJÍ SPLYNOUT S DAVEM — KDE SE ENERGIE POTKÁVÁ S PŘESNÝM DESIGNEM.',
    heroCta: 'Ukázka tvorby',
    reelWatch: 'SLEDUJ',
    reelSub: 'SHOW<br>REEL',
    heroSpecs: 'SPORTOVNÍ FOTOGRAFIE<br>KOMERČNÍ FOTOGRAFIE<br>GRAFICKÝ DESIGN<br>MOTION & CONTENT',
    mfLabel: '01 / Manifest',
    mfTitle: 'NEJDE JEN O VÝKON.<br>JDE O VŠECHNO, CO MU PŘEDCHÁZÍ.',
    mfP1: 'O přípravě, která není vidět. O odhodlání, které nejde změřit. O okamžicích, ve kterých se rozhoduje.',
    mfP2: 'Sport není jen výsledek na tabuli. Je to energie, disciplína, emoce a příběhy lidí, kteří posouvají vlastní hranice.',
    mfP3: 'V MOMENTUM tyto okamžiky zachycujeme a proměňujeme ve vizuální obsah, který má charakter.',
    mfPunch: 'PROTOŽE KAŽDÝ POHYB STOJÍ ZA TO ZACHYTIT.',
    mfLink: 'O MNĚ',
    wkLabel: '02 / Vybraná tvorba',
    wkTitle: 'UKÁZKA<br><span class="out">PRÁCE.</span>',
    wkAll: 'CELÉ PORTFOLIO ↗',
    stmtSub: 'Not just a picture.',
    svLabel: '03 / Co tvoříme',
    svTitle: 'OD PRVNÍ MYŠLENKY<br>K FINÁLNÍMU OBRAZU.',
    svLead: 'Tvoříme vizuální obsah, který pomáhá sportovcům i značkám ukázat, co je odlišuje.',
    sv1Title: 'SPORTOVNÍ FOTOGRAFIE',
    sv1Desc: 'Zachycujeme pohyb, emoce a atmosféru sportu. Od individuálních tréninků přes závody až po sportovní události.',
    sv2Title: 'KOMERČNÍ FOTOGRAFIE',
    sv2Desc: 'Vizuální obsah pro značky, fitness centra, trenéry a sportovní projekty. Fotografie, které představí váš produkt, službu i identitu.',
    sv3Title: 'GRAFICKÝ DESIGN',
    sv3Desc: 'Plakáty, vizuály, bannery a obsah pro sociální sítě. Grafika, která má jasný charakter a jednotný styl.',
    sv4Title: 'MOTION & DIGITÁLNÍ OBSAH',
    sv4Desc: 'Rozšiřující oblast na vyžádání — pohyb jako další rozměr vizuální komunikace a dynamické formáty pro sociální sítě.',
    svPunch: 'JEDEN PROJEKT. MNOHO MOŽNOSTÍ. JEDEN VIZUÁLNÍ SMĚR.',
    svCta: 'PROBRAT VÁŠ PROJEKT ↗',
    prLabel: '04 / Jak to funguje',
    prTitle: 'DOBRÝ VÝSLEDEK<br><span class="out">ZAČÍNÁ DOBRÝM NÁPADEM.</span>',
    pr1Title: 'POZNÁME SE',
    pr1Desc: 'Řeknete nám, co potřebujete, jaký je váš cíl a co chcete prostřednictvím vizuální tvorby sdělit.',
    pr2Title: 'VYMYSLÍME KONCEPT',
    pr2Desc: 'Společně nastavíme kreativní směr, podobu projektu a jeho vizuální charakter.',
    pr3Title: 'TVOŘÍME',
    pr3Desc: 'Přichází samotná realizace. Focení, grafika nebo tvorba obsahu podle domluveného konceptu.',
    pr4Title: 'PŘEDÁVÁME VÝSLEDEK',
    pr4Desc: 'Dostáváte hotové vizuály připravené k použití. Pro sociální sítě, prezentaci i další komunikaci.',
    abLabel: '05 / Za značkou',
    abTitle: 'ZA KAŽDÝM<br>VÝKONEM JE<br>PŘÍBĚH.',
    abP1: 'MOMENTUM vzniká na pomezí sportu, fotografie a designu. Z fascinace pohybem, lidskou energií a okamžiky, které stojí za to uchovat.',
    abP2: 'Silný vizuál nemusí křičet. Musí mít atmosféru, emoci a důvod, proč se na něj dívat znovu.',
    ctLabel: '06 / Začněme tvořit',
    ctTitle: 'TVŮJ PŘÍBĚH.<br>NÁŠ DALŠÍ ZÁBĚR.',
    backTop: 'Nahoru ↑'
  },
  en: {
    navWork: 'Selected Work',
    navServices: 'Services',
    navAbout: 'About',
    navContact: 'Get in touch',
    heroEdLeft: 'WE CREATE A NEW<br>ERA OF SPORTS<br>VISUAL SYSTEMS',
    heroMicro: 'SPORTS PHOTOGRAPHY AND VISUAL DIRECTION BUILT FOR MOVEMENT AND RAW ENERGY — WHERE ATHLETIC PERFORMANCE MEETS REFINED DESIGN.',
    heroCta: 'Selected Work',
    reelWatch: 'WATCH',
    reelSub: 'SHOW<br>REEL',
    heroSpecs: 'SPORTS PHOTOGRAPHY<br>COMMERCIAL PHOTOGRAPHY<br>GRAPHIC DESIGN<br>MOTION & CONTENT',
    mfLabel: '01 / Manifesto',
    mfTitle: 'IT IS NOT JUST ABOUT PERFORMANCE.<br>IT IS EVERYTHING THAT COMES BEFORE IT.',
    mfP1: 'It is about the unseen preparation. The determination that cannot be measured. The split seconds where everything is decided.',
    mfP2: 'Sport is not just a score on a board. It is energy, discipline, emotion, and the stories of people pushing their own limits.',
    mfP3: 'At MOMENTUM, we capture these moments and turn them into visual content with real character.',
    mfPunch: 'BECAUSE EVERY MOVEMENT IS WORTH CAPTURING.',
    mfLink: 'ABOUT ME',
    wkLabel: '02 / Selected Work',
    wkTitle: 'SELECTED<br><span class="out">WORK.</span>',
    wkAll: 'FULL PORTFOLIO ↗',
    stmtSub: 'Not just a picture.',
    svLabel: '03 / What we create',
    svTitle: 'FROM FIRST IDEA<br>TO FINAL IMAGE.',
    svLead: 'We create visual content that helps athletes and brands show what sets them apart.',
    sv1Title: 'SPORTS PHOTOGRAPHY',
    sv1Desc: 'We capture movement, emotion, and the atmosphere of sport — from individual training to races and live events.',
    sv2Title: 'COMMERCIAL PHOTOGRAPHY',
    sv2Desc: 'Visual content for brands, gyms, coaches, and sports projects that present your product, service, and identity.',
    sv3Title: 'GRAPHIC DESIGN',
    sv3Desc: 'Posters, visuals, banners, and social media content with clear character and consistent style.',
    sv4Title: 'MOTION & DIGITAL CONTENT',
    sv4Desc: 'Expanding service on request — movement as another dimension of visual communication and dynamic social formats.',
    svPunch: 'ONE PROJECT. MANY POSSIBILITIES. ONE VISUAL DIRECTION.',
    svCta: 'DISCUSS YOUR PROJECT ↗',
    prLabel: '04 / How it works',
    prTitle: 'A GREAT RESULT<br><span class="out">STARTS WITH A GREAT IDEA.</span>',
    pr1Title: 'GET TO KNOW EACH OTHER',
    pr1Desc: 'Tell us what you need, what your goal is, and what you want to communicate visually.',
    pr2Title: 'DEFINE THE CONCEPT',
    pr2Desc: 'Together we set the creative direction, project format, and visual character.',
    pr3Title: 'WE CREATE',
    pr3Desc: 'Then comes production — photography, graphics, or content creation based on the agreed concept.',
    pr4Title: 'FINAL DELIVERY',
    pr4Desc: 'You receive finished visuals ready to use across social media, presentations, and communication.',
    abLabel: '05 / Behind the brand',
    abTitle: 'BEHIND EVERY<br>EFFORT IS<br>A STORY.',
    abP1: 'MOMENTUM lives at the intersection of sport, photography, and design. Born from a fascination with movement, human energy, and moments worth keeping.',
    abP2: 'A strong visual does not need to shout. It needs atmosphere, emotion, and a reason to look twice.',
    ctLabel: '06 / Let’s create',
    ctTitle: 'YOUR STORY.<br>OUR NEXT FRAME.',
    backTop: 'Back to top ↑'
  }
};

function setLanguage(lang) {
  if (!I18N[lang]) return;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  $$('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  $$('[data-i18n-html]').forEach(el => {
    const k = el.dataset.i18nHtml;
    if (dict[k]) el.innerHTML = dict[k];
  });
  $$('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  ScrollTrigger.refresh();
}
$$('.lang-btn').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));

/* =============== 1) 02 / VYBRANÁ TVORBA — PINNED HORIZONTAL GALLERY =============== */
const workSection = $('#work');
const workTrack = $('#workTrack');
const workProgress = $('#workProgress');
const workBarFill = $('#workBarFill');

if (workSection && workTrack && !reducedMotion) {
  const mm = gsap.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const cards = $$('.work-card', workTrack);
    const getDistance = () => Math.max(0, workTrack.scrollWidth - window.innerWidth);

    gsap.to(workTrack, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: workSection,
        start: 'top top',
        end: () => '+=' + getDistance(),
        pin: true,
        pinSpacing: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (workBarFill) {
            workBarFill.style.transform = `scaleX(${0.16 + p * 0.84})`;
          }
          if (workProgress) {
            const idx = Math.min(cards.length, Math.floor(p * cards.length) + 1);
            workProgress.textContent =
              String(idx).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
          }
        }
      }
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* =============== 2) Jemné scroll animace pod hero sekcí =============== */
if (!reducedMotion) {
  gsap.fromTo('.statement h2',
    { scale: 0.9 },
    {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.statement', start: 'top 85%', end: 'center 55%', scrub: true }
    }
  );

  $$('.ab-copy > *, .sv-head h2, .contact h2').forEach(el => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'all',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });
}

/* =============== 3) Horní lišta — průhledná jen v hero, jinak vždy černá =============== */
const bar = $('.bar');
const heroSection = $('#home');
if (bar && heroSection) {
  const updateBar = () => {
    const inHero = heroSection.getBoundingClientRect().bottom > bar.offsetHeight + 10;
    bar.classList.toggle('is-hero', inHero);
  };
  addEventListener('scroll', updateBar, { passive: true });
  addEventListener('resize', updateBar);
  updateBar();
}