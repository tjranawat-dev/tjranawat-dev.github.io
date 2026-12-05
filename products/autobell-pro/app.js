(() => {
  'use strict';
  const RELEASE_URL = 'https://github.com/tjranawat-dev/autobell-pro-releases/releases/download/v1.2.1/Auto.Bell.System.Pro.Setup.1.2.1.exe';
  const PHONE = '918107758158';
  const hi = {
    skip: 'मुख्य सामग्री पर जाएँ',
    navPricing: 'कीमत व ऑफर',
    ribbonLabel: 'नई लॉन्चिंग पर विशेष छूट',
    ribbonSave: '₹6,001 की बचत',
    ribbonDetails: 'ऑफर देखें ↓',
    heroOfferLabel: 'नए लॉन्च पर विशेष कीमत',
    heroRegular: 'सामान्य कीमत',
    heroSave: '₹6,001 बचाएँ',
    heroOfferFine: 'न्यू लॉन्चिंग डिस्काउंट कभी भी समाप्त किया जा सकता है। सभी कीमतें भारतीय रुपये (INR) में हैं।',
    pricingEyebrow: 'न्यू लॉन्चिंग ऑफर • ₹6,001 की बचत',
    pricingTitle: 'विद्यालय की स्मार्ट ऑटोमेशन, अब खास लॉन्चिंग कीमत पर।',
    pricingDesc: 'Auto Bell System Pro v1.2.1 में स्वचालित घंटियाँ, घोषणाएँ, विद्यार्थियों के जन्मदिन, कस्टम ऑडियो और डाटा बैकअप—सब एक ही डेस्कटॉप सॉफ्टवेयर में।',
    pricingBenefit1: 'स्वचालित घंटियाँ और घोषणाएँ',
    pricingBenefit2: 'हिन्दी और अंग्रेज़ी इंटरफ़ेस',
    pricingBenefit3: 'लाइसेंस खरीदने में सीधी सहायता',
    pricingBadge: 'न्यू लॉन्चिंग डिस्काउंट',
    pricingCardVersion: 'Auto Bell System Pro · Windows',
    pricingRegular: 'सामान्य कीमत',
    pricingCurrency: 'INR • लॉन्चिंग ऑफर',
    pricingSave: 'आपकी बचत ₹6,001',
    pricingWarning: 'यह नया लॉन्चिंग डिस्काउंट बिना पूर्व सूचना के कभी भी बंद किया जा सकता है।',
    pricingBuy: '₹4,999 में लाइसेंस खरीदें ↗',
    pricingDisclaimer: 'इंस्टॉलर डाउनलोड करना निःशुल्क है; सॉफ्टवेयर इस्तेमाल करने के लिए सशुल्क एक्टिवेशन लाइसेंस आवश्यक है। खरीद के लिए हमसे संपर्क करें।',
    ctaOfferTag: 'न्यू लॉन्चिंग ऑफर',
    ctaOfferSave: '₹6,001 की बचत',
    ctaOfferNote: 'लॉन्चिंग छूट कभी भी समाप्त हो सकती है। सभी कीमतें भारतीय रुपये (INR) में हैं।',
    footerOffer: 'न्यू लॉन्च ऑफर ₹4,999 · सामान्य कीमत ₹11,000',
    navFeatures: 'विशेषताएँ', navScreens: 'स्क्रीनशॉट', navHow: 'कैसे काम करता है', navFaq: 'प्रश्न-उत्तर', navContact: 'लाइसेंस लें ↗',
    eyebrow: 'विद्यालयों के लिए स्मार्ट विंडोज़ सॉफ्टवेयर',
    heroTitleA: 'हर घंटी, सही समय पर।', heroTitleB: 'विद्यालय का दिन, बेहतर ढंग से।',
    heroDesc: 'विद्यालय की घंटियाँ अपने आप बजाएँ, स्पष्ट घोषणाएँ करें, विद्यार्थियों का जन्मदिन मनाएँ और हर कालखंड को समय पर चलाएँ—बिना रोज़ाना की अतिरिक्त मेहनत के।',
    download: 'विंडोज़ के लिए डाउनलोड करें', license: '₹4,999 में खरीदें / पूछताछ करें',
    heroNote: 'डाउनलोड निःशुल्क है · उपयोग के लिए वैध एक्टिवेशन लाइसेंस आवश्यक है',
    trust1: 'स्थानीय समय के अनुसार घंटियाँ', trust2: 'हिन्दी और अंग्रेज़ी इंटरफ़ेस', trust3: 'अपनी पसंद की घंटी और ऑडियो',
    previewTag: 'सॉफ्टवेयर की वास्तविक झलक', noteOneTitle: 'एक बार समय तय करें', noteOneBody: 'आगे समय-सारणी अपना काम करेगी',
    noteTwoTitle: 'आपकी ध्वनि, आपका समय', noteTwoBody: 'घंटियाँ, ऑडियो और बोलकर घोषणाएँ',
    proofA: 'स्वचालित', proofALabel: 'घंटी समय-सारणी', proofB: '2 भाषाएँ', proofBLabel: 'इंटरफ़ेस के विकल्प', proofC: 'आपका ऑडियो', proofCLabel: 'कस्टम घंटी की ध्वनि', proofD: 'PC ट्रांसफर', proofDLabel: 'सुरक्षित लाइसेंस स्थानांतरण',
    featuresEyebrow: 'विद्यालय की वास्तविक ज़रूरतों के लिए',
    featuresTitle: 'एक अच्छे बेल सिस्टम में जो होना चाहिए, वह सब।',
    featuresDesc: 'पहली प्रार्थना सभा से आखिरी छुट्टी तक—विद्यालय की दिनचर्या एक सरल डेस्कटॉप ऐप से सँभालें।',
    f1Title: 'स्वचालित घंटी समय-सारणी', f1Desc: 'AM/PM से सटीक समय तय करें, अलग-अलग समय-सारणी बनाएँ और चाहें तो पाँच मिनट पहले चेतावनी घंटी लगाएँ।',
    f2Title: 'बोलकर घोषणाएँ', f2Desc: 'अपनी घोषणा लिखें और सॉफ्टवेयर उसे टेक्स्ट-टू-स्पीच की सहायता से चुनी हुई घंटी के साथ सुनाए।',
    f3Title: 'कस्टम MP3 और घंटी टोन', f3Desc: 'तैयार घंटियों में से चुनें या प्रार्थना, कालखंड परिवर्तन, छुट्टी और विशेष कार्यक्रमों के लिए अपना ऑडियो जोड़ें।',
    f4Title: 'सुरक्षित घोषणाओं की लाइब्रेरी', f4Desc: 'बार-बार काम आने वाली टेक्स्ट और ऑडियो घोषणाएँ सेव करें, ताकि अगली बार सीधे बजा सकें।',
    f5Title: 'विद्यार्थी जन्मदिन उद्घोषक', f5Desc: 'व्यक्तिगत जन्मदिन संदेश, Excel इम्पोर्ट, घोषणा का समय और लंबी छुट्टियों का प्रबंधन।',
    f6Title: 'बैकअप, रिस्टोर और ट्रांसफर', f6Desc: 'बैकअप से सेटिंग्स व विद्यार्थी डाटा सुरक्षित रखें और पात्र लाइसेंस दूसरे कंप्यूटर पर सुरक्षित स्थानांतरित करें।',
    shotsEyebrow: 'सॉफ्टवेयर के अंदर की झलक', shotsTitle: 'वास्तविक स्क्रीनशॉट देखें।',
    shotsDesc: 'Auto Bell System Pro v1.2.1 की वास्तविक स्क्रीन। बड़ी तस्वीर देखने के लिए किसी भी स्क्रीनशॉट पर क्लिक करें।',
    shot1: 'डैशबोर्ड और नियंत्रण', shot2: 'घंटी समय-सारणी एडिटर', shot3: 'कस्टम ऑडियो घंटियाँ', shot4: 'दैनिक समय-सारणी',
    shot5: 'जन्मदिन घोषणा सेटिंग्स', shot6: 'अवकाश और Excel विकल्प', shot7: 'विद्यार्थी प्रबंधन',
    galleryNote: 'स्क्रीनशॉट हिन्दी इंटरफ़ेस के हैं; सॉफ्टवेयर अंग्रेज़ी में भी उपलब्ध है। गोपनीयता के लिए विद्यार्थियों का व्यक्तिगत डाटा छिपाया गया है।',
    stepsEyebrow: 'शुरू करना आसान है', stepsTitle: 'इंस्टॉल से पहली घंटी तक।', stepsDesc: 'विद्यालय स्टाफ के लिए सरल प्रक्रिया—किसी तकनीकी विशेषज्ञ की आवश्यकता नहीं।',
    step1Title: 'डाउनलोड और इंस्टॉल करें', step1Desc: 'हमारे आधिकारिक GitHub रिलीज़ से v1.2.1 का Windows इंस्टॉलर सीधे डाउनलोड करें।',
    step2Title: 'अपना लाइसेंस प्राप्त करें', step2Desc: 'न्यू लॉन्च ऑफर में लाइसेंस ₹4,999 का है (सामान्य कीमत ₹11,000)। भुगतान और एक्टिवेशन के लिए सीधे संपर्क करें।',
    step3Title: 'समय-सारणी बनाएँ', step3Desc: 'घंटियों के समय, ध्वनि और घोषणाएँ जोड़ें और दैनिक बेल सिस्टम चालू करें।',
    faqEyebrow: 'ज़रूरी जानकारी', faqTitle: 'आपके प्रश्नों के उत्तर।', faqDesc: 'विद्यालय के लिए यह सॉफ्टवेयर चुनने से पहले कुछ उपयोगी बातें।', faqContact: 'कोई और प्रश्न पूछें ↗',
    q1: 'क्या सॉफ्टवेयर मुफ्त है?', a1: 'Windows इंस्टॉलर डाउनलोड करना निःशुल्क है, लेकिन एक्टिवेशन के लिए सशुल्क लाइसेंस चाहिए। सामान्य कीमत ₹11,000 है, न्यू लॉन्चिंग ऑफर में ₹4,999 (₹6,001 की बचत)। ऑफर कभी भी समाप्त किया जा सकता है। सभी कीमतें भारतीय रुपये में हैं।',
    q2: 'क्या यह मेरे देश के टाइम ज़ोन के अनुसार चलेगा?', a2: 'हाँ। घंटियाँ Windows PC में सेट स्थानीय तारीख, समय और टाइम ज़ोन के अनुसार बजेंगी। PC की घड़ी और टाइम ज़ोन सही रखें।',
    q3: 'क्या इंटरनेट के बिना उपयोग कर सकते हैं?', a3: 'निर्धारित घंटियों की ध्वनि स्थानीय रूप से बज सकती है। कुछ टेक्स्ट-टू-स्पीच आवाज़ों और लाइसेंस संबंधी कार्यों के लिए अनुकूल Windows voice या इंटरनेट जरूरी हो सकता है। ऑफलाइन घोषणाओं पर निर्भर होने से पहले अपनी भाषा जाँचें।',
    q4: 'क्या लाइसेंस दूसरे PC पर ले जा सकते हैं?', a4: 'पात्र सिंगल-डिवाइस लाइसेंस में सुरक्षित ट्रांसफर की सुविधा है। पुराने PC पर ट्रांसफर करें, नया ट्रांसफर कोड सुरक्षित रखें और नए PC पर एक्टिवेट करें।',
    q5: 'क्या हिन्दी और अंग्रेज़ी दोनों समर्थित हैं?', a5: 'हाँ, सॉफ्टवेयर का इंटरफ़ेस हिन्दी और अंग्रेज़ी दोनों में उपलब्ध है। घोषणाओं का उच्चारण उपलब्ध इंस्टॉल्ड आवाज़ पर निर्भर करेगा।',
    ctaEyebrow: 'अपने विद्यालय को व्यवस्थित बनाना चाहते हैं?', ctaTitle: 'घंटी अपने आप बजे। आपका ध्यान शिक्षण पर रहे।',
    ctaDesc: 'सॉफ्टवेयर की जानकारी देखें, इंस्टॉलर डाउनलोड करें और वैध एक्टिवेशन लाइसेंस या सहायता के लिए संपर्क करें।',
    ctaDownload: 'नवीनतम v1.2.1 डाउनलोड करें', ctaTalk: '₹4,999 में खरीदें / संपर्क करें',
    ctaFine: 'Windows डेस्कटॉप सॉफ्टवेयर · लाइसेंस अलग से खरीदना होगा · सीधी सहायता उपलब्ध',
    footerTag: 'हर सही घंटी के साथ, बेहतर विद्यालय दिवस।', footerRelease: 'आधिकारिक डाउनलोड ↗', footerSupport: 'सहायता हेतु संपर्क ↗',
    footerCredit: 'निर्माता: TECHNO CARE SERVICES', footerDisclaimer: 'विद्यालयों और संस्थानों के लिए स्वतंत्र डेस्कटॉप सॉफ्टवेयर।'
  };
  const english = Object.fromEntries([...document.querySelectorAll('[data-i18n]')].map(el => [el.dataset.i18n, el.textContent.trim()]));
  const shots = [
    {src:'assets/dashboard.webp',key:'shot1'},
    {src:'assets/schedule.webp',key:'shot2'},
    {src:'assets/audio-schedule.webp',key:'shot3'},
    {src:'assets/timetable.webp',key:'shot4'},
    {src:'assets/birthday-settings.webp',key:'shot5'},
    {src:'assets/holiday-excel.webp',key:'shot6'},
    {src:'assets/students.webp',key:'shot7'}
  ];
  const alt = {
    en: [
      'Auto Bell System Pro dashboard with live clock, controls and announcements',
      'Bell schedule editor with AM/PM fields and daily timetable',
      'Daily timetable with custom MP3 audio bell entries',
      'Daily timetable showing scheduled school bells',
      'Student birthday announcer settings and speech text',
      'Holiday mode and Excel student import features',
      'Student management list with personal details obscured for privacy'
    ],
    hi: [
      'ऑटो बेल सिस्टम प्रो डैशबोर्ड और लाइव घड़ी',
      'AM/PM समय के साथ घंटी समय-सारणी',
      'कस्टम MP3 ऑडियो वाली समय-सारणी',
      'विद्यालय की दैनिक घंटियों की सूची',
      'जन्मदिन उद्घोषक सेटिंग्स और संदेश',
      'अवकाश मोड तथा विद्यार्थी Excel इम्पोर्ट',
      'व्यक्तिगत जानकारी छिपाई गई विद्यार्थी प्रबंधन सूची'
    ]
  };
  const viewer = document.getElementById('viewer');
  const viewerImage = document.getElementById('viewerImage');
  const viewerCaption = document.getElementById('viewerCaption');
  const viewerCounter = document.getElementById('viewerCounter');
  let active = 0;
  let lang = 'en';

  function translate(nextLang) {
    lang = nextLang === 'hi' ? 'hi' : 'en';
    document.documentElement.lang = lang;
    const table = lang === 'hi' ? hi : english;
    for(const el of document.querySelectorAll('[data-i18n]')) {
      if(Object.hasOwn(table,el.dataset.i18n)) el.textContent = table[el.dataset.i18n];
    }
    document.querySelectorAll('[data-alt]').forEach(el => {
      const idx = Number(el.dataset.alt.replace('shotAlt','')) - 1;
      if(Number.isInteger(idx) && alt[lang][idx]) el.alt = alt[lang][idx];
    });
    document.querySelectorAll('.shot-card').forEach((el,i)=>{el.setAttribute('aria-label',alt[lang][i]);});
    document.querySelectorAll('.language-button').forEach(el => {
      const selected = el.dataset.lang === lang;
      el.classList.toggle('active',selected);
      el.setAttribute('aria-pressed',String(selected));
    });
    const contactMessage = lang === 'hi'
      ? 'नमस्ते, मैं Auto Bell System Pro v1.2.1 का न्यू लॉन्च ऑफर ₹4,999 (सामान्य कीमत ₹11,000) में लाइसेंस खरीदना चाहता/चाहती हूँ। कृपया भुगतान और एक्टिवेशन की जानकारी दें।'
      : 'Hello, I would like to purchase the Auto Bell System Pro v1.2.1 license at the new launch price of INR 4,999 (regular INR 11,000). Please share payment and activation details.';
    document.querySelectorAll('[data-wa]').forEach(el => {el.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(contactMessage)}`;});
    document.querySelectorAll('a[data-download]').forEach(el => { el.href = RELEASE_URL; });
    document.title = lang === 'hi' ? 'ऑटो बेल सिस्टम प्रो — स्वचालित विद्यालय घंटी एवं घोषणा सॉफ्टवेयर' : 'Auto Bell System Pro — Smart School Bell & Announcements';
    document.getElementById('viewerClose').setAttribute('aria-label',lang === 'hi' ? 'तस्वीर बंद करें' : 'Close screenshot');
    document.getElementById('viewerPrev').setAttribute('aria-label',lang === 'hi' ? 'पिछली तस्वीर' : 'Previous screenshot');
    document.getElementById('viewerNext').setAttribute('aria-label',lang === 'hi' ? 'अगली तस्वीर' : 'Next screenshot');
    updateViewer();
    try { localStorage.setItem('autobell-site-language',lang); } catch(_) {}
  }
  function updateViewer() {
    viewerImage.src = shots[active].src;
    viewerImage.alt = alt[lang][active];
    viewerCaption.textContent = (lang === 'hi' ? hi : english)[shots[active].key];
    viewerCounter.textContent = `${active+1} / ${shots.length}`;
  }
  function showViewer(index) {
    active=index;
    updateViewer();
    if(typeof viewer.showModal === 'function') viewer.showModal();
  }
  document.querySelectorAll('.language-button').forEach(el => el.addEventListener('click',()=>translate(el.dataset.lang)));
  document.querySelectorAll('.shot-card').forEach((el,i)=>el.addEventListener('click',()=>showViewer(i)));
  document.getElementById('viewerClose').addEventListener('click',()=>viewer.close());
  document.getElementById('viewerPrev').addEventListener('click',()=>{active=(active+shots.length-1)%shots.length;updateViewer();});
  document.getElementById('viewerNext').addEventListener('click',()=>{active=(active+1)%shots.length;updateViewer();});
  viewer.addEventListener('click',e=>{if(e.target === viewer) viewer.close();});
  document.addEventListener('keydown', e=>{
    if(!viewer.open) return;
    if(e.key==='ArrowRight'){active=(active+1)%shots.length;updateViewer();}
    if(e.key==='ArrowLeft'){active=(active+shots.length-1)%shots.length;updateViewer();}
  });
  document.getElementById('year').textContent = String(new Date().getFullYear());
  let saved = '';
  try {saved=localStorage.getItem('autobell-site-language')||'';}catch(_){}
  translate(saved === 'hi' ? 'hi' : 'en');
})();
