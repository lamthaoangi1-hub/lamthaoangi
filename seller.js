import { report, periodControl, metrics, note, dailyView, walletCredit, sponsorOf, adjOf, commissionOf, commissionRate } from './revenue.js?v=20261216a';
import { hoursFormHtml, readHours, isOpenNow, hoursText } from './hours.js?v=20261023a';
import { shopLink, copyText } from './shoplink.js?v=20261103a';
import { navHtml, fb, track, $, $$, esc, money, fmtTime, toDate, sameDay, badge, payBadge, payText, newestFirst, toast, beep, menuEditorHtml, bindMenuEditor, readMenu, getPos, mapLink, imgUpHtml, bindImgUpload } from './panel.js?v=20261218a';

export const panel = { key:'seller', title:'Nhà bán hàng', roles:['seller', 'admin'], render(root, me) {
  if (!me.shopId) { root.innerHTML = `<main><div class="card"><h3>Chưa gắn cửa hàng</h3><p class="muted">Tài khoản này chưa được gán cửa hàng. Hãy nhờ Admin gán cửa hàng cho bạn (trang Admin → Người dùng).</p></div></main>`; return; }
  let tab = 'orders', consults = [], cf = 'open', secInit = false, shipCalls = [], sc = { phone:'', cod:'', note:'' }, scBusy = false, shop = null, settings = {}, orders = [], err = '', fil = 'active', period = 'month', payouts = [], adjs = [], bank = null, bf = { bin:'', acc:'', holder:'', amt:'', edit:false, busy:false };
  /* ---- Ví nhà bán hàng: phần giảm giá do Admin tài trợ (platformOff) của đơn đã giao xong được cộng vào ví. Quán nhập STK (hệ thống kiểm tra tên chủ TK rồi lưu) và gửi yêu cầu rút cho Admin ---- */
  const BANKS = [['Vietcombank', '970436'], ['VietinBank', '970415'], ['BIDV', '970418'], ['Agribank', '970405'], ['MB Bank', '970422'], ['Techcombank', '970407'], ['ACB', '970416'], ['VPBank', '970432'], ['TPBank', '970423'], ['Sacombank', '970403'], ['VIB', '970441'], ['SHB', '970443'], ['HDBank', '970437'], ['OCB', '970448'], ['MSB', '970426'], ['SeABank', '970440'], ['LPBank', '970449'], ['Eximbank', '970431'], ['Nam A Bank', '970428'], ['Bac A Bank', '970409'], ['PVcomBank', '970412']];
  const PST = { pending:['Chờ Admin chuyển', 'bankwait'], paid:['Đã chuyển khoản', 'bank'], rejected:['Bị từ chối (đã hoàn lại ví)', ''] };
  const MIN_PAYOUT = 200000;   // quán rút tối thiểu 200.000đ (Rules cũng chặn)
  const myPay = () => payouts.filter(p => p.kind === 'shop');
  const walletInfo = () => { const earned = orders.reduce((a, o) => a + walletCredit(o), 0), adj = adjOf(adjs, me.shopId), comm = orders.reduce((a, o) => a + commissionOf(o, settings.commissionHist), 0), used = myPay().filter(p => p.status !== 'rejected').reduce((a, p) => a + Number(p.amount || 0), 0); return { earned, adj, comm, used, raw:earned + adj - comm - used, bal:Math.max(0, earned + adj - comm - used) }; };   // adj = Admin cộng (+) / trừ (−) / cắt % (walletAdj)
  function walletTab() {
    const w = walletInfo(), pct = Number(shop.sponsorPct) || 0;
    const cr = orders.filter(o => walletCredit(o) > 0).sort(newestFirst).slice(0, 40), ps = [...myPay()].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)).slice(0, 20);
    const bankCard = bank
      ? `<div class="card"><h3>Tài khoản nhận tiền</h3><div style="margin:6px 0">🏦 <b>${esc(bank.bankName || '')}</b> · <b>${esc(bank.bankAccount || '')}</b><br>Chủ tài khoản: <b>${esc(bank.bankHolder || '')}</b> <span class="badge ok">🔒 Đã khóa</span></div><p class="muted" style="margin:0">Tài khoản đã lưu và khóa, quán không tự sửa được. Tiền rút sẽ chuyển đúng tài khoản này. Muốn đổi, hãy liên hệ Admin.</p></div>`
      : `<div class="card"><h3>Nhập tài khoản nhận tiền</h3><p class="muted" style="margin:0 0 8px">Chọn ngân hàng, nhập số tài khoản và tên chủ tài khoản. <b>Sau khi lưu sẽ bị khóa, không tự sửa được</b> nên hãy kiểm tra thật kỹ.</p>
        <div class="grid"><label class="f">Ngân hàng<select id="wb-bank" ${bf.busy ? 'disabled' : ''}><option value="">— Chọn ngân hàng —</option>${BANKS.map(([n, b]) => `<option value="${b}" ${bf.bin === b ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="f">Số tài khoản<input type="text" id="wb-acc" inputmode="numeric" maxlength="19" value="${esc(bf.acc)}" ${bf.busy ? 'disabled' : ''}></label>
        <label class="f">Tên chủ tài khoản (không dấu, viết hoa)<input type="text" id="wb-holder" placeholder="NGUYEN VAN A" maxlength="60" value="${esc(bf.holder || '')}" ${bf.busy ? 'disabled' : ''}></label></div>
        <div class="row" style="margin-top:12px;gap:8px"><button class="btn" data-savebank ${bf.busy ? 'disabled' : ''}>${bf.busy ? 'Đang lưu…' : '💾 Lưu tài khoản'}</button></div></div>`;
    return `<div class="section-heading"><h2>Ví nhà bán hàng</h2><p>${pct ? `Admin đang tài trợ <b>${pct}%</b> giá trị món cho khách đặt quán bạn. ` : 'Quán bạn hiện chưa được Admin tài trợ giảm giá. '}Khách được giảm, <b>quán vẫn nhận đủ tiền món</b>; phần giảm do Admin chịu được <b>cộng vào ví</b> khi đơn giao thành công. Bạn rút về tài khoản ngân hàng bằng cách gửi yêu cầu cho Admin.</p></div>
      <div class="stat"><div class="card"><b>${money(w.bal)}</b><span class="muted">Số dư ví (rút được)</span></div><div class="card"><b>${money(w.earned)}</b><span class="muted">Tổng đã cộng vào ví</span></div><div class="card"><b style="${w.adj < 0 ? 'color:var(--red)' : ''}">${w.adj > 0 ? '+' : ''}${money(w.adj)}</b><span class="muted">Admin cộng / trừ</span></div>${(settings.commissionHist || []).length ? `<div class="card"><b style="color:var(--red)">${w.comm ? '−' : ''}${money(w.comm)}</b><span class="muted">Chiết khấu đơn hàng (${commissionRate(settings.commissionHist, Date.now())}%)</span></div>` : ''}<div class="card"><b>${money(w.used)}</b><span class="muted">Đã rút / đang chờ</span></div></div>
      ${bankCard}
      <div class="card"><h3>Rút tiền</h3><label class="f">Số tiền muốn rút (đ)<input type="number" id="w-amt" min="${MIN_PAYOUT}" step="1000" value="${esc(bf.amt)}" placeholder="Tối thiểu ${money(MIN_PAYOUT)}"></label>
        <button class="btn" style="margin-top:12px" data-withdraw ${!bank || w.bal < MIN_PAYOUT ? 'disabled' : ''}>${!bank ? 'Nhập tài khoản ngân hàng trước' : w.bal < MIN_PAYOUT ? 'Số dư chưa đủ ' + money(MIN_PAYOUT) + ' để rút' : 'Gửi yêu cầu rút tiền'}</button></div>
      <div class="card"><h3>Lịch sử rút tiền</h3>${ps.length ? ps.map(p => `<div class="row sb" style="padding:6px 0;border-top:1px solid #eef0f2"><span><b>${money(p.amount)}</b><br><span class="muted">${esc(fmtTime(p.createdAt))} · ${esc(p.bankName || '')} ${esc(p.bankAccount || '')}</span></span><span class="${(PST[p.status] || ['', ''])[1]}">${esc((PST[p.status] || [p.status])[0])}</span></div>`).join('') : '<div class="muted">Chưa có yêu cầu rút nào</div>'}</div>
      ${adjs.length ? `<div class="card"><h3>Admin cộng / trừ / cắt %</h3>${[...adjs].sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0)).slice(0, 30).map(a => `<div class="row sb" style="padding:6px 0;border-top:1px solid #eef0f2;gap:8px"><span>${a.kind === 'cut' ? `<span class="badge warn">Cắt ${esc(String(a.pct))}%</span> ` : ''}<span class="muted">${esc(fmtTime(a.createdMs))}${a.kind === 'cut' ? ` · ${esc(a.from || '')} → ${esc(a.to || '')} · ${Number(a.orders) || 0} đơn` : ''}</span>${a.note ? `<br>${esc(a.note)}` : ''}</span><b style="color:${a.amount < 0 ? 'var(--red)' : 'var(--g)'}">${a.amount > 0 ? '+' : ''}${money(a.amount)}</b></div>`).join('')}</div>` : ''}
      <div class="card"><h3>Các đơn được cộng vào ví</h3>${cr.length ? cr.map(o => `<div class="row sb" style="padding:6px 0;border-top:1px solid #eef0f2"><span>#${esc(o.code)} <span class="muted">· ${esc(fmtTime(o.updatedAt || o.createdAt))}${o.platformPct ? ' · ' + o.platformPct + '%' : ''}</span></span><b style="color:var(--g)">+${money(walletCredit(o))}</b></div>`).join('') : '<div class="muted">Chưa có đơn nào được cộng vào ví</div>'}</div>`;
  }

  function orderCard(o) {
    const items = (o.items || []).map(i => `<li>${i.qty} x ${esc(i.name)} <span class="muted">${money(i.price * i.qty)}</span></li>`).join('');
    const showC = settings.shopSeeCustomer !== false;   // Admin bật/tắt ở tab Liên hệ: quán có được xem thông tin khách không
    const cust = showC
      ? `<div class="muted">${fmtTime(o.createdAt)} · ${esc(o.customerName)} · <a href="tel:${esc(o.customerPhone)}">${esc(o.customerPhone)}</a></div>
        <div class="muted">Giao đến: <b>${esc(o.address)}</b>${o.lat != null && o.lng != null ? ` · <a href="${mapLink(o.lat, o.lng)}" target="_blank" rel="noopener">Xem bản đồ</a>` : ''}</div>`
      : `<div class="muted">${fmtTime(o.createdAt)} · Thông tin khách do shipper phụ trách</div>`;
    return `<div class="card"><div class="row sb"><b>#${esc(o.code)}${o.viaSeller ? ' <span class="badge info">📝 Quán tạo hộ</span>' : ''}</b>${badge(o.status)}</div>${cust}${o.rating ? `<div style="margin-top:4px;color:#f5a623">${'★'.repeat(o.rating)}${'☆'.repeat(5 - o.rating)} <span class="muted">Khách đánh giá ${o.rating}/5 sao</span></div>` : ''}
      <ul class="items">${items}</ul>${o.note ? `<p class="muted">Ghi chú: ${esc(o.note)}</p>` : ''}
      <div class="row sb"><span>Tiền món quán nhận: <b class="total">${money(Math.max(0, (o.subtotal || 0) - (o.discount || 0) + sponsorOf(o)))}</b> <span class="muted">· phí ship khách trả cho shipper, không tính vào quán${o.shipperName ? ' · Shipper: ' + esc(o.shipperName) : ''}</span></span>
      <span class="muted">${showC ? 'Quán xem đơn và giao theo thông tin khách' : 'Quán chỉ xem đơn – shipper nhận và giao'}</span></div>${sponsorOf(o) ? `<div class="muted" style="margin-top:6px">🎁 Lâm Thao Ăn Gì giảm ${o.platformPct ? o.platformPct + '% ' : ''}cho khách: <b>${money(sponsorOf(o))}</b> – <b>quán vẫn nhận đủ</b>, số này được cộng vào <b>Ví</b> khi đơn giao thành công.</div>` : ''}${o.shopShip ? `<div class="muted" style="margin-top:6px">Quán hỗ trợ phí ship (freeship): <b>-${money(o.shopShip)}</b> · Quán thực nhận: <b>${money(Math.max(0, (o.subtotal || 0) - (o.discount || 0) + sponsorOf(o) - o.shopShip))}</b></div>` : ''}</div>`;
  }
  function ordersTab() {
    const act = o => ['pending', 'confirmed', 'preparing', 'ready', 'delivering'].includes(o.status);
    const list = [...orders].sort(newestFirst).filter(o => fil === 'active' ? act(o) : !act(o)).slice(0, 80);
    const today = orders.filter(o => o.status === 'done' && sameDay(o.updatedAt));
    return `<div class="stat sstat"><div class="card"><i class="si or">⏳</i><b>${orders.filter(o => o.status === 'pending').length}</b><span class="muted">Chờ xác nhận</span></div><div class="card"><i class="si gr">✅</i><b>${today.length}</b><span class="muted">Đơn xong hôm nay</span></div><div class="card"><i class="si">💰</i><b>${money(today.reduce((a, o) => a + (o.subtotal || 0) - (o.discount || 0) + (o.platformOff || 0), 0))}</b><span class="muted">Doanh thu hôm nay</span></div></div>
      <div class="seg"><button class="${fil === 'active' ? 'on' : ''}" data-fil="active">Đang xử lý</button><button class="${fil === 'past' ? 'on' : ''}" data-fil="past">Đã xong / hủy</button></div>
      ${list.length ? list.map(orderCard).join('') : '<div class="empty">Chưa có đơn</div>'}`;
  }
  /* ===== Thời trang: yêu cầu tư vấn của khách (khách để lại SĐT / Zalo, quán gọi tư vấn) ===== */
  const CST = { new:['Mới – chờ gọi', 'warn'], called:['Đã gọi tư vấn', 'info'], done:['Đã chốt / hoàn tất', 'ok'], cancelled:['Đã hủy', ''] };
  const csOpen = c => c.status === 'new' || c.status === 'called';
  function consultCard(c) {
    const st = CST[c.status] || ['', ''], ph = String(c.phone || '').replace(/\D/g, ''), zl = String(c.zalo || c.phone || '').replace(/\D/g, '').replace(/^0/, '84');
    return `<div class="card cs-card ${c.status === 'new' ? 'cs-new' : ''}"><div class="row sb"><b>#${esc(c.code)}</b><span class="badge ${st[1]}">${st[0]}</span></div><div class="muted">${fmtTime(c.createdAtMs)}</div>
      <div class="cs-who"><b>${esc(c.customerName)}</b><span>📞 ${esc(c.phone)}${c.zalo && c.zalo !== c.phone ? ` · Zalo ${esc(c.zalo)}` : ''}</span></div>
      <div class="cs-items">${(c.items || []).map(i => `<div><span>${i.qty}× ${esc(i.name)}</span><b>${money((i.price || 0) * (i.qty || 1))}</b></div>`).join('')}<div class="cs-tot"><span>Tạm tính</span><b>${money(c.total)}</b></div></div>
      ${c.note ? `<div class="cs-note">💬 ${esc(c.note)}</div>` : ''}
      <div class="cs-acts"><a class="btn" href="tel:${ph}">📞 Gọi ngay</a><a class="btn o" href="https://zalo.me/${zl}" target="_blank" rel="noopener">💬 Nhắn Zalo</a></div>
      ${csOpen(c) ? `<div class="cs-acts2">${c.status === 'new' ? `<button class="btn sm gray" data-cst="${esc(c.id)}" data-to="called">Đã gọi tư vấn</button>` : ''}<button class="btn sm" data-cst="${esc(c.id)}" data-to="done">Chốt đơn / Hoàn tất</button><button class="btn sm r" data-cst="${esc(c.id)}" data-to="cancelled">Hủy</button></div>` : ''}</div>`;
  }
  function consultTab() {
    const all = [...consults].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)), nOpen = all.filter(csOpen).length, list = all.filter(c => cf === 'open' ? csOpen(c) : !csOpen(c));
    return `<div class="section-heading"><h2>Yêu cầu tư vấn</h2><p>Khách để lại số điện thoại / Zalo. Hãy gọi tư vấn sớm để chốt đơn.</p></div>
      <div class="seg"><button class="${cf === 'open' ? 'on' : ''}" data-cfil="open">Cần xử lý${nOpen ? ` (${nOpen})` : ''}</button><button class="${cf === 'past' ? 'on' : ''}" data-cfil="past">Đã xử lý</button></div>
      ${list.length ? list.map(consultCard).join('') : `<div class="empty">${cf === 'open' ? 'Chưa có yêu cầu nào cần xử lý' : 'Chưa có yêu cầu nào đã xử lý'}</div>`}`;
  }
  function revenueTab() { const r = report(orders, period); return `<div class="section-heading"><h2>Doanh thu cửa hàng</h2><p>Chi tiết hoạt động kinh doanh của ${esc(shop.name)}</p></div>${periodControl(period)}${metrics(r)}${note}${dailyView(r)}`; }
  /* ===== Gọi ship: giao đơn ngoài app. Quán nhập SĐT khách → yêu cầu hiện ngay cho các tài xế; tài xế nhận đơn sẽ tự liên hệ khách xin vị trí ===== */
  function shipTab() {
    const maint = settings.maintenanceOn === true, noGps = shop.lat == null, stt = { new:['Đang chờ tài xế nhận', 'warn'], claimed:['Tài xế đã nhận', 'ok'], ordered:['Tài xế đang giao', 'ok'], done:['Đã hoàn thành', 'ok'], cancelled:['Đã hủy', ''] };
    const rows = shipCalls.map(c => { const t = stt[c.status] || ['', '']; return `<div class="qrow"><div><b>${esc(c.customerPhone)}</b> <span class="muted">· ${fmtTime(c.createdAtMs)}</span>
      <div class="muted">${c.cod ? 'Thu hộ ' + money(c.cod) + (c.note ? ' · ' : '') : ''}${esc(c.note || '')}</div>
      ${c.shipperName || c.shipperPhone ? `<div class="muted">Tài xế: <b>${esc(c.shipperName || '')}</b>${c.shipperPhone ? ` · <a href="tel:${esc(c.shipperPhone)}">${esc(c.shipperPhone)}</a>` : ''}</div>` : ''}</div>
      <div class="row"><span class="badge ${t[1]}">${t[0]}</span>${c.status === 'new' ? `<button class="btn sm r" data-cancelship="${esc(c.id)}">Hủy</button>` : ''}</div></div>`; }).join('') || '<div class="muted">Chưa có yêu cầu nào.</div>';
    return `<div class="card" id="sc-form"><h3>🛵 Gọi ship (đơn ngoài app)</h3>
      <p class="muted" style="margin:4px 0 6px">Bạn chỉ cần nhập số điện thoại khách. Yêu cầu hiện ngay cho các tài xế (tài xế chỉ thấy đủ SĐT khách sau khi nhận đơn); tài xế nhận đơn sẽ tới quán lấy hàng và tự liên hệ khách. Khi có tài xế nhận, bạn sẽ thấy tên và số điện thoại của tài xế ở danh sách bên dưới.</p>
      ${maint ? `<p style="background:#fff1f0;border:2px solid #e5484d;border-radius:10px;padding:10px;font-weight:600">🛠 ${esc(String(settings.maintenanceMsg || '').trim() || 'Hệ thống đang bảo trì, tạm thời chưa nhận yêu cầu Gọi ship. Vui lòng quay lại sau ít phút.')}</p>` : ''}
      ${noGps ? '<p style="color:var(--red);font-weight:600">Quán chưa lưu vị trí GPS. Vào tab Cửa hàng → bấm "Chia sẻ vị trí quán" trước khi gọi ship.</p>' : ''}
      <label class="f">Số điện thoại khách *<input type="tel" id="sc-phone" inputmode="tel" maxlength="15" value="${esc(sc.phone)}" placeholder="09xx xxx xxx"></label>
      <details style="margin-top:8px"${sc.cod || sc.note ? ' open' : ''}><summary class="muted" style="cursor:pointer">Thêm tiền thu hộ / ghi chú (không bắt buộc)</summary>
      <div class="grid"><label class="f">Tiền thu hộ khách (đ)<input type="number" id="sc-cod" inputmode="numeric" min="0" value="${esc(sc.cod)}" placeholder="0"></label>
      <label class="f">Ghi chú cho shipper<input type="text" id="sc-note" maxlength="300" value="${esc(sc.note)}" placeholder="VD: 2 phần cơm"></label></div></details>
      <button class="btn" data-sendship ${noGps || scBusy || maint ? 'disabled' : ''} style="margin-top:10px">${maint ? '🛠 Đang bảo trì – chưa nhận Gọi ship' : scBusy ? 'Đang gửi…' : 'Gọi tài xế'}</button></div>
      <div class="card"><h3>Yêu cầu gần đây</h3>${rows}</div>`;
  }
  function menuTab() {
    return `<div class="card" data-msector="${esc(shop.sector || 'food')}"><h3>Thực đơn</h3><p class="muted">Sửa tên, giá, tắt món hết hàng rồi bấm Lưu.${shop.sector === 'fashion' ? ' Điền thêm Size / Màu / Chất liệu để khách bấm “Xem chi tiết”. Ảnh bạn tải lên sẽ được AI chỉnh đẹp rồi tự đăng lên web.' : ''}</p>${menuEditorHtml(shop.menu)}<button class="btn" style="margin-top:14px" data-savemenu>Lưu thực đơn</button></div>`;
  }
  function shopTab() {
    const n = (k, d = '') => esc(shop[k] ?? d);
    const has = shop.lat != null && shop.lng != null;
    const locCard = `<div class="card"><h3>Vị trí quán trên bản đồ</h3>
      <p class="muted" style="margin:4px 0 10px">${has ? `Đã lưu vị trí quán${shop.locAcc ? ` (sai số khoảng ${shop.locAcc} m)` : ''}. Shipper sẽ thấy nút chỉ đường tới quán. <a href="${mapLink(shop.lat, shop.lng)}" target="_blank" rel="noopener">Xem trên bản đồ</a>. Muốn đổi vị trí, hãy nhờ Admin đặt lại.` : 'Hãy đứng tại quán, bật GPS rồi bấm nút bên dưới. Chỉ bấm được 1 lần: sau khi lưu nút sẽ bị khóa.'}</p>
      <button class="btn" data-shareloc ${has ? 'disabled' : ''}>${has ? '✓ Đã chia sẻ vị trí quán' : '📍 Chia sẻ vị trí quán'}</button></div>`;
    const linkCard = `<div class="card"><h3>🔗 Link đặt món của quán</h3><p class="muted" style="margin:4px 0 8px">Gửi link này cho khách (Zalo, Facebook, tin nhắn…): khách bấm vào là thấy ngay thực đơn của quán bạn để đặt món.</p>
      <input type="text" id="s-link" readonly value="${esc(shopLink({ id:me.shopId, name:shop.name }, [{ id:me.shopId, name:shop.name }]))}" onclick="this.select()"><button class="btn" style="margin-top:10px" data-copylink>Sao chép link</button></div>`;
    return linkCard + locCard + `<div class="card"><h3>${esc(shop.name)}</h3>
      <p class="muted" style="margin:4px 0 8px">Trạng thái hiện tại: ${shop.open === false ? '<b>Đang đóng (tắt thủ công)</b>' : isOpenNow(shop) ? '<b>Đang mở cửa</b>' : '<b>Ngoài giờ mở cửa – quán đang tự đóng</b>'}${hoursText(shop) ? ` · giờ mở cửa ${hoursText(shop)}` : ''}</p>
      ${hoursFormHtml(shop, 's')}
      <label class="sw"><input type="checkbox" id="s-open" ${shop.open === false ? '' : 'checked'}>Đang mở cửa (công tắc tổng – tắt là đóng cả ngày, không nhận đơn)</label>
      <label class="f">Mô tả<textarea id="s-desc">${n('desc')}</textarea></label>
      <div class="grid"><label class="f">Địa chỉ<input type="text" id="s-address" value="${n('address')}"></label><label class="f">SĐT quán<input type="tel" id="s-phone" value="${n('phone')}"></label>
      ${shop.sector === 'fashion' ? `<label class="f" style="grid-column:1/-1">💬 SĐT Zalo của cửa hàng (khách bấm nút Zalo để nhắn mua hàng)<input type="tel" id="s-zalo" inputmode="tel" maxlength="15" value="${n('zalo')}" placeholder="09xx xxx xxx"></label>` : ''}
      <label class="f">Thời gian giao (VD: 15 - 25 phút)<input type="text" id="s-eta" value="${n('eta', '15 - 30 phút')}"></label><label class="f">Giảm giá (%)<input type="number" id="s-sale" min="0" max="90" value="${shop.sale ?? 0}"></label></div>
      <label class="f">Ảnh / logo quán</label>${imgUpHtml(shop.img || '', 's-img')}
      <p class="muted" style="margin-top:12px">Phí giao hàng do Admin quy định: <b>${money(shop.shipFee ?? 15000)}</b>${shop.freeShipMin ? `, ${shop.freeShipAll ? 'miễn phí giao hàng' : 'miễn phí ship cơ bản'} cho đơn từ ${money(shop.freeShipMin)}` : ''}. Cần đổi, vui lòng liên hệ Admin.</p>
      <button class="btn" style="margin-top:14px" data-saveshop>Lưu cửa hàng</button></div>`;
  }
  /* Quán bị khóa vì số dư ví dưới mức Admin đặt (settings/app.walletMin; shops/{id}.walletLock do Admin cập nhật): ẩn khỏi trang chủ, không nhận đơn, chỉ còn trang này để xem ví và nạp thêm */
  function lockedHtml() {
    const w = walletInfo(), min = Number(settings.walletMin) || 0, need = Math.max(0, min - w.raw), bin = String(settings.bankBin || '').replace(/\D/g, ''), acc = String(settings.bankAccount || '').replace(/\s/g, ''), memo = 'NAP VI ' + me.shopId;
    const hot = String(settings.hotline || '').replace(/\s/g, ''), zl = String(settings.zalo || '').replace(/\D/g, '').replace(/^0/, '84');
    const qr = bin && acc ? `https://img.vietqr.io/image/${encodeURIComponent(bin)}-${encodeURIComponent(acc)}-compact2.png?${need > 0 ? 'amount=' + Math.ceil(need / 1000) * 1000 + '&' : ''}addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(settings.bankHolder || '')}` : '';
    return `<div class="card" style="border:2px solid var(--red);background:#fff1f0"><h3 style="color:var(--red)">🔒 Cửa hàng đang bị khóa – cần nạp ví</h3>
      <p>Số dư ví của quán là <b>${money(w.raw)}</b>, thấp hơn mức tối thiểu <b>${money(min)}</b>. Quán đang <b>bị ẩn khỏi trang chủ</b>, khách không đặt được và các chức năng bán hàng tạm khóa.</p>
      <p>Vui lòng <b>nạp thêm tối thiểu ${money(need)}</b> vào ví. Admin xác nhận xong, quán sẽ tự được mở lại.</p>
      ${acc ? `<div class="card" style="margin:10px 0"><b>Chuyển khoản nạp ví</b><div style="margin:6px 0">🏦 ${esc(settings.bankName || '')} · <b>${esc(acc)}</b><br>Chủ tài khoản: <b>${esc(settings.bankHolder || '')}</b><br>Nội dung: <b>${esc(memo)}</b></div>${qr ? `<img src="${qr}" alt="QR nạp ví" style="width:100%;max-width:260px;border-radius:12px;border:1px solid var(--line)" onerror="this.style.display='none'">` : ''}</div>` : '<p class="muted">Hãy liên hệ Admin để được hướng dẫn nạp ví.</p>'}
      <div class="row" style="gap:8px;flex-wrap:wrap">${hot ? `<a class="btn" href="tel:${esc(hot)}">📞 Gọi Admin</a>` : ''}${zl ? `<a class="btn o" href="https://zalo.me/${esc(zl)}" target="_blank" rel="noopener">💬 Nhắn Zalo Admin</a>` : ''}</div></div>`;
  }
  function draw() {
    if (shop && shop.walletLock === true && me.role !== 'admin' && shop.sector !== 'fashion') { root.innerHTML = `${navHtml([['wallet', 'wallet', 'Ví']], 'wallet')}<main>${lockedHtml()}${walletTab()}</main>`; return; }
    const pend = orders.filter(o => o.status === 'pending').length, fashion = !!shop && shop.sector === 'fashion', nShip = shipCalls.filter(c => c.status === 'new').length, nCs = consults.filter(c => c.status === 'new').length;
    if (fashion && ['orders', 'revenue', 'wallet'].includes(tab)) tab = 'consult';   // cửa hàng thời trang không giao hàng / thanh toán trên web
    const items = fashion ? [['consult', 'orders', 'Tư vấn', nCs || ''], ['ship', 'ship', 'Gọi ship', nShip || ''], ['menu', 'menu', 'Sản phẩm'], ['shop', 'shop', 'Cửa hàng']]
      : [['orders', 'orders', 'Đơn hàng', pend || ''], ['ship', 'ship', 'Gọi ship', nShip || ''], ['revenue', 'revenue', 'Doanh thu'], ['wallet', 'wallet', 'Ví'], ['menu', 'menu', 'Thực đơn'], ['shop', 'shop', 'Cửa hàng']];
    root.innerHTML = `${navHtml(items, tab)}
      <main>${err ? `<div class="card" style="color:var(--red)">${esc(err)}</div>` : ''}${!shop ? '<div class="empty">Đang tải cửa hàng…</div>' : tab === 'consult' ? consultTab() : tab === 'orders' ? ordersTab() : tab === 'ship' ? shipTab() : tab === 'menu' ? menuTab() : tab === 'revenue' ? revenueTab() : tab === 'wallet' ? walletTab() : shopTab()}</main>`;
  }
  let first = true;
  let csSub = false;
  const subConsults = () => { if (csSub) return; csSub = true; let firstC = true; track(fb.watchShopConsults(me.shopId, l => {
    if (!firstC && l.filter(c => c.status === 'new').length > consults.filter(c => c.status === 'new').length) { beep(); toast('Có khách xin tư vấn!'); }
    consults = l; firstC = false; if (tab === 'consult') draw(); })); };
  track(fb.watchShop(me.shopId, (s, e) => { shop = s; if (e) err = fb.errMsg(e); else if (!s) err = 'Không tìm thấy cửa hàng được gán cho bạn.';
    if (s && s.sector === 'fashion') { subConsults(); if (!secInit) { secInit = true; tab = 'consult'; } }
    if (tab === 'orders' || tab === 'revenue' || tab === 'consult' || first) draw(); }));
  track(fb.watchShopOrders(me.shopId, (l, e) => {
    if (e) err = fb.errMsg(e);
    if (!first && l.filter(o => o.status === 'pending').length > orders.filter(o => o.status === 'pending').length) { beep(); toast('Có đơn mới!'); }
    orders = l; first = false; if (tab === 'orders' || tab === 'revenue' || tab === 'wallet') draw();
  }));
  track(fb.watchSettings(s => { settings = s; if (tab === 'orders' || tab === 'wallet' || (tab === 'ship' && !document.activeElement?.closest?.('input,textarea,select'))) draw(); }));
  track(fb.watchMyPayouts(me.uid, l => { payouts = l; if (tab === 'wallet') draw(); }));
  track(fb.watchMyBank(me.uid, b => { bank = b; if (tab === 'wallet') draw(); }));
  track(fb.watchShopWalletAdj(me.shopId, l => { adjs = l; if (tab === 'wallet') draw(); }));
  track(true ? fb.watchShopShipCalls(me.shopId, l => { shipCalls = l.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)); if (!document.activeElement?.closest?.('input,textarea,select')) draw(); }) : () => {});
  bindMenuEditor(root); bindImgUpload(root);
  root.addEventListener('input', e => { const m = { 'wb-bank':'bin', 'wb-acc':'acc', 'wb-holder':'holder', 'w-amt':'amt' }[e.target.id]; if (m) bf[m] = e.target.value; });
  root.addEventListener('click', async e => {
    if (e.target.closest('[data-savebank]')) {
      if (bf.busy || bank) return; const acc = String(bf.acc || '').replace(/\s/g, ''), b = BANKS.find(x => x[1] === bf.bin), holder = String(bf.holder || '').trim().replace(/\s+/g, ' ');
      if (!b) return toast('Hãy chọn ngân hàng'); if (!/^\d{6,19}$/.test(acc)) return toast('Số tài khoản chưa đúng (6–19 chữ số)');
      if (holder.length < 3) return toast('Hãy nhập tên chủ tài khoản');
      if (!confirm('Lưu tài khoản và KHÓA, không tự sửa được sau này?\n\n' + b[0] + ' – ' + acc + '\n' + holder.toUpperCase())) return;
      bf.busy = true; draw();
      try { await fb.saveSellerBank(me.uid, me.shopId, b[1], b[0], acc, holder); bf = { ...bf, acc:'', bin:'', holder:'' }; toast('Đã lưu và khóa tài khoản nhận tiền'); }
      catch (er) { toast(fb.errMsg(er)); }
      bf.busy = false; draw(); return;
    }
    const wd = e.target.closest('[data-withdraw]');
    if (wd) {
      const w = walletInfo(), amt = Math.round(Number(bf.amt) || 0);
      if (!bank) return toast('Hãy nhập và lưu tài khoản ngân hàng trước');
      if (amt < MIN_PAYOUT) return toast('Số tiền rút tối thiểu ' + money(MIN_PAYOUT));
      if (amt > w.bal) return toast('Số tiền vượt quá số dư ví (' + money(w.bal) + ')');
      if (!confirm('Rút ' + money(amt) + ' về ' + bank.bankName + ' – ' + bank.bankAccount + ' (' + bank.bankHolder + ')?')) return;
      wd.disabled = true;
      try { await fb.requestShopPayout({ shopId:me.shopId, uid:me.uid, name:(shop && shop.name) || me.name || '', phone:me.phone || (shop && shop.phone) || '', amount:amt, bankName:bank.bankName, bankAccount:bank.bankAccount, bankHolder:bank.bankHolder }); bf.amt = ''; toast('Đã gửi yêu cầu rút tiền, chờ Admin chuyển khoản'); }
      catch (er) { toast(fb.errMsg(er)); }
      draw(); return;
    }
  });
  root.addEventListener('input', e => { const k = { 'sc-phone':'phone', 'sc-cod':'cod', 'sc-note':'note' }[e.target.id]; if (k) sc[k] = e.target.value; });
  root.addEventListener('click', async e => {
    if (e.target.closest('[data-sendship]')) {
      if (scBusy) return;
      if (settings.maintenanceOn === true) return toast('🛠 Hệ thống đang bảo trì, tạm thời chưa nhận yêu cầu Gọi ship');
      const phone = sc.phone.replace(/[\s.\-]/g, ''), cod = Math.max(0, Math.min(20000000, Math.round(+sc.cod || 0)));
      if (shop.lat == null || shop.lng == null) return toast('Quán chưa lưu vị trí GPS (tab Cửa hàng)');
      if (!/^(0|\+?84)\d{8,10}$/.test(phone)) return toast('Số điện thoại khách chưa đúng');
      scBusy = true; draw();
      try {
        const d = { shopId:me.shopId, shopName:shop.name || '', shopPhone:shop.phone || '', shopAddress:shop.address || '', shopLat:shop.lat, shopLng:shop.lng, customerPhone:phone, cod, note:sc.note.trim().slice(0, 300) };
        const id = await fb.createShipCall(d); fb.notifyShipCall(id);
        sc = { phone:'', cod:'', note:'' }; toast('Đã gửi cho các tài xế, có người nhận sẽ báo ở đây');
      } catch (er) { toast(fb.errMsg(er)); }
      scBusy = false; draw(); return;
    }
    const cs = e.target.closest('[data-cancelship]');
    if (cs) { if (!confirm('Hủy yêu cầu gọi ship này?')) return; try { await fb.patchShipCall(cs.dataset.cancelship, { status:'cancelled' }); toast('Đã hủy'); } catch (er) { toast(fb.errMsg(er)); } }
  });
  root.addEventListener('click', async e => {
    const t = e.target.closest('[data-t]'); if (t) { tab = t.dataset.t; draw(); return; }
    const periodBtn = e.target.closest('[data-period]'); if (periodBtn) { period = periodBtn.dataset.period; draw(); return; }
    const f = e.target.closest('[data-fil]'); if (f) { fil = f.dataset.fil; draw(); return; }
    const cfb = e.target.closest('[data-cfil]'); if (cfb) { cf = cfb.dataset.cfil; draw(); return; }
    const cst = e.target.closest('[data-cst]');
    if (cst) {
      const to = cst.dataset.to; if (to === 'cancelled' && !confirm('Hủy yêu cầu tư vấn này?')) return;
      try { await fb.patchConsult(cst.dataset.cst, { status:to }); toast(to === 'done' ? 'Đã đánh dấu hoàn tất' : to === 'called' ? 'Đã ghi nhận đã gọi tư vấn' : 'Đã hủy'); } catch (er) { toast(fb.errMsg(er)); }
      return;
    }
    if (e.target.closest('[data-copylink]')) { if (await copyText($('#s-link').value)) toast('Đã sao chép link quán'); return; }
    try {
      const sl = e.target.closest('[data-shareloc]');
      if (sl) {
        if (shop.lat != null) return;
        sl.disabled = true; sl.textContent = 'Đang lấy vị trí…';
        try {
          const p = await getPos();
          await fb.patchShop(me.shopId, { lat:p.lat, lng:p.lng, locAcc:p.acc, locAt:Date.now() });
          shop = { ...shop, lat:p.lat, lng:p.lng, locAcc:p.acc }; draw(); toast('Đã lưu vị trí quán');
        } catch (er) { sl.disabled = false; sl.textContent = '📍 Chia sẻ vị trí quán'; toast(er.message || fb.errMsg(er)); }
        return;
      }
      if (e.target.closest('[data-savemenu]')) { await fb.patchShop(me.shopId, { menu:readMenu(root) }); toast('Đã lưu thực đơn'); return; }
      if (e.target.closest('[data-saveshop]')) {
        const v = id => $('#' + id).value.trim();
        const hr = readHours('s', root); if (hr.error) return toast(hr.error);
        await fb.patchShop(me.shopId, { ...hr.fields, open:$('#s-open').checked, desc:v('s-desc'), address:v('s-address'), phone:v('s-phone'), ...($('#s-zalo') ? { zalo:v('s-zalo').replace(/[^\d+]/g, '') } : {}), eta:v('s-eta'), sale:Math.min(90, Math.max(0, +v('s-sale') || 0)), img:v('s-img') });
        toast('Đã lưu cửa hàng');
      }
    } catch (er) { toast(fb.errMsg(er)); }
  });
} };
