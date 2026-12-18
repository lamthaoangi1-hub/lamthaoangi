/* ============================================================
   Lâm Thao Ăn Gì? – Web app (HTML/CSS/JS thuần, không cần build)
   Chỉnh dữ liệu ở phần DATA bên dưới.
   ============================================================ */
(() => {
  'use strict';

  /* ---------------- ICONS ---------------- */
  const P = {
    chevDown:'<path d="M6 9l6 6 6-6"/>',
    chevRight:'<path d="M9 5l7 7-7 7"/>',
    chevLeft:'<path d="M15 5l-7 7 7 7"/>',
    arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    hist:'<path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    truck:'<path d="M2.5 7h10v9h-10zM12.5 10h4.2l3 3v3h-7.2"/><circle cx="6.5" cy="17.5" r="1.7"/><circle cx="16.5" cy="17.5" r="1.7"/>',
    heart:'<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.400 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
    home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
    clipboard:'<rect x="5" y="4" width="14" height="17" rx="2.500"/><path d="M9 4h6v3H9zM9 11h6M9 15h5"/>',
    chat:'<path d="M3.500 4.500h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3.500 3v-3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" transform="translate(0 -.5)"/><path d="M18.500 8.500h.5a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v3l-3.500-3H11"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/>',
    bell:'<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.500 2h-15z"/><path d="M10 21h4"/>',
    clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.500" cy="6" r="1"/><circle cx="4.500" cy="12" r="1"/><circle cx="4.500" cy="18" r="1"/>',
    headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.500"/><rect x="17" y="13" width="4" height="6" rx="1.500"/><path d="M19 19c0 1.500-2 2-5 2"/>',
    shop:'<path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 1.700 1.300 2.500 2.700 2.500S9.300 10.700 9.300 9c0 1.700 1.300 2.500 2.700 2.500s2.700-.8 2.700-2.500c0 1.700 1.300 2.500 2.700 2.500S20 10.700 20 9"/><path d="M10 20v-5h4v5"/>',
    pinS:'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.650 1.650 0 0 0 .33 1.820l.06.060a2 2 0 0 1-2.830 2.830l-.06-.06a1.650 1.650 0 0 0-1.820-.33 1.650 1.650 0 0 0-1 1.510V21a2 2 0 0 1-4 0v-.09A1.650 1.650 0 0 0 9 19.400a1.650 1.650 0 0 0-1.820.33l-.06.06a2 2 0 0 1-2.830-2.830l.06-.06a1.650 1.650 0 0 0 .33-1.820 1.650 1.650 0 0 0-1.510-1H3a2 2 0 0 1 0-4h.09A1.650 1.650 0 0 0 4.600 9a1.650 1.650 0 0 0-.33-1.820l-.06-.06a2 2 0 0 1 2.830-2.830l.06.06a1.650 1.650 0 0 0 1.820.33H9a1.650 1.650 0 0 0 1-1.510V3a2 2 0 0 1 4 0v.09a1.650 1.650 0 0 0 1 1.510 1.650 1.650 0 0 0 1.820-.33l.06-.06a2 2 0 0 1 2.830 2.830l-.06.06a1.650 1.650 0 0 0-.33 1.820V9a1.650 1.650 0 0 0 1.510 1H21a2 2 0 0 1 0 4h-.09a1.650 1.650 0 0 0-1.510 1z"/>',
    login:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h11M11 8l4 4-4 4"/>',
    logout:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M9 12h11M16 8l4 4-4 4"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>',
    doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.300 6.300"/><path d="M20 4v7h-7"/>',
    mapPin:'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    camera:'<path d="M4 8h3l1.500-2.500h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
    eye:'<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6S2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:'<path d="M3 3l18 18"/><path d="M10.600 6.200A9.600 9.600 0 0 1 12 6c6 0 9.500 6 9.500 6a16 16 0 0 1-3.200 3.900M6.600 7.600C4 9.200 2.500 12 2.500 12S6 18 12 18c1.500 0 2.800-.3 4-.9"/><path d="M9.900 9.900a3 3 0 0 0 4.200 4.200"/>',
    phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7l8.500 6 8.500-6"/>',
    close:'<path d="M6 6l12 12M18 6L6 18"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
  };
  const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const fx = {
    star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.800l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.600 6.100 20.800l1.200-6.500L2.500 9.700l6.600-.9z"/></svg>',
    heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-4.900-8-10.700A4.600 4.600 0 0 1 12 7.400a4.600 4.600 0 0 1 8 2.900C20 16.100 12 21 12 21z"/></svg>',
    pinF:'<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 22s8-6.500 8-12.200A8 8 0 0 0 4 9.800C4 15.500 12 22 12 22zm0-9.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>',
    bellF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.500a6.500 6.500 0 0 0-6.500 6.500v4.200L3.600 16.300a1 1 0 0 0 .8 1.700h15.200a1 1 0 0 0 .8-1.700l-1.900-3.100V9A6.500 6.500 0 0 0 12 2.500zM9.500 19.500a2.500 2.500 0 0 0 5 0z"/></svg>',
    userF:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.500" r="4.500"/><path d="M3 21c0-4.800 4-7.500 9-7.500s9 2.700 9 7.500z"/></svg>',
    lockF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.500a5 5 0 0 1 10 0V10h.5A2.500 2.500 0 0 1 20 12.500v7a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 19.500v-7A2.500 2.500 0 0 1 6.500 10zm2.500 0h5V7.500a2.500 2.500 0 0 0-5 0z"/></svg>',
    phoneF:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M11 18.500h2"/></svg>',
    walletF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6.500A2.500 2.500 0 0 1 6.500 4H18a1 1 0 0 1 0 2H6.500a.5.5 0 0 0 0 1H19a2 2 0 0 1 2 2v9a2.500 2.500 0 0 1-2.500 2.500h-12A2.500 2.500 0 0 1 4 18zM16.500 12.500a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z"/></svg>',
    ticketF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 7.500A1.500 1.500 0 0 1 4.500 6h15A1.500 1.500 0 0 1 21 7.500V10a2 2 0 0 0 0 4v2.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 16.500V14a2 2 0 0 0 0-4zm5.500 1v7h1v-7z"/></svg>',
    crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.500 4L12 5l4.500 7L21 8l-2 10H5z"/><rect x="5" y="19" width="14" height="2" rx="1"/></svg>',
    shieldTag:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.500l8 3v6c0 5-3.300 8.800-8 10-4.700-1.200-8-5-8-10v-6z" fill="#12a150"/><path d="M12 8v6M9 11h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    flame:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 2c.5 3.500-2.500 5-2.500 8 0 1 .5 1.800 1.200 2.200C9.500 11.500 8 9.500 8 9.500 6 12 5 14 5 16a7 7 0 0 0 14 0c0-4-3.500-6-4-9-1.200 1-1.800 2-1.800 3.200C12 8 12.800 5 12 2z" fill="#e5322d"/><path d="M12 21a3.500 3.500 0 0 1-3.500-3.500c0-1.800 1.500-2.500 2.500-4 .5 1 1 1.500 1.500 1.500 1 0 1.500-1 1.500-2 1 1.200 1.500 2 1.500 3.500A3.500 3.500 0 0 1 12 21z" fill="#ffd9d6"/></svg>',
    clockF:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f08a1c"/><path d="M12 6.500V12l3.500 2" stroke="#fff" stroke-width="2.200" stroke-linecap="round" fill="none"/></svg>',
    checkF:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#5b616b"/><path d="M7.500 12.500l3 3 6-6.500" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    scooterG:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.500" cy="17" r="2.500"/><circle cx="18.500" cy="17" r="2.500"/><path d="M8 17h5l2.500-6H12M15.500 11l1.200 6M16 7h-2"/><rect x="2" y="9" width="6" height="5" rx="1" fill="currentColor"/></svg>',
    guestUser:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.500"/><path d="M3.500 21c0-4.500 3.800-7 8.500-7s8.500 2.500 8.500 7z"/></svg>',
    spark:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M14 8l4 8M26 6l-2 9M36 14l-9 5"/></svg>',
    google:'<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.500c3.500 0 6.600 1.200 9.100 3.600l6.800-6.800C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z"/><path fill="#FBBC05" d="M10.500 28.700A14.500 14.500 0 0 1 9.500 24c0-1.600.3-3.200.9-4.700l-7.900-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>',
    facebook:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#1877F2"/><path fill="#fff" d="M33 30.800l1.100-6.800H27.500v-4.400c0-1.900.9-3.700 3.900-3.700h3V10.100s-2.700-.5-5.300-.5c-5.400 0-8.900 3.300-8.900 9.200V24h-6v6.800h6V48h7.400V30.800z"/></svg>',
    apple:'<svg viewBox="0 0 24 24" fill="#000"><path d="M16.400 12.700c0-2.600 2.100-3.800 2.200-3.900-1.200-1.800-3.100-2-3.700-2-1.600-.2-3.100.9-3.900.9s-2-.9-3.300-.9c-1.700 0-3.300 1-4.200 2.500-1.800 3.100-.5 7.700 1.300 10.200.9 1.200 1.900 2.600 3.200 2.500 1.300-.1 1.800-.8 3.300-.8s2 .8 3.300.8c1.400 0 2.300-1.200 3.100-2.400 1-1.400 1.400-2.800 1.400-2.900-.1 0-2.700-1-2.700-4zM13.900 5c.7-.9 1.200-2 1.100-3.200-1 0-2.300.7-3 1.600-.7.800-1.300 2-1.100 3.100 1.200.1 2.300-.6 3-1.500z"/></svg>',
    giftBig:'<svg viewBox="0 0 120 110"><rect x="18" y="48" width="70" height="52" rx="6" fill="#e5322d"/><rect x="12" y="34" width="82" height="20" rx="5" fill="#f04343"/><rect x="47" y="34" width="12" height="66" fill="#ffc928"/><path d="M53 34c-8-18-28-14-22-4 4 6 14 4 22 4zM53 34c8-18 28-14 22-4-4 6-14 4-22 4z" fill="none" stroke="#ffc928" stroke-width="7" stroke-linecap="round"/><g transform="rotate(14 94 78)"><rect x="76" y="62" width="38" height="34" rx="6" fill="#ff8a1f"/><text x="95" y="87" text-anchor="middle" font-family="Arial" font-weight="800" font-size="24" fill="#fff">%</text></g></svg>',
    giftSm:'<svg viewBox="0 0 54 54"><rect x="6" y="22" width="42" height="28" rx="4" fill="#e5322d"/><rect x="3" y="14" width="48" height="12" rx="4" fill="#f04343"/><rect x="24" y="14" width="7" height="36" fill="#ffc928"/><path d="M27 14c-5-10-14-8-11-2 2 3 7 2 11 2zM27 14c5-10 14-8 11-2-2 3-7 2-11 2z" fill="none" stroke="#ffc928" stroke-width="4" stroke-linecap="round"/></svg>',
    coin:'<svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="26" fill="#f6b21b"/><circle cx="27" cy="27" r="20" fill="#ffd45b"/><path d="M27 15l3.500 7.300 8 1.100-5.800 5.600 1.400 8L27 33.100 19.900 37l1.400-8-5.800-5.600 8-1.100z" fill="#f6a312"/></svg>',
    shieldBig:'<svg viewBox="0 0 64 64"><path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z" fill="#12a150"/><path d="M21 32l8 8 15-16" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    bellAlert:'<svg viewBox="0 0 64 64"><path d="M32 8a16 16 0 0 0-16 16v12l-5 8h42l-5-8V24A16 16 0 0 0 32 8z" fill="#12a150"/><path d="M26 50a6 6 0 0 0 12 0z" fill="#12a150"/><circle cx="46" cy="14" r="9" fill="#e5322d"/><path d="M46 9.500v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="19" r="1.700" fill="#fff"/></svg>',
    gearBlue:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h8l5 5v13H6z"/><path d="M9 12h7M9 15.500h7M9 8.500h3" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/></svg>',
    globeP:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"><circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500c3.500 4 3.500 15 0 19M12 2.500c-3.500 4-3.500 15 0 19"/></svg>',
    phoneO:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.500 3h3l1.500 4.500-2 1.500a11 11 0 0 0 6 6l1.500-2 4.500 1.500v3A2.500 2.500 0 0 1 18.500 20 16.500 16.500 0 0 1 4 5.500 2.500 2.500 0 0 1 6.500 3z"/></svg>',
    bellR:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.500a6.500 6.500 0 0 0-6.500 6.500v4.200L3.600 16.300a1 1 0 0 0 .8 1.700h15.200a1 1 0 0 0 .8-1.700l-1.900-3.100V9A6.500 6.500 0 0 0 12 2.500zM9.500 19.500a2.500 2.500 0 0 0 5 0z"/></svg>',
    // service icons (màu)
    svcScooter:'<svg viewBox="0 0 48 48" fill="#fff"><circle cx="24" cy="9" r="4.500"/><path d="M19 15l-4 8h5l3-3 4 4v7h4v-9l-4-5 2-2 4 2 1.500-3-6-3.500z"/><circle cx="12" cy="37" r="5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="37" cy="37" r="5" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 37h15l5-10" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="5" y="22" width="10" height="9" rx="1.500"/></svg>',
    svcMotorbike:'<svg viewBox="0 0 48 48" fill="none"><circle cx="11" cy="36" r="6" fill="#fff" stroke="#0d6c31" stroke-width="3"/><circle cx="37" cy="36" r="6" fill="#fff" stroke="#0d6c31" stroke-width="3"/><circle cx="24" cy="10" r="4" fill="#1fa24d"/><path d="M20 9a4 4 0 0 1 8 0z" fill="#ffc928"/><path d="M21 16l-5 9h8l4 5h5l-6-10 3-2 5 3 2-3-9-5z" fill="#1fa24d"/><path d="M10 36h15l7-12h3l2 12M8 25h10" stroke="#1fa24d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    svcBasket:'<svg viewBox="0 0 48 48"><circle cx="19" cy="12" r="5" fill="#2e9c3d"/><circle cx="29" cy="9" r="4" fill="#d9362b"/><path d="M33 8l8 3-3 5z" fill="#ffc928"/><path d="M8 20h32l-4 22H12z" fill="#2fa84a"/><rect x="5" y="17" width="38" height="6" rx="2" fill="#27923f"/><path d="M17 26v12M24 26v12M31 26v12" stroke="#a8e0b4" stroke-width="3" stroke-linecap="round"/></svg>',
    svcFresh:'<svg viewBox="0 0 48 48"><ellipse cx="22" cy="24" rx="15" ry="10" fill="#f4a259"/><path d="M36 24l9-9v18z" fill="#e5833a"/><circle cx="14" cy="22" r="2" fill="#fff"/><circle cx="14" cy="22" r="1" fill="#333"/><path d="M22 15c3 5 3 13 0 18" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/></svg>',
    svcFashion:'<svg viewBox="0 0 48 48"><path d="M17 7l-11 6 4 9 5-2v21h18V20l5 2 4-9-11-6c-1 4-4 6-7 6s-6-2-7-6z" fill="#e8629a"/><path d="M17 7c1 4 4 6 7 6s6-2 7-6" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/></svg>',
    svcOther:'<svg viewBox="0 0 48 48"><rect x="5" y="14" width="38" height="25" rx="5" fill="#5b8def"/><path d="M16 14l3-5h10l3 5z" fill="#3f6fd1"/><circle cx="24" cy="26" r="8" fill="#fff"/><circle cx="24" cy="26" r="5" fill="#3f6fd1"/><circle cx="37" cy="19" r="2" fill="#ffc928"/></svg>',
    svcBox:'<svg viewBox="0 0 48 48"><path d="M24 6L6 14v22l18 8 18-8V14z" fill="#e2a24c"/><path d="M24 6l18 8-18 8-18-8z" fill="#f2bd6b"/><path d="M24 22v22l-18-8V14z" fill="#d18b36"/><path d="M15 10l18 8v7l-4-1.500v-4L11 12z" fill="#fff" opacity=".85"/></svg>',
    svcCar:'<svg viewBox="0 0 48 48"><path d="M5 30c0-4 2-6 4-7l4-8c1-2 3-3 5-3h12c2 0 4 1 5 3l4 8c2 1 4 3 4 7v5H5z" fill="#1fa24d"/><path d="M15 16h18l3.500 7H11.500z" fill="#c9eed4"/><circle cx="14" cy="36" r="5" fill="#0d6c31"/><circle cx="34" cy="36" r="5" fill="#0d6c31"/><circle cx="14" cy="36" r="2" fill="#dff"/><circle cx="34" cy="36" r="2" fill="#dff"/></svg>',
    svcMore:'<svg viewBox="0 0 48 48" fill="#5b616b"><circle cx="15" cy="15" r="6.500"/><circle cx="33" cy="15" r="6.500"/><circle cx="15" cy="33" r="6.500"/><circle cx="33" cy="33" r="6.500"/></svg>',
    fork:'<svg viewBox="0 0 44 64" fill="none"><path d="M12 4v18c0 5 3 8 8 8s8-3 8-8V4M20 4v22M36 6c2 14-4 24-12 30" stroke="#ffc928" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 30v28" stroke="#ffc928" stroke-width="6" stroke-linecap="round"/></svg>',
  };

  /* ---------------- DATA ---------------- */
  let SHOPS = [
    { id:'pho', name:'Phở Bò Lâm Thao', cat:'Phở • Món Việt', homeCat:'Phở • Việt Nam', img:'pho.jpg', rate:4.8, rc:'320+', eta:'15 - 25 phút', ship:'30K', sale:0, group:['Phở','Món Việt'], desc:'Phở bò gia truyền, nước dùng ninh xương 12 tiếng.', menu:[['Phở bò tái nạm',55000],['Phở bò chín',50000],['Phở gà',45000],['Trà đá',10000]] },
    { id:'comtam', name:'Cơm Tấm Minh Tâm', cat:'Cơm • Món Việt', homeCat:'Cơm • Món Việt', img:'comtam.jpg', rate:4.7, rc:'210+', eta:'20 - 30 phút', ship:'30K', sale:15, group:['Cơm','Món Việt'], desc:'Cơm tấm sườn nướng than hoa, bì chả đầy đủ.', menu:[['Cơm tấm sườn nướng',50000],['Cơm tấm sườn bì chả',60000],['Cơm tấm gà nướng',55000],['Trà tắc',10000]] },
    { id:'trasua', name:'Trà Sữa Tea & More', cat:'Đồ uống • Trà sữa', homeCat:'Đồ uống • Trà sữa', img:'trasua.jpg', rate:4.6, rc:'180+', eta:'15 - 25 phút', ship:'25K', sale:10, group:['Đồ uống','Trà sữa'], desc:'Trà sữa trân châu đường đen và các loại topping tự nấu.', menu:[['Trà sữa trân châu đường đen',45000],['Trà sữa matcha',48000],['Trà đào cam sả',42000],['Bánh flan',15000]] },
    { id:'banhmi', name:'Bánh Mì Sáu Hương', cat:'Bánh mì • Ăn vặt', homeCat:'Bánh mì • Ăn vặt', img:'banhmi.jpg', rate:4.5, rc:'120+', eta:'15 - 20 phút', ship:'20K', sale:0, group:['Ăn vặt','Bánh mì'], desc:'Bánh mì nóng giòn, pate nhà làm, nhân thịt nướng thơm lừng.', menu:[['Bánh mì thịt nướng',25000],['Bánh mì pate trứng',20000],['Bánh mì chả cá',22000]] },
  ];
  const shopBy = id => SHOPS.find(s => s.id === id) || GHOST[id] || { id, name:'Quán', cat:'', img:'hero.svg', group:['Quán'], menu:[] };

  let ORDERS = (() => {
    const list = [
      { code:'LT123456', shop:'pho', st:'proc', items:['1 x Phở bò tái nạm','1 x Trà đá'], total:65000, when:'Hôm nay, 09:30' },
      { code:'LT123457', shop:'banhmi', st:'proc', items:['2 x Bánh mì thịt nướng','1 x Trà đá'], total:60000, when:'Hôm nay, 09:35' },
      { code:'LT123455', shop:'comtam', st:'ship', items:['1 x Cơm tấm sườn nướng','1 x Trà tắc'], total:60000, when:'Hôm nay, 09:15' },
      { code:'LT123401', shop:'trasua', st:'done', items:['2 x Trà sữa trân châu đường đen','1 x Bánh flan'], total:105000, when:'Hôm qua, 18:20' },
    ];
    const fill = [['pho','1 x Phở bò chín','1 x Trà đá',60000],['comtam','1 x Cơm tấm sườn bì chả','1 x Trà tắc',70000],['banhmi','2 x Bánh mì pate trứng','',40000],['trasua','1 x Trà đào cam sả','',42000]];
    const days = ['Hôm qua, 12:05','2 ngày trước, 19:40','3 ngày trước, 11:50','4 ngày trước, 18:10','5 ngày trước, 12:30','6 ngày trước, 20:00','7 ngày trước, 09:20'];
    days.forEach((d, i) => {
      const f = fill[i % fill.length];
      list.push({ code:'LT1233' + (90 - i), shop:f[0], st:'done', items:[f[1], f[2]].filter(Boolean), total:f[3], when:d });
    });
    return list;
  })();

  let NOTICES = [
    { id:1, type:'order', title:'Đơn hàng đã được xác nhận', body:'<b>Phở Bò Lâm Thao</b> đã xác nhận đơn hàng của bạn. Món ăn đang được chuẩn bị!', time:'2 phút trước', img:'pho.jpg', unread:true },
    { id:2, type:'order', title:'Tài xế đang giao hàng', body:'Đơn hàng của bạn đang trên đường đến. Dự kiến giao trong 8 phút nữa.', time:'12 phút trước', img:'n-driver.jpg', unread:true },
    { id:3, type:'promo', title:'Ưu đãi dành riêng cho bạn', body:'Giảm 30K cho đơn từ 100K. Áp dụng cho tất cả quán ăn tại Lâm Thao. Đặt món ngay!', time:'1 giờ trước', img:'n-30k.jpg', unread:true },
    { id:4, type:'order', title:'Đơn hàng đã giao thành công', body:'Đơn hàng từ <b>Cơm Tấm Minh Tâm</b> đã được giao thành công. Cảm ơn bạn đã đặt món!', time:'3 giờ trước', img:'comtam.jpg' },
    { id:5, type:'promo', title:'Ưu đãi mới cho cuối tuần', body:'Nhập mã <b>CUOITUAN</b> giảm 20K cho đơn từ 80K. Thời gian áp dụng: 11/05 - 12/05.', time:'1 ngày trước', img:'n-gift.jpg' },
    { id:6, type:'system', title:'Cập nhật chính sách bảo mật', body:'Chúng tôi đã cập nhật Chính sách quyền riêng tư nhằm bảo vệ tốt hơn thông tin của bạn.', time:'2 ngày trước', svg:'shieldBig' },
    { id:7, type:'system', title:'Đăng nhập từ thiết bị mới', body:'Tài khoản của bạn vừa được đăng nhập trên thiết bị mới. Nếu không phải bạn, vui lòng đổi mật khẩu.', time:'3 ngày trước', svg:'bellAlert' },
  ];

  const AREAS = ['Lâm Thao, Phú Thọ','Thị trấn Lâm Thao','Thị trấn Hùng Sơn','Xã Cao Xá','Xã Tiên Kiên','Xã Xuân Lũng','Xã Thạch Sơn'];
  const DEMO = { name:'Nguyễn Thị Mai', phone:'0901234567', pass:'123456' };
  /* Chế độ LIVE = đã điền firebase-config.js → dùng dữ liệu thật; chưa điền → chạy DEMO với dữ liệu mẫu ở trên */
  let LIVE = false, FB = null, BANK = null, PROMOS = [], CONTACT = { hotline:'0900 000 000', email:'lamthaoangi1@gmail.com', zalo:'' };
  const GHOST = {};
  let shopsLoaded = false;
  const CART = { shop:null, q:{}, promo:'', shipPromo:'', note:'', address:null, loc:null, manual:false, pay:'cash' };   // manual = khách không chia sẻ được vị trí (chặn quyền / mở trong Facebook, Zalo…) → đặt đơn thủ công, shipper liên hệ xin vị trí sau
  /* Giảm giá do Admin tài trợ cho một số quán (Admin → Cửa hàng → Sửa quán → Tài trợ giảm giá %). Khách thấy giảm, quán vẫn nhận đủ tiền, phần giảm được cộng vào VÍ nhà bán hàng. */
  const platPctOf = s => { const p = Number(s && s._d ? s._d.sponsorPct : s && s.sponsorPct); return p > 0 && p <= 50 ? p : 0; };   // Admin tài trợ % cho TỪNG quán (shops/{id}.sponsorPct)
  /* Chế độ bảo trì (Admin bật ở Liên hệ → settings/app: maintenanceOn, maintenanceMsg). Khách vẫn xem được web nhưng thấy thông báo và không đặt được đơn. */
  const MAINT = { on:false, msg:'' };
  const MAINT_DEFAULT = 'Hệ thống đang bảo trì, tạm thời chưa nhận đơn. Vui lòng quay lại sau ít phút. Xin lỗi vì sự bất tiện này!';
  const maintBlock = () => { if (!MAINT.on) return false; toast('🛠 ' + (MAINT.msg || MAINT_DEFAULT)); return true; };
  function renderMaintBar() {
    let el = document.getElementById('maint-bar');
    if (!MAINT.on) { if (el) el.remove(); document.body.classList.remove('is-maint'); return; }
    if (!el) { el = document.createElement('div'); el.id = 'maint-bar'; el.setAttribute('role', 'alert'); document.body.prepend(el); }
    el.innerHTML = '<b>🛠 Hệ thống đang bảo trì</b><span></span>';
    el.lastChild.textContent = MAINT.msg || MAINT_DEFAULT;
    document.body.classList.add('is-maint');
  }
  /* Giao diện Noel: Admin bật / tắt ở Quản trị → Cài đặt → "Giao diện Noel" (settings/app.xmasOn).
     Bật = <html class="xmas"> (xmas.css đổi màu đỏ + nền Noel) và 4 danh mục dùng ảnh Noel. Tắt = về giao diện xanh như cũ, không cần sửa code. */
  const XMAS = { on:document.documentElement.classList.contains('xmas') };
  function applyXmas(on) {
    on = on === true;
    const changed = on !== XMAS.on;
    XMAS.on = on;
    document.documentElement.classList.toggle('xmas', on);
    try { localStorage.setItem('lt_xmas', on ? '1' : '0'); } catch (e) {}
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', on ? '#c7161d' : '#12a150');
    return changed;
  }
  /* Link riêng từng quán: https://lamthaoangi.io.vn/?quan=<tên-quán-không-dấu> (hoặc ?quan=<mã quán>) */
  const slugOf = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  let DEEP = (() => { try { return (new URLSearchParams(location.search).get('quan') || '').trim(); } catch (e) { return ''; } })();
  const findShopByLink = key => { const k = slugOf(key); return SHOPS.find(x => x.id === key) || SHOPS.find(x => slugOf(x._d && x._d.name) === k); };
  function openDeepLink() {
    if (!DEEP || !shopsLoaded) return;
    const key = DEEP; DEEP = '';
    const sh = findShopByLink(key);
    if (!sh) return toast('Không tìm thấy quán này, bạn xem các quán khác nhé');
    if (S.tab !== 'home') go('home', false);
    openShopPage(sh);
  }
  const SP = { id:null, cat:'Tất cả', q:'', sq:false };
  const TYPE_EX = {
    food:['Bạn muốn ăn gì hôm nay?', 'Tìm bún bò, cơm tấm…', 'Trà sữa, nem nướng, bánh mì…', 'Gõ tên món hoặc tên quán…'],
    fresh:['Bạn muốn mua gì hôm nay?', 'Thịt heo, cá, rau củ…', 'Hải sản tươi, trứng gà…'],
    fashion:['Bạn muốn tìm cửa hàng nào?', 'Váy, áo thun, giày dép…', 'Phụ kiện, túi xách…'],
    service:['Bạn cần dịch vụ gì?', 'Chụp ảnh, makeup…', 'Cúng - Lễ, trang trí…']
  };
  let typeTimer, typeGen = 0;
  let shopPageOpen = false;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const zaloLink = () => { const z = String(CONTACT.zalo || '').trim(); if (!z) return ''; if (/^(https?:)?\/\//i.test(z)) return z; if (/^(zalo\.me|chat\.zalo\.me)\//i.test(z)) return 'https://' + z; const d = z.replace(/[\s.\-()]/g, '').replace(/^\+?84/, '0'); return /^\d{8,15}$/.test(d) ? 'https://zalo.me/' + d : ''; };
  const telHot = () => String(CONTACT.hotline || '').replace(/\s/g, '');
  /* Các nút liên hệ lấy từ phần Admin → Liên hệ; mục nào Admin chưa nhập thì không hiện */
  const contactOpts = () => {
    const zl = zaloLink();
    return (zl ? `<a class="opt" href="${esc(zl)}" target="_blank" rel="noopener">${ic('chat')}Nhắn tin Zalo cho Admin<span class="tick">${ic('chevRight')}</span></a>` : '')
      + (telHot() ? `<a class="opt" href="tel:${telHot()}">${ic('headset')}Gọi hotline: ${esc(CONTACT.hotline)}</a>` : '')
      + (CONTACT.email ? `<a class="opt" href="mailto:${esc(CONTACT.email)}">${ic('mail')}${esc(CONTACT.email)}</a>` : '')
      || '<p class="sub" style="margin-top:10px">Hiện chưa có thông tin liên hệ. Vui lòng thử lại sau.</p>';
  };

  /* ---------------- STATE ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('lt_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('lt_' + k, JSON.stringify(v)); } catch {} },
  };
  const S = {
    tab:'home',
    area:store.get('area', AREAS[0]),
    favs:store.get('favs', ['pho','comtam','trasua','banhmi']),   // mới lưu nhất ở đầu
    user:store.get('user', { name:DEMO.name, phone:DEMO.phone }),
    users:store.get('users', [DEMO]),
    notices:store.get('notices', NOTICES.map(n => ({ id:n.id, unread:!!n.unread }))),
    home:{ cat:'Tất cả', q:'', sort:'default', slide:0, sector:'food' },
    orders:{ tab:'proc', q:'', search:false },
    fav:{ cat:'Tất cả', q:'', sort:'recent' },
    noti:{ tab:'all' },
    authTab:'login',
    points:0,
  };
  const saveFavs = () => store.set('favs', S.favs);
  const isFav = id => S.favs.includes(id);
  const toggleFav = id => {
    if (isFav(id)) { S.favs = S.favs.filter(x => x !== id); toast('Đã bỏ khỏi Yêu thích'); }
    else { S.favs.unshift(id); toast('Đã thêm vào Yêu thích'); }
    saveFavs();
  };
  const unreadCount = () => S.notices.filter(n => n.unread).length;

  /* ---------------- HELPERS ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => n.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1900);
  }
  /* ---- Báo khách ngay trong web khi đơn đổi trạng thái (không cần bật thông báo đẩy) ---- */
  const STATUS_PUSH = (o, st) => {
    const c = '#' + o.code, ship = o.shipperName ? 'Tài xế ' + o.shipperName : 'Tài xế';
    return ({
      confirmed:['Quán đã nhận đơn ✅', 'Đơn ' + c + ' đã được xác nhận, quán sẽ sớm chuẩn bị món.'],
      preparing:['Quán đang chuẩn bị món 🍳', 'Đơn ' + c + ' đang được chuẩn bị.'],
      ready:['Món đã sẵn sàng 🛍', 'Đơn ' + c + ' đã làm xong, tài xế sẽ sớm tới lấy.'],
      delivering:['Tài xế đã nhận đơn 🛵', ship + ' đã nhận đơn ' + c + ' và đang giao tới bạn.' + (o.shipperPhone ? ' SĐT: ' + o.shipperPhone : '')],
      done:['Giao hàng thành công 🎉', 'Đơn ' + c + ' đã hoàn thành. Chúc bạn ngon miệng!'],
      cancelled:['Đơn đã bị hủy', 'Đơn ' + c + ' đã bị hủy. Cần hỗ trợ hãy liên hệ qua Zalo.'],
    })[st] || null;
  };
  /* Trả về các đơn vừa đổi trạng thái giữa 2 lần nhận dữ liệu (bỏ qua lần đầu và đơn mới tạo) */
  const statusChanges = (prev, list) => list.filter(o => prev[o.id] !== undefined && prev[o.id] !== o.status && o.status !== 'pending');
  let PREV_ST = null, lastInApp = 0, actx = null, bannerT; const SELF_ST = new Set();
  const unlockAudio = () => { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {} };
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { once:true, passive:true }));
  function ding() {
    try { if (navigator.vibrate) navigator.vibrate([150, 80, 150]); } catch (e) {}
    try {
      if (!actx || actx.state !== 'running') return;
      [[880, 0], [1175, .16]].forEach(([f, t]) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        const t0 = actx.currentTime + t; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.25, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + .3); o.start(t0); o.stop(t0 + .32); });
    } catch (e) {}
  }
  function statusBanner(title, body, tab) {
    let b = $('#status-banner');
    if (!b) { b = document.createElement('div'); b.id = 'status-banner'; b.className = 'status-banner'; b.setAttribute('role', 'alert'); $('#app').appendChild(b);
      b.addEventListener('click', () => { b.classList.remove('show'); S.orders.tab = b.dataset.tab || 'proc'; go('orders'); }); }
    b.dataset.tab = tab || 'proc'; b.innerHTML = `<b>${esc(title)}</b><span>${esc(body)}</span>`;
    b.classList.add('show'); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('show'), 9000);
    ding();
  }
  function watchStatusChanges(list) {
    if (PREV_ST === null) { PREV_ST = {}; list.forEach(o => { PREV_ST[o.id] = o.status; }); return; }   // lần đầu: chỉ ghi nhớ
    statusChanges(PREV_ST, list).forEach(o => {
      if (o.status === 'cancelled' && SELF_ST.has(o.id)) return;   // khách tự hủy: đã có thông báo "Đã hủy đơn"
      const m = STATUS_PUSH(o, o.status); if (!m) return;
      lastInApp = Date.now(); statusBanner(m[0], m[1], ST_MAP[o.status] || 'proc');
    });
    list.forEach(o => { PREV_ST[o.id] = o.status; });
  }
  function openSheet(html) {
    $('#sheet').innerHTML = '<div class="grab"></div>' + html;
    $('#sheet').hidden = false; $('#sheet-backdrop').hidden = false;
    $('#sheet').scrollTop = 0;
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet-backdrop').hidden = true; }
  $('#sheet-backdrop').addEventListener('click', closeSheet);

  const bellBtn = () => `<button class="bell" data-go="notifications" aria-label="Thông báo">${fx.bellF}${unreadCount() ? '<i></i>' : ''}</button>`;
  const locBtn = () => `<button class="loc" data-act="area">${fx.pinF}<span>${esc(S.area)}</span>${ic('chevDown')}</button>`;
  const logo = (size = '') => `<span class="logo-wrap"><span class="logo ${size}"><span class="l1">Lâm Thao</span><span class="l2">Ăn Gì?</span></span><span class="logo-fork" style="${size === 'sm' ? 'width:28px;height:42px;right:-24px' : ''}">${fx.fork}</span></span>`;

  const shopTags = s => `<div class="tags">${s.open === false ? `<span class="tag sale">${closedNote(s)}</span>` : ''}${s.featured ? '<span class="tag feat">⭐ Nổi bật</span>' : ''}${s.hot ? '<span class="tag hot">🔥 Bán chạy</span>' : ''}${s.isNew ? '<span class="tag new">Quán mới</span>' : ''}${s.ship ? `<span class="tag ship">${fx.shieldTag.replace('<svg','<svg width="16" height="16"')}Freeship từ ${s.ship}</span>` : ''}${s.sale ? `<span class="tag sale">${fx.flame.replace('<svg','<svg width="16" height="16"')}Giảm ${s.sale}%</span>` : ''}${platPctOf(s) > 0 && s.open !== false && sectorOf(s) !== 'service' ? `<span class="tag ship">🎁 Giảm thêm ${platPctOf(s)}% cho đơn đặt online</span>` : ''}</div>`;
  const shopMeta = s => sectorOf(s) === 'service' ? `<div class="meta"><span class="rate">${fx.star}${s.rate ? s.rate.toFixed(1) + (s.rc ? ' (' + s.rc + ')' : '') : 'Mới'}</span><span class="sep"></span><span class="eta">${ic('mapPin')}${s.address ? s.address : 'Liên hệ để đặt lịch'}</span></div>` : `<div class="meta"><span class="rate">${fx.star}${s.rate ? s.rate.toFixed(1) + (s.rc ? ' (' + s.rc + ')' : '') : 'Mới'}</span><span class="sep"></span><span class="eta">${ic('truck')}${s.eta}</span></div>`;

  /* ---------------- HOME ---------------- */
  /* Các mục trên trang chủ. Mỗi cửa hàng có trường sector (Admin chọn khi thêm / sửa quán): food | fresh | fashion | service. Không có = food. */
  const SECTORS = {
    food:    { t:'Đồ ăn', img:'cat-1.png', ph:'Bạn muốn ăn gì hôm nay?', head:'Quán ngon gần bạn', cats:['Tất cả','Quán gần bạn','Nổi bật','Bán chạy','Quán mới','Cơm','Phở','Bún','Đồ uống','Ăn vặt','Lẩu'], empty:'Các quán sẽ sớm có mặt ở đây.' },
    fresh:   { t:'Thực phẩm sống', img:'icon-fresh.png', ph:'Bạn muốn mua gì hôm nay?', head:'Thực phẩm tươi sống', cats:['Tất cả','Quán gần bạn','Nổi bật','Bán chạy','Quán mới','Thịt','Cá','Hải sản','Rau củ','Trứng'], empty:'Mục Thực phẩm sống sẽ sớm ra mắt.' },
    fashion: { t:'Thời trang', img:'icon-fashion.png', ph:'Bạn muốn tìm cửa hàng nào?', head:'Cửa hàng thời trang', cats:['Tất cả','Quán gần bạn','Nổi bật','Quán mới','Nữ','Nam','Trẻ em','Phụ kiện'], empty:'Mục Thời trang sẽ sớm ra mắt.' },
    service: { t:'Dịch vụ khác', img:'cat-4.png', ph:'Bạn cần dịch vụ gì?', head:'Dịch vụ tại Lâm Thao', cats:['Tất cả','Quán gần bạn','Nổi bật','Quán mới','Chụp ảnh','Makeup','Cúng - Lễ','Khác'], empty:'Các dịch vụ sẽ sớm có mặt ở đây.' },
  };
  const sectorOf = s => (s && SECTORS[s.sector] ? s.sector : 'food');
  const SERVICES = Object.keys(SECTORS).map((k, i) => ({ k, t:SECTORS[k].t, img:SECTORS[k].img }));
  const SLIDES = [
    ['Món ngon quê mình','Giao nhanh tận nơi'],
    ['Ưu đãi mỗi ngày','Freeship từ 20K'],
    ['Ăn ngon – Giá tốt','Đặt là có ngay'],
    ['Quán quen gần nhà','Mở cửa cả ngày'],
  ];

  /* Banner trang chủ: slide chào mừng + các quán Nổi bật / đang Giảm giá (admin chọn) */
  const bannerSlides = () => {
    const promo = SHOPS.filter(s => sectorOf(s) === 'food' && s.open !== false && (s.featured || s.sale))
      .sort((a, b) => (b.featured - a.featured) || (a.order - b.order))
      .slice(0, 6)
      .map(s => ({ shop:s.id, img:s.img, off:s.sale, l1:s.name, l2:s.sale ? `Giảm ${s.sale}% toàn thực đơn` : (s.ship ? `Freeship từ ${s.ship}` : (s.homeCat || 'Quán nổi bật')) }));
    return promo.length ? [{ l1:SLIDES[0][0], l2:SLIDES[0][1] }, ...promo] : SLIDES.map(([l1, l2]) => ({ l1, l2 }));
  };
  const bannerInner = () => {
    const L = bannerSlides(), i = S.home.slide % L.length, s = L[i];
    return `<div class="txt"><div class="b-logo">Lâm Thao<span>Ăn Gì?</span></div><p id="b-text"><span>${s.l1}</span><span>${s.l2}</span></p></div>
        <button class="cta" ${s.shop ? `data-shop="${s.shop}"` : 'data-act="order-now"'}>Đặt món ngay →</button>
        <div class="pic" style="background-image:url(banner-food.jpg)"></div>
        ${s.shop ? `<img class="shoplogo" src="${s.img}" alt="">${s.off ? `<span class="off">-${s.off}%</span>` : ''}` : ''}
        <div class="dots">${L.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>`;
  };

  /* ---- Danh mục "Quán gần bạn": chỉ xin vị trí khi khách bấm vào; sắp quán từ gần đến xa và hiện khoảng cách ---- */
  const NEAR_CAT = 'Quán gần bạn';
  const NEAR = { loc:null, at:0, state:'idle' };   // state: idle | loading | ok | denied | unsupported
  const fmtKm = km => km < 1 ? Math.max(50, Math.round(km * 1000 / 50) * 50) + ' m' : km.toFixed(1).replace('.', ',') + ' km';
  const nearRefresh = () => { const l = $('#home-list'); if (l && S.home.cat === NEAR_CAT) l.innerHTML = shopListHtml(); };
  function nearAsk() {
    if (!navigator.geolocation) { NEAR.state = 'unsupported'; return nearRefresh(); }
    if (!NEAR.loc) NEAR.state = 'loading';
    nearRefresh();
    navigator.geolocation.getCurrentPosition(p => {
      NEAR.loc = { lat:p.coords.latitude, lng:p.coords.longitude }; NEAR.at = Date.now(); NEAR.state = 'ok'; nearRefresh();
    }, () => { if (!NEAR.loc) NEAR.state = 'denied'; nearRefresh(); }, { enableHighAccuracy:false, timeout:15000, maximumAge:120000 });
  }
  function nearBox() {
    if (NEAR.state === 'loading') return `<div class="empty"><b>Đang xác định vị trí của bạn…</b>Vui lòng chọn "Cho phép" nếu trình duyệt hỏi.</div>`;
    const msg = NEAR.state === 'unsupported' ? 'Thiết bị này không hỗ trợ định vị.' : 'Hãy cho phép truy cập vị trí để xem quán gần bạn nhất.';
    return `<div class="empty"><b>Chưa có vị trí của bạn</b>${msg}${NEAR.state === 'unsupported' ? '' : `<button class="sheet-btn" style="margin-top:14px" data-nearallow>📍 Cho phép vị trí</button>${NEAR.state === 'denied' ? '<div class="sub" style="margin-top:10px;line-height:1.5">Nếu không thấy hộp hỏi, bạn đã chặn vị trí: bấm biểu tượng ổ khóa cạnh địa chỉ web → Vị trí → Cho phép, rồi bấm lại nút trên.</div>' : ''}`}</div>`;
  }
  function filteredShops() {
    const hc = S.home.cat;
    if (hc === NEAR_CAT && !NEAR.loc) return [];
    let list = SHOPS.filter(s => sectorOf(s) === S.home.sector).filter(s => hc === 'Tất cả' || hc === NEAR_CAT || (hc === 'Nổi bật' ? s.featured : hc === 'Bán chạy' ? s.hot : hc === 'Quán mới' ? s.isNew : (s.group.includes(hc) || norm(s.cat).includes(norm(hc)))));
    if (hc === 'Bán chạy') list = [...list].sort((a, b) => (b.sold - a.sold) || (b.hotFlag - a.hotFlag));
    if (hc === 'Quán mới') list = [...list].sort((a, b) => b.created - a.created);
    if (hc === NEAR_CAT) {
      list.forEach(s => { s._km = (s.lat != null && s.lng != null) ? haverKm(NEAR.loc, { lat:s.lat, lng:s.lng }) : null; });
      list = [...list].sort((a, b) => (a._km == null) - (b._km == null) || (a._km - b._km));   // quán chưa có GPS xuống cuối
    }
    /* Từ khoá tìm kiếm chỉ hiện ở danh sách gợi ý thả xuống; danh sách quán bên dưới KHÔNG lọc theo từ khoá */
    if (S.home.sort === 'rate') list = [...list].sort((a, b) => b.rate - a.rate);
    if (S.home.sort === 'sale') list = list.filter(s => s.sale).sort((a, b) => b.sale - a.sale);
    if (S.home.sort === 'fast') list = [...list].sort((a, b) => parseInt(a.eta) - parseInt(b.eta));
    return list;
  }
  function shopCard(s, i = 0) {
    return `<article class="shop" data-shop="${s.id}" style="animation-delay:${Math.min(i, 5) * 35}ms">
      <img class="img" src="${s.img}" alt="${s.name}" loading="lazy" decoding="async">
      <div class="info"><h3>${s.name}</h3><div class="cat">${s.homeCat}</div>${S.home.cat === NEAR_CAT && s._km != null ? `<div class="cat" style="color:var(--green-d);font-weight:600">📍 Cách bạn ${fmtKm(s._km)}</div>` : ''}${shopMeta(s)}${shopTags(s)}</div>
      <button class="heart ${isFav(s.id) ? 'on' : ''}" data-heart="${s.id}" aria-label="Yêu thích">${ic('heart')}</button>
    </article>`;
  }
  /* Tìm kiếm trang chủ: danh sách gợi ý thả xuống dưới ô tìm kiếm, liệt kê các MÓN khớp từ khoá (bấm vào mở quán và lọc sẵn món đó) */
  function suggHtml() {
    const q = norm(S.home.q.trim()); if (!q) return '';
    const dl = dishMatches(), sl = SHOPS.filter(x => sectorOf(x) === S.home.sector && norm(x.name + ' ' + x.cat).includes(q)).slice(0, 8);
    if (!dl.length && !sl.length) return '<div class="sg-empty">Không tìm thấy món hoặc quán phù hợp</div>';
    const shopRow = x => `<div class="sg-row" data-dish="${esc(x.id)}|-1"><div class="sg-pic"><img src="${x.img}" alt="${esc(x.name)}" loading="lazy" decoding="async"></div><div class="sg-in"><div class="sg-txt"><b>${esc(x.name)}</b><span class="sg-shop">${esc(x.homeCat || x.cat || '')}</span></div></div></div>`;
    return (dl.length ? `<div class="sg-head">🍽 Món ăn (${dl.length})</div>${dl.map(dishCard).join('')}` : '') + (sl.length ? `<div class="sg-head">🏪 Quán (${sl.length})</div>${sl.map(shopRow).join('')}` : '');
  }
  function updateSugg() {
    const b = $('#home-sugg'); if (!b) return;
    const h = S.home.q.trim() ? suggHtml() : ''; b.innerHTML = h; b.hidden = !h; b.scrollTop = 0;
  }
  function dishMatches() {
    const q = norm(S.home.q.trim()); if (!q) return [];
    const out = [];
    for (const s of SHOPS) {
      if (sectorOf(s) !== S.home.sector || !s.menu) continue;
      s.menu.forEach((m, i) => { if (m[2] !== false && norm(m[0] + ' ' + (m[5] || '')).includes(q)) out.push({ s, i, m, nameHit:norm(m[0]).includes(q) }); });
    }
    return out.sort((a, b) => b.nameHit - a.nameHit).slice(0, 40);
  }
  function dishCard({ s, i, m }) {
    const sale = s.sale > 0 && sectorOf(s) !== 'service' ? s.sale : 0, now = sale ? Math.round(m[1] * (100 - sale) / 100) : m[1];
    return `<article class="sg-row" data-dish="${esc(s.id)}|${i}"><div class="sg-pic">${m[4] ? `<img src="${m[4]}" alt="${esc(m[0])}" loading="lazy" decoding="async">` : SP_NOIMG}</div>
      <div class="sg-in"><div class="sg-txt"><b>${esc(m[0])}</b><span class="sg-shop">🏪 ${esc(s.name)}</span></div><div class="sg-price"><strong>${money(now)}</strong>${sale ? `<s>${money(m[1])}</s>` : ''}</div></div></article>`;
  }
  function shopListHtml() {
    const l = filteredShops();
    if (LIVE && !SHOPS.length) return `<div class="empty"><b>${shopsLoaded ? 'Chưa có quán nào' : 'Đang tải danh sách quán…'}</b>${shopsLoaded ? 'Các quán sẽ sớm có mặt ở đây.' : ''}</div>`;
    if (LIVE && shopsLoaded && !SHOPS.some(x => sectorOf(x) === S.home.sector)) return `<div class="empty"><b>Sắp ra mắt</b>${SECTORS[S.home.sector].empty}</div>`;
    if (S.home.cat === NEAR_CAT && !NEAR.loc) return nearBox();
    return l.length ? l.map(shopCard).join('') : `<div class="empty"><b>Chưa tìm thấy quán phù hợp</b>Hãy thử từ khoá hoặc danh mục khác nhé.</div>`;
  }
  const chipsHtml = () => SECTORS[S.home.sector].cats.map(c => `<button class="chip ${c === S.home.cat ? 'on' : ''}" data-cat="${c}">${c === 'Bán chạy' ? '🔥 ' : c === NEAR_CAT ? '📍 ' : ''}${c}</button>`).join('');
  /* Đổi mục (Đồ ăn / Thời trang / Thực phẩm sống…): chỉ cập nhật phần thay đổi, KHÔNG vẽ lại cả trang chủ (ảnh nền, banner…) nên bấm nhanh không bị khựng */
  function switchSector(k) {
    S.home.sector = k; S.home.cat = 'Tất cả'; S.home.q = ''; S.home.sort = 'default';
    const q = $('#home-q'), list = $('#home-list');
    if (!q || !list) return renderHome();
    const sec = SECTORS[k];
    $$('#view-home .service').forEach(b => b.classList.toggle('active', b.dataset.svc === k));
    q.value = ''; q.placeholder = sec.ph; startTyping();
    const bw = $('#banner-wrap'); if (bw) bw.hidden = k !== 'food';
    const h = $('#shops-anchor h2'); if (h) h.textContent = sec.head;
    $('#home-chips').innerHTML = chipsHtml();
    list.innerHTML = shopListHtml();
    const ex = $('#tn-extra'); if (ex) ex.innerHTML = tnExtra();
  }
  /* ---- Giao diện Lâm Thao: danh mục, "Hôm nay ăn gì?", "Quán hot", nút quay "Ăn gì?" ---- */
  const TN_CATS = [
    { k:'food', t:'Đồ ăn', img:'cat-1.png', xmas:'xmas-food.webp' }, { k:'fresh', t:'Thực phẩm sống', img:'icon-fresh.png', xmas:'xmas-fresh.webp' },
    { k:'fashion', t:'Thời trang', img:'icon-fashion.png', xmas:'xmas-fashion.webp' }, { k:'service', t:'Dịch vụ khác', img:'cat-4.png', xmas:'xmas-other.webp' },
  ];
  const tnCats = () => TN_CATS.map(c => `<button class="service ${c.k && c.k === S.home.sector ? 'active' : ''}" ${c.k ? `data-svc="${c.k}"` : `data-act="${c.act}"`}><span class="ic"><img src="${XMAS.on && c.xmas ? c.xmas : c.img}" alt="" width="40" height="40" loading="eager" decoding="async"></span>${c.k === 'fashion' ? '<i class="svc-hot">HOT</i>' : ''}${c.t}</button>`).join('');
  let TN_SEED = Math.random();
  const tnPick = (list, n) => [...list].map((s, i) => [s, Math.abs(Math.sin((i + 1) * 9301 + TN_SEED * 49297)) ]).sort((x, y) => x[1] - y[1]).slice(0, n).map(x => x[0]);
  const tnEta = s => s.eta ? String(s.eta).replace(/\s*phút.*/i, '') + ' phút' : '';
  const tnRate = s => `<span class="tn-rate">★ ${s.rate ? s.rate.toFixed(1) : 'Mới'}${tnEta(s) ? ' · ' + tnEta(s) : ''}</span>`;
  function tnExtra() {
    if (S.home.sector !== 'food' || S.home.q.trim()) return '';
    const food = SHOPS.filter(s => sectorOf(s) === 'food' && s.open !== false);
    if (!food.length) return '';
    const today = tnPick(food, 8);
    return `${hotSectionHtml('hot-all')}
      <div class="tn-sec"><span class="tn-ico">💡</span><div><h4>Hôm nay ăn gì?</h4><p>Gợi ý cho bạn những món ngon</p></div><button class="tn-more" data-act="see-all">Xem tất cả</button></div>
      <div class="tn-hs">${today.map(s => `<article class="tn-card" data-shop="${s.id}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy" decoding="async"><h5>${s.name}</h5><p>${tnRate(s)}</p></article>`).join('')}</div>`;
  }
  /* ---- Quán hot: mỗi lần 1 quán + 3 món, tự chuyển sau 3,5 giây (dùng chung Trang chủ & Cá nhân) ---- */
  const HOT = { i:0, pause:0 };
  const hasDish = s => s.menu.some(m => m[2] !== false && m[0]);
  const hotShops = n => {
    const all = SHOPS.filter(s => sectorOf(s) === 'food' && s.open !== false && s.hotHome === true)   /* chỉ quán Admin đã tick "Quán hot" */
      .sort((a, b) => (b.hot - a.hot) || (b.featured - a.featured) || (b.sold - a.sold) || (b.rate - a.rate));
    const withMenu = all.filter(hasDish);
    return (withMenu.length ? withMenu : all).slice(0, n);   // chỉ quay vòng các quán đã có món; chưa quán nào có món thì mới hiện quán trống
  };
  const hotTags = s => {
    const t = [], pp = platPctOf(s);
    if (pp > 0 && s.open !== false && sectorOf(s) !== 'service') t.push(`Giảm thêm ${pp}% đặt online`);   // Admin tài trợ
    if (s.sale) t.push(`Giảm ${s.sale}%`);
    if (s.freeShipAll) t.push('Miễn phí ship'); else if (s.ship) t.push(`Freeship từ ${s.ship}`);
    ['Món ngon', 'Được yêu thích'].forEach(x => { if (t.length < 2) t.push(x); });
    return t.slice(0, 3).map(x => `<span>${x}</span>`).join('');
  };
  const hotHead = act => `<div class="tn-sec"><span class="tn-ico tn-flame">🔥</span><div><h4>Quán hot được yêu thích</h4><p>Những quán nổi bật nhất tuần này</p></div><button class="tn-more" data-act="${act}">Xem tất cả</button></div>`;
  /* 3 món: ưu tiên món đang bán và có ảnh */
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* Ngẫu nhiên 3 món đang bán (mỗi lần quán hiện lên bốc lại); ưu tiên món có ảnh, thiếu thì bù món chưa có ảnh */
  const hotDishes = s => { const ok = s.menu.filter(m => m[2] !== false && m[0]); return [...shuffle(ok.filter(m => m[4])), ...shuffle(ok.filter(m => !m[4]))].slice(0, 3); };
  /* Giá món ở thẻ Quán hot: giá gốc gạch ngang + giá sau giảm (giảm của quán rồi đến phần Admin tài trợ, cùng cách tính khi đặt đơn) */
  const hotPrice = (s, price) => {
    const sale = s.sale > 0 ? s.sale : 0, pp = (s.open !== false && sectorOf(s) !== 'service') ? platPctOf(s) : 0;
    if (!sale && !pp) return `<span>${money(price)}</span>`;
    const a = price - Math.round(price * sale / 100), now = a - Math.round(a * pp / 100);
    if (now >= price) return `<span>${money(price)}</span>`;
    return `<span class="hc-pr"><del>${money(price)}</del><em>${money(now)}</em></span>`;
  };
  const hotSlide = s => {
    const d = hotDishes(s);
    return `<article class="hot-card" data-shop="${s.id}"><span class="tn-rb">HOT</span>
      <div class="hc-top"><img class="hc-img" src="${s.img}" alt="${esc(s.name)}" decoding="async"><div class="hc-info"><h5>${s.name}</h5><p>${tnRate(s)}</p><div class="tn-tags">${hotTags(s)}</div></div></div>
      ${d.length ? `<div class="hc-dishes">${d.map(m => `<div class="hc-dish">${m[4] ? `<img src="${m[4]}" alt="${m[0]}" loading="lazy" decoding="async">` : `<div class="ph">${(m[0] || '?').trim().charAt(0).toUpperCase()}</div>`}<b>${m[0]}</b>${hotPrice(s, m[1])}</div>`).join('')}</div>` : ''}</article>`;
  };
  function hotRotHtml() {
    const l = hotShops(6); if (!l.length) return '';
    const i = HOT.i % l.length;
    return `<div class="hot-rot" data-n="${l.length}"><div class="hot-stage">${hotSlide(l[i])}</div><div class="hot-dots">${l.map((_, j) => `<button class="${j === i ? 'on' : ''}" data-hotgo="${j}" aria-label="Quán hot ${j + 1}"></button>`).join('')}</div></div>`;
  }
  const hotSectionHtml = act => { const h = hotRotHtml(); return h ? hotHead(act) + h : ''; };
  function hotShow(j, dir = 1) {
    const l = hotShops(6); if (!l.length) return;
    HOT.i = ((j % l.length) + l.length) % l.length;
    $$('.hot-rot').forEach(r => {
      if (+r.dataset.n !== l.length) { r.outerHTML = hotRotHtml(); return; }
      const st = r.querySelector('.hot-stage'); if (!st) return;
      $$('.hot-dots button', r).forEach((b, k) => b.classList.toggle('on', k === HOT.i));
      st.className = 'hot-stage leave' + (dir < 0 ? ' back' : '');
      clearTimeout(st._t);
      st._t = setTimeout(() => {
        st.innerHTML = hotSlide(l[HOT.i]);
        st.className = 'hot-stage enter' + (dir < 0 ? ' back' : '');
      }, 230);
    });
  }

  /* ---- Trang "Quán hot": chỉ hiện các quán Admin đã tick 🔥 (không hiện toàn bộ cửa hàng) ---- */
  let hotPageOpen = false;
  const HP = { f:'all' };
  const hotAllShops = () => SHOPS.filter(s => s.hotHome === true)
    .sort((a, b) => ((b.open !== false) - (a.open !== false)) || (b.hot - a.hot) || (b.featured - a.featured) || (b.sold - a.sold) || (b.rate - a.rate));
  const HP_FILTERS = [['all', 'Tất cả'], ['open', 'Đang mở'], ['sale', 'Giảm giá'], ['ship', 'Freeship'], ['rate', 'Đánh giá cao']];
  function hotPageList() {
    let l = hotAllShops();
    if (HP.f === 'open') l = l.filter(s => s.open !== false);
    else if (HP.f === 'sale') l = l.filter(s => s.sale > 0);
    else if (HP.f === 'ship') l = l.filter(s => s.ship || s.freeShipAll);
    else if (HP.f === 'rate') l = [...l].sort((a, b) => (b.rate - a.rate) || (b.rc - a.rc));
    return l;
  }
  function hotPageBody() {
    const l = hotPageList();
    if (!l.length) return `<div class="empty"><b>${hotAllShops().length ? 'Chưa có quán phù hợp bộ lọc' : 'Chưa có quán hot nào'}</b>${hotAllShops().length ? 'Thử chọn bộ lọc khác nhé.' : 'Các quán hot sẽ sớm có mặt ở đây.'}</div>`;
    return l.map((s, i) => `<div class="hp-item">${HP.f === 'all' && i < 3 ? `<span class="hp-rank r${i + 1}">${i + 1}</span>` : ''}${shopCard(s, i)}</div>`).join('');
  }
  function renderHotPage() {
    const page = $('#hot-page'); if (!page) return;
    const sc = page.scrollTop, n = hotAllShops().length;
    page.innerHTML = `<div class="hp-bar"><button class="hp-back" data-hotback aria-label="Quay lại">${ic('chevLeft')}</button><span class="hp-bt">Quán hot</span></div>
      <div class="hp-hero"><span class="hp-fire">🔥</span><div><h2>Quán hot được yêu thích</h2><p>${n} quán nổi bật nhất tuần này</p></div></div>
      <div class="hp-filters">${HP_FILTERS.map(([k, t]) => `<button class="${HP.f === k ? 'on' : ''}" data-hpf="${k}">${t}</button>`).join('')}</div>
      <div class="hp-list" id="hp-list">${hotPageBody()}</div><div class="pad-bottom"></div>`;
    page.scrollTop = sc;
  }
  function openHotPage() {
    HP.f = 'all'; renderHotPage();
    const page = $('#hot-page'); page.classList.add('open'); page.scrollTop = 0;
    if (!hotPageOpen) history.pushState({ hp:1 }, '', '#hot');
    hotPageOpen = true;
  }
  function hideHotPage() { hotPageOpen = false; const p = $('#hot-page'); if (p) p.classList.remove('open'); }
  let hotTimer;
  function startHot() {
    clearInterval(hotTimer);
    hotTimer = setInterval(() => {
      if (document.hidden || shopPageOpen || Date.now() < HOT.pause || (S.tab !== 'home' && S.tab !== 'profile')) return;
      if (!$('.hot-rot')) return;
      hotShow(HOT.i + 1);
    }, 3500);
  }
  const hotRefresh = () => { $$('.hot-rot').forEach(r => { const h = r.parentElement; if (h) { const html = hotRotHtml(); if (html) r.outerHTML = html; } }); };
  function tnSpin() {
    const food = SHOPS.filter(s => sectorOf(s) === 'food' && s.open !== false);
    if (!food.length) return toast('Chưa có quán nào đang mở cửa');
    const s = food[Math.floor(Math.random() * food.length)];
    toast('🎰 Hôm nay ăn: ' + s.name); setTimeout(() => openShopPage(s), 900);
  }
  function renderHome() {
    const el = $('#view-home');
    const scroll = el.scrollTop;
    el.innerHTML = `
      <div class="tn-hd">
        <div class="tn-row"><span>Giao đến:</span><button class="tn-chip" data-act="area">${esc(S.area)}</button><span class="tn-sp"></span>${bellBtn()}</div>
        <button class="tn-addr" data-act="area">${fx.pinF}<b>${esc(S.user && S.user.address ? S.user.address : 'Chưa chọn địa chỉ')}</b></button>
      </div>
      <div class="tn-srch"><label class="search">${ic('search')}<input id="home-q" type="search" placeholder="${SECTORS[S.home.sector].ph}" value="${S.home.q.replace(/"/g, '&quot;')}" autocomplete="off"><button class="filter-btn" data-act="filter" aria-label="Bộ lọc">${ic('sliders')}</button></label><div class="sugg" id="home-sugg" hidden></div></div>
      <div class="services tn-cats">${tnCats()}</div>
      <div id="tn-extra">${tnExtra()}</div>
      <div class="section-head" id="shops-anchor"><h2>${SECTORS[S.home.sector].head}</h2><button class="see-all" data-act="see-all">Xem tất cả ${ic('chevRight')}</button></div>
      <div class="chips" id="home-chips">${chipsHtml()}</div>
      <div class="shop-list" id="home-list">${shopListHtml()}</div>`;
    el.scrollTop = scroll; startHot();
    const q = $('#home-q');
    q.addEventListener('focus', updateSugg);     startTyping();
    q.addEventListener('input', e => { S.home.q = e.target.value; updateSugg(); const ex = $('#tn-extra'); if (ex) ex.innerHTML = tnExtra(); });
  }
  /* Placeholder ô tìm kiếm chạy như đang gõ phím: gõ từng chữ → dừng → xoá từng chữ → câu tiếp theo. Dừng khi khách bấm vào ô hoặc đã có chữ. */
  function startTyping() {
    clearTimeout(typeTimer); const gen = ++typeGen;
    const inp = $('#home-q'); if (!inp) return;
    const base = SECTORS[S.home.sector].ph, list = TYPE_EX[S.home.sector] || [base];
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { inp.placeholder = base; return; }
    let wi = 0, ci = 0, del = false;
    const tick = () => {
      if (gen !== typeGen || !document.contains(inp)) return;
      if (S.tab !== 'home' || document.activeElement === inp || inp.value) { inp.placeholder = base; typeTimer = setTimeout(tick, 600); ci = 0; del = false; return; }
      const w = list[wi % list.length]; let wait;
      if (!del) { ci++; wait = 70 + Math.random() * 60; if (ci >= w.length) { del = true; wait = 1600; } }
      else { ci--; wait = 28; if (ci <= 0) { del = false; wi++; wait = 400; } }
      inp.placeholder = (w.slice(0, Math.max(ci, 0)) || '\u200b') + (ci > 0 && ci < w.length || !del ? '|' : '');
      typeTimer = setTimeout(tick, wait);
    };
    tick();
  }
  let slideTimer;
  function startSlider() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      if (S.tab !== 'home') return;
      const b = $('#banner'); if (!b || S.home.sector !== 'food') return;
      S.home.slide = (S.home.slide + 1) % bannerSlides().length;
      b.innerHTML = bannerInner();
    }, 3800);
  }

  /* ---------------- ORDERS ---------------- */
  const ST = {
    proc:{ cls:'proc', label:'Đang xử lý', icon:fx.clockF },
    ship:{ cls:'ship', label:'Đang giao', icon:ic('truck') },
    done:{ cls:'done', label:'Hoàn thành', icon:fx.checkF },
  };
  const orderTotal = st => ORDERS.filter(o => o.st === st).length;
  function ordersListHtml() {
    const q = norm(S.orders.q.trim());
    const l = ORDERS.filter(o => o.st === S.orders.tab && (!q || norm(shopBy(o.shop).name + ' ' + o.code + ' ' + o.items.join(' ')).includes(q)));
    if (!l.length) return `<div class="empty"><b>Chưa có đơn hàng</b>Các đơn hàng của bạn sẽ hiển thị ở đây.</div>`;
    return l.map((o, i) => {
      const s = shopBy(o.shop), st = ST[o.st];
      const second = o.st === 'proc' ? (o.status === 'pending' ? `<button class="btn-soft plain" data-cancelorder="${o.code}" style="color:var(--red)">Hủy đơn</button>` : `<button class="btn-soft plain" data-contact="${o.code}">${ic('headset')}Liên hệ quán</button>`)
        : o.st === 'ship' ? `<button class="btn-soft" data-track="${o.code}">${fx.pinF.replace('<svg','<svg width="24" height="24"')}Theo dõi đơn</button>`
        : `<button class="btn-soft" data-reorder="${o.code}">${ic('refresh')}Đặt lại</button>`;
      return `<article class="order" style="animation-delay:${i * 50}ms">
        <div class="row"><img class="img" src="${s.img}" alt="${s.name}" loading="lazy">
          <div class="body"><span class="status ${st.cls}">${st.icon}${o.label || st.label}</span>
            <h3>${s.name}</h3><div class="code">Mã đơn: #${o.code}</div>
            <div class="items">${o.items.join('<br>')}</div>${payTag(o.raw || {})}<div class="price">${money(o.total)}</div>${rateLine(o)}${o.status === 'delivering' && o.shipperName ? `<div class="shipper-line">🛵 Tài xế <b>${o.shipperName}</b> đã nhận đơn${o.shipperPhone ? ` · <a href="tel:${o.shipperPhone.replace(/\s/g, '')}">Gọi ${o.shipperPhone}</a>` : ''}</div>` : ''}
            <div class="foot"><span>${ic('shop')}${s.group[0]} • Lâm Thao</span><span>${ic('clock')}${o.when}</span>${o.st === 'ship' ? `<span>${ic('truck')}Dự kiến 15 - 25 phút</span>` : ''}</div></div></div>
        <div class="actions"><button class="btn-soft" data-detail="${o.code}">${ic('list')}Xem chi tiết</button>${second}</div></article>`;
    }).join('');
  }
  function renderOrders() {
    const el = $('#view-orders');
    el.innerHTML = `
      <div class="hero short"><div class="hero-top">${locBtn()}${bellBtn()}</div><div style="margin-top:14px">${logo('md')}</div></div>
      <div class="sheet-top">
        <div class="title-row"><h1>Đơn hàng</h1><button class="round-btn" data-act="orders-search" aria-label="Tìm kiếm">${ic('search')}</button></div>
        ${S.orders.search ? `<label class="search" style="margin-top:12px;box-shadow:none;background:var(--chip)">${ic('search')}<input id="orders-q" type="search" placeholder="Tìm theo tên quán, mã đơn..." value="${S.orders.q}" autocomplete="off"></label>` : ''}
        <div class="seg">${[['proc','Đang xử lý'],['ship','Đang giao'],['done','Hoàn thành']].map(([k, t]) => `<button class="${S.orders.tab === k ? 'on' : ''}" data-otab="${k}">${t} (${orderTotal(k)})</button>`).join('')}</div>
      </div>
      <div class="order-list" id="orders-list">${ordersListHtml()}</div>`;
    const q = $('#orders-q');
    if (q) { q.addEventListener('input', e => { S.orders.q = e.target.value; $('#orders-list').innerHTML = ordersListHtml(); }); }
  }
  const orderByCode = c => ORDERS.find(o => o.code === c);
  /* ---- Đánh giá quán sau khi giao thành công (1-5 sao, mỗi đơn 1 lần) ---- */
  const canRate = o => o.status === 'done' && !(o.raw && o.raw.type);
  const starsTxt = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  const rateLine = o => !canRate(o) ? '' : (o.raw && o.raw.rating)
    ? `<div class="rated-line"><span class="stars">${starsTxt(o.raw.rating)}</span> Bạn đã đánh giá ${o.raw.rating}/5 sao</div>`
    : `<button type="button" class="rate-btn" data-rate="${o.code}">⭐ Đánh giá quán</button>`;
  let RATE = { n:0 };
  function rateSheet(o) {
    if (!o || !canRate(o)) return;
    if (o.raw && o.raw.rating) return toast('Bạn đã đánh giá đơn này rồi');
    RATE = { n:0 };
    openSheet(`<h3>Đánh giá ${shopBy(o.shop).name}</h3><div class="sub">Đơn #${o.code} • Chỉ đánh giá được 1 lần, không sửa lại sau khi gửi</div>
      <div class="star-pick" id="star-pick">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-star="${i}" aria-label="${i} sao">★</button>`).join('')}</div>
      <div class="star-hint" id="star-hint">Chạm vào sao để chọn</div>
      <button class="sheet-btn" id="rate-ok" data-rateok="${o.code}" disabled>Gửi đánh giá</button>
      <button class="sheet-btn" style="background:#f5f6f7;color:#2b3038" onclick="document.getElementById('sheet-backdrop').click()">Để sau</button>`);
  }
  const STAR_TXT = ['', 'Rất tệ', 'Chưa tốt', 'Bình thường', 'Tốt', 'Tuyệt vời'];
  function pickStar(n) {
    RATE.n = n;
    document.querySelectorAll('#star-pick button').forEach(b => b.classList.toggle('on', +b.dataset.star <= n));
    const h = document.getElementById('star-hint'); if (h) h.textContent = n + '/5 – ' + STAR_TXT[n];
    const ok = document.getElementById('rate-ok'); if (ok) ok.disabled = false;
  }
  const SYNCED = new Set();   // đơn đã đánh giá nhưng chưa cộng vào điểm quán (lần gửi trước lỗi) → tự gửi lại 1 lần mỗi phiên
  const syncRatings = () => RAW.forEach(r => { if (r.status === 'done' && !r.type && r.rating && r.ratingCounted !== true && !SYNCED.has(r.id)) { SYNCED.add(r.id); FB.rateShopSync(r.id); } });
  function orderDetail(o) {
    const s = shopBy(o.shop);
    openSheet(`<h3>Chi tiết đơn #${o.code}</h3><div class="sub">${s.name} • ${o.when}</div>
      <div style="margin-top:12px">${o.items.map(i => `<div class="row-kv"><span>${i}</span></div>`).join('')}
      <div class="row-kv"><span>Phí giao hàng</span><b>${o.raw && o.raw.manualLoc ? 'Shipper báo sau' : money((o.shipFee ?? 15000) - ((o.raw && o.raw.nightFee) || 0) - ((o.raw && o.raw.weatherFee) || 0))}</b></div>
      ${o.raw && o.raw.nightFee ? `<div class="row-kv"><span>Phụ phí ship đêm</span><b>${money(o.raw.nightFee)}</b></div>` : ''}
      ${o.raw && o.raw.weatherFee ? `<div class="row-kv"><span>Phụ phí thời tiết xấu</span><b>${money(o.raw.weatherFee)}</b></div>` : ''}
      <div class="row-kv"><span>Tổng thanh toán</span><b style="color:var(--green-d)">${money(o.total)}</b></div>
      <div class="row-kv"><span>Thanh toán</span><b>${o.raw ? payLabel(o.raw) : 'Tiền mặt'}</b></div>
      <div class="row-kv"><span>Địa chỉ</span><b>${o.address || S.area}</b></div></div>
      ${canRate(o) ? `<div style="margin-top:10px">${rateLine(o)}</div>` : ''}
      ${o.shipperName || o.shipperPhone ? `<div class="shipper-box"><div><b>🛵 Shipper đã nhận đơn</b><div class="sub" style="margin-top:2px">${o.shipperName ? 'Tài xế ' + o.shipperName : 'Tài xế'}${o.shipperPhone ? ' · ' + o.shipperPhone : ''}</div></div>${o.shipperPhone ? `<a class="shipper-call" href="tel:${o.shipperPhone.replace(/\s/g, '')}">📞 Gọi</a>` : ''}</div>` : ''}
      ${o.raw && o.raw.payment === 'bank' && o.raw.payStatus !== 'paid' && !['done', 'cancelled'].includes(o.raw.status) ? `<button class="sheet-btn" data-paybank="${esc(o.raw.id)}">Xem mã QR chuyển khoản</button>` : ''}
      <button class="sheet-btn" onclick="document.getElementById('sheet-backdrop').click()">Đóng</button>`);
  }
  function trackSheet(o) {
    const s = shopBy(o.shop);
    const idx = o.status ? ({ pending:0, confirmed:1, preparing:1, ready:1, delivering:2, done:3, cancelled:-1 }[o.status] ?? 0) : ({ proc:1, ship:2, done:3 }[o.st] ?? 0);
    const steps = [['Đã đặt đơn', o.when], ['Đã báo cho quán và tài xế', 'Đang chờ tài xế nhận đơn'], ['Tài xế đang giao hàng', o.shipperName ? 'Tài xế: ' + o.shipperName + (o.shipperPhone ? ' · SĐT: ' + o.shipperPhone : '') : 'Đang trên đường đến bạn'], ['Giao thành công', 'Cảm ơn bạn đã đặt món']];
    openSheet(`<h3>Theo dõi đơn #${o.code}</h3><div class="sub">${s.name}${o.status === 'cancelled' ? ' • Đơn đã hủy' : ''}</div>
      <div class="track">${steps.map((st, i) => `<div class="st ${i <= idx ? 'done' : ''}"><i></i><b>${st[0]}</b><small>${st[1]}</small></div>`).join('')}</div>
      ${o.status === 'delivering' && o.shipperPhone ? `<a class="sheet-btn" style="display:block;text-align:center;line-height:56px;text-decoration:none" href="tel:${o.shipperPhone.replace(/\s/g, '')}">📞 Gọi tài xế${o.shipperName ? ' ' + o.shipperName : ''} – ${o.shipperPhone}</a>` : ''}
      <button class="sheet-btn" onclick="document.getElementById('sheet-backdrop').click()">Đóng</button>`);
  }
  function contactSheet(o) {
    const s = shopBy(o.shop);
    openSheet(`<h3>Liên hệ ${s.name}</h3><div class="sub">Đơn #${o.code}</div>
      ${(s.phone || telHot()) ? `<a class="opt" href="tel:${String(s.phone || telHot()).replace(/\s/g, '')}">${ic('phone')}Gọi điện cho quán<span class="tick">${ic('chevRight')}</span></a>` : contactOpts()}
      ${LIVE ? '' : `<button class="opt" data-sheetmsg="Đã gửi tin nhắn tới quán">${ic('chat')}Nhắn tin cho quán<span class="tick">${ic('chevRight')}</span></button>`}`);
  }

  /* ---------------- FAVORITES ---------------- */
  const FAV_CATS = [['Tất cả',null],['Món Việt','bowl'],['Phở','pho'],['Đồ uống','cup'],['Ăn vặt','cake'],['Khác','basket']];
  const favIcons = {
    bowl:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 11h18a9 9 0 0 1-18 0zM9 4c0 1.500 1.500 1.500 1.500 3M13 3c0 1.500 1.500 1.500 1.500 4M17 4c0 1.500 1.500 1.500 1.500 3" stroke="currentColor" stroke-width="1.700" fill="none" stroke-linecap="round"/></svg>',
    pho:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 4c0 1.500 1.500 1.500 1.500 3.500M12 3c0 1.500 1.500 1.500 1.500 4M16 4c0 1.500 1.500 1.500 1.500 3.500" stroke="currentColor" stroke-width="1.700" fill="none" stroke-linecap="round"/></svg>',
    cup:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 8h9v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM15 10h2a2.500 2.500 0 0 1 0 5h-2z"/><rect x="5" y="5" width="11" height="2.500" rx="1.200"/></svg>',
    cake:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 14h18v6H3z"/><path d="M5 14c0-3 3-6 7-6s7 3 7 6zM12 4c.8 1.200 1.800 1.800 1.800 3S13 8 12 8s-1.800-.5-1.800-1.800S11.200 5.200 12 4z"/></svg>',
    basket:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10h18l-1.500 10h-15zM8 10l3-6M16 10l-3-6" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>',
  };
  function favShops() {
    let l = S.favs.map(id => SHOPS.find(s => s.id === id)).filter(Boolean);
    const main = ['Món Việt','Phở','Đồ uống','Ăn vặt'];
    if (S.fav.cat === 'Khác') l = l.filter(s => !s.group.some(g => main.includes(g)));
    else if (S.fav.cat !== 'Tất cả') l = l.filter(s => s.group.includes(S.fav.cat));
    const q = norm(S.fav.q.trim());
    if (q) l = l.filter(s => norm(s.name + ' ' + s.cat + ' ' + s.menu.map(m => m[0]).join(' ')).includes(q));
    if (S.fav.sort === 'rate') l = [...l].sort((a, b) => b.rate - a.rate);
    if (S.fav.sort === 'name') l = [...l].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    return l;
  }
  function favRow(s, i) {
    return `<article class="shop" data-shop="${s.id}" style="animation-delay:${i * 50}ms">
      <img class="img" src="${s.img}" alt="${s.name}" loading="lazy" style="width:100px;height:100px">
      <div class="info"><h3>${s.name}</h3><div class="cat">${s.cat}</div>${shopMeta(s)}${shopTags(s)}</div>
      <button class="heart on" data-heart="${s.id}" aria-label="Bỏ yêu thích">${ic('heart')}</button></article>`;
  }
  function favBody() {
    const l = favShops();
    const recent = S.favs.map(id => SHOPS.find(s => s.id === id)).filter(Boolean).slice(0, 3);
    return `
      ${recent.length && S.fav.cat === 'Tất cả' && !S.fav.q ? `<div class="row-head"><h2 class="h2" style="font-size:20px">Đã lưu gần đây</h2><button class="see-all" data-act="fav-all">Xem tất cả ${ic('chevRight')}</button></div>
      <div class="recent">${recent.map(s => `<div class="rcard" data-shop="${s.id}"><div class="ph"><img src="${s.img}" alt="${s.name}"><button class="hb" data-heart="${s.id}" aria-label="Bỏ yêu thích">${fx.heartF}</button></div>
        <div class="in"><h4>${s.name}</h4><div class="cat">${s.cat}</div>${shopMeta(s).replace('class="meta"','class="meta" style="flex-wrap:wrap;gap:4px 10px"')}${shopTags(s)}</div></div>`).join('')}</div>` : ''}
      <div class="row-head"><h2 class="h2" style="font-size:20px">Tất cả quán yêu thích</h2>
        <label class="sort"><select id="fav-sort"><option value="recent" ${S.fav.sort === 'recent' ? 'selected' : ''}>Mới lưu nhất</option><option value="rate" ${S.fav.sort === 'rate' ? 'selected' : ''}>Đánh giá cao</option><option value="name" ${S.fav.sort === 'name' ? 'selected' : ''}>Tên A - Z</option></select>${ic('chevDown')}</label></div>
      <div class="shop-list" style="padding-top:12px">${l.length ? l.map(favRow).join('') : `<div class="empty"><b>Chưa có quán yêu thích</b>Nhấn vào biểu tượng trái tim ở mỗi quán để lưu lại.</div>`}</div>`;
  }
  function renderFavorites() {
    const el = $('#view-favorites'); const sc = el.scrollTop;
    el.innerHTML = `
      <div class="hero mid"><div class="hero-top" style="justify-content:flex-end">${bellBtn().replace('class="bell"','class="bell" style="opacity:0;pointer-events:none"')}</div>
        <div class="page-title" style="margin-top:-6px;display:flex;align-items:center;gap:8px;font-size:30px;font-family:var(--font-h);letter-spacing:-1px;text-shadow:-2px -2px 0 #0b6a33,2px -2px 0 #0b6a33,-2px 2px 0 #0b6a33,2px 2px 0 #0b6a33">Yêu thích <span style="width:46px;height:46px;color:var(--yellow);filter:drop-shadow(0 2px 0 #0b6a33)">${fx.heartF}</span></div>
        <p class="page-sub">Những quán ngon bạn yêu thích<br>luôn ở đây <span style="color:var(--yellow)">💛</span></p></div>
      <div class="fav-search"><label class="search">${ic('search')}<input id="fav-q" type="search" placeholder="Tìm quán ăn, món ăn trong danh sách yêu thích..." value="${S.fav.q}" autocomplete="off"><button class="filter-btn" data-act="filter-fav" aria-label="Bộ lọc">${ic('sliders')}</button></label></div>
      <div class="chips sm">${FAV_CATS.map(([c, i]) => `<button class="chip ${S.fav.cat === c ? 'on' : ''}" data-fcat="${c}">${i ? favIcons[i] : ''}${c}</button>`).join('')}</div>
      <div id="fav-body">${favBody()}</div><div class="pad-bottom"></div>`;
    el.scrollTop = sc;
    $('#fav-q').addEventListener('input', e => { S.fav.q = e.target.value; $('#fav-body').innerHTML = favBody(); bindFavSort(); });
    bindFavSort();
  }
  function bindFavSort() { const s = $('#fav-sort'); if (s) s.addEventListener('change', e => { S.fav.sort = e.target.value; $('#fav-body').innerHTML = favBody(); bindFavSort(); }); }

  /* ---------------- NOTIFICATIONS ---------------- */
  const NTABS = [['all','Tất cả'],['order','Đơn hàng'],['promo','Ưu đãi'],['system','Hệ thống']];
  function noticesHtml() {
    const l = NOTICES.filter(n => S.noti.tab === 'all' || n.type === S.noti.tab);
    if (!l.length) return `<div class="empty"><b>Chưa có thông báo</b></div>`;
    return l.map((n, i) => {
      const un = S.notices.find(x => x.id === n.id)?.unread;
      const pic = n.img ? `<img src="${n.img}" alt="" loading="lazy">` : fx[n.svg];
      return `<article class="notice" data-notice="${n.id}" style="animation-delay:${i * 50}ms"><div class="pic">${pic}</div>
        <div class="bd"><h3>${n.title}</h3><p>${n.body}</p><div class="time">${ic('clock')}${n.time}</div></div>
        <div class="side"><span class="unread ${un ? '' : 'off'}"></span>${ic('chevRight', 'chev')}</div></article>`;
    }).join('');
  }
  function renderNotifications() {
    $('#view-notifications').innerHTML = `
      <div class="hero short" style="padding-bottom:40px"><div class="hero-top" style="justify-content:flex-end">${bellBtn()}</div>
        <div class="page-title" style="margin-top:-30px">Thông báo</div><p class="page-sub" style="font-size:14px">Cập nhật mới nhất về đơn hàng, ưu đãi<br>và hoạt động của bạn</p></div>
      <div class="sheet-top" style="margin-top:-20px"><div class="seg" style="margin-top:6px;gap:10px">${NTABS.map(([k, t]) => `<button style="height:54px;font-size:15px" class="${S.noti.tab === k ? 'on' : ''}" data-ntab="${k}">${t}</button>`).join('')}</div></div>
      <div class="notice-list" id="notice-list">${noticesHtml()}</div>`;
  }

  /* ---------------- PROFILE ---------------- */
  const menuItem = (act, icon, color, t, sub, extra = '') => `<button class="mi ${extra}" data-menu="${act}"><span class="mic ${color}">${icon}</span><span class="mt"><b>${t}</b><small>${sub}</small></span>${ic('chevRight', 'ch')}</button>`;
  const fmtPhone = p => String(p == null ? '' : p).replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3') || 'Chưa có số điện thoại';
  function renderProfile() {
    const el = $('#view-profile');
    if (S.user) {
      el.innerHTML = `
        <div class="profile-card" style="margin-top:calc(16px + env(safe-area-inset-top,0px))">
          <div class="pc-top" data-menu="account"><div class="avatar"><img src="avatar.jpg" alt="${esc(S.user.name || '')}"><span class="cam">${ic('camera')}</span></div>
            <div class="pc-info"><h2>${esc(S.user.name || 'Khách hàng')}</h2><div class="phone">${fmtPhone(S.user.phone)}</div><span class="member">${fx.crown.replace('<svg','<svg width="24" height="24"')}${LIVE ? 'Thành viên' : 'Thành viên bạc'} ${ic('chevRight')}</span></div></div>
          <div class="stats"><button class="stat pts" data-menu="points"><span class="ic">${fx.coin}</span><span style="text-align:left"><small>Điểm tích lũy</small><b>${LIVE ? S.points : 820} điểm</b></span>${ic('chevRight', 'ch')}</button>
            <button class="stat cp" data-menu="coupons"><span class="ic">${fx.giftSm}</span><span style="text-align:left"><small>Ưu đãi của bạn</small><b>${LIVE ? PROMOS.length : 3} mã giảm giá</b></span>${ic('chevRight', 'ch')}</button></div>
        </div>
        <div class="group-title">Tài khoản &amp; Tiện ích</div>
        <div class="menu">
          ${menuItem('account', fx.userF, '', 'Thông tin tài khoản', 'Xem và chỉnh sửa thông tin cá nhân')}
          ${menuItem('address', fx.pinF, '', 'Địa chỉ đã lưu', 'Quản lý các địa chỉ giao hàng')}
          ${menuItem('payment', fx.walletF, '', 'Phương thức thanh toán', LIVE ? 'Tiền mặt, Chuyển khoản' : 'Thẻ ngân hàng, Ví điện tử, Tiền mặt')}
          ${menuItem('coupons', fx.ticketF, '', 'Mã giảm giá', 'Xem và sử dụng các ưu đãi của bạn')}
          ${menuItem('favs', fx.heartF, '', 'Quán yêu thích', 'Những quán bạn đã lưu')}
        </div>
        <div class="group-title">Hỗ trợ &amp; Cài đặt</div>
        <div class="menu">
          ${menuItem('reg-seller', ic('shop'), '', 'Đăng ký bán hàng', 'Mở quán của bạn trên Lâm Thao Ăn Gì')}
          ${menuItem('reg-driver', ic('truck'), '', 'Đăng ký tài xế', 'Trở thành tài xế giao hàng')}
          ${menuItem('help', ic('headset'), '', 'Trung tâm hỗ trợ', 'Giải đáp thắc mắc, liên hệ chúng tôi')}
          ${LIVE ? menuItem('pushset', ic('bell'), '', 'Thông báo đơn hàng', 'Nhận tin khi đơn đổi trạng thái') : ''}
          ${LIVE ? menuItem('policy', ic('doc'), '', 'Chính sách & Điều khoản', 'Điều khoản sử dụng, bảo mật thông tin') : menuItem('settings', ic('gear'), '', 'Cài đặt', 'Ngôn ngữ, thông báo, quyền riêng tư')}
          ${menuItem('logout', ic('logout'), '', 'Đăng xuất', 'Thoát khỏi tài khoản hiện tại', 'danger')}
        </div><div id="profile-hot">${hotSectionHtml('hot-all')}</div><div class="pad-bottom"></div>`;
    } else {
      el.innerHTML = `
        <div class="hero" style="padding-bottom:50px"><div style="padding-top:34px"><div class="page-title" style="font-size:28px">Cá nhân</div><p class="page-sub">Đăng nhập để quản lý đơn hàng,<br>địa chỉ và ưu đãi của bạn</p></div></div>
        <div class="guest-card"><div class="guest-top"><div class="ghost">${fx.guestUser}</div>
          <div><h2>Bạn chưa đăng nhập</h2><p>Đăng nhập hoặc đăng ký để trải nghiệm đầy đủ tính năng và nhận nhiều ưu đãi hấp dẫn từ Lâm Thao Ăn Gì!</p></div></div>
          <div class="guest-btns"><button class="btn primary" data-auth="login">${ic('login')}Đăng nhập</button><button class="btn outline" data-auth="register">${ic('user')}Đăng ký</button></div></div>
        <div id="profile-hot">${hotSectionHtml('hot-all')}</div>
        <div class="group-title">Tiện ích khác</div>
        <div class="menu">
          ${menuItem('reg-seller', ic('shop'), '', 'Đăng ký bán hàng', 'Mở quán của bạn trên Lâm Thao Ăn Gì')}
          ${menuItem('reg-driver', ic('truck'), '', 'Đăng ký tài xế', 'Trở thành tài xế giao hàng')}
          ${menuItem('help', ic('headset'), '', 'Trung tâm hỗ trợ', 'Giải đáp thắc mắc, liên hệ chúng tôi')}
          ${menuItem('policy', fx.gearBlue, 'blue', 'Chính sách &amp; Điều khoản', 'Xem các chính sách, điều khoản sử dụng')}
          ${LIVE ? '' : menuItem('lang', fx.globeP, 'purple', 'Ngôn ngữ', 'Lựa chọn ngôn ngữ ứng dụng')}
          ${menuItem('contact', fx.phoneO, 'orange', 'Liên hệ', 'Kết nối với Lâm Thao Ăn Gì')}
          ${LIVE ? '' : menuItem('notif', fx.bellR, 'red', 'Cài đặt thông báo', 'Quản lý thông báo và nhận ưu đãi')}
        </div><div class="pad-bottom"></div>`;
    }
    startHot();
  }

  /* ---------------- AUTH ---------------- */
  const field = (icon, ph, type = 'text', name = '', pw = false) => `<div class="field" data-f="${name}">${icon}<input name="${name}" type="${type}" placeholder="${ph}" ${type === 'tel' ? 'inputmode="numeric" maxlength="11"' : ''} autocomplete="${pw ? 'current-password' : 'off'}">${pw ? `<button type="button" class="eye" data-eye aria-label="Hiện mật khẩu">${ic('eyeOff')}</button>` : ''}</div><div class="err-msg" data-e="${name}"></div>`;
  /* Đăng nhập và Đăng ký là 2 trang riêng (#login / #register), mỗi trang chỉ hiện 1 biểu mẫu */
  function renderAuth() {
    const reg = S.authTab === 'register';
    const pend = '';
    $('#view-auth').innerHTML = `
      <div class="hero auth-hero"><button class="back" data-authback aria-label="Quay lại">${ic('chevLeft')}Quay lại</button>${logo('sm')}
        <div class="auth-title">${reg ? 'Tạo tài khoản' : 'Chào mừng bạn'}</div><div class="auth-sub">${reg ? 'Đăng ký nhanh để đặt món tại Lâm Thao' : 'Đăng nhập để tiếp tục đặt món'}</div></div>
      ${reg ? `<div class="reg-card auth-solo" id="reg-card">${pend}<h2>Đăng ký tài khoản</h2><p>Tạo tài khoản để khám phá nhiều món ngon tại Lâm Thao</p>
        <form id="reg-form" novalidate>
          ${field(fx.userF, 'Họ và tên', 'text', 'rname')}
          ${field(fx.phoneF, 'Số điện thoại', 'tel', 'rphone')}
          ${field(fx.lockF, 'Mật khẩu', 'password', 'rpass', true)}
          ${field(fx.lockF, 'Nhập lại mật khẩu', 'password', 'rpass2', true)}
          <div class="agree"><label><input type="checkbox" id="agree" checked><span>Tôi đồng ý với <a href="#" data-act="terms">Điều khoản sử dụng</a> và <a href="#" data-act="privacy">Chính sách bảo mật</a></span></label></div>
          <button class="btn-main" type="submit" style="margin-top:16px;height:60px">Tạo tài khoản</button>
        </form>
        <div class="auth-switch">Đã có tài khoản? <a href="#login" data-atab="login">Đăng nhập</a></div></div>`
      : `<div class="auth-card auth-solo">${pend}
        <div class="auth-head">Đăng nhập</div>
        <form class="form on" id="login-form" novalidate>
          ${field(fx.phoneF, 'Số điện thoại', 'tel', 'phone')}
          ${field(fx.lockF, 'Mật khẩu', 'password', 'pass', true)}
          <a class="forgot" href="#" data-act="forgot">Quên mật khẩu?</a>
          <button class="btn-main" type="submit">Đăng nhập</button>
          ${LIVE ? '' : `<div class="or">Hoặc tiếp tục với</div>
          <div class="social"><button type="button" data-social="Google">${fx.google}Google</button><button type="button" data-social="Facebook">${fx.facebook}Facebook</button><button type="button" data-social="Apple">${fx.apple}Apple</button></div>`}
        </form>
        <div class="auth-switch">Chưa có tài khoản? <a href="#register" data-atab="register">Đăng ký ngay</a></div>
      </div>`}
      <div style="height:28px"></div>`;
    bindAuth();
  }
  function setErr(form, name, msg) {
    const f = $(`[data-f="${name}"]`, form), e = $(`[data-e="${name}"]`, form);
    if (f) f.classList.toggle('err', !!msg); if (e) e.textContent = msg || '';
    return !!msg;
  }
  const validPhone = p => /^0\d{9}$/.test(p);
  function bindAuth() {
    const lf = $('#login-form'), rf = $('#reg-form');
    if (lf) lf.addEventListener('submit', e => {
      e.preventDefault();
      const phone = lf.phone.value.trim(), pass = lf.pass.value;
      let bad = setErr(lf, 'phone', validPhone(phone) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0');
      bad = setErr(lf, 'pass', pass.length >= 6 ? '' : 'Mật khẩu tối thiểu 6 ký tự') || bad;
      if (bad) return;
      if (LIVE) { FB.login(phone, pass).then(() => { toast('Đăng nhập thành công'); afterAuth(); }).catch(er => setErr(lf, 'pass', FB.errMsg(er))); return; }
      const u = S.users.find(x => x.phone === phone);
      if (!u) return void setErr(lf, 'phone', 'Số điện thoại chưa được đăng ký');
      if (u.pass !== pass) return void setErr(lf, 'pass', 'Mật khẩu không đúng');
      loginAs(u);
    });
    if (rf) rf.addEventListener('submit', e => {
      e.preventDefault();
      const n = rf.rname.value.trim(), p = rf.rphone.value.trim(), a = rf.rpass.value, b = rf.rpass2.value;
      let bad = setErr(rf, 'rname', n.length >= 2 ? '' : 'Vui lòng nhập họ và tên');
      bad = setErr(rf, 'rphone', validPhone(p) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0') || bad;
      bad = setErr(rf, 'rpass', a.length >= 6 ? '' : 'Mật khẩu tối thiểu 6 ký tự') || bad;
      bad = setErr(rf, 'rpass2', a === b ? '' : 'Mật khẩu nhập lại không khớp') || bad;
      if (bad) return;
      if (!$('#agree').checked) return toast('Vui lòng đồng ý Điều khoản & Chính sách');
      if (LIVE) { FB.register(n, p, a).then(() => { toast('Tạo tài khoản thành công 🎉'); afterAuth(); }).catch(er => setErr(rf, 'rphone', FB.errMsg(er))); return; }
      if (S.users.some(x => x.phone === p)) return void setErr(rf, 'rphone', 'Số điện thoại đã được đăng ký');
      const u = { name:n, phone:p, pass:a }; S.users.push(u); store.set('users', S.users);
      toast('Tạo tài khoản thành công 🎉'); loginAs(u);
    });
  }
  function loginAs(u) {
    S.user = { name:u.name, phone:u.phone }; store.set('user', S.user);
    toast('Xin chào, ' + u.name + '!'); afterAuth();
  }
  /* Đăng nhập / đăng ký xong: nếu khách đang chọn món dở (vd. mở link quán từ Facebook) thì về TRANG CHỦ và hiện luôn giỏ hàng để đặt, không bắt vào lại quán */
  let AUTH_RESUME = false;
  function afterAuth() {
    if (!AUTH_RESUME) return go('profile');
    go('home');
    const wait = n => {
      if (!AUTH_RESUME) return;
      if (S.user) { AUTH_RESUME = false; if (cartData().lines.length) checkoutSheet(); return; }
      if (n < 40) setTimeout(() => wait(n + 1), 250); else AUTH_RESUME = false;   // hồ sơ chưa tải xong sau ~10 giây: thôi, khách bấm giỏ hàng ở trang chủ
    };
    wait(0);
  }
  const authBack = () => { if (AUTH_RESUME) { AUTH_RESUME = false; go('home'); } else go('profile'); };

  /* ---------------- SHOP DETAIL ---------------- */
  /* ---------------- TRANG QUÁN (toàn màn hình) ---------------- */
  function menuGroups(s) {
    const g = new Map(), dn = sectorOf(s) === 'fashion' ? 'Sản phẩm' : 'Món khác';
    s.menu.forEach((m, i) => { const c = m[3] || dn; if (!g.has(c)) g.set(c, []); g.get(c).push(i); });
    return g;
  }
  function spCtl(s, i) {
    const m = s.menu[i];
    if (m[2] === false) return `<span class="sp-out">${sectorOf(s) === 'fashion' ? 'Hết hàng' : 'Hết món'}</span>`;
    if (s.open === false) return '';
    const q = CART.q[i] || 0;
    return q ? `<span class="qty"><button data-qty="${i}" data-d="-1" aria-label="Bớt">−</button><i>${q}</i><button data-qty="${i}" data-d="1" aria-label="Thêm">+</button></span>`
      : `<button class="sp-add" data-qty="${i}" data-d="1" aria-label="${sectorOf(s) === 'fashion' ? 'Thêm vào giỏ' : 'Thêm món'}">+</button>`;
  }
  function spItem(s, i) {
    const m = s.menu[i], sale = s.sale > 0 && sectorOf(s) !== 'service' ? s.sale : 0, now = sale ? Math.round(m[1] * (100 - sale) / 100) : m[1];
    return `<div class="sp2-item ${m[2] === false ? 'off' : ''}"><div class="sp2-pic">${m[4] ? `<img src="${m[4]}" alt="${m[0]}" loading="lazy">` : SP_NOIMG}</div>
      <div class="sp2-in"><b>${m[0]}</b>${m[5] ? `<em>${m[5]}</em>` : ''}<div class="sp2-price"><strong>${money(now)}</strong>${sale ? `<s>${money(m[1])}</s><i>-${sale}%</i>` : ''}</div></div>
      <div class="sp2-ctl" id="ctl-${i}">${spCtl(s, i)}</div></div>`;
  }
  /* Thời trang: sản phẩm hiện dạng thẻ lớn, 2 thẻ / 1 hàng, đủ ảnh + tên + thông tin sản phẩm */
  function spProduct(s, i) {
    const m = s.menu[i], sale = s.sale > 0 ? s.sale : 0, now = sale ? Math.round(m[1] * (100 - sale) / 100) : m[1], sizes = splitOpts(m[6]);
    return `<div class="pg-card ${m[2] === false ? 'off' : ''}"><div class="pg-img" role="button" data-pdetail="${i}" aria-label="Xem chi tiết ${esc(m[0])}">${m[4] ? `<img src="${m[4]}" alt="${m[0]}" loading="lazy">` : `<div class="ph">${(m[0] || '?').trim().charAt(0).toUpperCase()}</div>`}${sale && m[2] !== false ? `<span class="pg-badge">-${sale}%</span>` : ''}${m[2] === false ? '<span class="pg-soldout">Hết hàng</span>' : ''}</div>
      <div class="pg-in"><b>${m[0]}</b>${sizes.length ? `<div class="pg-sizes">${sizes.slice(0, 5).map(x => `<i>${x}</i>`).join('')}${sizes.length > 5 ? '<i>…</i>' : ''}</div>` : ''}
        <div class="pg-price"><strong>${money(now)}</strong>${sale ? `<s>${money(m[1])}</s>` : ''}</div>
        <div class="pg-act"><button class="pg-detail" data-pdetail="${i}">Chi tiết</button><div id="ctl-${i}">${spCtl(s, i)}</div></div></div></div>`;
  }
  /* Thời trang: khung "Xem chi tiết" – ảnh lớn, giá, size, màu, chất liệu, mô tả đầy đủ */
  function splitOpts(v) {
    v = String(v || '').trim(); if (!v) return [];
    let a = v.split(/[,;/|\n]+/).map(x => x.trim()).filter(Boolean);
    if (a.length === 1 && /^[A-Za-z0-9.]{1,5}(\s*-\s*[A-Za-z0-9.]{1,5})+$/.test(a[0])) a = a[0].split('-').map(x => x.trim());
    return a;
  }
  function productDetail(s, i) {
    const m = s.menu[i]; if (!m) return;
    const sale = s.sale > 0 ? s.sale : 0, now = sale ? Math.round(m[1] * (100 - sale) / 100) : m[1];
    const sizes = splitOpts(m[6]), colors = splitOpts(m[7]), chips = a => `<div class="pd-chips">${a.map(x => `<span>${x}</span>`).join('')}</div>`;
    openSheet(`${m[4] ? `<img class="pd-img" src="${m[4]}" alt="${m[0]}">` : ''}
      <div class="pd-name">${m[0]}</div><div class="pd-price">${money(now)}${sale ? ` <s>${money(m[1])}</s> <i>-${sale}%</i>` : ''}</div>
      ${sizes.length ? `<div class="pd-row"><small>Size</small>${chips(sizes)}</div>` : ''}
      ${colors.length ? `<div class="pd-row"><small>Màu sắc</small>${chips(colors)}</div>` : ''}
      ${m[8] ? `<div class="pd-row"><small>Chất liệu</small><div class="pd-text">${m[8]}</div></div>` : ''}
      ${m[5] ? `<div class="pd-row"><small>Mô tả</small><div class="pd-text">${m[5]}</div></div>` : ''}
      ${m[2] === false ? `<div class="pd-off">Sản phẩm tạm hết hàng</div>` : `<button class="sheet-btn" data-pdadd="${i}">Thêm vào giỏ</button>`}`);
  }
  /* Dịch vụ khác: gói dịch vụ + nút Gọi / Zalo (không có giỏ hàng, khách liên hệ trực tiếp) */
  function spService(s, i) {
    const m = s.menu[i];
    return `<div class="sv-card">${m[4] ? `<img src="${m[4]}" alt="${m[0]}" loading="lazy">` : ''}<div class="sv-in"><b>${m[0]}</b>${m[5] ? `<p>${m[5]}</p>` : ''}<span>${m[1] ? 'Từ ' + money(m[1]) : 'Liên hệ báo giá'}</span></div></div>`;
  }
  const SP_NOIMG = '<svg viewBox="0 0 64 64" fill="none" stroke="#b4b9bf" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30c0-8 7-13 14-13s14 5 14 13zM8 36h28M10 36c0 6 3 9 8 9h8c5 0 8-3 8-9"/><path d="M42 24h16l-2 26H44zM40 24h20M49 24l2-8"/></svg>';
  const SP_I = {
    grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
    group:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c3 .1 4.9 2.1 4.9 5"/></svg>',
    share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#12a150"/><path d="M12 6.5V12l3.5 2" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    check:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#12a150"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  };
  /* Dải "Ưu đãi" của quán: giảm giá quán, freeship, giảm thêm đặt online, voucher đang chạy */
  function spPromos(s) {
    const a = [], sec = sectorOf(s); if (sec === 'service') return a;
    if (s.sale) a.push(`Giảm ${s.sale}% ${sec === 'fashion' ? 'toàn bộ sản phẩm' : 'toàn thực đơn'}`);
    if (s.freeShipAll) a.push('Miễn phí ship mọi đơn'); else if (s.ship) a.push(`Freeship cho đơn từ ${s.ship}`);
    { const pp = platPctOf(s); if (pp > 0) a.push(`Giảm thêm ${pp}% cho đơn đặt online`); }
    PROMOS.slice(0, 4).forEach(p => { try { a.push(promoLabel(p) + (+p.min > 0 ? ' cho đơn từ ' + money(+p.min) : '')); } catch (e) { /* bỏ qua voucher lỗi */ } });
    return a;
  }
  function spGroupsHtml(s) {
    const groups = menuGroups(s), names = [...groups.keys()], sec = sectorOf(s), q = norm(String(SP.q || '').trim());
    if (SP.cat !== 'Tất cả' && !groups.has(SP.cat)) SP.cat = 'Tất cả';
    const match = i => !q || norm(s.menu[i][0] + ' ' + s.menu[i][5]).includes(q);
    const out = names.filter(n => SP.cat === 'Tất cả' || n === SP.cat).map(n => {
      const ids = groups.get(n).filter(match); if (!ids.length) return '';
      return sec === 'fashion' ? `<div class="pg-wrap"><h3 class="pg-h">${n}<small>(${ids.length})</small></h3><div class="pg-grid">${ids.map(i => spProduct(s, i)).join('')}</div></div>`
        : sec === 'service' ? `<div class="sp-group"><h3>${n}<small>(${ids.length})</small></h3>${ids.map(i => spService(s, i)).join('')}</div>`
        : `<section class="sp2-sec"><h3>${n}</h3>${ids.map(i => spItem(s, i)).join('')}</section>`;
    }).join('');
    return out || `<div class="empty">${q ? (sec === 'fashion' ? 'Không tìm thấy sản phẩm phù hợp' : 'Không tìm thấy món phù hợp') : sec === 'service' ? 'Chưa cập nhật dịch vụ' : sec === 'fashion' ? 'Chưa cập nhật sản phẩm' : 'Quán chưa cập nhật thực đơn'}</div>`;
  }

  /* Bảng "Danh mục" của quán: xem toàn bộ danh mục cùng số món, bấm để lọc */
  function openCatSheet() {
    const s = SHOPS.find(x => x.id === SP.id); if (!s) return;
    const g = menuGroups(s), names = [...g.keys()];
    const unit = sectorOf(s) === 'fashion' ? 'sản phẩm' : sectorOf(s) === 'service' ? 'dịch vụ' : 'món';
    openSheet(`<h3>Danh mục (${names.length})</h3><div class="sub">Chọn danh mục để xem ${unit} của quán</div>
      <div class="cat-grid"><button class="cat-it all ${SP.cat === 'Tất cả' ? 'sel' : ''}" data-spcat="Tất cả"><b>Tất cả</b><small>${s.menu.length} ${unit}</small></button>${names.map(n => `<button class="cat-it ${SP.cat === n ? 'sel' : ''}" data-spcat="${esc(n)}"><b>${esc(n)}</b><small>${g.get(n).length} ${unit}</small></button>`).join('')}</div>`);
  }
  function spToTop() {
    const page = $('#shop-page'), st = $('.sp2-sticky', page), gr = $('#sp-groups', page); if (!st || !gr) return;
    const top = gr.offsetTop - st.offsetHeight - 58;
    if (page.scrollTop > top) page.scrollTop = Math.max(0, top);
  }
  function renderShopPage() {
    const s = SHOPS.find(x => x.id === SP.id), page = $('#shop-page'); if (!s) return;
    const sc = page.scrollTop, groups = menuGroups(s), names = [...groups.keys()], sec = sectorOf(s), d = s._d || {};
    if (SP.cat !== 'Tất cả' && !groups.has(SP.cat)) SP.cat = 'Tất cả';
    const tel = String(s.phone || '').replace(/\D/g, ''), zd = String(d.zalo || '').replace(/\D/g, ''), zl = zd.length >= 9 ? 'https://zalo.me/' + zd : '';
    const tabs = names.length > 1 ? ['Tất cả', ...names] : names;
    const catBtn = names.length > 1 ? `<button class="sp2-cbtn" data-spcats aria-label="Xem tất cả danh mục">${SP_I.grid}<span>Danh mục</span><b>${names.length}</b></button>` : '';
    const hrs = d.autoHours && d.openAt && d.closeAt ? `Hôm nay: ${d.openAt} - ${d.closeAt}` : 'Mở cửa cả ngày';
    const promos = spPromos(s), fx = sec === 'fashion';
    page.innerHTML = `<div class="sp2-bar"><button class="sp2-back" data-shopback aria-label="Quay lại">${ic('chevLeft')}</button><span class="sp2-title">${s.name}</span>
        <button class="heart sp2-heart ${isFav(s.id) ? 'on' : ''}" data-heart="${s.id}" data-sheet="1" aria-label="Yêu thích">${ic('heart')}</button></div>
      ${fx ? `<div class="sp2-cover fx"><div class="fx-bgw"><img class="sp2-bg" src="${s.img}" alt=""></div><img class="sp2-thumb" src="${s.img}" alt="${s.name}"></div>` : `<div class="sp2-cover"><img class="sp2-bg" src="${s.img}" alt=""><img class="sp2-thumb" src="${s.img}" alt="${s.name}"></div>`}
      <div class="sp2-info ${fx ? 'fx-info' : ''}">
        <h2>${s.name}</h2>
        ${fx ? `<div class="fx-meta"><span class="fx-tag">👗 Thời trang</span>${+s.rc > 0 && s.rate ? `<span class="fx-rate"><span class="sp2-star">★</span><b>${s.rate.toFixed(1)}</b><span class="sp2-rc">(${s.rc} đánh giá)</span></span>` : ''}</div>
        <div class="fx-status"><span class="sp2-open ${s.open === false ? 'off' : 'on'}">${s.open === false ? closedNote(s) : `${SP_I.check}Đang mở cửa`}</span><span class="fx-hrs">${hrs}</span></div>` : `<div class="sp2-rate"><span class="sp2-star">★</span><b>${s.rate ? s.rate.toFixed(1) : 'Mới'}</b><span class="sp2-rc">(${s.rc || 0})</span>${sec !== 'service' ? `<i class="sp2-dot">·</i><span class="sp2-eta">${ic('clock')}${s.eta} chuẩn bị món</span>` : ''}</div>
        <div class="sp2-hours"><span class="sp2-ico">${SP_I.clock}</span><span>${hrs}</span><span class="sp2-open ${s.open === false ? 'off' : 'on'}">${s.open === false ? closedNote(s) : `${SP_I.check}Đang mở cửa`}</span></div>`}
        ${s.address ? `<div class="sp2-addr">${ic('mapPin')}<span>${s.address}</span></div>` : ''}
        ${promos.length ? `<div class="sp2-promos">${promos.map(t => `<span class="sp2-pchip"><b>Ưu đãi</b><i>${t}</i></span>`).join('')}</div>` : ''}
        ${fx ? (zl || tel ? `<div class="fx-cta">${zl ? `<a class="sp2-zalo" href="${zl}" target="_blank" rel="noopener">💬 Chat Zalo với cửa hàng<small>Hỏi size, tư vấn, đặt mua</small></a>` : ''}${tel ? `<a class="fx-call" href="tel:${tel}"><span>📞</span>Gọi</a>` : ''}</div>` : '')
          : `<div class="sp2-acts"><button data-spgroup>${SP_I.group}Đặt nhóm</button><button data-spshare>${SP_I.share}Chia sẻ</button></div>`}
        ${s.desc ? `<p class="sp2-desc">${s.desc}</p>` : ''}
      </div>
      <div class="sp2-sticky ${fx ? 'fx' : ''}"><div class="sp2-tabs">${catBtn}<div class="sp2-tscroll">${tabs.map(n => `<button class="${(n === SP.cat) || (tabs.length === 1) ? 'on' : ''}" data-spcat="${esc(n)}">${esc(n)}${n !== 'Tất cả' && groups.get(n) ? `<small>${groups.get(n).length}</small>` : ''}</button>`).join('')}</div><button class="sp2-sbtn" data-spsearch aria-label="${fx ? 'Tìm sản phẩm' : 'Tìm món'}">${SP_I.search}</button></div>
        <div class="sp2-search" ${SP.sq ? '' : 'hidden'}><input id="sp-q" type="search" placeholder="${fx ? 'Tìm sản phẩm trong cửa hàng…' : 'Tìm món trong quán…'}" value="${esc(SP.q || '')}" autocomplete="off"></div></div>
      <div id="sp-groups" class="${fx ? 'fx-groups' : ''}">${spGroupsHtml(s)}</div>
      <div class="sp-spacer"></div>
      ${sec === 'service' ? (tel ? `<div class="sv-bar"><a class="sv-call" href="tel:${tel}">📞 Gọi ngay</a><a class="sv-zalo" href="https://zalo.me/${tel}" target="_blank" rel="noopener">💬 Nhắn Zalo</a></div>` : '')
        : `<button class="sp-cartbar empty" id="cart-bar" data-cart><span id="cb-l">Giỏ hàng (0 ${sec === 'fashion' ? 'sản phẩm' : 'món'})</span><b id="cb-t">0đ</b></button>`}`;
    page.classList.toggle('scrolled', sc > 170);
    page.scrollTop = sc;
    { const tb = $('.sp2-tscroll', page), on = tb && $('button.on[data-spcat]', tb); if (tb && on) tb.scrollLeft = Math.max(0, on.offsetLeft - 2); }   // tab đang chọn đứng đầu thanh, ngay sau nút Danh mục
    const qi = $('#sp-q', page);
    if (qi) qi.addEventListener('input', e => { SP.q = e.target.value; const g = $('#sp-groups'); if (g) g.innerHTML = spGroupsHtml(s); });
    updateCartUI();
  }
  function openShopPage(s) {
    if (!s || !s.menu) return;
    if (LIVE && sectorOf(s) !== 'service' && CART.shop !== s.id) { CART.shop = s.id; CART.q = {}; CART.promo = ''; CART.shipPromo = ''; }
    SP.id = s.id; SP.cat = 'Tất cả'; SP.q = ''; SP.sq = false;
    const page = $('#shop-page');
    renderShopPage(); page.classList.add('open'); page.scrollTop = 0;
    if (!shopPageOpen) history.pushState({ sp:1 }, '', '#shop');
    shopPageOpen = true;
  }
  function hideShopPage() { shopPageOpen = false; $('#shop-page').classList.remove('open'); closeSheet(); renderHomeCart(); }

  /* ---------------- GIỎ HÀNG & ĐẶT ĐƠN (chế độ LIVE) ---------------- */
  function cartData() {
    const s = SHOPS.find(x => x.id === CART.shop);
    if (!s) return { s:null, lines:[] };
    const lines = Object.entries(CART.q).filter(([i, q]) => q > 0 && s.menu[i] && s.menu[i][2] !== false)
      .map(([i, q]) => ({ i:+i, name:s.menu[i][0], raw:s._d.menu[i].name, price:s.menu[i][1], qty:q }));
    return { s, lines };
  }
  /* Voucher: type 'discount' (giảm tiền món, mặc định) hoặc 'ship' (giảm phí vận chuyển; full = miễn phí ship). kind chỉ nhận đúng loại. */
  const isShipPromo = p => p && p.type === 'ship';
  /* Giá trị giảm: theo số tiền (off) hoặc theo % (pct, tối đa max đ; max = 0 là không giới hạn) tính trên base (tiền món sau giảm giá quán / phí ship khách trả) */
  const promoValue = (p, base) => p.mode === 'pct' ? Math.min(Math.round(base * (+p.pct || 0) / 100), +p.max > 0 ? +p.max : Infinity) : (+p.off || 0);
  const promoLabel = p => isShipPromo(p) && p.full ? 'Miễn phí ship' : (p.mode === 'pct' ? `Giảm ${+p.pct || 0}%${+p.max > 0 ? ' (tối đa ' + money(+p.max) + ')' : ''}` : `Giảm ${money(+p.off || 0)}`) + (isShipPromo(p) ? ' phí ship' : '');
  function findPromo(code, sub, kind = 'discount') {
    if (!code) return null;
    const p = PROMOS.find(x => String(x.code).toUpperCase() === String(code).toUpperCase() && (kind === 'ship') === isShipPromo(x));
    return p && sub >= (p.min || 0) ? p : null;
  }
  /*SHIP-START*/
  /* Phí giao hàng theo khoảng cách quán → khách: baseKm đầu giá base, mỗi km (làm tròn lên) sau đó + perKm.
     Khoảng cách = đường chim bay × road (hệ số đường thực tế), làm tròn 0,1 km; chính số đã làm tròn này được hiển thị và dùng để tính tiền. */
  const SHIPCFG = { base:15000, baseKm:3.5, perKm:3000, road:1.3 };
  /* Phụ phí ship ban đêm: +fee / 1 đơn nếu đặt từ 22h đến trước 5h sáng (giờ Việt Nam). Đổi giờ/mức phí ngay tại đây. */
  const NIGHT = { fee:5000, from:22, to:5 };
  const nightFee = () => { const h = new Date(Date.now() + 7 * 36e5).getUTCHours(); return (h >= NIGHT.from || h < NIGHT.to) ? NIGHT.fee : 0; };
  /* Phụ phí thời tiết xấu: Admin bật/tắt và chỉnh mức ở Admin → Liên hệ (settings/app: weatherOn, weatherFee, weatherLabel). Khách trả, shipper nhận, kể cả đơn freeship. */
  const WEATHER = { on:false, fee:0, label:'Phụ phí thời tiết xấu' };
  const weatherFee = () => (WEATHER.on && WEATHER.fee > 0 ? WEATHER.fee : 0);
  const haverKm = (a, b) => {
    const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  function shipQuote(s, loc) {
    if (!loc) return { mode:'need-loc', fee:0, km:null, extraKm:0 };
    if (s.lat == null || s.lng == null) return { mode:'flat', fee:s.shipFee ?? SHIPCFG.base, km:null, extraKm:0 };   // quán chưa có GPS: dùng phí cố định cũ
    const km = Math.round(haverKm(loc, { lat:s.lat, lng:s.lng }) * SHIPCFG.road * 10) / 10;
    const extraKm = Math.max(0, Math.ceil(Math.round((km - SHIPCFG.baseKm) * 10) / 10));
    return { mode:'km', fee:SHIPCFG.base + extraKm * SHIPCFG.perKm, km, extraKm };
  }
  /*SHIP-END*/
  function calc(s, lines, code, scode = CART.shipPromo) {
    const sub = lines.reduce((a, l) => a + l.price * l.qty, 0);
    const disc = Math.round(sub * (s.sale || 0) / 100);
    const promo = findPromo(code, sub);
    const promoOff = promo ? Math.min(promoValue(promo, sub - disc), sub - disc) : 0;
    const platPct = platPctOf(s), platOff = platPct > 0 ? Math.max(0, Math.round((sub - disc - promoOff) * platPct / 100)) : 0;   // do Admin tài trợ, quán vẫn nhận đủ (cộng vào ví quán)
    const q = shipQuote(s, CART.loc);
    // đơn đạt mức miễn phí ship: chỉ miễn phần phí cơ bản, khách vẫn trả phần km vượt
    // Admin cài riêng từng quán: freeShipMin = mức đơn được freeship; freeShipAll = miễn TOÀN BỘ phí giao (không thì chỉ miễn phần cơ bản)
    const hit = !!(s.freeShipMin && sub >= s.freeShipMin);
    const shipBase = hit ? (s.freeShipAll ? 0 : (q.mode === 'km' ? q.extraKm * SHIPCFG.perKm : 0)) : q.fee;
    const night = q.mode === 'need-loc' ? 0 : nightFee();   // phụ phí đêm: luôn cộng, kể cả khi đơn đạt freeship
    const wx = q.mode === 'need-loc' ? 0 : weatherFee();   // phụ phí thời tiết xấu (Admin bật)
    const ship = shipBase + night + wx;                  // khách trả
    const shipFull = q.mode === 'need-loc' ? 0 : q.fee + night + wx;   // tiền ship thật shipper nhận
    const shopShip = Math.max(0, shipFull - ship);       // quán hỗ trợ (freeship): quán trả cho shipper, khách không thấy
    // voucher vận chuyển: giảm vào phần khách phải trả; shipper vẫn nhận đủ shipFull, phần chênh do Lâm Thao Ăn Gì chịu (không tính vào quán)
    const shipPromo = q.mode === 'need-loc' ? null : findPromo(scode, sub, 'ship');
    const shipVoucherOff = shipPromo ? Math.min(ship, shipPromo.full ? ship : promoValue(shipPromo, ship)) : 0;
    return { sub, disc, promo, promoOff, platOff, platPct, ship, shipPromo, shipVoucherOff, shipBase, night, wx, shipFull, shopShip, shipMode:q.mode, km:q.km, extraKm:q.extraKm, freeBase:hit, freeAll:hit && !!s.freeShipAll, toFree:(s.freeShipMin && !hit) ? s.freeShipMin - sub : 0, freeAllShop:!!s.freeShipAll, total:sub - disc - promoOff - platOff + ship - shipVoucherOff };
  }
  /* ---- Nút + / − ngay trong bảng "Xác nhận đơn hàng" ---- */
  function cartStep(i, d) {
    const s = SHOPS.find(x => x.id === CART.shop); if (!s) return;
    const cur = CART.q[i] || 0, nq = Math.min(99, Math.max(0, cur + d)); if (nq === cur) return;
    if (nq) CART.q[i] = nq; else delete CART.q[i];
    const c = $('#ctl-' + i); if (c) c.innerHTML = spCtl(s, i);   // đồng bộ nút + / − ở trang quán đang mở phía sau
    updateCartUI(); renderHomeCart();
    if (!cartData().lines.length) { closeSheet(); return toast('Giỏ hàng đã trống'); }
    if ($('#sheet .co-cons')) { readConsultForm(); consultSheet(); } else { readCheckout(); checkoutSheet(); }
  }
  function readConsultForm() {
    const CS = CART.cs || (CART.cs = {}), v = id => $('#' + id);
    ['name', 'phone', 'zalo', 'note'].forEach(k => { const el = v('cs-' + k); if (el) CS[k] = el.value; });
  }

  /* ---- Lưu giỏ hàng (theo TÊN món, không theo số thứ tự) để khách mở lại link / tải lại trang vẫn còn ---- */
  const CART_KEEP_MS = 12 * 36e5;
  let cartRestored = false;   // chỉ ghi đè giỏ đã lưu SAU khi đã thử khôi phục (tránh xóa giỏ lúc trang vừa mở, quán chưa tải xong)
  function saveCart() {
    if (!LIVE || !cartRestored) return;
    const { s, lines } = cartData();
    if (!s || !lines.length) { if (store.get('cart', null)) store.set('cart', null); return; }
    store.set('cart', { shop:s.id, t:Date.now(), items:lines.map(l => [l.raw, l.qty]) });
  }
  function restoreCart() {
    if (!LIVE) return;
    cartRestored = true;
    if (CART.shop) return;
    const sv = store.get('cart', null); if (!sv || !sv.shop || Date.now() - (sv.t || 0) > CART_KEEP_MS) return;
    const s = SHOPS.find(x => x.id === sv.shop); if (!s || !s._d || sectorOf(s) === 'service') return;
    const q = {};
    (sv.items || []).forEach(([name, qty]) => { const i = s._d.menu.findIndex(m => m.name === name && m.available !== false); if (i >= 0 && qty > 0) q[i] = Math.min(99, +qty); });
    if (!Object.keys(q).length) return;
    CART.shop = s.id; CART.q = q; renderHomeCart();
  }
  /* Thanh giỏ hàng nổi ở TRANG CHỦ: khách chọn món xong (hoặc vừa đăng nhập xong) thấy giỏ ngay, bấm là đặt, không cần vào lại quán */
  function renderHomeCart() {
    saveCart();
    let el = $('#home-cart');
    const { s, lines } = LIVE ? cartData() : { s:null, lines:[] };
    const show = !!(s && lines.length && S.tab === 'home');
    document.body.classList.toggle('has-hcart', show);
    if (!show) { if (el) el.hidden = true; return; }
    if (!el) { el = document.createElement('div'); el.id = 'home-cart'; $('#app').appendChild(el); }
    const n = lines.reduce((a, l) => a + l.qty, 0), sub = lines.reduce((a, l) => a + l.price * l.qty, 0);
    el.hidden = false;
    el.innerHTML = `<button type="button" class="hc-main" data-cart><span class="hc-ic">🛒</span><span class="hc-tx"><b>${n} ${sectorOf(s) === 'fashion' ? 'sản phẩm' : 'món'} · ${esc(s.name)}</b><small>Bấm để xem giỏ và đặt món</small></span><strong>${money(sub)}</strong></button><button type="button" class="hc-x" data-cartclear aria-label="Xóa giỏ hàng">✕</button>`;
  }

  function updateCartUI() {
    const bar = $('#cart-bar'), { s, lines } = cartData(); if (!bar || !s) return;
    const n = lines.reduce((a, l) => a + l.qty, 0);
    saveCart();
    if (s.open === false) { $('#cb-l').textContent = closedNote(s).replace('Đóng cửa', 'Quán đang đóng cửa'); $('#cb-t').textContent = ''; bar.classList.add('empty'); bar.disabled = true; return; }
    $('#cb-l').textContent = `Giỏ hàng (${n} ${(cartData().s && sectorOf(cartData().s) === 'fashion') ? 'sản phẩm' : 'món'})`; $('#cb-t').textContent = money(calc(s, lines, '').sub);
    bar.classList.toggle('empty', !n); bar.disabled = false;
  }
  /* ---------------- THANH TOÁN CHUYỂN KHOẢN (VietQR) ---------------- */
  /* Admin nhập tài khoản ngân hàng ở Admin → Liên hệ (settings/app: bankEnabled, bankBin, bankAccount, bankHolder, bankName).
     Khách chọn "Chuyển khoản" khi đặt → quét mã QR (nội dung CK = mã đơn) → Admin đối chiếu và bấm "Xác nhận đã nhận tiền". */
  const bankQr = r => `https://img.vietqr.io/image/${encodeURIComponent(BANK.bin)}-${encodeURIComponent(BANK.acc)}-compact2.png?amount=${Math.round(r.total || 0)}&addInfo=${encodeURIComponent(r.code)}&accountName=${encodeURIComponent(BANK.holder)}`;
  const payPicker = (scope, cur) => `<div class="co-lbl">Phương thức thanh toán</div><div class="pay-opts">${[['cash', '💵', 'Tiền mặt', 'Trả khi nhận hàng'], ['bank', '🏦', 'Chuyển khoản', 'Quét mã QR']].map(([k, i, t, d]) =>
    `<button type="button" class="pay-opt ${cur === k ? 'on' : ''}" data-paypick="${scope}:${k}"><span>${i}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div>`;
  const payTag = r => r.payment !== 'bank' ? '' : r.payStatus === 'paid' ? `<span class="paytag ok">✓ Đã chuyển khoản</span>`
    : ['done', 'cancelled'].includes(r.status) ? '' : `<button type="button" class="paytag" data-paybank="${esc(r.id)}">🏦 ${r.customerPaid ? 'Đã báo chuyển khoản · chờ xác nhận' : 'Chờ chuyển khoản · bấm để xem mã QR'}</button>`;
  const payLabel = r => r.payment === 'bank' ? (r.payStatus === 'paid' ? 'Chuyển khoản (đã nhận tiền)' : 'Chuyển khoản (chờ xác nhận)') : 'Tiền mặt';
  function bankSheet(r) {
    if (!r) return;
    const rowCp = (k, v, raw) => `<div class="row-kv"><span>${k}</span><span><b>${v}</b> ${raw ? `<button type="button" class="cp-mini" data-copyv="${esc(raw)}">Sao chép</button>` : ''}</span></div>`;
    if (!BANK) return openSheet(`<h3>Chuyển khoản đơn #${esc(r.code)}</h3><p class="sub" style="margin-top:10px">Hiện chưa có thông tin tài khoản nhận tiền. Vui lòng liên hệ Admin để được hướng dẫn.</p>${contactOpts()}`);
    const paid = r.payStatus === 'paid';
    openSheet(`<h3>Chuyển khoản đơn #${esc(r.code)}</h3>
      ${paid ? `<div class="pay-ok">✓ Đã nhận được tiền của bạn. Cảm ơn bạn!</div>` : `<div class="sub">Mở app ngân hàng, quét mã QR hoặc nhập thông tin bên dưới.</div>
      <div class="bank-qr"><img src="${bankQr(r)}" alt="Mã QR chuyển khoản" onerror="this.style.display='none'"></div>`}
      <div style="margin-top:6px">${rowCp('Ngân hàng', esc(BANK.name || BANK.bin))}${rowCp('Số tài khoản', esc(BANK.acc), BANK.acc)}${rowCp('Chủ tài khoản', esc(BANK.holder))}${rowCp('Số tiền', money(r.total || 0), String(Math.round(r.total || 0)))}${rowCp('Nội dung CK', esc(r.code), r.code)}</div>
      ${paid ? '' : `<p class="sub" style="margin-top:8px">⚠️ Nhập <b>đúng số tiền</b> và <b>nội dung ${esc(r.code)}</b> để được xác nhận nhanh. Admin sẽ xác nhận khi nhận được tiền.</p>
      ${r.customerPaid ? `<div class="pay-ok" style="background:#fff7e6;color:#b45f06">Bạn đã báo chuyển khoản. Đang chờ Admin xác nhận.</div>` : `<button class="sheet-btn" data-ipaid="${esc(r.id)}">Tôi đã chuyển khoản</button>`}`}
      <button class="sheet-btn" style="background:var(--chip);color:var(--ink)" onclick="document.getElementById('sheet-backdrop').click()">Đóng</button>`);
  }
  const rawOrder = id => (ORDERS.find(o => o.id === id) || {}).raw;
  /* Danh sách voucher để khách CHỌN (không phải nhập mã): nhóm Giảm giá đơn hàng + Vận chuyển, mỗi nhóm chọn được 1 mã */
  function voucherPicker(c) {
    if (!PROMOS.length) return '<div class="co-hint">Hiện chưa có voucher nào.</div>';
    const need = c.shipMode === 'need-loc';
    const item = p => {
      const ship = isShipPromo(p), sel = String(ship ? CART.shipPromo : CART.promo).toUpperCase() === String(p.code).toUpperCase();
      const short = c.sub < (p.min || 0) ? (p.min || 0) - c.sub : 0;
      const why = short ? `Mua thêm ${money(short)} để dùng` : '';
      const note = why || (ship && need ? (CART.manual ? 'Cần vị trí để tính phí ship' : 'Chia sẻ vị trí để tính phí ship') : (p.min ? `Đơn từ ${money(p.min)}` : 'Không yêu cầu đơn tối thiểu'));
      const head = promoLabel(p);
      return `<button type="button" class="vc ${sel ? 'on' : ''} ${short ? 'off' : ''} ${ship ? 'ship' : ''}" data-vpick="${esc(p.code)}" data-vship="${ship ? 1 : 0}" data-why="${esc(why)}" ${short ? 'disabled' : ''}>
        <span class="vc-ic">${ship ? '🚚' : '🎟️'}</span>
        <span class="vc-tx"><b>${esc(head)}</b><small>${esc(p.desc || p.code)}</small><small class="vc-n ${short ? 'warn' : ''}">${esc(p.code)} · ${esc(note)}</small></span>
        <span class="vc-chk">${sel ? '✓' : ''}</span></button>`;
    };
    const grp = (t, l) => l.length ? `<div class="vc-grp">${t}</div><div class="vc-list">${l.map(item).join('')}</div>` : '';
    return grp('Giảm giá đơn hàng', PROMOS.filter(p => !isShipPromo(p))) + grp('Vận chuyển', PROMOS.filter(isShipPromo));
  }
  function checkoutSheet() {
    const { s, lines } = cartData(); if (!s || !lines.length) return toast('Giỏ hàng đang trống');
    if (!S.user) { closeSheet(); toast('Vui lòng đăng nhập hoặc đăng ký để đặt món'); AUTH_RESUME = true; S.authTab = 'login'; return go('auth'); }
    if (sectorOf(s) === 'fashion') return consultSheet();   // Thời trang: không giao hàng / thanh toán trên web, khách để lại SĐT + Zalo để cửa hàng gọi tư vấn
    const sheetEl = $('#sheet'), keepScroll = !sheetEl.hidden && sheetEl.querySelector('.co') ? sheetEl.scrollTop : 0;   // vẽ lại khi đổi cách thanh toán / áp mã / chia sẻ vị trí: giữ nguyên vị trí cuộn
    const c = calc(s, lines, CART.promo);
    const addr = CART.address ?? S.user.address ?? '';
    const qtyN = lines.reduce((n, l) => n + l.qty, 0);
    openSheet(`<div class="co">
      <div class="co-head"><h3>Xác nhận đơn hàng</h3><div class="co-shop">🏪 ${esc(s.name)}</div></div>

      <section class="co-card"><div class="co-title">Món đã chọn <span>${qtyN} món</span></div>
        ${lines.map(l => `<div class="co-item"><span class="co-name">${esc(l.name)}<small class="co-unit">${money(l.price)}</small></span><span class="qty co-step"><button type="button" data-coq="${l.i}" data-d="-1" aria-label="Bớt">−</button><i>${l.qty}</i><button type="button" data-coq="${l.i}" data-d="1" aria-label="Thêm">+</button></span><b>${money(l.price * l.qty)}</b></div>`).join('')}
      </section>

      <section class="co-card"><div class="co-title">Thông tin giao hàng</div>
        <label class="co-f"><span>Địa chỉ nhận hàng <i>*</i></span><input id="co-addr" placeholder="Số nhà, thôn/xóm…" value="${esc(addr)}" autocomplete="street-address"></label>
        <div class="co-hint">Khu vực: ${esc(S.area)}</div>
        <label class="co-f"><span>Ghi chú cho quán</span><input id="co-note" placeholder="Ít cay, không hành… (không bắt buộc)" value="${esc(CART.note)}"></label>
      </section>

      <section class="co-card"><div class="co-title">Voucher <span>${PROMOS.length ? 'Chọn để áp dụng' : ''}</span></div>${voucherPicker(c)}</section>

      ${CART.loc ? `<section class="co-card co-loc ok">
        <div class="co-loc-ic">✓</div>
        <div class="co-loc-tx"><b>Đã chia sẻ vị trí giao hàng</b><span>Shipper sẽ thấy đúng vị trí của bạn trên bản đồ.</span></div>
      </section>` : CART.manual ? `<section class="co-card co-loc manual">
        <div class="co-loc-ic">📞</div>
        <div class="co-loc-tx"><b>Đặt đơn thủ công</b><span>Không lấy được vị trí của bạn. Vẫn đặt bình thường: shipper sẽ gọi/nhắn xin vị trí và báo phí ship trước khi giao. Hãy để ý điện thoại <b>${esc(S.user.phone || '')}</b> nhé.</span></div>
        <button type="button" class="co-loc-btn alt" data-shareloc>Thử lại</button>
      </section>` : `<section class="co-card co-loc need">
        <div class="co-loc-ic">📍</div>
        <div class="co-loc-tx"><b>Chia sẻ vị trí giao hàng</b><span>Để tính phí ship tự động. Bấm 1 lần để lưu.</span><a class="co-loc-skip" data-manualloc>Không chia sẻ được? Đặt đơn thủ công</a></div>
        <button type="button" class="co-loc-btn" data-shareloc>Chia sẻ vị trí</button>
      </section>`}

      <section class="co-card co-sum">
        <div class="co-row"><span>Tạm tính</span><b>${money(c.sub)}</b></div>
        ${c.disc ? `<div class="co-row off"><span>Giảm giá quán (${s.sale}%)</span><b>-${money(c.disc)}</b></div>` : ''}
        ${c.promoOff ? `<div class="co-row off"><span>Mã ${esc(c.promo.code)}</span><b>-${money(c.promoOff)}</b></div>` : ''}
        ${c.shipVoucherOff ? `<div class="co-row off"><span>🚚 Voucher vận chuyển ${esc(c.shipPromo.code)}</span><b>-${money(c.shipVoucherOff)}</b></div>` : ''}
        ${c.platOff ? `<div class="co-row off"><span>🎁 Ưu đãi Lâm Thao Ăn Gì (${c.platPct}%)</span><b>-${money(c.platOff)}</b></div>` : ''}
        ${c.shipMode === 'need-loc' ? `<div class="co-row"><span>Phí giao hàng</span><b style="color:var(--orange)">${CART.manual ? 'Shipper báo sau' : 'Chia sẻ vị trí để tính'}</b></div>${CART.manual ? `<div class="co-hint" style="margin:-2px 0 4px">Phí ship tính theo quãng đường: ${money(SHIPCFG.base)} cho ${String(SHIPCFG.baseKm).replace('.', ',')} km đầu, +${money(SHIPCFG.perKm)} mỗi km tiếp theo. Shipper báo phí chính xác khi có vị trí, bạn trả khi nhận hàng.</div>` : ''}`
          : `<div class="co-row"><span>Phí giao hàng${c.shipMode === 'km' ? ` <small>· ${String(c.km).replace('.', ',')} km</small>` : ''}</span><b>${c.shipBase ? money(c.shipBase) : 'Miễn phí'}</b></div>`}
        ${c.night ? `<div class="co-row"><span>Phụ phí ship đêm <small>· ${NIGHT.from}h - ${NIGHT.to}h</small></span><b>${money(c.night)}</b></div>` : ''}
        ${c.wx ? `<div class="co-row"><span>🌧 ${esc(WEATHER.label)}</span><b>${money(c.wx)}</b></div>` : ''}
        ${c.toFree > 0 && c.shipMode !== 'need-loc' ? `<div class="co-hint" style="margin:-2px 0 4px;color:var(--green-d);font-weight:600">🎁 Mua thêm ${money(c.toFree)} để được ${c.freeAllShop ? 'miễn phí giao hàng' : 'miễn phí ship cơ bản'}</div>` : ''}${c.freeAll ? `<div class="co-hint" style="margin:-2px 0 4px;color:var(--green-d);font-weight:600">🎉 Đơn đạt mức freeship, miễn phí giao hàng</div>` : ''}
        ${c.shipMode === 'km' && !c.freeAll ? `<div class="co-hint" style="margin:-2px 0 4px">${c.freeBase ? 'Miễn phí ' + money(SHIPCFG.base) + ' cơ bản · ' : money(SHIPCFG.base) + ' cho ' + String(SHIPCFG.baseKm).replace('.', ',') + ' km đầu · '}${c.extraKm ? c.extraKm + ' km tiếp theo × ' + money(SHIPCFG.perKm) : 'không phát sinh thêm km'}</div>` : ''}
        <div class="co-total"><span>Tổng thanh toán${c.shipMode === 'need-loc' ? ' <small style="font-weight:500;color:var(--ink-3)">(chưa gồm phí ship)</small>' : ''}</span><b>${money(c.total)}</b></div>
        ${BANK ? payPicker('co', CART.pay) : ''}
        <div class="co-pay">${BANK && CART.pay === 'bank' ? '🏦 Sau khi bấm đặt đơn, bạn sẽ nhận mã QR để chuyển khoản. Nội dung chuyển khoản là mã đơn.' : '💵 Thanh toán tiền mặt khi nhận hàng'}</div>
      </section>

      <div class="co-foot"><button class="sheet-btn" data-placeorder ${(CART.loc || CART.manual) && !MAINT.on ? '' : 'disabled'}>${MAINT.on ? '🛠 Đang bảo trì – chưa nhận đơn' : CART.loc ? 'Đặt đơn · ' + money(c.total) : CART.manual ? 'Đặt đơn thủ công · ' + money(c.total) + ' + ship' : 'Chia sẻ vị trí để đặt đơn'}</button></div>
    </div>`);
    if (keepScroll) sheetEl.scrollTop = keepScroll;
  }
  /* ---- Thời trang: form "Gửi yêu cầu tư vấn" (thay cho form đặt đơn giao hàng) ---- */
  const normPhone = v => { let d = String(v || '').replace(/\D/g, ''); if (d.startsWith('84')) d = '0' + d.slice(2); return d; };
  function consultSheet() {
    const { s, lines } = cartData(); if (!s || !lines.length) return toast('Bạn chưa chọn sản phẩm nào');
    const qtyN = lines.reduce((n, l) => n + l.qty, 0), total = lines.reduce((n, l) => n + l.price * l.qty, 0), CS = CART.cs || (CART.cs = {});
    openSheet(`<div class="co">
      <div class="co-head"><h3>Gửi yêu cầu tư vấn</h3></div>

      <section class="co-card co-cons"><div class="co-title">Sản phẩm quan tâm <span>${qtyN} sản phẩm</span></div>
        ${lines.map(l => `<div class="co-item"><span class="co-name">${esc(l.name)}<small class="co-unit">${money(l.price)}</small></span><span class="qty co-step"><button type="button" data-coq="${l.i}" data-d="-1" aria-label="Bớt">−</button><i>${l.qty}</i><button type="button" data-coq="${l.i}" data-d="1" aria-label="Thêm">+</button></span><b>${money(l.price * l.qty)}</b></div>`).join('')}
        <div class="co-row" style="margin-top:8px"><span>Tạm tính <small>(chưa gồm phí giao hàng)</small></span><b>${money(total)}</b></div>
      </section>

      <section class="co-card"><div class="co-title">Thông tin liên hệ</div>
        <label class="co-f"><span>Họ và tên <i>*</i></span><input id="cs-name" placeholder="Tên của bạn" value="${esc(CS.name ?? S.user.name ?? '')}" autocomplete="name"></label>
        <label class="co-f"><span>Số điện thoại <i>*</i></span><input id="cs-phone" type="tel" inputmode="tel" maxlength="15" placeholder="09xx xxx xxx" value="${esc(CS.phone ?? S.user.phone ?? '')}" autocomplete="tel"></label>
        <label class="co-f"><span>Số Zalo <small style="font-weight:500">(bỏ trống nếu trùng số điện thoại)</small></span><input id="cs-zalo" type="tel" inputmode="tel" maxlength="15" placeholder="Số Zalo của bạn" value="${esc(CS.zalo ?? '')}"></label>
        <label class="co-f"><span>Ghi chú cho cửa hàng</span><input id="cs-note" maxlength="300" placeholder="Size, màu, chiều cao / cân nặng… (không bắt buộc)" value="${esc(CS.note ?? '')}"></label>
      </section>

      <div class="co-foot"><button class="sheet-btn" data-consultsend ${MAINT.on ? 'disabled' : ''}>${MAINT.on ? '🛠 Đang bảo trì – chưa nhận yêu cầu' : '📨 Gửi yêu cầu tư vấn'}</button></div>
    </div>`);
  }
  async function sendConsult(btn) {
    if (maintBlock()) return;
    const { s, lines } = cartData(); if (!s || !lines.length) return;
    const val = id => ($('#' + id)?.value || '').trim(), CS = CART.cs || (CART.cs = {});
    CS.name = val('cs-name'); CS.phone = val('cs-phone'); CS.zalo = val('cs-zalo'); CS.note = val('cs-note');
    const phone = normPhone(CS.phone), zalo = CS.zalo ? normPhone(CS.zalo) : phone;
    if (CS.name.length < 2) return toast('Vui lòng nhập họ và tên');
    if (!/^0\d{9,10}$/.test(phone)) return toast('Số điện thoại chưa đúng (VD: 0912345678)');
    if (!/^0\d{9,10}$/.test(zalo)) return toast('Số Zalo chưa đúng, hoặc để trống nếu trùng số điện thoại');
    btn.disabled = true; btn.textContent = 'Đang gửi…';
    const data = { code:'TV' + Date.now().toString().slice(-6), uid:S.user.uid, shopId:s.id, shopName:s._d.name, shopPhone:s._d.phone || '', customerName:CS.name, phone, zalo, note:CS.note,
      items:lines.map(l => ({ name:l.raw, price:l.price, qty:l.qty })), total:lines.reduce((n, l) => n + l.price * l.qty, 0) };
    try {
      const id = await FB.createConsult(data);
      FB.notifyConsult(id);   // Zalo cho quán + Gmail / Zalo cho Admin (chạy nền)
      CART.q = {}; CART.cs = null; renderHomeCart();
      const zl = 'https://zalo.me/' + String(s._d.zalo || '').replace(/\D/g, '');
      openSheet(`<div style="text-align:center;padding:10px 4px 4px"><div style="font-size:52px;line-height:1.1">✅</div><h3 style="margin-top:8px">Đã gửi yêu cầu tư vấn!</h3>
        <p class="sub" style="margin:8px 0 14px;line-height:1.5">Cửa hàng <b>${esc(s.name)}</b> sẽ gọi vào số <b>${esc(phone)}</b>${zalo !== phone ? ` hoặc nhắn Zalo <b>${esc(zalo)}</b>` : ''} để tư vấn cho bạn sớm nhất.<br>Mã yêu cầu: <b>${esc(data.code)}</b></p>
        ${String(s._d.zalo || '').replace(/\D/g, '').length >= 9 ? `<a class="sheet-btn" style="display:block;text-decoration:none;background:#0068ff" href="${zl}" target="_blank" rel="noopener">💬 Nhắn Zalo cho cửa hàng</a>` : ''}
        <button class="sheet-btn" style="background:var(--chip);color:var(--ink)" onclick="document.getElementById('sheet-backdrop').click()">Đóng</button></div>`);
      if ($('#shop-page')?.classList.contains('open')) renderShopPage();
    } catch (e) { btn.disabled = false; btn.textContent = '📨 Gửi yêu cầu tư vấn'; toast(FB.errMsg(e)); }
  }
  const readCheckout = () => { CART.address = $('#co-addr')?.value ?? CART.address; CART.note = $('#co-note')?.value ?? CART.note; };
  async function placeOrderNow(btn) {
    readCheckout();
    if (maintBlock()) return;
    const { s, lines } = cartData(); if (!s || !lines.length) return;
    if (s.open === false) return toast('Quán đang đóng cửa');
    if (!CART.loc && !CART.manual) return toast('Vui lòng chia sẻ vị trí giao hàng, hoặc chọn "Đặt đơn thủ công"');
    const manual = !CART.loc;   // không có vị trí → đơn thủ công
    const addr = (CART.address || '').trim();
    if (addr.length < 5) return toast('Vui lòng nhập địa chỉ nhận hàng');
    const c = calc(s, lines, CART.promo);
    if (c.shipMode === 'need-loc' && !manual) return toast('Vui lòng chia sẻ vị trí để tính phí giao hàng');
    if (manual && addr.length < 10) return toast('Đặt đơn thủ công cần địa chỉ thật rõ (số nhà, thôn/xóm…) để shipper tìm được bạn');
    btn.disabled = true;
    const pay = BANK && CART.pay === 'bank' ? 'bank' : 'cash';
    try {
      const data = {
        code:'LT' + Date.now().toString().slice(-6), uid:S.user.uid, customerName:S.user.name, customerPhone:S.user.phone,
        address:`${addr}, ${S.area}`, note:(CART.note || '').trim(), shopId:s.id, shopName:s._d.name, shopPhone:s._d.phone || '', shopAddress:s._d.address || '', shopLat:s.lat ?? null, shopLng:s.lng ?? null, ...(manual ? { manualLoc:true } : { lat:CART.loc.lat, lng:CART.loc.lng, locAcc:CART.loc.acc }),   /* manualLoc: không có lat/lng, shipper tự xin vị trí và báo phí ship */
        items:lines.map(l => ({ name:l.raw, price:l.price, qty:l.qty })), subtotal:c.sub, discount:c.disc + c.promoOff + c.platOff, ...(c.platOff ? { platformOff:c.platOff, platformPct:c.platPct } : {}), promoCode:c.promo ? c.promo.code : '',
        shipFee:c.ship - c.shipVoucherOff, shipFull:c.shipFull, ...(c.shipVoucherOff ? { shipVoucherOff:c.shipVoucherOff, shipVoucherCode:c.shipPromo.code } : {}), ...(c.shopShip ? { adminShip:c.shopShip } : {})   /* phần ship hỗ trợ (freeship) do Admin chịu → vào ví tài xế, quán nhận đủ tiền món */, ...(c.night ? { nightFee:c.night } : {}), ...(c.wx ? { weatherFee:c.wx } : {}), distanceKm:c.km, total:c.total, payment:pay, ...(pay === 'bank' ? { payStatus:'unpaid' } : {}), status:'pending',
      };
      const ref = await FB.placeOrder(data);
      FB.notifyNewOrder(ref.id, data);   // Gmail admin + Zalo quán/admin (chạy nền)
      FB.updateMyProfile(S.user.uid, { address:addr }).catch(() => {}); S.user.address = addr;
      CART.q = {}; CART.promo = ''; CART.shipPromo = ''; CART.note = ''; CART.address = null; CART.loc = null; CART.manual = false; CART.pay = 'cash';
      closeSheet(); S.orders.tab = 'proc'; go('orders');
      if (pay === 'bank') bankSheet({ ...data, id:ref.id }); else { toast(manual ? 'Đặt đơn thành công! Shipper sẽ liên hệ xin vị trí của bạn.' : 'Đặt đơn thành công! Đang chờ tài xế nhận đơn.'); pushAskAfterOrder(); }
    } catch (e) { btn.disabled = false; toast(FB.errMsg(e)); }
  }
  /* Không xin được vị trí (chặn quyền, mở trong Facebook/Zalo, thiết bị không hỗ trợ, tắt GPS…) → tự chuyển sang đặt đơn thủ công */
  function goManual(why) {
    CART.manual = true; readCheckout(); checkoutSheet();
    toast(why || 'Không lấy được vị trí. Bạn vẫn đặt đơn bình thường, shipper sẽ liên hệ xin vị trí sau.');
  }
  function shareLoc(btn) {
    if (CART.loc) return;
    if (!navigator.geolocation) return goManual('Thiết bị/trình duyệt này không hỗ trợ định vị. Chuyển sang đặt đơn thủ công, shipper sẽ liên hệ xin vị trí.');
    btn.disabled = true; btn.textContent = 'Đang lấy vị trí…';
    let done = false;
    const fail = e => { if (done) return; done = true; goManual(e && e.code === 1 ? 'Bạn chưa cấp quyền vị trí. Chuyển sang đặt đơn thủ công, shipper sẽ liên hệ xin vị trí.' : 'Không lấy được vị trí. Chuyển sang đặt đơn thủ công, shipper sẽ liên hệ xin vị trí.'); };
    const guard = setTimeout(() => fail({ code:3 }), 25000);   // một số webview (Facebook/Zalo) không bao giờ gọi lại → tự chuyển sau 25 giây
    try {
      navigator.geolocation.getCurrentPosition(p => {
        if (done) return; done = true; clearTimeout(guard);
        CART.loc = { lat:+p.coords.latitude.toFixed(6), lng:+p.coords.longitude.toFixed(6), acc:Math.round(p.coords.accuracy) }; CART.manual = false;
        readCheckout(); checkoutSheet(); toast('Đã lưu vị trí của bạn');
      }, e => { clearTimeout(guard); fail(e); }, { enableHighAccuracy:true, timeout:20000, maximumAge:0 });
    } catch (e) { clearTimeout(guard); fail(e); }   // webview chặn hẳn API → ném lỗi
  }
  function reorder(o) {
    if (!LIVE) return toast('Đã thêm món vào giỏ hàng');
    if (o.raw && o.raw.type) return openService(o.raw.type);
    const s = SHOPS.find(x => x.id === o.shop); if (!s) return toast('Quán này hiện không còn bán');
    CART.shop = s.id; CART.q = {};
    (o.raw.items || []).forEach(it => { const i = s._d.menu.findIndex(m => m.name === it.name && m.available !== false); if (i >= 0) CART.q[i] = (CART.q[i] || 0) + it.qty; });
    if (!Object.keys(CART.q).length) return toast('Các món này hiện không còn bán');
    checkoutSheet();
  }

  /* ---------------- ROUTER ---------------- */
  const TABS = [
    ['home','Trang chủ','home'], ['orders','Hoạt động','hist'], ['notifications','Hộp thư','mail'], ['profile','Tài khoản','user'],
  ];
  const renderers = { home:renderHome, orders:renderOrders, favorites:renderFavorites, notifications:renderNotifications, profile:renderProfile, auth:renderAuth };
  function renderNav() {
    $('#nav').innerHTML = TABS.map(([k, t, i]) => {
      const on = S.tab === k;
      const svg = ic(i);
      const badge = k === 'notifications' && unreadCount() ? '<span class="badge"></span>' : '';
      return `<button class="${on ? 'on' : ''}" data-go="${k}" aria-label="${t}">${svg}${t}${badge}</button>`;
    }).join('');
  }
  function go(tab, push = true) {
    if (!renderers[tab]) tab = 'home';
    S.tab = tab; hideShopPage(); hideHotPage();
    $$('.view').forEach(v => v.classList.remove('active'));
    try { renderers[tab](); }
    catch (err) {
      console.error('Lỗi hiển thị tab ' + tab, err);
      $('#view-' + tab).innerHTML = `<div class="empty" style="padding:90px 24px 24px"><b>Không hiển thị được trang này</b>Vui lòng thử lại.<div style="margin-top:16px"><button class="btn primary" onclick="location.reload()">Tải lại trang</button></div></div>`;
    }
    const v = $('#view-' + tab); v.classList.add('active');
    if (tab !== 'home' || true) v.scrollTop = 0;
    $('#app').classList.toggle('no-nav', tab === 'auth');
    $('#nav').style.display = tab === 'auth' ? 'none' : 'flex';
    $('#views').style.bottom = tab === 'auth' ? '0' : 'var(--nav-h)';
    renderNav(); document.body.classList.toggle('tab-home', tab === 'home'); document.body.classList.toggle('tab-auth', tab === 'auth');
    const hash = tab === 'auth' ? (S.authTab === 'register' ? 'register' : 'login') : tab;
    if (push && location.hash !== '#' + hash) history.pushState(null, '', '#' + hash);
    renderHomeCart();
  }
  /* #login / #register là 2 trang riêng; #auth cũ vẫn mở trang đăng nhập */
  const tabOfHash = h => { if (h === 'register' || h === 'login' || h === 'auth') { S.authTab = h === 'register' ? 'register' : 'login'; return 'auth'; } return h; };
  window.addEventListener('popstate', () => { if (shopPageOpen) { hideShopPage(); return; } if (hotPageOpen) { hideHotPage(); return; } go(tabOfHash(location.hash.slice(1)) || 'home', false); });
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault()));

  /* ---------------- GIAO HÀNG & MUA HỘ ---------------- */
  /* Khách ghim điểm trên bản đồ (Leaflet + OpenStreetMap, miễn phí) → phí tính ngay theo km bằng đúng công thức phí ship của Admin. */
  const SVCCFG = { w2:5000, w3:15000, errand:10000 };
  const GOODS = ['Tài liệu', 'Quần áo', 'Đồ ăn', 'Khác'], WEIGHTS = ['Dưới 5 kg', '5 – 10 kg', 'Trên 10 kg'], BUDGETS = [100000, 200000, 500000], MAXKM = 50;
  const svcFresh = type => ({ type, pick:null, drop:null, goods:0, weight:0, payer:'sender', pay:'cash', budget:1, paddr:'', daddr:'', rname:'', rphone:'', cod:'', note:'', list:'', store:'' });
  let SV = svcFresh('delivery'), MAP = null, MP_KEY = 'pick';
  const kmStr = km => String(km).replace('.', ',');

  function svcQuoteBetween(a, b, type, weight) {
    const km = Math.round(haverKm(a, b) * SHIPCFG.road * 10) / 10;
    const extraKm = Math.max(0, Math.ceil(Math.round((km - SHIPCFG.baseKm) * 10) / 10));
    const dist = SHIPCFG.base + extraKm * SHIPCFG.perKm;
    const extra = type === 'errand' ? SVCCFG.errand : [0, SVCCFG.w2, SVCCFG.w3][weight] || 0;
    const night = nightFee(), wx = weatherFee();
    return { km, extraKm, dist, extra, night, wx, fee:dist + extra + night + wx, far:km > MAXKM };
  }
  /* Chuyển khoản chỉ áp dụng cho phí dịch vụ; Giao hàng mà người nhận trả phí thì phải tiền mặt (người nhận không đặt đơn trên app) */
  const svcBankOk = () => !!BANK && !(SV.type === 'delivery' && SV.payer === 'receiver');
  const svcPay = () => svcBankOk() && SV.pay === 'bank' ? 'bank' : 'cash';
  const svcQuote = () => (SV.pick && SV.drop) ? svcQuoteBetween(SV.pick, SV.drop, SV.type, SV.weight) : null;
  const svcVal = id => { const e = $('#sv-' + id); return e ? e.value : null; };
  function svcRead() { ['paddr', 'daddr', 'rname', 'rphone', 'cod', 'note', 'list', 'store'].forEach(k => { const v = svcVal(k); if (v !== null) SV[k] = v; }); }
  const digits = v => String(v || '').replace(/\D/g, '');

  function svcSheet() {
    const D = SV.type === 'delivery', q = svcQuote(), sc = $('#sheet').scrollTop;
    const loc = (key, label) => `<button type="button" class="sv-loc ${SV[key] ? 'ok' : ''}" data-svpick="${key}"><span>${SV[key] ? '✓' : '📍'}</span><b>${SV[key] ? 'Đã ghim vị trí · bấm để đổi' : label}</b></button>`;
    const inp = (id, label, val, ph, type = 'text', req = false) => `<label class="co-f"><span>${label}${req ? ' <i>*</i>' : ''}</span><input id="sv-${id}" type="${type}" ${type === 'tel' ? 'inputmode="tel"' : ''} placeholder="${ph}" value="${esc(val)}"></label>`;
    const chips = (k, items, cur) => `<div class="sv-chips">${items.map(([v, l]) => `<button type="button" class="sv-chip ${String(v) === String(cur) ? 'on' : ''}" data-svchip="${k}:${v}">${l}</button>`).join('')}</div>`;
    const lab = t => `<div class="co-lbl">${t}</div>`;
    const body = D ? `
      <section class="co-card"><div class="co-title">Lấy hàng tại</div>${loc('pick', 'Ghim điểm lấy hàng trên bản đồ')}${inp('paddr', 'Địa chỉ lấy hàng', SV.paddr, 'Số nhà, thôn/xóm…', 'text', true)}</section>
      <section class="co-card"><div class="co-title">Giao tới</div>${inp('rname', 'Tên người nhận', SV.rname, 'Họ và tên', 'text', true)}${inp('rphone', 'SĐT người nhận', SV.rphone, '09xx xxx xxx', 'tel', true)}${loc('drop', 'Ghim điểm giao trên bản đồ')}${inp('daddr', 'Địa chỉ giao', SV.daddr, 'Số nhà, thôn/xóm…', 'text', true)}</section>
      <section class="co-card"><div class="co-title">Hàng hóa</div>${lab('Loại hàng')}${chips('goods', GOODS.map((x, i) => [i, x]), SV.goods)}${lab('Khối lượng')}${chips('weight', WEIGHTS.map((x, i) => [i, x]), SV.weight)}
        ${inp('cod', 'Thu hộ tiền hàng (đ) – để trống nếu không thu', SV.cod, '0', 'text')}${lab('Ai trả phí giao hàng?')}${chips('payer', [['sender', 'Người gửi (tôi)'], ['receiver', 'Người nhận']], SV.payer)}${inp('note', 'Ghi chú cho shipper', SV.note, 'VD: hàng dễ vỡ, gọi trước khi đến')}</section>`
    : `
      <section class="co-card"><div class="co-title">Bạn cần mua gì?</div><label class="co-f"><span>Danh sách cần mua <i>*</i></span><textarea id="sv-list" rows="4" placeholder="Mỗi món một dòng. VD: 2 kg cam&#10;1 chai nước mắm">${esc(SV.list)}</textarea></label>${lab('Tiền hàng dự kiến (shipper ứng trước tối đa)')}${chips('budget', BUDGETS.map((x, i) => [i, money(x)]), SV.budget)}</section>
      <section class="co-card"><div class="co-title">Mua ở đâu</div>${inp('store', 'Tên cửa hàng / chợ', SV.store, 'VD: Chợ Lâm Thao', 'text', true)}${loc('pick', 'Ghim vị trí nơi mua trên bản đồ')}</section>
      <section class="co-card"><div class="co-title">Giao tới</div>${loc('drop', 'Ghim vị trí nhận hàng trên bản đồ')}${inp('daddr', 'Địa chỉ nhận hàng', SV.daddr, 'Số nhà, thôn/xóm…', 'text', true)}${inp('note', 'Ghi chú cho shipper', SV.note, 'VD: chọn quả chín, gọi trước khi đến')}</section>`;
    const cod = +digits(SV.cod) || 0;
    const sum = !q ? `<div class="co-hint">${D ? 'Ghim điểm lấy hàng và điểm giao trên bản đồ' : 'Ghim nơi mua và nơi nhận trên bản đồ'} để xem phí ngay.</div>`
      : q.far ? `<div class="co-hint" style="color:var(--red)">Quãng đường ${kmStr(q.km)} km, vượt phạm vi phục vụ tối đa ${MAXKM} km. Vui lòng chọn lại điểm.</div>`
      : `<div class="co-row"><span>Quãng đường</span><b>${kmStr(q.km)} km</b></div>
        <div class="co-row"><span>Phí theo quãng đường</span><b>${money(q.dist)}</b></div>
        <div class="co-hint" style="margin:-2px 0 4px">${money(SHIPCFG.base)} cho ${kmStr(SHIPCFG.baseKm)} km đầu · ${q.extraKm ? q.extraKm + ' km tiếp theo × ' + money(SHIPCFG.perKm) : 'không phát sinh thêm km'}</div>
        ${q.extra ? `<div class="co-row"><span>${D ? 'Phụ phí khối lượng' : 'Phí mua hộ'}</span><b>${money(q.extra)}</b></div>` : ''}
        ${q.night ? `<div class="co-row"><span>Phụ phí ship đêm <small>· ${NIGHT.from}h - ${NIGHT.to}h</small></span><b>${money(q.night)}</b></div>` : ''}
        ${q.wx ? `<div class="co-row"><span>🌧 ${esc(WEATHER.label)}</span><b>${money(q.wx)}</b></div>` : ''}
        <div class="co-total"><span>${D ? 'Phí giao hàng' : 'Phí mua hộ + giao'}</span><b>${money(q.fee)}</b></div>
        ${svcBankOk() ? payPicker('sv', svcPay()) : ''}
        ${D ? `${cod ? `<div class="co-row"><span>Shipper thu hộ từ người nhận</span><b>${money(cod)}</b></div>` : ''}<div class="co-pay">${svcPay() === 'bank' ? '🏦 Bạn chuyển khoản <b>phí giao hàng</b> qua mã QR sau khi đặt.' + (cod ? ' Tiền thu hộ vẫn do shipper thu bằng tiền mặt từ người nhận.' : '') : '💵 ' + (SV.payer === 'receiver' ? 'Người nhận trả phí ' + (cod ? '+ tiền thu hộ ' : '') + 'bằng tiền mặt khi nhận hàng' : 'Người gửi trả phí bằng tiền mặt cho shipper')}</div>`
        : `<div class="co-pay">${svcPay() === 'bank' ? '🏦 Bạn chuyển khoản <b>phí mua hộ + giao</b> qua mã QR sau khi đặt. ' : '💵 '}Tiền hàng trả theo <b>hóa đơn thực tế</b> bằng tiền mặt khi nhận. Shipper ứng trước tối đa ${money(BUDGETS[SV.budget])} và chụp hóa đơn gửi bạn.</div>`}`;
    openSheet(`<div class="co">
      <div class="co-head"><h3>${D ? 'Giao hàng' : 'Mua hộ'}</h3><div class="co-shop">${D ? 'Gửi đồ trong ngày, tận tay người nhận' : 'Bạn ở nhà, shipper đi mua giúp'}</div></div>
      ${body}<section class="co-card co-sum">${sum}</section>
      <div class="co-foot"><button class="sheet-btn" data-svplace ${q && !q.far ? '' : 'disabled'}>${q && !q.far ? (D ? 'Đặt giao hàng' : 'Đặt mua hộ') + ' · ' + money(q.fee) : 'Ghim điểm trên bản đồ để xem phí'}</button></div></div>`);
    $('#sheet').scrollTop = sc;
  }
  function openService(type) {
    if (!LIVE) return toast('Đây là bản demo, chưa sử dụng được');
    if (!S.user) { toast('Vui lòng đăng nhập để sử dụng dịch vụ'); S.authTab = 'login'; return go('auth'); }
    if (SV.type !== type) SV = svcFresh(type);
    svcSheet();
  }

  /* ----- bản đồ chọn điểm: kéo bản đồ để đưa ghim đỏ vào đúng chỗ ----- */
  /* ----- Bản đồ: ưu tiên Goong (khóa trong goong-config.js); chưa có khóa hoặc Goong lỗi thì dùng Leaflet + OpenStreetMap/Esri ----- */
  let GOONG = { map:'', api:'' }, GOONG_ERR = '';
  import('./goong-config.js?v=20261023a').then(m => { GOONG = { map:String(m.GOONG_MAP_KEY || '').trim(), api:String(m.GOONG_API_KEY || '').trim() }; }).catch(() => {});
  const LF = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.', GJ = 'https://cdn.jsdelivr.net/npm/@goongmaps/goong-js@1.0.9/dist/goong-js.';
  const loadAsset = (tag, attrs) => new Promise((ok, no) => { const e = document.createElement(tag); Object.assign(e, attrs); e.onload = ok; e.onerror = () => no(new Error(tag)); document.head.appendChild(e); });
  const loadLeaflet = () => window.L ? Promise.resolve() : Promise.all([loadAsset('link', { rel:'stylesheet', href:LF + 'css' }), loadAsset('script', { src:LF + 'js' })]);
  const loadGoong = () => window.goongjs ? Promise.resolve() : Promise.all([loadAsset('link', { rel:'stylesheet', href:GJ + 'css' }), loadAsset('script', { src:GJ + 'js' })]);
  const mpSrc = t => { const e = $('#mp-src'); if (e) e.textContent = 'Nguồn bản đồ: ' + t + (GOONG_ERR && t !== 'Goong' ? ' · Goong lỗi: ' + GOONG_ERR : ''); };

  const TILES = [
    { name:'OpenStreetMap', url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png', sub:'abc', attr:'© OpenStreetMap' },
    { name:'Esri', url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', sub:'abc', attr:'Tiles © Esri' },
  ];
  function leafletMap(cur, z) {
    const m = L.map('mp-m', { zoomControl:false }).setView([cur.lat, cur.lng], z);
    const tiles = (i = 0) => {
      if (m._tl) m.removeLayer(m._tl);
      const T = TILES[i]; let ok = 0, bad = 0, moved = false;
      const next = () => { if (moved || ok) return; moved = true; if (i + 1 < TILES.length) tiles(i + 1); else { const el = $('#mp-a'); if (el) el.textContent = 'Không tải được bản đồ. Hãy kiểm tra mạng (Wi-Fi/4G) rồi mở lại.'; } };
      const l = L.tileLayer(T.url, { maxZoom:19, subdomains:T.sub, attribution:T.attr, referrerPolicy:'strict-origin-when-cross-origin' });
      mpSrc(T.name); l.on('tileload', () => { ok++; }); l.on('tileerror', () => { if (++bad >= 4) next(); });
      setTimeout(next, 6000); m._tl = l; l.addTo(m);
    };
    tiles(0);
    return { engine:'Leaflet', c:() => { const c = m.getCenter(); return { lat:c.lat, lng:c.lng }; }, go:(a, b, zz) => m.setView([a, b], zz), onMove:f => m.on('move', f), resize:() => m.invalidateSize(), remove:() => m.remove() };
  }
  function goongMap(cur, z, onFail) {
    goongjs.accessToken = GOONG.map;
    const m = new goongjs.Map({ container:'mp-m', style:'https://tiles.goong.io/assets/goong_map_web.json', center:[cur.lng, cur.lat], zoom:z });
    const w = { engine:'Goong', ready:false, c:() => { const c = m.getCenter(); return { lat:c.lat, lng:c.lng }; }, go:(a, b, zz) => m.jumpTo({ center:[b, a], zoom:zz }), onMove:f => m.on('move', f), resize:() => m.resize(), remove:() => m.remove() };
    let errs = 0, idles = 0, done = false;
    const fail = why => { if (done) return; done = true; GOONG_ERR = why; console.warn('Goong:', why); onFail(); };
    m.on('error', e => { const er = e && e.error, st = er && (er.status || er.statusCode); if (!w.ready && !done) { const why = st ? 'mã ' + st : ((er && er.message) || 'không rõ'); if (st === 401 || st === 403 || ++errs >= 3) fail(why); } });
    // chỉ coi là chạy tốt khi bản đồ thật sự vẽ ra dữ liệu (đường, nhà…); trống thì tự chuyển bản đồ dự phòng
    m.on('idle', () => { if (w.ready || done) return; let n = 0; try { n = m.queryRenderedFeatures().length; } catch (e) {} if (n > 0) { w.ready = true; mpSrc('Goong'); } else if (++idles >= 2) fail('không có dữ liệu (kiểm tra khóa Maptiles và giới hạn tên miền)'); });
    setTimeout(() => { if (!w.ready) fail('quá thời gian chờ'); }, 10000);
    return w;
  }
  function closeMapPicker() { if (MAP) { try { MAP.remove(); } catch (e) {} MAP = null; } const el = $('#mp'); if (el) el.hidden = true; }
  function mpWire() { MAP.onMove(mpInfo); [100, 400, 1000].forEach(ms => setTimeout(() => { if (MAP) { MAP.resize(); mpInfo(); } }, ms)); }
  async function openMapPicker(key) {
    svcRead(); MP_KEY = key;
    const E = SV.type === 'errand', title = key === 'pick' ? (E ? 'Ghim nơi mua hàng' : 'Ghim điểm lấy hàng') : (E ? 'Ghim nơi nhận hàng' : 'Ghim điểm giao hàng');
    let el = $('#mp'); if (!el) { el = document.createElement('div'); el.id = 'mp'; $('#app').appendChild(el); }
    el.innerHTML = `<div class="mp-top"><button type="button" class="mp-x" data-mpclose aria-label="Quay lại">←</button><b>${title}</b></div>
      <form class="mp-search" data-mpform><input id="mp-q" placeholder="Tìm địa chỉ, chợ, trường học…" autocomplete="off"><button type="submit">Tìm</button></form><div class="mp-sug" id="mp-sug"></div>
      <div class="mp-map"><div id="mp-m"></div><i class="mp-pin"></i></div>
      <div class="mp-bar"><button type="button" class="mp-me" data-mpme>📍 Vị trí của tôi</button><div class="mp-addr" id="mp-a"></div><div class="mp-src" id="mp-src"></div><button type="button" class="sheet-btn" data-mpok>Chọn vị trí này</button></div>`;
    el.hidden = false; closeSheet();
    const cur = SV[key] || SV[key === 'pick' ? 'drop' : 'pick'] || CART.loc || { lat:21.32, lng:105.31 }, z = SV[key] ? 17 : 15;
    const useLeaflet = async () => { try { await loadLeaflet(); if (!$('#mp-m')) return; if (MAP) { try { MAP.remove(); } catch (e) {} } MAP = leafletMap(cur, z); mpWire(); } catch (e) { closeMapPicker(); svcSheet(); toast('Không tải được bản đồ, hãy kiểm tra mạng'); } };
    if (GOONG.map) {
      try { await loadGoong(); MAP = goongMap(cur, z, () => { if (MAP && MAP.engine === 'Goong' && !MAP.ready) { try { MAP.remove(); } catch (e) {} MAP = null; useLeaflet(); } }); mpWire(); }
      catch (e) { await useLeaflet(); }
    } else await useLeaflet();
  }
  function mpInfo() {
    const el = $('#mp-a'); if (!MAP || !el) return;
    const other = SV[MP_KEY === 'pick' ? 'drop' : 'pick'], c = MAP.c();
    if (!other) { el.textContent = 'Kéo bản đồ để đưa ghim đỏ tới đúng nơi cần chọn'; return; }
    const q = svcQuoteBetween(c, other, SV.type, SV.weight);
    el.innerHTML = q.far ? `<span style="color:var(--red)">Xa quá ${MAXKM} km, ngoài phạm vi phục vụ</span>` : `Quãng đường <b>${kmStr(q.km)} km</b> · Phí <b>${money(q.fee)}</b>`;
  }
  function mpMe() {
    if (!navigator.geolocation) return toast('Thiết bị không hỗ trợ định vị');
    navigator.geolocation.getCurrentPosition(p => { if (MAP) MAP.go(p.coords.latitude, p.coords.longitude, 17); },
      e => toast(e.code === 1 ? 'Bạn đã chặn quyền vị trí cho trang web' : 'Không lấy được vị trí, hãy bật GPS'), { enableHighAccuracy:true, timeout:15000 });
  }

  /* ----- Tìm địa chỉ: Goong (gợi ý có chọn) → dự phòng Nominatim/Photon ----- */
  const jget = async u => { const r = await fetch(u); return r.json(); };
  async function goongSuggest(q) {
    try {
      const j = await jget(`https://rsapi.goong.io/Place/AutoComplete?api_key=${GOONG.api}&location=21.32,105.31&input=${encodeURIComponent(q)}`);
      return (j.predictions || []).slice(0, 5).map(p => ({ id:p.place_id, text:p.description }));
    } catch (e) { return []; }
  }
  async function goongPlace(id) {
    try { const j = await jget(`https://rsapi.goong.io/Place/Detail?place_id=${encodeURIComponent(id)}&api_key=${GOONG.api}`); const l = j.result && j.result.geometry && j.result.geometry.location; return l ? { lat:l.lat, lng:l.lng } : null; } catch (e) { return null; }
  }
  async function goongForward(q) {
    try { const j = await jget(`https://rsapi.goong.io/geocode?address=${encodeURIComponent(q)}&api_key=${GOONG.api}`); const l = j.results && j.results[0] && j.results[0].geometry.location; return l ? { lat:l.lat, lng:l.lng } : null; } catch (e) { return null; }
  }
  async function geocodeFree(q) {
    const withArea = /phú thọ|phu tho/i.test(q) ? q : q + ', Lâm Thao, Phú Thọ';
    const tryNom = async t => { try { const j = await jget('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=vn&accept-language=vi&viewbox=105.15,21.45,105.45,21.2&q=' + encodeURIComponent(t)); return j[0] ? { lat:+j[0].lat, lng:+j[0].lon } : null; } catch (e) { return null; } };
    const tryPho = async t => { try { const j = await jget('https://photon.komoot.io/api/?limit=1&lat=21.32&lon=105.31&q=' + encodeURIComponent(t)); const c = j.features && j.features[0] && j.features[0].geometry.coordinates; return c ? { lat:c[1], lng:c[0] } : null; } catch (e) { return null; } };
    return (await tryNom(withArea)) || (await tryPho(withArea)) || (await tryNom(q)) || (await tryPho(q));
  }
  async function mpSearch() {
    const q = ($('#mp-q').value || '').trim(); if (!q) return toast('Nhập địa chỉ hoặc tên nơi cần tìm');
    if (!MAP) return;
    const box = $('#mp-sug'); if (box) box.innerHTML = '';
    toast('Đang tìm…');
    if (GOONG.api) {
      const list = await goongSuggest(q);
      if (list.length && box) { box.innerHTML = list.map(x => `<button type="button" data-mpsug="${esc(x.id)}">${esc(x.text)}</button>`).join(''); return; }
      const p = await goongForward(q);
      if (p && MAP) { MAP.go(p.lat, p.lng, 17); return toast('Đã tìm thấy. Kéo bản đồ để chỉnh ghim đúng nơi'); }
    }
    const p = await geocodeFree(q);
    if (!MAP) return;
    if (p) { MAP.go(p.lat, p.lng, 17); toast('Đã tìm thấy. Kéo bản đồ để chỉnh ghim đúng nơi'); }
    else toast('Không tìm thấy địa chỉ này. Hãy kéo bản đồ để ghim tay');
  }
  async function mpPickSuggestion(id) {
    const box = $('#mp-sug'); if (box) box.innerHTML = '';
    const p = await goongPlace(id);
    if (p && MAP) { MAP.go(p.lat, p.lng, 17); toast('Kéo bản đồ để chỉnh ghim đúng nơi'); } else toast('Không lấy được vị trí này, hãy ghim tay trên bản đồ');
  }
  function mpConfirm() {
    if (!MAP) return;
    const c = MAP.c(), pt = { lat:+c.lat.toFixed(6), lng:+c.lng.toFixed(6) }, key = MP_KEY;
    closeMapPicker(); SV[key] = pt; svcSheet();
    const fill = a => { a = String(a || '').replace(/, Việt Nam$/, '').replace(/,\s*\d{5,6}\b/, ''); const inp = $('#sv-' + (key === 'pick' && SV.type === 'delivery' ? 'paddr' : key === 'drop' ? 'daddr' : 'store')); if (a && inp && !inp.value.trim()) inp.value = a; };
    const rev = GOONG.api ? jget(`https://rsapi.goong.io/Geocode?latlng=${pt.lat},${pt.lng}&api_key=${GOONG.api}`).then(j => fill(j.results && j.results[0] && j.results[0].formatted_address))
      : jget(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=vi&lat=${pt.lat}&lon=${pt.lng}`).then(j => fill(j.display_name));
    rev.catch(() => {});
  }

  async function svcPlace(btn) {
    if (maintBlock()) return;
    svcRead();
    const D = SV.type === 'delivery', q = svcQuote(); if (!q) return toast('Hãy ghim điểm trên bản đồ');
    if (q.far) return toast(`Quãng đường vượt ${MAXKM} km`);
    const t = k => String(SV[k] || '').trim();
    if (D) {
      if (!SV.pick || t('paddr').length < 5) return toast('Nhập địa chỉ lấy hàng và ghim vị trí');
      if (t('rname').length < 2) return toast('Nhập tên người nhận');
      if (digits(SV.rphone).length < 9) return toast('Nhập số điện thoại người nhận');
    } else {
      if (t('list').length < 3) return toast('Nhập danh sách cần mua');
      if (t('store').length < 2 || !SV.pick) return toast('Nhập nơi mua và ghim vị trí nơi mua');
    }
    if (!SV.drop || t('daddr').length < 5) return toast('Nhập địa chỉ nhận hàng và ghim vị trí');
    const base = { code:'LT' + Date.now().toString().slice(-6), uid:S.user.uid, customerName:S.user.name, customerPhone:S.user.phone, type:SV.type, shopId:'svc-' + SV.type,
      address:t('daddr'), note:t('note'), lat:SV.drop.lat, lng:SV.drop.lng, locAcc:null, shopLat:SV.pick.lat, shopLng:SV.pick.lng,
      subtotal:0, discount:0, promoCode:'', shipFee:q.fee, ...(q.night ? { nightFee:q.night } : {}), ...(q.wx ? { weatherFee:q.wx } : {}), distanceKm:q.km, total:q.fee, payment:svcPay(), ...(svcPay() === 'bank' ? { payStatus:'unpaid' } : {}), status:'pending' };
    const o = D ? { ...base, shopName:'Giao hàng', shopPhone:S.user.phone || '', shopAddress:t('paddr'), receiverName:t('rname'), receiverPhone:digits(SV.rphone), goods:GOODS[SV.goods], weight:WEIGHTS[SV.weight], codAmount:+digits(SV.cod) || 0, feePayer:SV.payer,
        items:[{ name:`${GOODS[SV.goods]} · ${WEIGHTS[SV.weight]}`, price:0, qty:1 }] }
      : { ...base, shopName:'Mua hộ', shopPhone:'', shopAddress:t('store'), advanceMax:BUDGETS[SV.budget],
        items:t('list').split(/\n|,/).map(x => x.trim().slice(0, 80)).filter(Boolean).slice(0, 30).map(name => ({ name, price:0, qty:1 })) };
    btn.disabled = true;
    try {
      const ref = await FB.placeOrder(o);
      FB.notifyNewOrder(ref.id, o);
      SV = svcFresh(SV.type); closeSheet(); S.orders.tab = 'proc'; go('orders');
      if (o.payment === 'bank') bankSheet({ ...o, id:ref.id }); else { toast('Đặt thành công! Đang chờ shipper nhận đơn.'); pushAskAfterOrder(); }
    } catch (e) { btn.disabled = false; toast(FB.errMsg(e)); }
  }
  function svcClick(t) {
    const q = s => t.closest(s); let b;
    if ((b = q('[data-svchip]'))) { svcRead(); const [k, v] = b.dataset.svchip.split(':'); SV[k] = k === 'payer' ? v : +v; svcSheet(); return true; }
    if ((b = q('[data-svpick]'))) { openMapPicker(b.dataset.svpick); return true; }
    if ((b = q('[data-svplace]'))) { svcPlace(b); return true; }
    if (q('[data-mpclose]')) { closeMapPicker(); svcSheet(); return true; }
    if (q('[data-mpme]')) { mpMe(); return true; }
    if (q('[data-mpok]')) { mpConfirm(); return true; }
    if ((b = q('[data-mpsug]'))) { mpPickSuggestion(b.dataset.mpsug); return true; }
    return false;
  }
  { const zf = document.getElementById('zalo-fab'); if (zf) zf.addEventListener('click', () => { const u = zaloLink(); if (u) zf.href = u; }); }
  document.addEventListener('submit', e => { if (e.target.matches && e.target.matches('[data-mpform]')) { e.preventDefault(); mpSearch(); } });

  /* ---------------- EVENTS ---------------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const qb = t.closest('[data-qty]');
    if (qb) { if (!LIVE) return toast('Đây là bản demo, chưa đặt món được'); const i = +qb.dataset.qty, s0 = SHOPS.find(x => x.id === CART.shop); CART.q[i] = Math.max(0, (CART.q[i] || 0) + +qb.dataset.d); const c = $('#ctl-' + i); if (c && s0) c.innerHTML = spCtl(s0, i); updateCartUI(); renderHomeCart(); return; }
    const cq = t.closest('[data-coq]'); if (cq) { cartStep(+cq.dataset.coq, +cq.dataset.d); return; }
    if (t.closest('[data-cartclear]')) { CART.q = {}; CART.promo = ''; CART.shipPromo = ''; renderHomeCart(); toast('Đã xóa giỏ hàng'); return; }
    if (t.closest('[data-shopback]')) { history.back(); return; }
    if (t.closest('[data-hotback]')) { history.back(); return; }
    const hpf = t.closest('[data-hpf]'); if (hpf) { HP.f = hpf.dataset.hpf; renderHotPage(); return; }
    if (t.closest('[data-spcats]')) { return openCatSheet(); }
    const pdt = t.closest('[data-pdetail]'); if (pdt) { productDetail(SHOPS.find(x => x.id === SP.id), +pdt.dataset.pdetail); return; }
    const pda = t.closest('[data-pdadd]'); if (pda) { const b = document.querySelector(`#shop-page [data-qty="${pda.dataset.pdadd}"][data-d="1"]`); closeSheet(); if (b) b.click(); return; }
    const spc = t.closest('[data-spcat]'); if (spc) { SP.cat = spc.dataset.spcat; closeSheet(); renderShopPage(); spToTop(); return; }
    if (t.closest('[data-cart]')) { if (!LIVE) return toast('Đây là bản demo, chưa đặt món được'); return checkoutSheet(); }
    const vp = t.closest('[data-vpick]');
    if (vp) {
      if (vp.disabled) return toast(vp.dataset.why || 'Chưa đủ điều kiện dùng voucher này');
      readCheckout(); const key = vp.dataset.vship === '1' ? 'shipPromo' : 'promo', code = vp.dataset.vpick;
      CART[key] = String(CART[key]).toUpperCase() === code.toUpperCase() ? '' : code;   // bấm lại để bỏ chọn
      return checkoutSheet();
    }
    const po = t.closest('[data-placeorder]'); if (po) return placeOrderNow(po);
    const cse = t.closest('[data-consultsend]'); if (cse) return sendConsult(cse);
    const sl = t.closest('[data-shareloc]'); if (sl) return shareLoc(sl);
    if (t.closest('[data-manualloc]')) return goManual('Đã chuyển sang đặt đơn thủ công. Shipper sẽ liên hệ xin vị trí của bạn.');
    if (svcClick(t)) return;
    const heart = t.closest('[data-heart]');
    if (heart) {
      e.stopPropagation(); toggleFav(heart.dataset.heart);
      if (heart.dataset.sheet) heart.classList.toggle('on', isFav(heart.dataset.heart));
      if (S.tab === 'home') { $$('#home-list [data-heart]').forEach(h => h.classList.toggle('on', isFav(h.dataset.heart))); }
      else if (S.tab === 'favorites') { const sc = $('#view-favorites').scrollTop; renderFavorites(); $('#view-favorites').scrollTop = sc; }
      return;
    }
    const sm = t.closest('[data-sheetmsg]'); if (sm) { toast(sm.dataset.sheetmsg); closeSheet(); return; }
    const goBtn = t.closest('[data-go]'); if (goBtn) { go(goBtn.dataset.go); return; }
    if (!t.closest('.tn-srch')) { const sg = $('#home-sugg'); if (sg) sg.hidden = true; }
    const dh = t.closest('[data-dish]'); if (dh) { const [sid, ix] = dh.dataset.dish.split('|'), sh = SHOPS.find(x => x.id === sid), kw = S.home.q.trim(); if (sh) { const sg = $('#home-sugg'); if (sg) sg.hidden = true; openShopPage(sh); if (kw && +ix >= 0) { SP.q = kw; SP.sq = true; renderShopPage(); } } return; }
    const shop = t.closest('[data-shop]'); if (shop) { openShopPage(SHOPS.find(x => x.id === shop.dataset.shop)); return; }

    if (t.closest('[data-nearallow]')) { nearAsk(); return; }
    const cat = t.closest('[data-cat]');
    if (cat) {
      S.home.cat = cat.dataset.cat; $$('#home-chips .chip').forEach(c => c.classList.toggle('on', c === cat)); $('#home-list').innerHTML = shopListHtml();
      if (S.home.cat === NEAR_CAT && (!NEAR.loc || Date.now() - NEAR.at > 180000)) nearAsk();   // xin vị trí khi khách bấm danh mục (làm mới nếu đã quá 3 phút)
      return;
    }
    const fcat = t.closest('[data-fcat]');
    if (fcat) { S.fav.cat = fcat.dataset.fcat; renderFavorites(); return; }
    const svc = t.closest('[data-svc]');
    if (svc) {
      if (svc.dataset.svc === S.home.sector) return;
      switchSector(svc.dataset.svc); return;
    }
    const otab = t.closest('[data-otab]'); if (otab) { S.orders.tab = otab.dataset.otab; renderOrders(); return; }
    const ntab = t.closest('[data-ntab]'); if (ntab) { S.noti.tab = ntab.dataset.ntab; renderNotifications(); return; }
    const rt = t.closest('[data-rate]'); if (rt) { rateSheet(orderByCode(rt.dataset.rate)); return; }
    const sp = t.closest('[data-star]'); if (sp) { pickStar(+sp.dataset.star); return; }
    const rok = t.closest('[data-rateok]');
    if (rok) {
      const o = orderByCode(rok.dataset.rateok); if (!o || !RATE.n) return;
      rok.disabled = true; rok.textContent = 'Đang gửi…';
      FB.rateOrder(o.id, RATE.n).then(() => { toast('Cảm ơn bạn đã đánh giá ' + RATE.n + ' sao ⭐'); closeSheet(); }).catch(e => { rok.disabled = false; rok.textContent = 'Gửi đánh giá'; toast(e && e.code === 'permission-denied' ? 'Đơn này đã được đánh giá rồi' : FB.errMsg(e)); });
      return;
    }
    const det = t.closest('[data-detail]'); if (det) return orderDetail(orderByCode(det.dataset.detail));
    const trk = t.closest('[data-track]'); if (trk) return trackSheet(orderByCode(trk.dataset.track));
    const pp = t.closest('[data-paypick]');
    if (pp) { const [scope, v] = pp.dataset.paypick.split(':'); if (scope === 'co') { readCheckout(); CART.pay = v; checkoutSheet(); } else { svcRead(); SV.pay = v; svcSheet(); } return; }
    const pb = t.closest('[data-paybank]'); if (pb) return bankSheet(rawOrder(pb.dataset.paybank));
    const cpv = t.closest('[data-copyv]');
    if (cpv) { navigator.clipboard?.writeText(cpv.dataset.copyv).then(() => toast('Đã sao chép'), () => toast('Không sao chép được, hãy nhập tay')); return; }
    const ip = t.closest('[data-ipaid]');
    if (ip) {
      ip.disabled = true;
      FB.patchOrder(ip.dataset.ipaid, { customerPaid:true, customerPaidAt:FB.ts() }).then(() => { toast('Đã báo chuyển khoản. Chờ Admin xác nhận.'); closeSheet(); }).catch(e => { ip.disabled = false; toast(FB.errMsg(e)); });
      return;
    }
    const cx = t.closest('[data-cancelorder]');
    if (cx) {
      const o = orderByCode(cx.dataset.cancelorder);
      if (!o || !LIVE) return toast('Không hủy được đơn này');
      const wasPaid = o.raw && o.raw.payment === 'bank' && (o.raw.payStatus === 'paid' || o.raw.customerPaid);
      if (!confirm('Hủy đơn #' + o.code + '?' + (wasPaid ? '\nBạn đã chuyển khoản cho đơn này. Sau khi hủy, hãy liên hệ Admin để được hoàn tiền.' : ''))) return;
      cx.disabled = true; SELF_ST.add(o.id);
      FB.patchOrder(o.id, { status:'cancelled' }).then(() => toast('Đã hủy đơn')).catch(e => { cx.disabled = false; toast(FB.errMsg(e) + ' (có thể shipper vừa nhận đơn)'); });
      return;
    }
    const ctc = t.closest('[data-contact]'); if (ctc) return contactSheet(orderByCode(ctc.dataset.contact));
    const re = t.closest('[data-reorder]'); if (re) { reorder(orderByCode(re.dataset.reorder)); return; }
    const nt = t.closest('[data-notice]');
    if (nt) {
      const n = S.notices.find(x => String(x.id) === nt.dataset.notice);
      if (n && n.unread) { n.unread = false; store.set('notices', S.notices); store.set('readn', S.notices.filter(x => !x.unread).map(x => x.id)); $('.unread', nt).classList.add('off'); renderNav(); $$('.bell i').forEach(i => { if (!unreadCount()) i.remove(); }); }
      const d = NOTICES.find(x => String(x.id) === nt.dataset.notice);
      if (d.type === 'order') return go('orders');
      return openSheet(`<h3>${d.title}</h3><div class="sub">${d.time}</div><p style="margin-top:12px;font-size:15px;line-height:1.5">${d.body}</p><button class="sheet-btn" onclick="document.getElementById('sheet-backdrop').click()">Đã hiểu</button>`);
    }
    const at = t.closest('[data-atab]');
    if (at) { e.preventDefault(); S.authTab = at.dataset.atab === 'register' ? 'register' : 'login'; go('auth'); return; }   // Đăng nhập ↔ Đăng ký: 2 trang riêng
    if (t.closest('[data-authback]')) { authBack(); return; }
    const au = t.closest('[data-auth]'); if (au) { S.authTab = au.dataset.auth === 'register' ? 'register' : 'login'; go('auth'); return; }
    const eye = t.closest('[data-eye]');
    if (eye) { const inp = eye.parentElement.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; eye.innerHTML = ic(show ? 'eye' : 'eyeOff'); return; }
    const soc = t.closest('[data-social]'); if (soc && !LIVE) { toast('Đăng nhập bằng ' + soc.dataset.social + ' (demo)'); loginAs({ name:DEMO.name, phone:DEMO.phone }); return; }
    const menu = t.closest('[data-menu]'); if (menu) return menuAction(menu.dataset.menu);
    const pal = t.closest('[data-permallow]'); if (pal) { permAllow(pal); return; }
    const enp = t.closest('[data-enablepush]');
    if (enp) { enp.disabled = true; FB.enablePush(S.user.uid).then(() => { closeSheet(); toast('Đã bật thông báo đơn hàng 🔔'); }).catch(er => { closeSheet(); toast(er.message || 'Không bật được thông báo'); }); return; }
    const dsp = t.closest('[data-disablepush]');
    if (dsp) { dsp.disabled = true; FB.disablePush(S.user.uid).then(() => { closeSheet(); toast('Đã tắt thông báo trên máy này'); setTimeout(pushSheet, 300); }); return; }

    const act = t.closest('[data-act]');
    if (!act) return;
    const a = act.dataset.act;
    if (a === 'forgot' && LIVE) { e.preventDefault(); return openSheet(`<h3>Quên mật khẩu?</h3><div class="sub">Hãy liên hệ Admin để được đặt lại mật khẩu. Vui lòng cung cấp số điện thoại đã đăng ký.</div>${contactOpts()}`); }
    if (a === 'forgot' && LIVE) { e.preventDefault(); const zl = zaloLink() || 'https://zalo.me/0978472704', hot = telHot(); return openSheet(`<h3>Quên mật khẩu?</h3><div class="sub">Để bảo mật, mật khẩu được Admin đặt lại trực tiếp. Hãy nhắn Zalo (kèm số điện thoại đã đăng ký) để được cấp mật khẩu mới, sau đó đăng nhập và dùng ngay.</div><a class="sheet-btn" style="display:block;text-align:center" href="${esc(zl)}" target="_blank" rel="noopener">Nhắn Zalo cho Admin</a>${hot ? `<a class="sheet-btn" style="display:block;text-align:center;margin-top:8px;background:var(--chip);color:var(--ink)" href="tel:${esc(hot)}">Gọi ${esc(CONTACT.hotline)}</a>` : ''}`); }
    if (a === 'forgot') { e.preventDefault(); return openSheet(`<h3>Quên mật khẩu?</h3><div class="sub">Nhập số điện thoại để nhận mã đặt lại mật khẩu.</div><div class="sheet-input">${fx.phoneF.replace('<svg','<svg width="24" height="24"')}<input type="tel" placeholder="Số điện thoại" inputmode="numeric"></div><button class="sheet-btn" data-sheetmsg="Đã gửi mã xác nhận (demo)">Gửi mã xác nhận</button>`); }
    if (a === 'terms' || a === 'privacy') { e.preventDefault(); return policySheet(a); }
    if (a === 'area') return openSheet(`<h3>Chọn khu vực giao hàng</h3>${AREAS.map(x => `<button class="opt ${x === S.area ? 'sel' : ''}" data-setarea="${x}">${ic('mapPin')}${x}${x === S.area ? `<span class="tick">${ic('check')}</span>` : ''}</button>`).join('')}`);
    if (a === 'filter') return openSheet(`<h3>Sắp xếp &amp; lọc</h3>${[['default','Mặc định'],['rate','Đánh giá cao nhất'],['fast','Giao nhanh nhất'],['sale','Đang giảm giá']].map(([k, l]) => `<button class="opt ${S.home.sort === k ? 'sel' : ''}" data-setsort="${k}">${l}${S.home.sort === k ? `<span class="tick">${ic('check')}</span>` : ''}</button>`).join('')}`);
    if (a === 'filter-fav') return openSheet(`<h3>Sắp xếp yêu thích</h3>${[['recent','Mới lưu nhất'],['rate','Đánh giá cao'],['name','Tên A - Z']].map(([k, l]) => `<button class="opt ${S.fav.sort === k ? 'sel' : ''}" data-setfsort="${k}">${l}${S.fav.sort === k ? `<span class="tick">${ic('check')}</span>` : ''}</button>`).join('')}`);
    if (a === 'order-now') return $('#shops-anchor').scrollIntoView({ behavior:'smooth', block:'start' });
    if (a === 'svc-delivery') return openService('delivery');
    if (a === 'svc-errand') return openService('errand');
    if (a === 'spin') return tnSpin();
    if (a === 'hot-all') { e.preventDefault(); openHotPage(); return; }
    if (a === 'see-all') { e.preventDefault(); S.home.sector = 'food'; S.home.cat = 'Tất cả'; S.home.q = ''; S.home.sort = 'default'; if (S.tab === 'home') renderHome(); else go('home'); setTimeout(() => { const an = document.getElementById('shops-anchor'); if (an) an.scrollIntoView({ behavior:'smooth', block:'start' }); }, 80); return; }
    if (a === 'fav-all') { $('#fav-body').scrollIntoView({ behavior:'smooth' }); return; }
    if (a === 'orders-search') { S.orders.search = !S.orders.search; if (!S.orders.search) S.orders.q = ''; renderOrders(); if (S.orders.search) $('#orders-q').focus(); return; }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-setarea]'); if (a) { S.area = a.dataset.setarea; store.set('area', S.area); closeSheet(); renderers[S.tab](); toast('Đã chọn: ' + S.area); }
    const s = e.target.closest('[data-setsort]'); if (s) { S.home.sort = s.dataset.setsort; closeSheet(); $('#home-list').innerHTML = shopListHtml(); }
    const f = e.target.closest('[data-setfsort]'); if (f) { S.fav.sort = f.dataset.setfsort; closeSheet(); renderFavorites(); }
  });

  const POLICY = {
    terms: ['Điều khoản sử dụng', [
      'Lâm Thao Ăn Gì? là nền tảng kết nối khách hàng với các quán ăn và tài xế giao hàng tại Lâm Thao, Phú Thọ.',
      'Giá món do từng quán niêm yết. Phí giao hàng tính theo khoảng cách từ quán đến vị trí bạn chia sẻ và được hiển thị rõ trước khi bạn bấm đặt đơn.',
      'Thanh toán bằng tiền mặt cho tài xế khi nhận hàng, hoặc chuyển khoản qua mã QR khi hệ thống có bật. Đơn chuyển khoản được xác nhận khi Admin nhận được tiền; nhập đúng số tiền và nội dung (mã đơn) để được xác nhận nhanh.',
      'Bạn có thể tự hủy đơn khi chưa có tài xế nhận. Sau đó, vui lòng liên hệ hỗ trợ để được xử lý.',
      'Bạn cung cấp đúng họ tên, số điện thoại, địa chỉ và tự bảo mật mật khẩu của mình. Đơn đặt với thông tin sai hoặc không có người nhận có thể bị từ chối phục vụ lần sau.']],
    privacy: ['Chính sách bảo mật', [
      'Chúng tôi lưu họ tên, số điện thoại, địa chỉ giao hàng, vị trí bạn chia sẻ khi đặt đơn và lịch sử đơn hàng.',
      'Thông tin chỉ dùng để xử lý đơn: quán nhận đơn và tài xế nhận giao sẽ thấy tên, số điện thoại, địa chỉ và vị trí giao hàng của đơn đó.',
      'Vị trí chỉ được lấy khi bạn bấm "Chia sẻ vị trí" lúc đặt đơn.',
      'Dữ liệu được lưu trên hệ thống Google Firebase. Chúng tôi không bán thông tin của bạn cho bên thứ ba.',
      'Muốn xóa tài khoản hoặc dữ liệu, vui lòng liên hệ qua Trung tâm hỗ trợ.']],
  };
  function policySheet(kind) {
    const keys = kind === 'both' ? ['terms', 'privacy'] : [kind];
    openSheet(keys.map(k => `<h3 style="margin-top:${k === keys[0] ? 0 : 18}px">${POLICY[k][0]}</h3><ol style="margin:10px 0 0;padding-left:20px;color:var(--ink-2);line-height:1.55;font-size:14px">${POLICY[k][1].map(x => `<li style="margin-bottom:6px">${x}</li>`).join('')}</ol>`).join('') + `<button class="sheet-btn" onclick="document.getElementById('sheet-backdrop').click()">Đóng</button>`);
  }

  /* ---------------- Thông báo đẩy: hỏi quyền + cài đặt ---------------- */
  function pushSheet() {
    if (!LIVE || !FB || !S.user) return;
    const st = FB.pushState(S.user.uid);
    const body = st === 'unsupported'
      ? `<p class="sub" style="margin-top:10px;line-height:1.5">Trình duyệt này chưa hỗ trợ thông báo. Trên iPhone: mở bằng Safari → nút Chia sẻ → <b>Thêm vào MH chính</b>, rồi mở web từ biểu tượng vừa thêm và bật lại.</p>`
      : st === 'denied'
      ? `<p class="sub" style="margin-top:10px;line-height:1.5">Bạn đang chặn thông báo của trang web này. Hãy vào cài đặt trình duyệt (biểu tượng ổ khóa cạnh địa chỉ web) → <b>Thông báo</b> → <b>Cho phép</b>, rồi tải lại trang.</p>`
      : st === 'granted'
      ? `<div class="row-kv" style="margin-top:12px"><span>Thông báo trên thiết bị này</span><b style="color:var(--green-d)">Đang bật</b></div><p class="sub" style="margin-top:8px;line-height:1.5">Bạn sẽ nhận thông báo ngay cả khi đóng web / tắt màn hình. Nếu đổi điện thoại hoặc lâu không thấy thông báo, bấm Đăng ký lại máy này.</p><button class="sheet-btn" data-enablepush>Đăng ký lại máy này</button><button class="sheet-btn" style="background:var(--chip);color:var(--ink)" data-disablepush>Tắt thông báo trên máy này</button>`
      : `<p class="sub" style="margin-top:10px;line-height:1.5">Nhận thông báo ngay trên điện thoại, kể cả khi đóng web hoặc tắt màn hình: tài xế nhận đơn, quán chuẩn bị xong, đang giao và giao thành công.</p><button class="sheet-btn" data-enablepush>Bật thông báo</button>`;
    openSheet(`<h3>Thông báo đơn hàng</h3>${body}<button class="sheet-btn" style="background:var(--chip);color:var(--ink)" onclick="document.getElementById('sheet-backdrop').click()">${st === 'default' ? 'Để sau' : 'Đóng'}</button>`);
  }
  /* Tự hỏi 1 lần sau khi đăng nhập (nếu chưa từng cho phép/chặn); khách bấm "Để sau" thì 3 ngày sau mới hỏi lại */
  function pushAskLater() {
    if (!FB || !S.user || FB.pushState(S.user.uid) !== 'default') return;
    try { if (Date.now() - Number(localStorage.getItem('pushAsk') || 0) < 3 * 864e5) return; } catch (e) {}
    setTimeout(() => {
      if (!S.user || !FB || FB.pushState(S.user.uid) !== 'default' || !$('#sheet').hidden || shopPageOpen) return;
      try { localStorage.setItem('pushAsk', String(Date.now())); } catch (e) {}
      pushSheet();
    }, 4000);
  }

  /* ---------------- Mỗi lần khách vào web: mời bật Thông báo (KHÔNG xin quyền Vị trí khi vào web; vị trí chỉ hỏi khi khách bấm nút định vị) ----------------
     Chỉ hỏi quyền chưa được cấp / chưa bị chặn. Mỗi lượt truy cập hỏi 1 lần; bấm "Để sau" thì lần vào web sau hỏi lại.
     Hỏi qua nút bấm của khách (trình duyệt tin cậy hơn và Safari bắt buộc) thay vì bật hộp thoại trình duyệt tự động. */
  async function permStates() {
    let notif = 'unsupported';
    if (FB) { const st = FB.pushState(S.user ? S.user.uid : ''); notif = st === 'off' ? 'granted' : st; }   // 'default' | 'granted' | 'denied' | 'unsupported'
    return { notif };
  }
  function permSheet(st) {
    const needNotif = st.notif === 'default';
    const row = (ico, t, sub) => `<div style="display:flex;gap:12px;align-items:flex-start;margin-top:14px"><div style="font-size:26px;line-height:1">${ico}</div><div><b style="font-size:15px">${t}</b><div class="sub" style="margin-top:2px;line-height:1.45">${sub}</div></div></div>`;
    openSheet(`<h3>Bật thông báo đơn hàng</h3>
      ${needNotif ? row('🔔', 'Thông báo', 'Báo ngay khi tài xế nhận đơn, quán chuẩn bị xong và đang giao, kể cả khi bạn đóng web.') : ''}
      <button class="sheet-btn" style="margin-top:18px" data-permallow>Cho phép</button>
      <button class="sheet-btn" style="background:var(--chip);color:var(--ink)" onclick="document.getElementById('sheet-backdrop').click()">Để sau</button>`);
  }
  async function permAllow(btn) {
    btn.disabled = true; btn.textContent = 'Đang xử lý…';
    const before = await permStates(), done = [];
    if (before.notif === 'default') {   // thông báo trước: Safari chỉ cho hỏi ngay trong lúc khách vừa bấm nút
      try {
        if (S.user) await FB.enablePush(S.user.uid); else await Notification.requestPermission();
      } catch (e) {}
    }
    const after = await permStates();
    if (before.notif === 'default' && after.notif === 'granted') done.push('thông báo');
    closeSheet();
    toast(done.length ? 'Đã bật ' + done.join(' và ') : 'Bạn chưa cho phép. Có thể bật lại trong cài đặt trình duyệt.');
  }
  function permAskOnVisit(tries = 0) {
    if (!LIVE || !FB) return;
    try { if (sessionStorage.getItem('permAsk') === '1') return; } catch (e) {}
    setTimeout(async () => {
      try { if (sessionStorage.getItem('permAsk') === '1') return; } catch (e) {}
      if (shopPageOpen || !$('#sheet').hidden) { if (tries < 6) permAskOnVisit(tries + 1); return; }   // đang xem quán / đang mở bảng khác: đợi rồi thử lại
      const st = await permStates();
      if (st.notif !== 'default') return;   // đã cấp hoặc đã bị chặn thì không hỏi nữa
      try { sessionStorage.setItem('permAsk', '1'); } catch (e) {}
      permSheet(st);
    }, tries ? 5000 : 3500);
  }

  /* Vừa đặt đơn xong mà chưa bật thông báo đẩy → mời bật để nhận tin cả khi đóng web / tắt màn hình */
  function pushAskAfterOrder() {
    setTimeout(() => {
      if (!S.user || !FB || FB.pushState(S.user.uid) !== 'default' || !$('#sheet').hidden) return;
      try { if (Date.now() - Number(localStorage.getItem('pushAskOrder') || 0) < 864e5) return; localStorage.setItem('pushAskOrder', String(Date.now())); } catch (e) {}
      pushSheet();
    }, 2500);
  }

  function menuAction(k) {
    if (k === 'pushset') return pushSheet();
    if (k.startsWith('open-')) { location.href = 'quanly.html'; return; }
    if (k === 'logout') {
      return openSheet(`<h3>Đăng xuất?</h3><div class="sub">Bạn có chắc muốn thoát khỏi tài khoản hiện tại?</div>
        <button class="sheet-btn" style="background:var(--red)" data-dologout>Đăng xuất</button><button class="sheet-btn" style="background:var(--chip);color:var(--ink)" onclick="document.getElementById('sheet-backdrop').click()">Hủy</button>`);
    }
    if (k === 'account') return openSheet(`<h3>Thông tin tài khoản</h3><div class="row-kv" style="margin-top:12px"><span>Họ và tên</span><b>${esc(S.user.name)}</b></div><div class="row-kv"><span>Số điện thoại</span><b>${fmtPhone(S.user.phone)}</b></div><div class="row-kv"><span>Hạng thành viên</span><b>${LIVE ? 'Thành viên' : 'Thành viên bạc'}</b></div>`);
    if (k === 'address') return openSheet(LIVE
      ? `<h3>Địa chỉ giao hàng</h3>${S.user.address ? `<div class="row-kv" style="margin-top:12px"><span><b>Địa chỉ gần nhất</b><br><small style="color:var(--ink-2)">${esc(S.user.address)}, ${esc(S.area)}</small></span></div>` : '<p class="sub" style="margin-top:10px">Chưa có địa chỉ nào được lưu.</p>'}<p class="sub" style="margin-top:10px">Địa chỉ được lưu tự động sau mỗi lần đặt đơn, và bạn có thể sửa ngay khi đặt món.</p>`
      : `<h3>Địa chỉ đã lưu</h3><button class="opt">${ic('mapPin')}<span><b>Nhà</b><br><small style="color:var(--ink-2)">${S.area}</small></span></button><button class="sheet-btn" data-sheetmsg="Thêm địa chỉ mới (demo)">+ Thêm địa chỉ mới</button>`);
    if (k === 'payment') return openSheet(LIVE
      ? `<h3>Phương thức thanh toán</h3><button class="opt sel">${ic('check')}Tiền mặt khi nhận hàng</button>${BANK ? `<button class="opt sel">${ic('check')}Chuyển khoản (quét mã QR)</button><p class="sub" style="margin-top:10px">Bạn chọn cách thanh toán ngay trong bước xác nhận đơn hàng. Với chuyển khoản, mã QR hiện ra sau khi đặt đơn.</p>` : `<p class="sub" style="margin-top:10px">Hiện chỉ nhận thanh toán tiền mặt cho tài xế khi giao hàng.</p>`}`
      : `<h3>Phương thức thanh toán</h3>${['Tiền mặt','Thẻ ngân hàng','Ví điện tử'].map((x, i) => `<button class="opt ${i === 0 ? 'sel' : ''}">${ic('check')}${x}</button>`).join('')}`);
    if (k === 'coupons') return openSheet(`<h3>Mã giảm giá của bạn</h3>${(LIVE ? PROMOS.map(p => [esc(p.code), (isShipPromo(p) ? '🚚 ' : '') + esc(p.desc)]) : [['GIAM30K','Giảm 30K cho đơn từ 100K'],['CUOITUAN','Giảm 20K cho đơn từ 80K'],['FREESHIP','Miễn phí giao hàng đơn từ 60K']]).map(([c, d]) => `<div class="row-kv"><span><b>${c}</b><br><small style="color:var(--ink-2)">${d}</small></span><button style="color:var(--green-d);font-weight:700" data-copy="${c}">Sao chép</button></div>`).join('')}<p class="sub" style="margin-top:10px">Voucher được chọn trực tiếp ở bước Xác nhận đơn hàng khi đặt món.</p>`);
    if (k === 'points') return openSheet(`<h3>Điểm tích lũy</h3><div style="font-family:var(--font-h);font-weight:700;font-size:28px;color:var(--green-d);margin-top:10px">${LIVE ? S.points : 820} điểm</div><div class="sub">${LIVE ? 'Tích 1 điểm cho mỗi 1.000đ của đơn đã hoàn thành' : 'Còn 180 điểm để lên hạng Vàng'}</div>`);
    if (k === 'lang') return openSheet(`<h3>Ngôn ngữ</h3><button class="opt sel">Tiếng Việt<span class="tick">${ic('check')}</span></button><button class="opt" data-sheetmsg="English – sắp ra mắt">English</button>`);
    if (k === 'favs') return go('favorites');
    if (k === 'reg-seller' || k === 'reg-driver') {
      const seller = k === 'reg-seller', zl = zaloLink();
      const who = (S.user && (S.user.name || S.user.phone)) ? ` Tên: ${S.user.name || '...'}${S.user.phone ? ' - SĐT: ' + S.user.phone : ''}.` : '';
      const msg = seller
        ? `Chào Admin Lâm Thao Ăn Gì, mình muốn đăng ký BÁN HÀNG trên web.${who} Tên quán: ... Địa chỉ quán: ... Món bán chính: ... Nhờ Admin hướng dẫn giúp mình. Cảm ơn!`
        : `Chào Admin Lâm Thao Ăn Gì, mình muốn đăng ký làm TÀI XẾ giao hàng.${who} Họ tên: ... Số điện thoại: ... Khu vực chạy: ... Loại xe và biển số: ... Nhờ Admin hướng dẫn giúp mình. Cảm ơn!`;
      if (!zl) return openSheet(`<h3>${seller ? 'Đăng ký bán hàng' : 'Đăng ký tài xế'}</h3><p style="margin:8px 0 4px;color:var(--ink-2);line-height:1.5">Vui lòng liên hệ Admin để đăng ký.</p>${contactOpts()}`);
      try { navigator.clipboard.writeText(msg).catch(() => {}); } catch (e) {}
      toast('Đã sao chép lời nhắn. Dán vào Zalo rồi gửi cho Admin nhé!');
      const u = zl + (zl.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(msg);
      window.open(u, '_blank', 'noopener');
      return;
    }
    if (k === 'contact') return openSheet(`<h3>Liên hệ Lâm Thao Ăn Gì</h3>${contactOpts()}`);
    if (k === 'notif' || k === 'settings') return openSheet(`<h3>${k === 'notif' ? 'Cài đặt thông báo' : 'Cài đặt'}</h3>${['Thông báo đơn hàng','Thông báo ưu đãi','Thông báo hệ thống'].map(x => `<div class="row-kv"><span>${x}</span><b style="color:var(--green-d)">Bật</b></div>`).join('')}`);
    if (k === 'policy') return policySheet('both');
    if (k === 'help') return openSheet(`<h3>Trung tâm hỗ trợ</h3><p style="margin:8px 0 4px;color:var(--ink-2);line-height:1.5">Cần giúp đỡ về đơn hàng hoặc tài khoản? Nhắn trực tiếp cho chúng tôi.</p>${contactOpts()}`);
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-dologout]')) { if (LIVE) FB.logout(); S.user = null; store.set('user', null); closeSheet(); toast('Đã đăng xuất'); renderProfile(); }
    const c = e.target.closest('[data-copy]');
    if (c) { navigator.clipboard?.writeText(c.dataset.copy).catch(() => {}); toast('Đã sao chép mã ' + c.dataset.copy); }
  });

  /* ---------------- INIT ---------------- */
  /* ---------------- LIVE: dữ liệu thật từ Firebase ---------------- */
  const fmtWhen = d => {
    const hm = d.toLocaleTimeString('vi-VN', { hour:'2-digit', minute:'2-digit' });
    const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5);
    return days <= 0 ? `Hôm nay, ${hm}` : days === 1 ? `Hôm qua, ${hm}` : `${d.toLocaleDateString('vi-VN', { day:'2-digit', month:'2-digit' })}, ${hm}`;
  };
  const ST_MAP = { pending:'proc', confirmed:'proc', preparing:'proc', ready:'proc', delivering:'ship', done:'done', cancelled:'done' };
  const ST_LABEL = { pending:'Chờ tài xế nhận đơn', confirmed:'Quán đã nhận đơn', preparing:'Đang chuẩn bị', ready:'Chờ tài xế', delivering:'Đang giao', done:'Hoàn thành', cancelled:'Đã hủy' };
  const ST_NOTE = {
    pending:['Đã gửi đơn hàng', 'đang chờ tài xế nhận đơn của bạn.'], confirmed:['Quán đã xác nhận đơn', 'đã xác nhận đơn hàng của bạn.'],
    preparing:['Quán đang chuẩn bị món', 'đang chuẩn bị món cho bạn.'], ready:['Món đã sẵn sàng', 'đã làm xong, đang chờ tài xế đến lấy.'],
    delivering:['Tài xế đang giao hàng', 'Đơn hàng của bạn đang trên đường đến.'], done:['Đơn hàng đã giao thành công', 'Cảm ơn bạn đã đặt món!'], cancelled:['Đơn hàng đã bị hủy', 'đơn hàng đã bị hủy.'],
  };
  let RAW = [], ordersUnsub = null;

  /* Giờ mở/đóng tự động (giờ Việt Nam). Giữ đồng bộ với hours.js và firestore.rules */
  const shopOpenNow = d => {
    if (d.open === false) return false;
    if (!d.autoHours || !Number.isInteger(d.openMin) || !Number.isInteger(d.closeMin)) return true;
    const n = Math.floor(((Date.now() + 7 * 3600000) % 86400000) / 60000), o = d.openMin, c = d.closeMin;
    return o === c ? true : o < c ? (n >= o && n < c) : (n >= o || n < c);
  };
  const closedNote = s => { const d = s._d || {}; return d.open !== false && d.autoHours && d.openAt ? 'Đóng cửa · mở lại ' + d.openAt : 'Đóng cửa'; };
  const hoursNote = s => { const d = s._d || {}; return d.autoHours && d.openAt && d.closeAt ? `<div class="sp-hours">⏰ Giờ mở cửa: ${d.openAt} – ${d.closeAt}</div>` : ''; };
  function mapShop(d) {
    const free = +d.freeShipMin || 0, cat = d.cat || '';
    const cr = d.createdAt && d.createdAt.toDate ? d.createdAt.toDate().getTime() : (+d._cr || 0), sold = +d.sold || 0;   // sold: số đơn đã giao, Admin cập nhật tự động
    return {
      id:d.id, _d:d, sector:(['fresh', 'fashion', 'service'].includes(d.sector) ? d.sector : 'food'), name:esc(d.name), cat:esc(cat), homeCat:esc(cat), img:esc(d.img || 'hero.svg'), rate:+d.rate || 0, rc:esc(d.rc || ''),
      eta:esc(d.eta || '15 - 30 phút'), ship:free ? Math.round(free / 1000) + 'K' : '', shipFee:d.shipFee ?? 15000, freeShipMin:free, freeShipAll:!!d.freeShipAll, sale:+d.sale || 0, hotHome:d.hotHome === true, order:(d.order == null || isNaN(+d.order)) ? 9999 : +d.order, featured:!!d.featured, sold, hotFlag:d.hot === true ? 1 : 0, hot:d.hot === true || sold >= 10, created:cr, isNew:d.isNew === true || (cr > 0 && Date.now() - cr < 30 * 864e5),
      group:((d.group && d.group.length) ? d.group : [cat.split('•')[0].trim()]).map(esc), desc:esc(d.desc || ''),
      menu:(d.menu || []).map(m => [esc(m.name), +m.price || 0, m.available !== false, esc(m.cat || ''), esc(m.img || ''), esc(m.desc || ''), esc(m.sizes || ''), esc(m.colors || ''), esc(m.mat || '')]), lat:d.lat ?? null, lng:d.lng ?? null, get open() { return shopOpenNow(d); }, phone:esc(d.phone || ''), address:esc(d.address || ''),
    };
  }
  function mapOrder(o) {
    const t = o.createdAt && o.createdAt.toDate ? o.createdAt.toDate() : new Date();
    if (!SHOPS.some(s => s.id === o.shopId)) GHOST[o.shopId] = { id:o.shopId, name:esc(o.shopName), cat:'', img:o.type ? 'n-driver.jpg' : 'hero.svg', group:[o.type === 'errand' ? 'Mua hộ' : o.type === 'delivery' ? 'Giao hàng' : 'Quán'], menu:[] };
    return { id:o.id, code:esc(o.code), shop:o.shopId, st:ST_MAP[o.status] || 'proc', status:o.status, label:ST_LABEL[o.status], items:(o.items || []).map(i => `${i.qty} x ${esc(i.name)}`),
      total:o.total || 0, shipFee:o.shipFee || 0, address:esc(o.address), when:fmtWhen(t), t:t.getTime(), shipperName:esc(o.shipperName || ''), shipperPhone:esc(o.shipperPhone || ''), raw:o };
  }
  function rebuildNotices() {
    const read = new Set(store.get('readn', []));
    NOTICES = [
      ...ORDERS.slice(0, 20).map(o => ({ id:o.id + ':' + o.status, type:'order', title:ST_NOTE[o.status][0], time:o.when, img:shopBy(o.shop).img,
        body:o.status === 'delivering' && o.shipperName ? `Tài xế <b>${o.shipperName}</b> đã nhận đơn #${o.code} và đang giao tới bạn.${o.shipperPhone ? ' SĐT: ' + o.shipperPhone : ''}` : o.status === 'delivering' || o.status === 'done' ? `Đơn #${o.code}: ${ST_NOTE[o.status][1]}` : `<b>${shopBy(o.shop).name}</b> ${ST_NOTE[o.status][1]}` })),
      ...PROMOS.map(p => ({ id:'p:' + p.id, type:'promo', title:'Ưu đãi: ' + esc(p.code), body:esc(p.desc), time:'', svg:'giftSm' })),
    ];
    S.notices = NOTICES.map(n => ({ id:n.id, unread:!read.has(n.id) }));
    if (S.tab === 'notifications') renderNotifications();
    renderNav();
  }
  function rebuildOrders() {
    ORDERS = RAW.map(mapOrder).sort((a, b) => b.t - a.t);
    S.points = Math.floor(ORDERS.filter(o => o.status === 'done').reduce((a, o) => a + o.total, 0) / 1000);
    syncRatings();
    rebuildNotices();
    if (S.tab === 'orders') { if (S.orders.search && document.activeElement && document.activeElement.id === 'orders-q') $('#orders-list').innerHTML = ordersListHtml(); else renderOrders(); }
    if (S.tab === 'profile') renderProfile();
  }
  /* Lưu danh sách quán lần trước trong máy khách: vào web là hiện quán ngay, dữ liệu mới từ Firebase về sau sẽ tự cập nhật đè lên (cũng giúp web vẫn hiện quán khi Firestore tạm hết hạn mức) */
  let CACHED = [];
  const sortShops = l => l.filter(x => x.walletLock !== true).map(mapShop).sort((a, b) => (b.open !== false) - (a.open !== false) || a.order - b.order || a.name.localeCompare(b.name, 'vi'));
  const saveShopsCache = l => { try { store.set('shopsCache', l.map(d => { const c = { ...d }; if (c.createdAt && c.createdAt.toDate) c._cr = c.createdAt.toDate().getTime(); delete c.createdAt; return c; })); } catch (e) {} };
  function prepareLive() {
    try { const c = store.get('shopsCache', []); if (Array.isArray(c) && c.length) { CACHED = c; } } catch (e) {}
    SHOPS = CACHED.length ? (() => { try { return sortShops(CACHED); } catch (e) { CACHED = []; return []; } })() : []; ORDERS = []; NOTICES = []; CONTACT = { hotline:'', email:'', zalo:'' };   // bản thật: chỉ hiện liên hệ do Admin cài đặt
    S.user = null; S.users = []; S.notices = []; S.favs = store.get('favs', []);
    $('#app').classList.add('live');
  }
  function connectLive() {
    fbReady.then(m => {
      FB = m;
      let RAWSHOPS = CACHED, openSig = SHOPS.map(x => x.open ? 1 : 0).join('');
      const applyShops = () => {
        SHOPS = sortShops(RAWSHOPS);
        openSig = SHOPS.map(x => x.open ? 1 : 0).join('');
        if (S.tab === 'home' && $('#banner') && S.home.sector === 'food') $('#banner').innerHTML = bannerInner();
        if (shopPageOpen) { if (SHOPS.some(x => x.id === SP.id)) renderShopPage(); }
        if (hotPageOpen) renderHotPage();
        if (S.tab === 'home' && $('#home-list')) $('#home-list').innerHTML = shopListHtml();
        if (S.tab === 'home' && $('#tn-extra')) $('#tn-extra').innerHTML = tnExtra();
        else if (S.tab === 'favorites' && $('#fav-body')) { $('#fav-body').innerHTML = favBody(); bindFavSort(); }
        else if (S.tab === 'orders') rebuildOrders();
        else if (S.tab === 'profile' && $('#profile-hot')) { $('#profile-hot').innerHTML = hotSectionHtml('hot-all'); }
      };
      FB.watchShops((l, err) => {
        if (err) return toast('Không tải được danh sách quán');
        shopsLoaded = true; RAWSHOPS = l; saveShopsCache(l); applyShops(); restoreCart(); openDeepLink();
      });
      /* Quán tự đóng/mở theo giờ: mỗi 30 giây kiểm tra, có quán đổi trạng thái thì vẽ lại danh sách */
      setInterval(() => { if (SHOPS.length && SHOPS.map(x => x.open ? 1 : 0).join('') !== openSig) applyShops(); }, 30000);
      FB.watchPromos(l => { PROMOS = l.filter(p => p.active !== false); rebuildNotices(); if (S.tab === 'profile') renderProfile(); });
      FB.watchSettings(c => { if (applyXmas(c.xmasOn === true)) renderHome();   /* Admin vừa bật / tắt giao diện Noel → vẽ lại trang chủ ngay, khách không cần tải lại */
        { const m = c.maintenanceOn === true; const msg = String(c.maintenanceMsg || '').trim().slice(0, 300); if (m !== MAINT.on || msg !== MAINT.msg) { MAINT.on = m; MAINT.msg = msg; renderMaintBar(); const sh = $('#sheet'); if (sh && !sh.hidden && sh.querySelector('.co')) checkoutSheet(); } }
        ['base', 'baseKm', 'perKm', 'road'].forEach(k => { const v = Number(c['ship' + k[0].toUpperCase() + k.slice(1)]); if (v > 0) SHIPCFG[k] = v; });
        [['w2', 'shipW2'], ['w3', 'shipW3'], ['errand', 'errandFee']].forEach(([k, f]) => { if (c[f] != null && c[f] !== '' && Number(c[f]) >= 0) SVCCFG[k] = Number(c[f]); }); CONTACT = { ...CONTACT, ...Object.fromEntries(Object.entries(c).filter(([, v]) => v)) };
        const bin = String(c.bankBin || '').replace(/\D/g, ''), acc = String(c.bankAccount || '').replace(/\s/g, '');
        { const wf = Math.round(Number(c.weatherFee)); WEATHER.on = c.weatherOn === true && wf > 0; WEATHER.fee = wf > 0 ? Math.min(wf, 100000) : 0; WEATHER.label = String(c.weatherLabel || '').trim().slice(0, 40) || 'Phụ phí thời tiết xấu'; }
        BANK = c.bankEnabled === true && bin && acc ? { bin, acc, holder:String(c.bankHolder || ''), name:String(c.bankName || '') } : null;   // chưa bật / chưa nhập đủ thì khách chỉ thấy tiền mặt
        if (!BANK) { CART.pay = 'cash'; SV.pay = 'cash'; } });
      permAskOnVisit();
      FB.onForegroundPush(p => { if (Date.now() - lastInApp < 20000) return; toast((p.title ? p.title + ' – ' : '') + (p.body || '')); });
      FB.onAuth((u, p) => {
        if (ordersUnsub) { ordersUnsub(); ordersUnsub = null; }
        RAW = []; PREV_ST = null;
        if (u && p) {
          S.user = { uid:u.uid, name:p.name, phone:p.phone, role:p.role, address:p.address || '' };
          PREV_ST = null; ordersUnsub = FB.watchMyOrders(u.uid, l => { watchStatusChanges(l); RAW = l; rebuildOrders(); });
          FB.syncPush(u.uid); FB.autoResyncPush && FB.autoResyncPush(u.uid);
        } else { S.user = null; if (FB.autoResyncPush) FB.autoResyncPush(null); }
        rebuildOrders();
        if (S.tab === 'profile') renderProfile();
        if (u && p && AUTH_RESUME && S.tab === 'auth') afterAuth();   // đã đăng nhập sẵn (hồ sơ tải chậm hơn lúc bấm đặt món)
      });
    }).catch(() => toast('Không kết nối được máy chủ dữ liệu'));
  }

  /* Tải sẵn lớp dữ liệu Firebase ngay từ đầu (song song với việc vẽ trang) thay vì đợi vẽ xong mới tải */
  const fbReady = import('./fb.js?v=20261218b'); fbReady.catch(() => {});
  function boot() {
    const first = tabOfHash(location.hash.slice(1));
    go(renderers[first] ? first : 'home', false);
    history.replaceState(null, '', '#' + (S.tab === 'auth' ? S.authTab === 'register' ? 'register' : 'login' : S.tab));
    startSlider();
  }
  /* ---- Quán hot: chấm tròn, vuốt, tạm dừng khi chạm; Trang quán: tìm món, chia sẻ, thanh tiêu đề ---- */
  document.addEventListener('click', e => {
    const g = e.target.closest && e.target.closest('[data-hotgo]');
    if (g) { HOT.pause = Date.now() + 6000; hotShow(+g.dataset.hotgo); }
  });
  let hotX = null;
  document.addEventListener('touchstart', e => { if (e.target.closest && e.target.closest('.hot-rot')) { hotX = e.touches[0].clientX; HOT.pause = Date.now() + 6000; } else hotX = null; }, { passive:true });
  document.addEventListener('touchend', e => {
    if (hotX == null) return; const dx = e.changedTouches[0].clientX - hotX; hotX = null;
    if (Math.abs(dx) > 40) hotShow(HOT.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive:true });
  const shopUrl = s => { const sl = slugOf(s._d && s._d.name), dup = !sl || SHOPS.some(x => x.id !== s.id && slugOf(x._d && x._d.name) === sl); return location.origin + location.pathname.replace(/[^/]*$/, '') + '?quan=' + encodeURIComponent(dup ? s.id : sl); };
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('[data-spshare],[data-spgroup],[data-spsearch]'); if (!t) return;
    const s = SHOPS.find(x => x.id === SP.id); if (!s) return;
    if (t.hasAttribute('data-spsearch')) {
      SP.sq = !SP.sq; const box = $('#shop-page .sp2-search'), qi = $('#sp-q');
      if (box) box.hidden = !SP.sq;
      if (SP.sq) { if (qi) qi.focus(); } else if (SP.q) { SP.q = ''; if (qi) qi.value = ''; const gr = $('#sp-groups'); if (gr) gr.innerHTML = spGroupsHtml(s); }
      return;
    }
    const name = (s._d && s._d.name) || 'quán này', url = shopUrl(s), grp = t.hasAttribute('data-spgroup');
    const text = grp ? `Cùng đặt món nhóm tại ${name} nhé! Vào chọn món chung với mình:` : `Quán ${name} – đặt món online, giao tận nơi tại Lâm Thao:`;
    if (navigator.share) { navigator.share({ title:name, text, url }).catch(() => {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(text + ' ' + url) : Promise.reject()).then(() => toast('Đã sao chép link quán, gửi cho bạn bè nhé'), () => { try { prompt('Sao chép link dưới đây:', url); } catch (er) { /* bỏ qua */ } });
  });
  (() => { const pg = $('#shop-page'); if (pg) pg.addEventListener('scroll', () => pg.classList.toggle('scrolled', pg.scrollTop > 170), { passive:true }); })();
  function boot() {
    const first = tabOfHash(location.hash.slice(1));
    go(renderers[first] ? first : 'home', false);
    history.replaceState(null, '', '#' + (S.tab === 'auth' ? S.authTab === 'register' ? 'register' : 'login' : S.tab));
    startSlider();
  }
  import('./firebase-config.js?v=20261023a')
    .then(m => { LIVE = !!m.firebaseConfig.apiKey && !/^(DAN_|YOUR_)/.test(m.firebaseConfig.apiKey); })
    .catch(() => {})
    .then(() => { if (LIVE) prepareLive(); boot(); if (LIVE) connectLive(); });
})();
