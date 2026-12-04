/* Gọi ship (book ship) cho MỌI shipper — hiển thị giống đơn đặt đồ ăn.
   Quán gửi yêu cầu → hiện ở tab "Chờ nhận" của tất cả shipper (SĐT khách bị ẩn dạng 09847xxxx) → bấm "Nhận đơn này" (ai bấm trước được)
   → sang tab "Đang giao" (hiện đủ SĐT khách) → lấy hàng tại quán (liên hệ quán để biết khách) → bấm "Đã giao xong". */
import { fb, track, esc, money, fmtTime, toast, beep } from './panel.js?v=20261204c';

/* h = { distHtml(o), navBtn(lat, lng, addr, label), callBtn(phone), goMine() } do shipper.js truyền vào để dùng chung giao diện thẻ đơn */
export function shipBook(root, me, redraw, h) {
  let openCalls = [], myCalls = [], first = true, busy = {};
  const idle = () => !document.activeElement?.closest?.('input,textarea,select');
  track(fb.watchNewShipCalls((l, e) => {
    if (e) { console.warn('Không đọc được yêu cầu Gọi ship', e); return; }
    l = l.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    if (!first && l.some(c => !openCalls.some(x => x.id === c.id))) { beep(); toast('Có đơn Gọi ship mới từ quán!'); }
    first = false; openCalls = l; if (idle()) redraw();
  }));
  track(fb.watchMyShipCalls(me.uid, (l, e) => {
    if (e) { console.warn('Không đọc được đơn Gọi ship đã nhận', e); return; }
    myCalls = l.sort((a, b) => (b.claimedAt || b.createdAtMs || 0) - (a.claimedAt || a.createdAtMs || 0));
    if (idle()) redraw();
  }));
  const noteHtml = c => `${c.cod ? `<div class="oc-note">Thu hộ từ khách: <b>${money(c.cod)}</b></div>` : ''}${c.note ? `<div class="oc-note">Ghi chú: ${esc(c.note)}</div>` : ''}`;
  const mask = p => { const d = String(p || '').replace(/\D/g, ''); return d.length > 5 ? d.slice(0, 5) + 'x'.repeat(d.length - 5) : 'xxxx'; };   // chưa nhận đơn: 09847xxxxx
  /* Một thẻ dùng chung cho cả "chờ nhận" (SĐT khách bị ẩn) và "đang giao" (hiện đủ SĐT) */
  const card = (c, kind) => `<article class="oc">
      <header class="oc-head"><div><span class="oc-code">🛵 Gọi ship</span><div class="oc-time">${esc(fmtTime(kind === 'open' ? c.createdAtMs : (c.claimedAt || c.createdAtMs)))}</div></div><span class="badge">${kind === 'open' ? 'Chờ nhận' : 'Đang giao'}</span></header>
      <div class="oc-route">
        <div class="oc-stop from"><i class="oc-dot"></i><div>
          <div class="oc-lbl">Lấy hàng tại</div><div class="oc-name">${esc(c.shopName)}</div>
          <div class="oc-addr${c.shopAddress ? '' : ' none'}">${esc(c.shopAddress || 'Quán chưa có địa chỉ')}</div>
          ${kind === 'open' ? `<div style="margin-top:6px">${h.distHtml(c)}</div>` : ''}
          <div class="oc-acts">${h.navBtn(c.shopLat, c.shopLng, c.shopAddress, 'Chỉ đường tới quán')}${h.callBtn(c.shopPhone)}</div></div></div>
        <div class="oc-stop to"><i class="oc-dot"></i><div>
          <div class="oc-lbl">Giao tới</div><div class="oc-name">Khách ${kind === 'open' ? mask(c.customerPhone) : esc(c.customerPhone)}</div>
          <div class="oc-addr none">${kind === 'open' ? 'Nhận đơn để xem đủ số điện thoại khách' : 'Gọi khách / liên hệ quán để biết nơi giao'}</div>${noteHtml(c)}
          ${kind === 'open' ? '' : `<div class="oc-acts">${h.callBtn(c.customerPhone)}<a class="oc-act" href="https://zalo.me/${String(c.customerPhone || '').replace(/\D/g, '').replace(/^0/, '84')}" target="_blank" rel="noopener">💬 Zalo khách</a></div>`}</div></div>
      </div>
      <div class="oc-foot">${kind === 'open' ? `<button class="oc-go" data-sfclaim="${esc(c.id)}" ${busy[c.id] ? 'disabled' : ''}>${busy[c.id] ? 'Đang nhận…' : 'Nhận đơn này'}</button>` : `<button class="oc-go done" data-sfdone="${esc(c.id)}" ${busy[c.id] ? 'disabled' : ''}>Đã giao xong</button>`}</div>
    </article>`;
  root.addEventListener('click', async e => {
    const cl = e.target.closest('[data-sfclaim]'), dn = e.target.closest('[data-sfdone]');
    const id = cl ? cl.dataset.sfclaim : dn ? dn.dataset.sfdone : null; if (!id || busy[id]) return;
    if (dn && !confirm('Xác nhận đã giao xong?')) return;
    busy[id] = true; redraw();
    try {   // nhận: luật Firestore chỉ cho khi còn 'new' → 2 shipper bấm cùng lúc thì chỉ 1 người được
      if (cl) { await fb.claimShipCall(id, me); toast('Đã nhận đơn Gọi ship'); h.goMine(); }
      else { await fb.patchShipCall(id, { status:'done', doneAt:Date.now() }); toast('Đã hoàn thành đơn'); }
    } catch (er) { toast(cl ? 'Không nhận được (có thể shipper khác vừa nhận): ' + fb.errMsg(er) : fb.errMsg(er)); }
    delete busy[id]; redraw();
  });
  return {
    openCount: () => openCalls.length, mineCount: () => myCalls.length,
    openView: () => openCalls.map(c => card(c, 'open')).join(''), mineView: () => myCalls.map(c => card(c, 'mine')).join(''),
  };
}
