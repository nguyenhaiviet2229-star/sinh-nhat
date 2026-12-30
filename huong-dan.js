// Hướng dẫn từng tính năng lúc vừa mở khoá: làm sáng đúng nút cần bấm, có mũi tên, mỗi bài nhiều nhất 3 bước.
// Bài nào xem hay bỏ qua rồi thì ghi tên vào t.nv.hd, nên mỗi người xem riêng và chỉ hiện một lần. Bài chưa xem được suy ra từ cấp, nên tải lại trang giữa chừng vẫn còn
import { MO, HD, CAY, CHO, DON, DAT } from './luat.js'
export function taoHuongDan(X) {
    const { t, h, nut, $, toi, moBang, dongBang, tin, luu } = X, bang = $('bang'), tieuDe = () => bang.hidden ? '' : bang.querySelector('h2').textContent, trongBang = s => bang.hidden ? null : bang.querySelector(s)
    /* Các mẫu bước hay dùng */
    const gio = { chu: 'Bấm giỏ đồ.', den: () => $('z-cn'), xong: () => !bang.hidden && !!X.trang() }
    const tab = (i, j, chu) => ({ chu, den: () => X.tabDen(i, j), xong: () => j === null ? X.trang().startsWith(i + '/') : X.trang() === i + '/' + j, lui: () => bang.hidden })
    const the = (chu, s, xong) => ({ chu, den: () => trongBang(s), xong: () => bang.hidden || !!xong?.() })
    const raPho = chu => ({ chu, den: () => $('z-cho'), xong: () => X.oCho() }), tiem = (k, ten, chu) => ({ chu, den: () => X.tiem(k), xong: () => tieuDe() === ten, lui: () => !X.oCho() })
    const coO = v => X.oGan(v) !== null, lamO = v => () => v.includes(X.dich().viec) ? X.nLam : X.oGan(v)
    const BAI = {
        gieo: { ten: 'Gieo hạt, tưới cây', buoc: [
            { chu: 'Chạm vào ô đất trống để chọn hạt gieo. Chạm nhiều ô thì gieo lần lượt. Kéo ngón tay ở góc trái để đi.', den: () => X.oGan(['cuoc', 'gieo']), xong: s => s.gieo > 0 || !coO(['cuoc', 'gieo']) || X.menuHat() },
            { menu: 1, chu: 'Chọn một hạt, nhân vật sẽ tự chạy tới gieo.', den: () => X.menuHat() ? X.theHat() : null, xong: s => s.gieo > 0 || !coO(['cuoc', 'gieo']), lui: () => !X.menuHat() && !X.chay() },
            { chu: 'Cây khát nước rồi. Chạm vào cây hoặc bấm Tưới cho mau lớn.', den: () => X.chay() ? null : lamO(['tuoi'])(), xong: s => s.tuoi > 0 || !coO(['tuoi']) }] },
        ban: { ten: 'Hái và bán', khi: () => coO(['hai']), buoc: [
            { chu: 'Cây chín rồi! Bấm Hái, đồ vào kho ngay.', den: lamO(['hai']), xong: s => s.thu > 0 || !coO(['hai']) },
            { chu: 'Bấm nút Kho để xem đồ vừa hái.', den: () => bang.hidden ? $('z-kho') : X.tabDen(3, 0), xong: () => X.trang() === '3/0' && !bang.hidden },
            the('Bấm vào nông sản để bán lấy xu.', '.luoi button', () => S.xu > 0)] },
        don: { ten: 'Đơn hàng', khi: () => !t.don.xong, buoc: [
            { chu: 'Mỗi ngày có một đơn hàng. Bấm vào đây xem khách cần gì.', den: () => $('don').querySelector('.dau-don'), xong: () => t.donMo || t.don.xong || tieuDe().startsWith('Đơn của') },
            { doc: 1, chu: 'Đồ trong kho tự tính vào đơn. Gom đủ rồi bấm Gửi đơn, được nhiều xu lắm!', den: () => $('don').querySelector('.gui-don'), xong: s => s.don > 0 }] },
        dat: { ten: 'Mua thêm đất', buoc: [
            { luon: 1, chu: 'Chạm vào bãi cỏ trống để mở thêm ruộng.', den: () => X.coTrong(), xong: () => tieuDe() === 'Mở rộng đất' },
            the('Bấm đây để mua 1 ô đất.', '.muc.xanh', () => S.dat > 0)] },
        nuoi: { ten: 'Chuồng và vật nuôi', buoc: [gio, tab(0, 3, 'Vào Giống, chọn Vật nuôi.'), the('Mua chuồng gà, đặt đâu cũng được. Có chuồng rồi mua gà con về, cho ăn là lớn.', '.luoi button')] },
        bep: { ten: 'Nấu ăn', buoc: [{ chu: 'Bấm nút Nấu ăn.', den: () => $('z-bep'), xong: () => !bang.hidden && X.trang().startsWith('4/') }, the('Chọn một món. Đủ nguyên liệu thì bấm Nấu, nấu xong mang ra phố bán nhé.', '.cong-thuc .muc', () => t.bep.length > S.bep0)] },
        cayqua: { ten: 'Cây ăn quả', buoc: [gio, tab(0, 1, 'Vào Giống, chọn Cây quả.'), the('Chọn cây rồi trồng trên cỏ. Hái xong cây lại ra quả.', '.luoi button:not(.khoa)')] },
        // Phố mở từ cấp 1 nên đợi học xong gieo, hái, bán, lái xe. Chưa có Nấu ăn thì chỉ dẫn đi dạo, không nhắc bán món
        pho: { ten: 'Ra phố', pho: 1, khi: () => daXem('gieo') && daXem('ban') && daXem('xe'), buoc: [
            { get chu() { return X.duoc('bep') ? 'Bấm Ra phố để đi dạo và bán món ăn.' : 'Bấm Ra phố để đi dạo, xem các tiệm.' }, den: () => $('z-cho'), xong: () => X.oCho() },
            { doc: 1, get chu() { return X.duoc('bep') ? 'Chạm vào tiệm Nông sản. Món nấu bán ở đây được giá cao.' : `Chạm vào tiệm nào cũng xem được. Thú cưng thì lên cấp ${MO.pet.cap} mới mua được.` }, den: () => X.tiem('nongsan'), xong: () => tieuDe() === 'Tiệm nông sản' || !X.oCho() || !X.duoc('bep') && (tieuDe().startsWith('Tiệm ') || X.dangTro()) },
            { get chu() { return X.duoc('bep') ? 'Bán xong thì đóng bảng, rồi bấm Về trại.' : 'Đi dạo xong thì bấm Về trại nhé.' }, den: () => bang.hidden ? $('ve-trai') : trongBang('.dong'), xong: () => !X.oCho() }] },
        voi: { ten: 'Vòi tưới tự động', bo: () => !!t.voi.mo, buoc: [{ luon: 1, chu: 'Chạm vào bãi cỏ trống để mở bảng đất.', den: () => X.coTrong(), xong: () => tieuDe() === 'Mở rộng đất' }, the('Lắp vòi này thì cả ruộng tự tưới.', '.mua-voi', () => t.voi.mo)] },
        trangtri: { ten: 'Trang trí', buoc: [gio, tab(1, null, 'Vào mục Trang trí.'), the('Chọn một món rồi đặt ở chỗ bạn thích.', '.luoi button:not(.khoa)')] },
        xe: { ten: 'Lái máy cày', khi: () => daXem('gieo') && daXem('ban'), buoc: [
            { chu: 'Đi tới ruộng mới lái được máy cày.', den: () => X.oGan(null), xong: () => X.oRuong() },
            { chu: 'Vào ruộng là tự lên máy cày. Chưa lên thì bấm Xe.', den: () => X.nXe, xong: () => X.xeBat(), lui: () => !X.oRuong() },
            { doc: 1, chu: 'Giữ nút to, xe làm 4 ô một lượt. Bấm Xe lần nữa để xuống.', den: () => X.nLam, xong: () => !X.xeBat() }] },
        ao: { ten: 'Ao cá', buoc: [gio, tab(0, 2, 'Vào Giống, chọn Ao cá.'), the('Mua ao đặt xuống rồi thả cá giống. Cá lớn thì vớt.', '.trong .muc.xanh,.luoi button')] },
        // Bài có cham: không tự hiện, đợi lần đầu người chơi tự vào đúng tiệm đó
        quanao: { ten: 'Tiệm quần áo', pho: 1, cham: () => tieuDe() === 'Tiệm quần áo', buoc: [raPho('Bấm Ra phố để tới tiệm quần áo.'), tiem('quanao', 'Tiệm quần áo', 'Chạm vào tiệm Quần áo.'), the('Thích món nào thì chọn rồi bấm Mua.', '.xem-hang .muc', () => (t.nv.co || []).length > S.co0)] },
        phanbon: { ten: 'Phân bón', bo: () => daXem('nangcap'), buoc: [gio, tab(2, null, 'Vào Cửa hàng.'), the('Mua phân bón, bón cho cây đã tưới thì cây mau lớn.', '.luoi button')] },
        nangcap: { ten: 'Nâng cấp dụng cụ', buoc: [gio, tab(2, null, 'Vào Cửa hàng.'), the('Nâng cấp một lần là dùng mãi, làm việc nhanh hơn.', '.luoi button:nth-child(2)')] },
        pet: { ten: 'Thú cưng', pho: 1, buoc: [raPho('Bấm Ra phố đón thú cưng.'), tiem('thucung', 'Tiệm thú cưng', 'Chạm vào tiệm Thú cưng.'), the('Chọn bạn nhỏ bạn thích rồi bấm Mua.', '.xem-hang .muc', () => (t.nv.co || []).length > S.co0)] },
        casino: { ten: 'Casino', pho: 1, cham: () => X.dangTro(), buoc: [raPho('Bấm Ra phố để tới Casino.'), { chu: 'Chạm vào Casino để chơi cùng cả nhà.', den: () => X.tiem('trochoi'), xong: () => X.dangTro(), lui: () => !X.oCho() }, { doc: 1, tro: 1, chu: 'Chọn một trò để chơi. Không đặt cược nên không mất xu, thiếu người thì có máy chơi cùng.', den: () => document.querySelector('#tro-choi .tc-the'), xong: () => !X.dangTro() || !document.querySelector('#tro-choi .tc-the') }] },
    }
    /* Khung vẽ: vòng sáng quanh nút, mũi tên và ô chữ. Chỉ hai nút trong ô chữ nhận chạm, mọi thứ khác bấm xuyên qua */
    const vong = h('div', 'hd-vong'), mui = h('div', 'hd-mui'), chu = h('p'), dem = h('b', 'hd-dem'), nTiep = nut('Đã hiểu', 'hd-tiep', () => sang()), nBo = nut('Bỏ qua', 'hd-bo', () => het(true)), nHet = nut('Bỏ qua hết', 'hd-bo', () => { danhDau(conHet()); het(true) }), o = h('div', 'hd-chu', dem, chu, h('div', 'hd-nut', nHet, nBo, nTiep)), goc = h('div', '', vong, mui, o)
    mui.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 37 4 18h9V3h14v15h9z" fill="#ffd54a" stroke="#8a3450" stroke-width="3" stroke-linejoin="round"/></svg>'; goc.id = 'hd'; goc.hidden = true; o.setAttribute('role', 'status'); document.body.append(goc)
    let dang = null, b = 0, S = {}, xemLai = null, capMoi = null, cho = 0, lucDau = 0, tro = null, tuCham = false // tro: bài đang dở phải nhường chỗ cho bài của tiệm vừa vào, [tên, bước]
    const daXem = k => !!t.nv.hd?.includes(k), danhDau = ds => { const moi = ds.filter(k => !daXem(k)); if (moi.length) { t.nv.hd = [...(t.nv.hd || []), ...moi]; luu() } }
    const conHet = () => Object.keys(HD).filter(k => t.cap >= MO[HD[k]].cap && !daXem(k)), conLai = () => conHet().filter(k => !BAI[k].cham), chamKe = () => X.oCho() && !xemLai ? conHet().find(k => BAI[k].cham?.()) : null
    const ranh = () => bang.hidden && !X.ban() && !X.xeBat() && !toi.nhay
    function ke() { for (const k of conLai()) { const d = BAI[k]; if (d.bo?.()) { danhDau([k]); continue } if ((!d.khi || d.khi()) && (d.pho || !X.oCho())) return k } return null }
    const buocMoi = i => { b = i; S = { x: toi.x, z: toi.z, gieo: 0, tuoi: 0, thu: 0, xu: 0, dat: 0, don: 0, bep0: t.bep.length, co0: (t.nv.co || []).length } }
    function batDau(k) { dang = k; lucDau = 0; buocMoi(0) }
    function het(bo) { if (!dang) return; const k = dang; dang = null; goc.hidden = true; danhDau([k]); if (!bo) tin(xemLai && lucDau < 1 ? 'Phần này bạn làm được rồi!' : 'Giỏi lắm!'); xemLai = null; cho = 0.6; tuCham = false; if (tro && !daXem(tro[0])) { dang = tro[0]; lucDau = 0; buocMoi(tro[1]) } tro = null }
    const sang = () => { if (dang) b + 1 < BAI[dang].buoc.length ? buocMoi(b + 1) : het() }
    /* Đặt vòng sáng, mũi tên và ô chữ: chữ nằm phía nào đủ chỗ, không bao giờ che nút đang chỉ */
    const dat = (e, x, y, g = 0) => { e.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)` + (g ? ` rotate(${g}deg)` : '') }, kep = (v, a, c) => Math.max(a, Math.min(c, v))
    function khungDich(d) {
        if (!d) return null; if (d instanceof Element) { if (!d.isConnected || d.hidden || getComputedStyle(d).visibility === 'hidden') return null; const r = d.getBoundingClientRect(); if (!r.width) return null; if (bang.contains(d) && (r.bottom > innerHeight - 8 || r.top < 8)) d.scrollIntoView({ block: 'center' }); return [r.left - 5, r.top - 5, r.right + 5, r.bottom + 5, 0] }
        const [x, y] = X.chieu(d), R = 34, a = kep(x, R + 6, innerWidth - R - 6), c = kep(y, R + 60, innerHeight - R - 6); return [a - R, c - R, a + R, c + R, 1]
    }
    function ve() {
        const B = BAI[dang].buoc[b], n = BAI[dang].buoc.length, W = innerWidth, H = innerHeight, d = B.den(), r = khungDich(d)
        if (!r && !B.doc && !B.luon || !bang.hidden && !(d instanceof Element && bang.contains(d))) { goc.hidden = true; return } // chưa thấy nút, hoặc đang mở bảng khác: đợi. Bước có luon thì chưa thấy chỗ vẫn hiện chữ
        const m = n > 1 && !tuCham ? `${b + 1}/${n}` : ''; if (chu.textContent !== B.chu) chu.textContent = B.chu; if (dem.textContent !== m) dem.textContent = m; nTiep.hidden = !B.doc; nHet.hidden = conLai().length < 3; goc.hidden = false; vong.hidden = mui.hidden = !r
        // Nút trong cột bên trái thì ô chữ nằm bên phải, không đè lên các nút còn lại. Máy hẹp quá thì để như các nút khác
        const cot = r && d instanceof Element && !!d.closest('#zoom'), con = cot ? W - r[2] - 55 : 0; o.style.maxWidth = con >= 216 ? con + 'px' : ''
        const w = o.offsetWidth, c = o.offsetHeight; if (!r) return dat(o, (W - w) / 2, H * 0.28)
        vong.style.width = r[2] - r[0] + 'px'; vong.style.height = r[3] - r[1] + 'px'; vong.style.borderRadius = r[4] ? '50%' : '18px'; dat(vong, r[0], r[1])
        const gx = (r[0] + r[2]) / 2, gy = (r[1] + r[3]) / 2, K = 46, ngang = kep(gx - w / 2, 8, W - w - 8), docY = kep(gy - c / 2, 8, H - c - 8), duoi = [r[3] + K + c < H - 8, ngang, r[3] + K, gx - 19, r[3] + 4, 180], tren = [r[1] - K - c > 8, ngang, r[1] - K - c, gx - 19, r[1] - 42, 0], trai = [r[0] - K - w > 8, r[0] - K - w, docY, r[0] - 42, gy - 19, -90], phai = [r[2] + K + w < W - 8, r[2] + K, docY, r[2] + 4, gy - 19, 90]
        const q = [...(cot ? [phai] : []), ...(gy < H / 2 ? [duoi, tren] : [tren, duoi]), trai, phai].find(q => q[0]) || (gy < H / 2 ? [0, ngang, H - c - 8, gx - 19, r[3] + 4, 180] : [0, ngang, 8, gx - 19, r[1] - 42, 0]); dat(o, q[1], q[2]); dat(mui, q[3], q[4], q[5])
    }
    function nhip(dt) {
        lucDau += dt; if ((cho -= dt) > 0) return; cho = 0.08; if (!X.choi() || window.KHONG_HD) { goc.hidden = true; return }
        const ck = chamKe(); if (ck && dang !== ck) { tro = dang && [dang, dang !== 'pho' ? 0 : b < 2 && !X.duoc('bep') ? 2 : b]; batDau(ck); tuCham = true }
        if (capMoi && ranh()) return moLenCap(); if (!dang) { if (!ranh() || X.menuHat()) return; const k = xemLai || ke(); if (!k) return; batDau(k) }
        const vuong = () => X.menuHat() && !BAI[dang].buoc[b].menu || X.ban() && !(BAI[dang].buoc[b].tro && X.dangTro())
        if (vuong() && !BAI[dang].buoc[b].xong(S) || X.xeBat() && dang !== 'xe' || X.oCho() && !BAI[dang].pho) { goc.hidden = true; return }
        for (let i = 0; i < 4 && dang; i++) { const B = BAI[dang].buoc[b]; if (B.xong(S)) sang(); else if (B.lui?.()) buocMoi(0); else break } if (dang) { if (vuong()) goc.hidden = true; else ve() }
    }
    /* Bảng lên cấp: ghi rõ vừa mở gì. Lên nhiều cấp một lúc thì gộp vào một bảng, các bài hướng dẫn xếp hàng phía sau */
    const moiMo = (a, c) => Object.values(MO).filter(d => d.cap > a && d.cap <= c)
    function lenCap(a, c) { if (moiMo(a, c).length) capMoi = [Math.min(a, capMoi?.[0] ?? a), c] }
    function moLenCap() {
        const [a, c] = capMoi, giong = Object.keys(CAY).filter(k => CAY[k].cap > a && CAY[k].cap <= c).map(k => X.tenMon(k).toLowerCase()); capMoi = null; cho = 0.3; if (dang) buocMoi(0)
        moBang(`Lên cấp ${c}!`, h('p', 'cach', 'Bạn vừa mở khoá:'), h('div', 'mo-moi', ...moiMo(a, c).map(d => h('div', '', h('span', 'bt', d.bt), h('b', '', d.ten), h('small', '', d.ta)))), ...(giong.length ? [h('p', 'cach', 'Hạt giống mới: ' + giong.join(', ') + '.')] : []), nut(conLai().length ? 'Xem hướng dẫn' : 'Chơi tiếp', 'muc xanh', dongBang))
    }
    /* Mục Hướng dẫn: xem lại từng phần đã mở, phần chưa mở chỉ hiện món sắp tới */
    const MEO = [['ruong', 'Tắt game cây vẫn lớn. Trời mưa tưới giúp cả ruộng, mưa xong có cầu vồng thì được gấp đôi điểm.'], ['ruong', 'Món có ⭐ trong kho hôm nay được giá gấp rưỡi.'], ['ruong', 'Muốn dời ô đất, cây, chuồng hay đồ trang trí: giữ ngón tay 1 giây vào món đó, rồi chọn Di chuyển hoặc Thu về kho.'], ['don', `Mỗi ngày trong game dài ${DON.phut} phút, có một đơn hàng.`], ['dat', `Mỗi cấp được mua thêm ${DAT.moiCap} ô đất.`], ['nuoi', 'Con mới mua còn nhỏ, cho ăn thì lớn. Heo lớn thì bắt lấy thịt, bò cho sữa, gà cho trứng, cừu cho len.'], ['pho', 'Ra phố lúc nào cũng được, cây ở trại vẫn lớn. Bạn nào cũng đang ở phố thì gặp nhau.'], ['bep', 'Nên nấu sẵn vài món để dành cho đơn hàng.'], ['bep', `Tiệm nông sản mỗi phiên mua ${CHO.mon} món nấu, cứ ${CHO.phut} phút đổi món một lần.`], ['ao', 'Cho cá ăn thì cá mau lớn.'], ['quanao', 'Quần áo mua rồi là của riêng bạn, còn xu và nông trại là của cả nhà.'], ['pet', 'Thú cưng là của riêng bạn, đi theo và thỉnh thoảng nhặt được xu.']]
    function moHuongDan() {
        const ke1 = Object.keys(HD).filter(k => t.cap < MO[HD[k]].cap), sap = Math.min(...ke1.map(k => MO[HD[k]].cap)), the = k => { const m = MO[HD[k]], khoa = t.cap < m.cap, e = h('button', khoa ? 'khoa' : '', h('span', 'bt', k === 'gieo' ? '🌱' : m.bt), BAI[k].ten, h('small', '', khoa ? `🔒 Cấp ${m.cap}` : daXem(k) ? 'Xem lại' : 'Chưa xem')); e.onclick = () => { if (khoa) return X.khoaMo(HD[k]); if (X.oCho() && !BAI[k].pho) return tin('Về trại rồi xem phần này nhé'); if (X.xeBat() && k !== 'xe') return tin('Xuống xe rồi xem phần này nhé'); dang = null; xemLai = k; cho = 0; dongBang() }; return e }
        moBang('Hướng dẫn', h('p', 'cach', 'Bấm vào phần muốn xem, game sẽ chỉ từng bước.'), h('div', 'luoi ba', ...Object.keys(HD).filter(k => t.cap >= MO[HD[k]].cap || MO[HD[k]].cap === sap).map(the)), ...MEO.filter(([k]) => X.duoc(k)).map(([, c]) => h('p', '', c)))
    }
    return { get chanXe() { return !window.KHONG_HD && (!daXem('gieo') || ['gieo', 'ban', 'dat', 'voi'].includes(dang)) }, get choBang() { return !!capMoi }, nhip, lenCap, moHuongDan, viec(k, n = 1) { if (k in S) S[k] += n }, get dang() { return dang }, get buoc() { return b }, get hien() { return !goc.hidden }, get dich() { return dang ? BAI[dang].buoc[b].den() : null }, conLai, BAI, boQua: () => het(true) }
}
