/* Gọi ship (book ship) cho MỌI shipper.
   Quán gửi yêu cầu → yêu cầu HIỆN NGAY ở tab "Chờ nhận" của tất cả shipper (không qua Admin, không cần vị trí khách).
   Shipper bấm "Nhận đơn" (ai bấm trước được) → tự nhắn Zalo / gọi khách xin vị trí → dán link Google Maps rồi "Tạo đơn" (tính phí, thống kê, ví như đơn thường)
   hoặc bấm "Hoàn thành" thẳng nếu không cần tạo đơn. Có thể "Trả lại" để shipper khác nhận. */
import { fb, track, $, esc, money, fmtTime, toast, beep, mapLink } from './panel.js?v=20261204a';

/* h = { distHtml(o), navBtn(lat, lng, addr, label), callBtn(phone), goMine() } do shipper.js truyền vào để dùng chung giao diện thẻ đơn */
export function shipBook(root, me, redraw, h) {
  let openCalls = [], myCalls = [], sf = null, savedLoc = {}, settings = {}, first = true, claiming = {};
  const idle = () => !document.activeElement?.closest?.('input,textarea,select');
  track(fb.watchSettings(s => { settings = s; if (idle()) redraw(); }));
  track(fb.watchNewShipCalls((l, e) => {
    if (e) { console.warn('Không đọc được yêu cầu Gọi ship', e); return; }
    l = l.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    if (!first && l.some(c => !openCalls.some(x => x.id === c.id))) { beep(); toast('Có yêu cầu Gọi ship mới từ quán!'); }
    first = false; openCalls = l; if (idle()) redraw();
  }));
  track(fb.watchMyShipCalls(me.uid, (l, e) => {
    if (e) { console.warn('Không đọc được yêu cầu Gọi ship đã nhận', e); return; }
    myCalls = l.sort((a, b) => (b.claimedAt || b.createdAtMs || 0) - (a.claimedAt || a.createdAtMs || 0));
    myCalls.forEach(c => { const k = fb.shipPhoneKey(c.customerPhone); if (k in savedLoc) return; savedLoc[k] = null; fb.getShipCustomer(c.customerPhone).then(d => { if (!d) return; savedLoc[k] = d; if (idle()) redraw(); }).catch(er => { console.warn('Không đọc được vị trí khách đã lưu', er); }); });
    if (sf && !myCalls.some(c => c.id === sf.id)) sf = null;
    if (idle()) redraw();
  }));
  const digitsOnly = v => String(v || '').replace(/\D/g, '');
  const zaloPhone = v => digitsOnly(v).replace(/^0/, '84');
  const parseMaps = v => { v = String(v || '').trim(); for (const r of [/@(-?\d+\.\d+),(-?\d+\.\d+)/, /[?&](?:q|ll|query|destination|center)=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/i, /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /^(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)$/]) { const m = v.match(r); if (m && +m[1] >= 8 && +m[1] <= 24 && +m[2] >= 102 && +m[2] <= 110) return { lat:+m[1], lng:+m[2] }; } return null; };   // chỉ nhận toạ độ trong Việt Nam
  const haverKm = (a, b) => { const R = 6371, rad = x => x * Math.PI / 180, dLa = rad(b.lat - a.lat), dLo = rad(b.lng - a.lng), q = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(q)); };
  /* Phí Gọi ship = CÙNG phí web đang áp dụng: Admin → Liên hệ (shipBase / shipBaseKm / shipPerKm / shipRoad) + phụ phí đêm 22h–5h (+5.000đ) + phụ phí thời tiết xấu nếu Admin đang bật */
  const shipCfg = () => { const n = (k, d) => { const v = Number(settings[k]); return v > 0 ? v : d; }; return { base:n('shipBase', 15000), baseKm:n('shipBaseKm', 3.5), perKm:n('shipPerKm', 3000), road:Math.min(2, Math.max(1, n('shipRoad', 1.3))) }; };
  const shipKm = (c, p) => Math.round(haverKm({ lat:c.shopLat, lng:c.shopLng }, p) * shipCfg().road * 10) / 10;
  const shipQuote = (c, p) => {
    const g = shipCfg(), km = shipKm(c, p), extra = Math.max(0, Math.ceil(Math.round((km - g.baseKm) * 10) / 10)), hr = new Date(Date.now() + 7 * 36e5).getUTCHours();
    const night = (hr >= 22 || hr < 5) ? 5000 : 0, wf = Math.round(Number(settings.weatherFee)), wx = settings.weatherOn === true && wf > 0 ? Math.min(wf, 100000) : 0, dist = g.base + extra * g.perKm;
    return { km, extra, dist, night, wx, fee:dist + night + wx, cfg:g };
  };
  const sfFeeHint = c => { if (!sf || !sf.pt) return ''; const q = shipQuote(c, sf.pt), k = v => String(v).replace('.', ','); return `Phí theo app: ${money(q.cfg.base)} cho ${k(q.cfg.baseKm)} km đầu${q.extra ? ' + ' + q.extra + ' km × ' + money(q.cfg.perKm) : ''}${q.night ? ' + phụ phí đêm ' + money(q.night) : ''}${q.wx ? ' + thời tiết xấu ' + money(q.wx) : ''} = <b>${money(q.fee)}</b>`; };
  const sfPtHtml = c => !sf.pt ? (sf.link.trim() ? '⚠ Chưa đọc được vị trí từ link này (link chỉ có địa chỉ chữ thì không dùng được — xin khách gửi lại ghim vị trí)' : 'Dán link Google Maps khách gửi qua Zalo (hoặc toạ độ 10.77,106.69)') : `✅ Vị trí khách: <a href="${mapLink(sf.pt.lat, sf.pt.lng)}" target="_blank" rel="noopener">${sf.pt.lat}, ${sf.pt.lng}</a> · cách quán ~<b>${shipKm(c, sf.pt)} km</b>`;
  const savedOf = c => savedLoc[fb.shipPhoneKey(c.customerPhone)];
  const noteHtml = c => `${c.cod ? `<div class="oc-note">Thu hộ từ khách: <b>${money(c.cod)}</b></div>` : ''}${c.note ? `<div class="oc-note">Ghi chú: ${esc(c.note)}</div>` : ''}`;
  const routeFrom = c => `<div class="oc-stop from"><i class="oc-dot"></i><div>
      <div class="oc-lbl">Lấy hàng tại</div><div class="oc-name">${esc(c.shopName)}</div>
      <div class="oc-addr${c.shopAddress ? '' : ' none'}">${esc(c.shopAddress || 'Quán chưa có địa chỉ')}</div>
      <div style="margin-top:6px">${h.distHtml(c)}</div>
      <div class="oc-acts">${h.navBtn(c.shopLat, c.shopLng, c.shopAddress, 'Chỉ đường tới quán')}${h.callBtn(c.shopPhone)}</div></div></div>`;

  /* ---- Thẻ yêu cầu đang CHỜ NHẬN (hiện ở tab Chờ nhận) ---- */
  const openCard = c => `<article class="oc" style="border:2px solid var(--g)">
      <header class="oc-head"><div><span class="oc-code">🛵 Gọi ship · ${esc(c.shopName)}</span><div class="oc-time">${esc(fmtTime(c.createdAtMs))}</div></div><span class="badge">Đơn quán gọi</span></header>
      <div class="oc-route">${routeFrom(c)}
        <div class="oc-stop to"><i class="oc-dot"></i><div>
          <div class="oc-lbl">Giao tới khách</div><div class="oc-name">Khách ${esc(c.customerPhone)}</div>
          <div class="oc-addr none">Chưa có vị trí — nhận đơn rồi nhắn Zalo / gọi khách để xin vị trí</div>${noteHtml(c)}
          <div class="oc-acts">${h.callBtn(c.customerPhone)}</div></div></div>
      </div>
      <div class="oc-foot"><button class="oc-go" data-sfclaim="${esc(c.id)}" ${claiming[c.id] ? 'disabled' : ''}>${claiming[c.id] ? 'Đang nhận…' : 'Nhận đơn này'}</button></div>
    </article>`;

  /* ---- Thẻ yêu cầu MÌNH ĐÃ NHẬN (hiện ở tab Đang giao) ---- */
  const savedHtml = c => {
    const sv = savedOf(c);
    if (!sv || sv.lat == null) return '<div class="oc-note" style="color:var(--o,#e8590c);font-weight:600">🆕 Khách mới: bấm Zalo hoặc gọi để xin vị trí (khách gửi ghim Google Maps), rồi dán link vào “Tạo đơn”</div>';
    const q = shipQuote(c, { lat:sv.lat, lng:sv.lng });
    return `<div class="oc-note" style="color:var(--g);font-weight:600">✅ Khách cũ · đã có vị trí (<a href="${mapLink(sv.lat, sv.lng)}" target="_blank" rel="noopener">xem bản đồ</a>) · ~${q.km} km · phí ${money(q.fee)}</div>`;
  };
  const shipForm = c => `<div id="sf-form" style="margin:10px 0;padding:10px;border:2px solid var(--g);border-radius:10px">
      <label class="f">Link Google Maps của khách<input type="text" id="sf-link" value="${esc(sf.link)}" placeholder="https://maps.app.goo.gl/… hoặc 10.77,106.69"></label>
      <div class="muted" id="sf-pt" style="margin:4px 0 6px">${sfPtHtml(c)}</div>
      <div class="grid"><label class="f">SĐT khách<input type="tel" id="sf-phone" value="${esc(sf.phone)}"></label><label class="f">Thu hộ (đ)<input type="number" id="sf-cod" min="0" value="${esc(sf.cod)}"></label></div>
      <div class="grid"><label class="f">Phí ship (đ)<input type="number" id="sf-fee" min="0" max="300000" value="${esc(sf.fee)}"></label>
      <label class="f">Ai trả phí ship<select id="sf-payer"><option value="sender" ${sf.payer === 'sender' ? 'selected' : ''}>Quán trả</option><option value="receiver" ${sf.payer === 'receiver' ? 'selected' : ''}>Khách trả</option></select></label></div>
      <div class="muted" id="sf-fee-hint" style="margin:2px 0 6px">${sfFeeHint(c)}</div>
      <label class="f">Ghi chú / địa chỉ chữ (nếu có)<input type="text" id="sf-note" maxlength="250" value="${esc(sf.note)}"></label>
      <div class="row" style="margin-top:10px"><button class="btn" data-sfmake ${sf.busy ? 'disabled' : ''}>${sf.busy ? 'Đang tạo…' : '🛵 Tạo đơn & đi giao'}</button><button class="btn o" data-sfclose>Đóng</button></div></div>`;
  const mineCard = c => {
    const sv = savedOf(c), has = sv && sv.lat != null, mine = sf && sf.id === c.id;
    return `<article class="oc" style="border:2px solid var(--g)">
      <header class="oc-head"><div><span class="oc-code">🛵 Gọi ship · ${esc(c.shopName)}</span><div class="oc-time">Bạn đã nhận · ${esc(fmtTime(c.claimedAt || c.createdAtMs))}</div></div><span class="badge">Đang xử lý</span></header>
      <div class="oc-route">${routeFrom(c)}
        <div class="oc-stop to"><i class="oc-dot"></i><div>
          <div class="oc-lbl">Giao tới khách</div><div class="oc-name">Khách ${esc(c.customerPhone)}</div>
          ${savedHtml(c)}${noteHtml(c)}
          <div class="oc-acts">${h.callBtn(c.customerPhone)}<a class="oc-act" href="https://zalo.me/${zaloPhone(c.customerPhone)}" target="_blank" rel="noopener">💬 ${has ? 'Xin lại vị trí' : 'Xin vị trí qua Zalo'}</a>${has ? h.navBtn(sv.lat, sv.lng, '', 'Chỉ đường tới khách') : ''}</div></div></div>
      </div>
      ${mine ? shipForm(c) : ''}
      <div class="row" style="margin:10px 0 2px;flex-wrap:wrap;gap:6px">${has ? `<button class="btn sm" data-sfquick="${esc(c.id)}" ${sf && sf.busy ? 'disabled' : ''}>🚀 Giao đơn này (dùng vị trí đã lưu)</button><button class="btn sm o" data-sfopen="${esc(c.id)}">Sửa vị trí</button>` : `<button class="btn sm" data-sfopen="${esc(c.id)}">Tạo đơn (đã có link vị trí)</button>`}<button class="btn sm" style="background:#2b8a3e" data-sfdone="${esc(c.id)}" title="Đã giao / xử lý xong, không tạo đơn trong hệ thống">✅ Hoàn thành</button><button class="btn sm r" data-sfrelease="${esc(c.id)}" title="Không giao được → trả lại cho shipper khác nhận">Trả lại</button></div>
    </article>`;
  };

  const sfInit = c => {
    sf = { id:c.id, link:'', pt:null, phone:c.customerPhone || '', cod:String(c.cod || ''), fee:'', payer:'sender', note:'', feeTouched:false, busy:false };
    const sv = savedOf(c);   // khách cũ: điền sẵn vị trí đã lưu + phí theo app
    if (sv && sv.lat != null) { sf.pt = { lat:sv.lat, lng:sv.lng }; sf.link = sv.link || mapLink(sv.lat, sv.lng); sf.fee = String(shipQuote(c, sf.pt).fee); }
    return sf;
  };
  async function sfReadLink(resolve) {
    if (!sf) return; const v = sf.link.trim(), c = myCalls.find(x => x.id === sf.id); if (!c) return;
    let p = parseMaps(v), el = $('#sf-pt');
    if (!p && resolve && /^https?:\/\//i.test(v)) { if (el) el.textContent = 'Đang đọc link…'; p = await fb.resolveMapLink(v); }
    if (!sf || sf.link.trim() !== v) return;   // đã sửa tiếp trong lúc chờ
    sf.pt = p; el = $('#sf-pt'); if (el) el.innerHTML = sfPtHtml(c);
    if (p && !sf.feeTouched) { sf.fee = String(shipQuote(c, p).fee); const fe = $('#sf-fee'); if (fe) fe.value = sf.fee; }
    const fh = $('#sf-fee-hint'); if (fh) fh.innerHTML = sfFeeHint(c);
  }
  /* Tạo đơn Giao hàng gán thẳng cho shipper này (status delivering) → không ai khác giành được; vẫn đủ phí / thống kê / ví như đơn thường */
  async function sfMake() {
    if (!sf || sf.busy) return; const c = myCalls.find(x => x.id === sf.id); if (!c) return;
    const phone = digitsOnly(sf.phone), fee = Math.round(+sf.fee || 0), cod = Math.max(0, Math.round(+sf.cod || 0));
    if (!sf.pt) return toast('Chưa có vị trí khách. Hãy dán link Google Maps');
    if (phone.length < 9) return toast('Số điện thoại khách chưa đúng');
    if (fee < 0 || fee > 300000) return toast('Phí ship phải từ 0 đến 300.000đ');
    const pt = { lat:sf.pt.lat, lng:sf.pt.lng };   // bản sao: sf có thể bị đặt null khi listener chạy giữa các await
    const q = shipQuote(c, pt), km = q.km, note = sf.note.trim();
    const o = { code:'LT' + Date.now().toString().slice(-6), uid:fb.currentUser().uid, customerName:c.shopName || 'Quán', customerPhone:c.shopPhone || '', type:'delivery', shopId:'svc-delivery', shopName:c.shopName || 'Quán', shopPhone:c.shopPhone || '', shopAddress:c.shopAddress || '',
      shopLat:c.shopLat, shopLng:c.shopLng, address:(note || ('Khách ' + phone + ' (xem vị trí trên bản đồ)')).slice(0, 300), note:('Gọi ship từ quán' + ([note, c.note].filter(Boolean).length ? ': ' + [note, c.note].filter(Boolean).join(' · ') : '')).slice(0, 300), lat:pt.lat, lng:pt.lng, locAcc:null,
      receiverName:'Khách', receiverPhone:phone, goods:'Đơn của quán', weight:'', codAmount:cod, feePayer:sf.payer, items:[{ name:'Giao hàng của quán (ngoài app)', price:0, qty:1 }],
      subtotal:0, discount:0, promoCode:'', shipFee:fee, ...(fee === q.fee ? { ...(q.night ? { nightFee:q.night } : {}), ...(q.wx ? { weatherFee:q.wx } : {}) } : {}), distanceKm:km, total:fee, payment:'cash',
      status:'delivering', shipperUid:me.uid, shipperName:me.name || '', shipperPhone:me.phone || '', shipCallId:c.id };
    sf.busy = true; redraw();
    try {
      const ref = await fb.placeOrder(o); fb.notifyNewOrder(ref.id, o);   // notifyNewOrder chỉ lưu đơn vào Google Sheet (đơn đã có shipper nên không báo shipper khác)
      try { const sv = { lat:pt.lat, lng:pt.lng, link:mapLink(pt.lat, pt.lng), lastShop:c.shopName || '' }; await fb.saveShipCustomer(phone, sv); savedLoc[fb.shipPhoneKey(phone)] = sv; } catch (e) { console.warn('Chưa lưu được vị trí khách', e); setTimeout(() => toast('Đơn đã tạo nhưng CHƯA lưu được vị trí khách (kiểm tra đã dán firestore.rules mới chưa): ' + fb.errMsg(e)), 2500); }   // lần sau cùng SĐT: có sẵn vị trí
      try { await fb.patchShipCall(c.id, { status:'ordered', orderId:ref.id, orderCode:o.code }); }
      catch (e1) { await new Promise(r => setTimeout(r, 1500)); await fb.patchShipCall(c.id, { status:'ordered', orderId:ref.id, orderCode:o.code }); }
      toast('Đã tạo đơn ' + o.code + ' – xem ở tab Đang giao'); sf = null; h.goMine();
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
    const cl = e.target.closest('[data-sfclaim]');
    if (cl) {   // nhận yêu cầu: luật Firestore chỉ cho khi còn 'new' → 2 shipper bấm cùng lúc thì chỉ 1 người được
      const id = cl.dataset.sfclaim; if (claiming[id]) return; claiming[id] = true; redraw();
      try { await fb.claimShipCall(id, me); toast('Đã nhận đơn Gọi ship – hãy liên hệ khách xin vị trí'); h.goMine(); }
      catch (er) { toast('Không nhận được (có thể shipper khác vừa nhận): ' + fb.errMsg(er)); }
      delete claiming[id]; redraw(); return;
    }
    const o = e.target.closest('[data-sfopen]');
    if (o) { const c = myCalls.find(x => x.id === o.dataset.sfopen); if (!c) return; sfInit(c);
      redraw(); setTimeout(() => { const f = $('#sf-form'); if (f) f.scrollIntoView({ behavior:'smooth', block:'center' }); }, 50); return; }
    const qk = e.target.closest('[data-sfquick]');
    if (qk) { const c = myCalls.find(x => x.id === qk.dataset.sfquick); if (!c || (sf && sf.busy)) return; sfInit(c); await sfMake(); return; }   // khách cũ: 1 chạm là tạo đơn + đi giao
    if (e.target.closest('[data-sfclose]')) { sf = null; redraw(); return; }
    if (e.target.closest('[data-sfmake]')) { await sfMake(); return; }
    const dn = e.target.closest('[data-sfdone]');
    if (dn) {   // hoàn thành NGAY, không cần vị trí / không tạo đơn (đã giao xong, khách tự lấy...)
      if (!confirm('Đánh dấu HOÀN THÀNH yêu cầu Gọi ship này?\n(Không tạo đơn trong hệ thống nên không có phí ship / thống kê cho đơn này.)')) return;
      try { await fb.patchShipCall(dn.dataset.sfdone, { status:'done', doneAt:Date.now() }); if (sf && sf.id === dn.dataset.sfdone) sf = null; toast('Đã hoàn thành yêu cầu Gọi ship'); } catch (er) { toast(fb.errMsg(er)); }
      return;
    }
    const rl = e.target.closest('[data-sfrelease]');
    if (rl) { if (!confirm('Trả lại yêu cầu này cho shipper khác nhận?')) return; try { await fb.releaseShipCall(rl.dataset.sfrelease); if (sf && sf.id === rl.dataset.sfrelease) sf = null; toast('Đã trả lại, shipper khác sẽ thấy yêu cầu'); } catch (er) { toast(fb.errMsg(er)); } }
  });
  return {
    openCount: () => openCalls.length, mineCount: () => myCalls.length,
    openView: () => openCalls.map(openCard).join(''), mineView: () => myCalls.map(mineCard).join(''),
  };
}
