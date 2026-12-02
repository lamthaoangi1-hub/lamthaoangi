/* Đội trưởng shipper: tạo đơn "Gọi ship" (book ship) cho yêu cầu của quán, gắn vị trí khách.
   Dùng trong trang Shipper cho tài khoản shipper được Admin tick "Đội trưởng" (users/{uid}.leader = true). */
import { fb, track, $, esc, money, fmtTime, toast, beep, mapLink } from './panel.js?v=20261202a';

export function shipBook(root, me, redraw, isActive) {
  let shipCalls = [], sf = null, savedLoc = {}, settings = {}, first = true;
  const idle = () => !document.activeElement?.closest?.('input,textarea,select');
  track(fb.watchSettings(s => { settings = s; if (isActive() && idle()) redraw(); }));
  track(fb.watchNewShipCalls((l, e) => {
    l = l.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    if (!first && l.some(c => !shipCalls.some(x => x.id === c.id))) { beep(); toast('Có yêu cầu Gọi ship mới từ quán!'); }
    first = false; shipCalls = l;
    shipCalls.forEach(c => { const k = fb.shipPhoneKey(c.customerPhone); if (k in savedLoc) return; savedLoc[k] = null; fb.getShipCustomer(c.customerPhone).then(d => { if (!d) return; savedLoc[k] = d; if (sf && sf.id === c.id && !sf.link.trim()) { sfInit(c); if (isActive()) redraw(); return; } if (isActive() && idle()) redraw(); }).catch(er => { console.warn('Không đọc được vị trí khách đã lưu', er); delete savedLoc[k]; }); });
    if (sf && !shipCalls.some(c => c.id === sf.id)) sf = null;
    if (idle()) redraw();
  }));
  const digitsOnly = v => String(v || '').replace(/\D/g, '');
  const zaloPhone = v => digitsOnly(v).replace(/^0/, '84');
  const parseMaps = v => { v = String(v || '').trim(); for (const r of [/@(-?\d+\.\d+),(-?\d+\.\d+)/, /[?&](?:q|ll|query|destination|center)=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/i, /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /^(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)$/]) { const m = v.match(r); if (m && +m[1] >= 8 && +m[1] <= 24 && +m[2] >= 102 && +m[2] <= 110) return { lat:+m[1], lng:+m[2] }; } return null; };   // chỉ nhận toạ độ trong Việt Nam
  const haverKm = (a, b) => { const R = 6371, rad = x => x * Math.PI / 180, dLa = rad(b.lat - a.lat), dLo = rad(b.lng - a.lng), h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  /* Phí Gọi ship = CÙNG phí web đang áp dụng: Admin → Liên hệ (shipBase / shipBaseKm / shipPerKm / shipRoad) + phụ phí đêm 22h–5h (+5.000đ) + phụ phí thời tiết xấu nếu Admin đang bật */
  const shipCfg = () => { const n = (k, d) => { const v = Number(settings[k]); return v > 0 ? v : d; }; return { base:n('shipBase', 15000), baseKm:n('shipBaseKm', 3.5), perKm:n('shipPerKm', 3000), road:Math.min(2, Math.max(1, n('shipRoad', 1.3))) }; };
  const shipKm = (c, p) => Math.round(haverKm({ lat:c.shopLat, lng:c.shopLng }, p) * shipCfg().road * 10) / 10;
  const shipQuote = (c, p) => {
    const g = shipCfg(), km = shipKm(c, p), extra = Math.max(0, Math.ceil(Math.round((km - g.baseKm) * 10) / 10)), h = new Date(Date.now() + 7 * 36e5).getUTCHours();
    const night = (h >= 22 || h < 5) ? 5000 : 0, wf = Math.round(Number(settings.weatherFee)), wx = settings.weatherOn === true && wf > 0 ? Math.min(wf, 100000) : 0, dist = g.base + extra * g.perKm;
    return { km, extra, dist, night, wx, fee:dist + night + wx, cfg:g };
  };
  const sfFeeHint = c => { if (!sf.pt) return ''; const q = shipQuote(c, sf.pt), k = v => String(v).replace('.', ','); return `Phí theo app: ${money(q.cfg.base)} cho ${k(q.cfg.baseKm)} km đầu${q.extra ? ' + ' + q.extra + ' km × ' + money(q.cfg.perKm) : ''}${q.night ? ' + phụ phí đêm ' + money(q.night) : ''}${q.wx ? ' + thời tiết xấu ' + money(q.wx) : ''} = <b>${money(q.fee)}</b>`; };
  const sfPtHtml = c => !sf.pt ? (sf.link.trim() ? '⚠ Chưa đọc được vị trí từ link này (link chỉ có địa chỉ chữ thì không dùng được — xin khách gửi lại ghim vị trí)' : 'Dán link Google Maps khách gửi qua Zalo (hoặc toạ độ 10.77,106.69)') : `✅ Vị trí khách: <a href="${mapLink(sf.pt.lat, sf.pt.lng)}" target="_blank" rel="noopener">${sf.pt.lat}, ${sf.pt.lng}</a> · cách quán ~<b>${shipKm(c, sf.pt)} km</b>`;
  const shipForm = () => {
    const c = shipCalls.find(x => x.id === sf.id); if (!c) return '';
    return `<div class="card" id="sf-form" style="border:2px solid var(--g)"><h3>Tạo đơn cho shipper · ${esc(c.shopName)}</h3>
      <label class="f">Link Google Maps của khách<input type="text" id="sf-link" value="${esc(sf.link)}" placeholder="https://maps.app.goo.gl/… hoặc 10.77,106.69"></label>
      <div class="muted" id="sf-pt" style="margin:4px 0 6px">${sfPtHtml(c)}</div>
      <div class="grid"><label class="f">SĐT khách<input type="tel" id="sf-phone" value="${esc(sf.phone)}"></label><label class="f">Thu hộ (đ)<input type="number" id="sf-cod" min="0" value="${esc(sf.cod)}"></label></div>
      <div class="grid"><label class="f">Phí ship (đ)<input type="number" id="sf-fee" min="0" max="300000" value="${esc(sf.fee)}"></label>
      <label class="f">Ai trả phí ship<select id="sf-payer"><option value="sender" ${sf.payer === 'sender' ? 'selected' : ''}>Quán trả</option><option value="receiver" ${sf.payer === 'receiver' ? 'selected' : ''}>Khách trả</option></select></label></div>
      <div class="muted" id="sf-fee-hint" style="margin:2px 0 6px">${sfFeeHint(c)}</div>
      <label class="f">Ghi chú / địa chỉ chữ (nếu có)<input type="text" id="sf-note" maxlength="250" value="${esc(sf.note)}"></label>
      <div class="row" style="margin-top:10px"><button class="btn" data-sfmake ${sf.busy ? 'disabled' : ''}>${sf.busy ? 'Đang tạo…' : '🛵 Tạo đơn & báo shipper'}</button><button class="btn o" data-sfclose>Đóng</button></div></div>`;
  };
  function shipView() {
    const rows = shipCalls.map(c => `<div class="card"${sf && sf.id === c.id ? ' style="border-color:var(--g)"' : ''}><div class="row sb"><b>${esc(c.shopName)}</b><span class="muted">${fmtTime(c.createdAtMs)}</span></div>
      <div>Khách: <b>${esc(c.customerPhone)}</b>${c.cod ? ' · Thu hộ <b>' + money(c.cod) + '</b>' : ''}</div>${shipSavedHtml(c)}${c.note ? `<div class="muted">${esc(c.note)}</div>` : ''}
      <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><a class="btn sm o" href="https://zalo.me/${zaloPhone(c.customerPhone)}" target="_blank" rel="noopener">${savedLoc[fb.shipPhoneKey(c.customerPhone)] ? '💬 Xin lại vị trí' : '💬 Xin vị trí qua Zalo'}</a><a class="btn sm o" href="${mapLink(c.shopLat, c.shopLng)}" target="_blank" rel="noopener">📍 Vị trí quán</a>${savedLoc[fb.shipPhoneKey(c.customerPhone)] ? `<button class="btn sm" data-sfquick="${esc(c.id)}">🚀 Gửi đơn ngay</button><button class="btn sm o" data-sfopen="${esc(c.id)}">Sửa</button>` : `<button class="btn sm" data-sfopen="${esc(c.id)}">Tạo đơn (đã có link)</button>`}<button class="btn sm" style="background:#2b8a3e" data-sfdone="${esc(c.id)}" title="Đã xử lý xong yêu cầu này, không cần link vị trí khách">✅ Hoàn thành</button><button class="btn sm r" data-sfdel="${esc(c.id)}">Bỏ</button></div></div>`).join('') || '<div class="empty">Chưa có yêu cầu gọi ship nào.</div>';
    return `<div class="row sb" style="margin-bottom:10px"><b>${shipCalls.length} yêu cầu chờ xử lý</b></div>${rows}${sf ? shipForm() : ''}`;
  }
  const sfInit = c => {
    sf = { id:c.id, link:'', pt:null, phone:c.customerPhone || '', cod:String(c.cod || ''), fee:'', payer:'sender', note:'', feeTouched:false, busy:false };
    const sv = savedLoc[fb.shipPhoneKey(c.customerPhone)];   // khách cũ: điền sẵn vị trí đã lưu + phí theo app
    if (sv && sv.lat != null) { sf.pt = { lat:sv.lat, lng:sv.lng }; sf.link = sv.link || mapLink(sv.lat, sv.lng); sf.fee = String(shipQuote(c, sf.pt).fee); }
    return sf;
  };
  const shipSavedHtml = c => {
    const sv = savedLoc[fb.shipPhoneKey(c.customerPhone)];
    if (!sv || sv.lat == null) return '<div style="color:var(--o,#e8590c);font-weight:600">🆕 Khách mới: nhắn Zalo xin vị trí, nhận link Google Maps rồi bấm Tạo đơn</div>';
    const q = shipQuote(c, { lat:sv.lat, lng:sv.lng });
    return `<div style="color:var(--g);font-weight:600">✅ Khách cũ · đã có vị trí (<a href="${mapLink(sv.lat, sv.lng)}" target="_blank" rel="noopener">xem bản đồ</a>) · ~${q.km} km · phí ${money(q.fee)}</div>`;
  };
  async function sfReadLink(resolve) {
    if (!sf) return; const v = sf.link.trim(), c = shipCalls.find(x => x.id === sf.id); if (!c) return;
    let p = parseMaps(v), el = $('#sf-pt');
    if (!p && resolve && /^https?:\/\//i.test(v)) { if (el) el.textContent = 'Đang đọc link…'; p = await fb.resolveMapLink(v); }
    if (!sf || sf.link.trim() !== v) return;   // đã sửa tiếp trong lúc chờ
    sf.pt = p; el = $('#sf-pt'); if (el) el.innerHTML = sfPtHtml(c);
    if (p && !sf.feeTouched) { sf.fee = String(shipQuote(c, p).fee); const fe = $('#sf-fee'); if (fe) fe.value = sf.fee; }
    const fh = $('#sf-fee-hint'); if (fh) fh.innerHTML = sfFeeHint(c);
  }
  async function sfMake() {
    if (!sf || sf.busy) return; const c = shipCalls.find(x => x.id === sf.id); if (!c) return;
    const phone = digitsOnly(sf.phone), fee = Math.round(+sf.fee || 0), cod = Math.max(0, Math.round(+sf.cod || 0));
    if (!sf.pt) return toast('Chưa có vị trí khách. Hãy dán link Google Maps');
    if (phone.length < 9) return toast('Số điện thoại khách chưa đúng');
    if (fee < 0 || fee > 300000) return toast('Phí ship phải từ 0 đến 300.000đ');
    const pt = { lat:sf.pt.lat, lng:sf.pt.lng };   // bản sao: sf có thể bị đặt null khi listener chạy giữa các await
    const q = shipQuote(c, pt), km = q.km, note = sf.note.trim();
    const o = { code:'LT' + Date.now().toString().slice(-6), uid:fb.currentUser().uid, customerName:c.shopName || 'Quán', customerPhone:c.shopPhone || '', type:'delivery', shopId:'svc-delivery', shopName:c.shopName || 'Quán', shopPhone:c.shopPhone || '', shopAddress:c.shopAddress || '',
      shopLat:c.shopLat, shopLng:c.shopLng, address:(note || ('Khách ' + phone + ' (xem vị trí trên bản đồ)')).slice(0, 300), note:('Gọi ship từ quán' + ([note, c.note].filter(Boolean).length ? ': ' + [note, c.note].filter(Boolean).join(' · ') : '')).slice(0, 300), lat:sf.pt.lat, lng:sf.pt.lng, locAcc:null,
      receiverName:'Khách', receiverPhone:phone, goods:'Đơn của quán', weight:'', codAmount:cod, feePayer:sf.payer, items:[{ name:'Giao hàng của quán (ngoài app)', price:0, qty:1 }],
      subtotal:0, discount:0, promoCode:'', shipFee:fee, ...(fee === q.fee ? { ...(q.night ? { nightFee:q.night } : {}), ...(q.wx ? { weatherFee:q.wx } : {}) } : {}), distanceKm:km, total:fee, payment:'cash', status:'pending', shipCallId:c.id };
    sf.busy = true; redraw();
    try {
      const ref = await fb.placeOrder(o); fb.notifyNewOrder(ref.id, o);
      // Lưu vị trí khách NGAY (dùng bản sao tọa độ): patchShipCall bên dưới làm yêu cầu rời danh sách "new" → listener đặt sf = null → đọc sf.pt sau đó sẽ lỗi "reading 'pt'"
      try { const sv = { lat:pt.lat, lng:pt.lng, link:mapLink(pt.lat, pt.lng), lastShop:c.shopName || '' }; await fb.saveShipCustomer(phone, sv); savedLoc[fb.shipPhoneKey(phone)] = sv; } catch (e) { console.warn('Chưa lưu được vị trí khách', e); setTimeout(() => toast('Đơn đã tạo nhưng CHƯA lưu được vị trí khách (kiểm tra đã dán firestore.rules mới chưa): ' + fb.errMsg(e)), 2500); }   // lần sau cùng SĐT: có sẵn vị trí
      await fb.patchShipCall(c.id, { status:'ordered', orderId:ref.id, orderCode:o.code });
      toast('Đã tạo đơn ' + o.code + ' và báo shipper'); sf = null;
    } catch (er) { toast(fb.errMsg(er)); if (sf) sf.busy = false; }
    redraw();
  }
  root.addEventListener('input', e => {
    if (!sf || !e.target.id || !e.target.id.startsWith('sf-')) return;
    const k = { 'sf-link':'link', 'sf-phone':'phone', 'sf-cod':'cod', 'sf-fee':'fee', 'sf-payer':'payer', 'sf-note':'note' }[e.target.id]; if (!k) return;
    sf[k] = e.target.value; if (k === 'fee') sf.feeTouched = true; if (k === 'link') sfReadLink(false);
  });
  root.addEventListener('change', e => { if (sf && e.target.id === 'sf-link') sfReadLink(true); if (sf && e.target.id === 'sf-payer') sf.payer = e.target.value; });
  root.addEventListener('click', async e => {
    const o = e.target.closest('[data-sfopen]');
    if (o) { const c = shipCalls.find(x => x.id === o.dataset.sfopen); if (!c) return; sfInit(c);
      redraw(); setTimeout(() => { const f = $('#sf-form'); if (f) f.scrollIntoView({ behavior:'smooth', block:'start' }); }, 50); return; }
    const qk = e.target.closest('[data-sfquick]');
    if (qk) { const c = shipCalls.find(x => x.id === qk.dataset.sfquick); if (!c || (sf && sf.busy)) return; sfInit(c); await sfMake(); return; }   // khách cũ: 1 chạm là tạo đơn + báo shipper
    if (e.target.closest('[data-sfclose]')) { sf = null; redraw(); return; }
    if (e.target.closest('[data-sfmake]')) { await sfMake(); return; }
    const dn = e.target.closest('[data-sfdone]');
    if (dn) {   // hoàn thành yêu cầu gọi ship NGAY, kể cả khi chưa có link vị trí khách (đã tự gọi shipper / quán tự giao...)
      if (!confirm('Đánh dấu HOÀN THÀNH yêu cầu gọi ship này?\n(Không tạo đơn cho shipper, yêu cầu sẽ rời danh sách chờ.)')) return;
      try { await fb.patchShipCall(dn.dataset.sfdone, { status:'done', doneAt:Date.now() }); if (sf && sf.id === dn.dataset.sfdone) sf = null; toast('Đã hoàn thành yêu cầu gọi ship'); } catch (er) { toast(fb.errMsg(er)); }
      return;
    }
    const d = e.target.closest('[data-sfdel]');
    if (d) { if (!confirm('Bỏ yêu cầu gọi ship này?')) return; try { await fb.patchShipCall(d.dataset.sfdel, { status:'cancelled' }); toast('Đã bỏ yêu cầu'); } catch (er) { toast(fb.errMsg(er)); } }
  });
  return { count: () => shipCalls.length, view: shipView };
}
