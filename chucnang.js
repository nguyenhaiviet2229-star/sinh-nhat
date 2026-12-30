// Chức năng thêm của Nông Trại Thị Cà: đất, kho, xưởng, ao cá, việc ngày, nâng cấp, thú cưng, cầu vồng
import { T, vl, VL, luoi, hop, tru, cau as khoiCau, nhom, ong, hoaTiet, gopKhoi } from './chung.js'
import { soCon, conDoi, soLon, CAY, QUA, NUOI, GIA_VOI, BAN_DO, DAT, CA, TRAI_CA, CHO_AO, AN_CA, DON, CB, NANG, giaNang, NHOM_BEP, CHO, MO, phienCho, monCho, nhanCho, laCay, PET, PHAN, VIEC, DANH, TUOI_BOT, so, phutChu, demNguoc } from './luat.js'
import { ca } from './vatnuoi.js'
import { thuCung, theoChu, choThu } from './thucung.js'
import { batch, datCho, xongCho, napDat, tamLuoi } from './thegioi.js'
import { dongGoi } from './cay.js'
const MAC = { voi: {}, kho: {}, cat: false, bep: [], nang: {}, phan: 0, pet: null, tk: {}, cho: null, danh: [], sotay: {}, anDan: {}, quay: [], con: [] }
export function macDinh(t) { t.dan ??= {}; t.ao ??= []; t.hc ??= [t.soDon || 0, 0, 0]; if (t.kho) delete t.kho.ung; for (const k in NUOI) t.dan[k] ??= t.nuoi?.[k] ? 1 : 0;
    // bản lưu cũ đang nuôi dở thì giữ lại 1 con
    for (const k in MAC) if (t[k] === undefined || t[k] === null && MAC[k] !== null) t[k] = structuredClone(MAC[k]); t.khoDo ??= {}; t.khoO ??= []; return t }
export function taoChucNang(X) {
    const { t, s, W, toi, tin, reo, not, bat, h, nut, moBang, dongBang, themXp, hienSo, chuBay, tenMon, hinh, nay, tamO, veLai, chin, AO, coDo, daDat, vaoXay, duoc, khoaMo, capCa } = X
    const luu = () => X.luu(), bac = k => t.nang[k] || 0, ngay = () => new Date().toLocaleDateString('sv')
    const NGUON = k => CAY[k] || QUA[k] || CA[k] || CB[k], NGAU = n => Math.floor(Math.random() * n), dangGiaCao = k => !!t.cho?.mon.includes(k)
    const giaBan = k => Math.round(NGUON(k).ban * (1 + bac('gio') * 0.04) * (dangGiaCao(k) ? 1.5 : 1))
    const themXu = n => { t.xu += n; dem('xu', n) }, hinhMon = k => CB[k] ? h('span', 'bt', NGUON(k).bt) : X.anh(hinh(k)), the = (hinhVe, ten, ...dong) => h('button', '', hinhVe, ten, ...dong.filter(Boolean).map(d => h('small', '', d)))
    const bieu = b => h('span', 'bt', b), doan = c => h('p', '', c), lai = f => { hienSo(); luu(); f() }
    /* Đếm việc, việc trong ngày, thành tích */
    function dem(k, n = 1) {
        t.tk[k] = (t.tk[k] || 0) + n; X.viecLam(k, n); luu()
        DANH.forEach(([m, can, ten, xu], i) => { if (m === k && t.tk[k] >= can && !t.danh.includes(i)) { t.danh.push(i); t.xu += xu; reo() } })
    }
    function kiemNgay() {
        const n = ngay()
        if (t.cho?.ngay !== n) { const ds = [...Object.keys(CAY), ...Object.keys(QUA)].filter(k => CAY[k] ? CAY[k].cap <= t.cap : laCay(k) ? k === 'tao' || t.tt.some(d => d.k === 'c_' + k) : Object.keys(NUOI).some(n => NUOI[n].sp === k && soCon(t, n))); t.cho = { ngay: n, mon: Array.from({ length: Math.min(3, ds.length) }, () => ds.splice(NGAU(ds.length), 1)[0]) }; luu() }
    }
    /* Nhận một món: luôn cất kho, kho chứa bao nhiêu cũng được */
    function nhan(k, x, y, z, n = 1) {
        t.kho[k] = (t.kho[k] || 0) + n; chuBay(x, y, z, `+${n} ${tenMon(k).toLowerCase()}`); luu()
        themXp(n * NGUON(k).xp * (cauVong > 0 ? 2 : 1))
    }
    /* Đất */
    const soDat = () => t.dat.reduce((a, d) => a + (d ? 1 : 0), 0) + t.khoO.length, toiDaDat = () => Math.min(DAT.max, DAT.dau + t.cap * DAT.moiCap), bienGioi = () => BAN_DO
    // Giá mở n ô: ô có sẵn trong kho thì không tốn xu
    const giaDat = n => { let g = 0; for (let i = 0; i < n - t.khoO.length; i++) g += DAT.gia(Math.max(0, soDat() - DAT.dau + i)); return g }, thieuDat = n => { const moi = Math.max(0, n - t.khoO.length), g = giaDat(n); return moi && !duoc('dat') ? `${MO.dat.ten} mở ở cấp ${MO.dat.cap}` : soDat() + moi > toiDaDat() ? toiDaDat() >= DAT.max ? `Trang trại có tối đa ${DAT.max} ô đất` : `Cấp ${t.cap} có tối đa ${toiDaDat()} ô đất, lên cấp để mở thêm nhé` : t.xu < g ? `Cần ${so(g)} xu, bạn chưa đủ` : '' }
    const datDuoc = (a, b) => { const [x, z] = tamLuoi(a, b); return !X.vuongDo({ k: 'dat', x, z, g: 0 }) }
    function datO(o) { let i = t.dat.indexOf(null); if (i < 0) i = t.dat.length; t.dat[i] = o; t.o[i] = (t.khoO.length ? t.khoO.pop() : null) || {}; const [x, z] = tamLuoi(...o); bat(x, 0.2, z, 12, ['#a5622c', '#8bd450', '#ffd23f'], { r: 0.1, cao: 3 }) }
    const xongDat = () => { napDat(t.dat); W.veDatMo(); veLai(); luu() }
    function muaDat(ds) {
        ds = ds.filter(o => datDuoc(...o)); if (!ds.length) return false; const loi = thieuDat(ds.length); if (loi) return tin(loi, 3), false; const moi = Math.max(0, ds.length - t.khoO.length); t.xu -= giaDat(ds.length); ds.forEach(datO); xongDat(); if (moi) dem('dat', moi); hienSo(); return true
    }
    function thuO(i) { t.khoO.push(t.o[i]?.k ? t.o[i] : null); delete t.o[i]; t.dat[i] = null; xongDat() }
    function doiO(i, o) { t.dat[i] = o; xongDat() }
    function muaVoi(o) { const g = GIA_VOI; if (t.voi.mo || khoaMo('voi')) return; if (t.xu < g) return tin(`Cần ${so(g)} xu, bạn chưa đủ`); t.xu -= g; t.voi.mo = 1; reo(); lai(() => moDat(o)) }
    function moDat(o) {
        if (khoaMo('dat')) return
        const gia = giaDat(1) ? so(giaDat(1)) + ' xu' : 'lấy từ kho'
        moBang('Mở rộng đất', doan(o ? 'Mở ruộng ngay chỗ vừa chạm:' : 'Chạm vào chỗ cỏ trống nào cũng mở được ruộng ở đó, hoặc bấm nút này rồi chọn chỗ đặt:'), nut(`Mua 1 ô đất: ${gia}`, 'muc xanh', () => { if (!o) return X.vaoXay('dat'); if (muaDat([o])) { reo(); dongBang() } }), doan(`Bạn có ${soDat()}/${toiDaDat()} ô đất${t.khoO.length ? `, ${t.khoO.length} ô đang ở trong kho` : ''}. Mỗi cấp được thêm ${DAT.moiCap} ô.`), t.voi.mo ? doan('Cả ruộng đã có vòi tưới tự động.') : duoc('voi') ? nut(`Lắp vòi tưới tự động ${so(GIA_VOI)} xu`, 'muc mua-voi', () => muaVoi(o)) : nut(`🔒 Vòi tưới tự động mở ở cấp ${MO.voi.cap}`, 'muc khoa', () => khoaMo('voi')))
    }
    /* Kho */
    /* Nông sản trong kho chia 3 nhóm; mở kho mà nhóm đang xem trống thì nhảy sang nhóm có đồ */
    const NHOM_NONG = [['cay', '🌱', 'Cây trồng'], ['qua', '🍎', 'Cây ăn quả'], ['vat', '🐔', 'Vật nuôi']], nhomNong = k => laCay(k) ? 'qua' : CAY[k] ? 'cay' : 'vat'; let nhomKho = 'cay'
    /* Bán lẻ từng cái mà chạm tới phần đơn hàng đang cần thì nhắc trước. Dừng một chút rồi bấm lại mới bán, bấm liên tay thì không lỡ bán mất */
    let nhacK = '', nhacLuc = 0, nhacCho = false; function giuDon(k) { const can = X.canDon(k); if (!can || t.kho[k] > can) return false; const g = performance.now(), qua = g - nhacLuc; nhacLuc = g; if (nhacK === k && qua < 5000 && (nhacCho || qua > 700)) { nhacCho = true; return false } nhacK = k; nhacCho = false; tin(`Đơn hàng đang cần ${can} ${tenMon(k).toLowerCase()}. Vẫn muốn bán thì lát bấm lại`); return true }
    function moKho(muc = 'nong', giu) {
        if (X.oCho()) return // ở phố không có Kho, bán món thì vào tiệm nông sản
        const ve = () => moKho(muc, true)
        if (muc === 'tt' || muc === 'dat') return moBang(muc === 'tt' ? 'Kho: Trang trí' : 'Kho: Cây, chuồng', ...X.phanKhoDo(muc))
        const mon = muc === 'mon', het = Object.keys(t.kho).filter(k => t.kho[k] > 0 && NGUON(k) && !!CB[k] === mon); if (!mon && !giu && !het.some(k => nhomNong(k) === nhomKho)) nhomKho = NHOM_NONG.find(([n]) => het.some(k => nhomNong(k) === n))?.[0] || 'cay'
        const ds = mon ? het : het.filter(k => nhomNong(k) === nhomKho), tenNhom = NHOM_NONG.find(([n]) => n === nhomKho)[2].toLowerCase(), ban = (k, n) => { n = Math.min(n, t.kho[k]); if (n < 1) return; t.kho[k] -= n; if (!t.kho[k]) delete t.kho[k]; themXu(giaBan(k) * n); not(880, 0.1, 0, 'triangle', 0.12, 1200) }
        const o = h('div', 'luoi', ...ds.map(k => { const b = the(hinhMon(k), tenMon(k) + (dangGiaCao(k) ? ' ⭐' : ''), mon ? `Có ${t.kho[k]}${duoc('pho') ? ', bán ở phố' : ''}` : `Có ${t.kho[k]}, bán ${so(giaBan(k))} xu`, X.canDon(k) ? `Đơn cần ${X.canDon(k)}` : ''); b.onclick = () => { if (mon) return moCho(); if (giuDon(k)) return; ban(k, 1); lai(ve) }; return b }))
        if (mon) return moBang('Kho: Món ăn', doan(ds.length ? 'Món ăn bán ở khu phố. Bấm vào món để xem tiệm đang mua gì.' : duoc('bep') ? 'Chưa có món nào. Bấm nút Nấu ăn ngoài trại để nấu nhé.' : `Chưa có món nào. Lên cấp ${MO.bep.cap} mở Nấu ăn nhé.`), o)
        moBang('Kho: Nông sản', h('div', 'nhomcon', ...NHOM_NONG.map(([n, bt, ten]) => X.nutTab(bt, ten, n === nhomKho, () => { nhomKho = n; not(620, 0.07); ve() }))), doan(ds.length ? 'Hái về là vào đây. Bấm nông sản để bán 1, món có ⭐ hôm nay được giá gấp rưỡi.' : het.length ? `Chưa có gì ở nhóm ${tenNhom}.` : 'Chưa có nông sản nào. Đi hái về là vào đây ngay.'), o, ...(ds.length ? [nut(`Bán hết ${tenNhom}, chừa đồ của đơn hàng`, 'muc do', () => { for (const k of ds) ban(k, t.kho[k] - X.canDon(k)); lai(ve) })] : []))
    }

    /* Xưởng nấu ăn */
    const soBep = () => 2 + bac('xuong')
    function layMon() { let n = 0; for (const b of [...t.bep]) if (nay() >= b.xong) { t.bep.splice(t.bep.indexOf(b), 1); t.kho[b.k] = (t.kho[b.k] || 0) + 1; themXp(CB[b.k].xp); dem('bep'); n++ } if (n) { not(784, 0.12, 0, 'triangle', 0.13, 1047) } return n }
    function nau(k) { const d = CB[k]; if (t.cap < d.cap) return tin(`${d.ten} mở ở cấp ${d.cap}`); if (t.bep.length >= soBep()) return tin('Hết bếp trống rồi, chờ món đang nấu xong nhé'); const thieu = Object.entries(d.can).find(([m, n]) => (t.kho[m] || 0) < n); if (thieu) return tin(`Kho thiếu ${tenMon(thieu[0]).toLowerCase()}. Nhớ bật "cất vào kho"`, 3); for (const [m, n] of Object.entries(d.can)) if (!(t.kho[m] -= n)) delete t.kho[m]; t.bep.push({ k, xong: nay() + d.phut * 6e4 }); not(300, 0.2, 0, 'triangle', 0.12, 500); lai(() => moXuong(k)); document.querySelector('#bang .ds-nau')?.scrollIntoView({ block: 'nearest' }) }
    /* Bấm biểu tượng để chọn món, bên dưới hiện nguyên liệu và nút nấu */
    /* Món đang nấu: nồi bốc hơi, vạch chạy và đồng hồ đếm ngược, xong thì chạm để lấy. Không tự lấy, kẻo hai máy cùng mở bảng thì lấy trùng */
    let dsNau = []; const xemNau = ({ b, o, dem, xong }) => { const con = b.xong - nay(); if (con > 0) { dem.textContent = demNguoc(con); o.style.setProperty('--p', Math.min(1, Math.max(0, 1 - con / (CB[b.k].phut * 6e4)))) } else if (!xong.v) { xong.v = true; o.classList.add('xong'); o.style.setProperty('--p', 1); dem.textContent = 'Xong! Chạm lấy' } }
    const oNau = b => { const dem = h('em', ''), o = h('button', 'o-nau', h('span', 'noi', h('i', 'hoi'), h('i', 'hoi'), h('i', 'hoi'), bieu(CB[b.k].bt)), h('b', '', CB[b.k].ten), dem, h('u', '')), q = { b, o, dem, xong: { v: false } }; o.type = 'button'; o.onclick = () => { if (nay() >= b.xong) lai(() => moXuong(monChon)) }; xemNau(q); return q }
    function nhipBep() { if (!dsNau[0]?.o.isConnected || !X.bangMo()) return; if (t.bep.length !== dsNau.length) return moXuong(monChon); dsNau.forEach(xemNau) }
    let nhomBep = 'nuoc', monChon = null; const nhomCua = k => Object.keys(NHOM_BEP).find(n => NHOM_BEP[n].mon.includes(k))
    function moXuong(k) {
        if (khoaMo('bep')) return
        if (CB[k]) { monChon = k; nhomBep = nhomCua(k) } else if (NHOM_BEP[k]) nhomBep = k; const { ten, mon } = NHOM_BEP[nhomBep], ds = [...mon].sort((a, b) => CB[a].cap - CB[b].cap); if (!mon.includes(monChon)) monChon = ds[0]; layMon(); hienSo()
        dsNau = t.bep.map(oNau).sort((a, b) => a.b.xong - b.b.xong); const m = monChon, d = CB[m], khoa = t.cap < d.cap, can = Object.entries(d.can), du = can.every(([q, n]) => (t.kho[q] || 0) >= n), cho = dsCho().includes(m)
        moBang('Nấu ăn: ' + ten, h('p', 'bep', t.bep.length ? `Đang nấu ${t.bep.length}/${soBep()} bếp` : `Bếp 0/${soBep()} đang trống`), ...(dsNau.length ? [h('div', 'ds-nau', ...dsNau.map(q => q.o))] : []), h('div', 'luoi mon4', ...ds.map(q => { const b = h('button', (t.cap < CB[q].cap ? 'khoa ' : '') + (q === m ? 'chon' : ''), bieu(CB[q].bt), CB[q].ten); b.onclick = () => moXuong(q); return b })),
            h('div', 'cong-thuc', h('div', '', bieu(d.bt), h('b', '', d.ten), h('small', '', `Nấu ${phutChu(d.phut)}${!duoc('pho') ? '' : cho ? `. Tiệm đang mua ${so(giaCho(m))} xu` : '. Phiên này tiệm chưa mua'}`)), h('div', 'can', ...can.map(([q, n]) => h('span', (t.kho[q] || 0) >= n ? 'du' : '', hinhMon(q), `${tenMon(q)} ${Math.min(n, t.kho[q] || 0)}/${n}`))), nut(khoa ? `Mở ở cấp ${d.cap}` : du ? 'Nấu' : 'Chưa đủ nguyên liệu', 'muc' + (!khoa && du ? ' xanh' : ''), () => nau(m))), ...(duoc('pho') ? [nut('🏪 Xem tiệm đang mua gì', 'muc', () => moCho())] : []))
    }
    /* Chợ nông sản: mỗi phiên mua 6 món nấu, bán là có xu ngay */
    let nhoCho = ''; let ds6 = []; const phien = () => phienCho(nay()), dsCho = () => { const c = phien() + '/' + t.cap; if (c !== nhoCho) { nhoCho = c; ds6 = monCho(phien(), t.cap) } return ds6 }, giaCho = k => Math.round(giaBan(k) * nhanCho(k, phien()) * (1 + bac('quay') * 0.05)), choMua = () => dsCho().some(k => t.kho[k] > 0)
    const conCho = () => { const g = Math.max(0, Math.ceil(((phien() + 1) * CHO.phut * 6e4 - nay()) / 1000)); return `${Math.floor(g / 60)}:${String(g % 60).padStart(2, '0')}` }; let gioCho = null, phienMo = 0
    function banCho(k, n = 1) { n = Math.min(n, t.kho[k] || 0); if (n < 1 || !duoc('pho') || !dsCho().includes(k)) return 0; const g = giaCho(k) * n; if (!(t.kho[k] -= n)) delete t.kho[k]; themXu(g); not(880, 0.1, 0, 'triangle', 0.12, 1200); return g }
    // Đồng hồ đếm ngược, hết phiên thì đổi món ngay trên bảng. Món bày ở quầy đời trước thì trả đủ xu một lần
    function nhipCho() { if (t.quay.length && X.choi() && X.laTruong()) { themXu(t.quay.reduce((a, q) => a + (q.gia || 0), 0)); t.quay = []; hienSo() } if (gioCho?.isConnected && X.bangMo()) { if (phien() !== phienMo) moCho(); else gioCho.textContent = conCho() } }
    function moCho() {
        if (khoaMo('pho')) return
        const oCho = X.oCho(); phienMo = phien(); gioCho = h('b', 'gio-cho', conCho())
        const ds = [...dsCho()].sort((a, b) => CB[a].cap - CB[b].cap), thua = k => Math.max(0, (t.kho[k] || 0) - X.canDon(k)), tong = ds.reduce((a, k) => a + thua(k) * giaCho(k), 0)
        moBang('Tiệm nông sản', h('p', '', `Phiên này tiệm mua ${ds.length} món. Đổi món sau `, gioCho), ...(!duoc('bep') && !Object.keys(CB).some(k => t.kho[k] > 0) ? [h('p', 'cho-bep', `Lên cấp ${MO.bep.cap} mở Nấu ăn rồi mang món ra đây bán nhé`)] : []), h('div', 'luoi ba', ...ds.map(k => { const n = t.kho[k] || 0, b = the(bieu(CB[k].bt), CB[k].ten, `${so(giaCho(k))} xu`, n ? oCho ? `Có ${n}, bấm để bán` : `Có ${n}` : t.cap < CB[k].cap ? `Nấu được ở cấp ${CB[k].cap}` : 'Chưa có, đi nấu'); b.className = n ? 'co' : t.cap < CB[k].cap ? 'khoa' : ''; b.onclick = () => { if (!n) return moXuong(k); if (!oCho) return tin('Ra phố mới bán được nhé'); if (giuDon(k)) return; banCho(k); lai(moCho) }; return b })), ...(!oCho ? [nut('Ra phố bán', 'muc xanh', X.raCho)] : tong ? [nut(`Bán hết được ${so(tong)} xu, chừa đồ của đơn hàng`, 'muc xanh', () => { let g = 0; for (const k of ds) g += banCho(k, thua(k)); reo(); lai(moCho) })] : []))
    }
    /* Chuồng và mua vật nuôi */
    function muaCon(k) { const d = NUOI[k], ten = d.ten.toLowerCase(); if (!daDat('ch_' + k)) return vaoXay('ch_' + k); if (soCon(t, k) >= d.max) return tin(`Chuồng chỉ nuôi được ${d.max} con ${ten}`); if (t.xu < d.giaCon) return tin(`Cần ${so(d.giaCon)} xu, bạn chưa đủ`); t.xu -= d.giaCon; t.con.push({ k, tu: 0, luc: 0 }); W.datDan(t.dan, t.con); reo(); tin(`${d.ten} con đang đói, cho ăn thì mới lớn nhé`); lai(moNuoi) }
    function moNuoi() { if (khoaMo('nuoi')) return; moBang('Vật nuôi', doan(`Mỗi loài ở một chuồng riêng, đặt đâu cũng được. Con mới mua còn nhỏ, cho ăn thì lớn dần. Heo lớn thì bắt lấy thịt, bắt rồi mua con khác. Con khác lớn rồi thì cho ăn để lấy trứng, sữa, len, mật. 1 ngày trong game là ${DON.phut} phút.`), h('div', 'luoi', ...Object.entries(NUOI).sort((a, b) => a[1].cap - b[1].cap).map(([k, d]) => { const khoa = t.cap < d.cap && !coDo('ch_' + k), co = daDat('ch_' + k), co1 = soCon(t, k), nho = co1 - soLon(t, k, nay()), b = the(X.anh(X.hinhCon(k)), co ? `${d.ten} ${co1}/${d.max}` : d.ten, khoa ? `Mở ở cấp ${d.cap}` : !co ? coDo('ch_' + k) ? 'Lấy chuồng từ kho' : `Mua chuồng ${so(d.giaChuong)} xu` : co1 >= d.max ? 'Đã đủ đàn' : `Mua 1 con ${so(d.giaCon)} xu`, d.thit ? `Nuôi ${d.lon} ngày thì bắt, mỗi con ${d.thit} ${QUA[d.sp].ten.toLowerCase()}` : `Lớn sau ${d.lon} ngày, rồi mỗi ${d.ngay} ngày cho ${QUA[d.sp].ten.toLowerCase()}`, co && nho ? `Còn ${nho} con nhỏ` : ''); if (khoa) b.className = 'khoa'; b.onclick = () => muaCon(k); return b }))) }
    /* Nâng cấp, phân bón, thú cưng */
    function moTiem() {
        if (khoaMo('phanbon')) return
        const mua = (g, f, k = 'phanbon') => { if (khoaMo(k)) return; if (t.xu < g) return tin(`Cần ${so(g)} xu, bạn chưa đủ`); t.xu -= g; f(); not(660, 0.1, 0, 'triangle', 0.13, 990); lai(moTiem) }, gp = PHAN.gia * PHAN.goi
        const phan = the(bieu('💩'), 'Phân bón', `${PHAN.goi} bao ${so(gp)} xu`, `Đang có ${t.phan}`); phan.onclick = () => mua(gp, () => { t.phan += PHAN.goi })
        moBang('Cửa hàng', doan('Mỗi bao phân bón cho một cây, bón xong cây chín luôn. Ra ruộng rồi bấm nút Bón.'), h('div', 'luoi', phan, ...Object.entries(NANG).map(([k, d]) => { const n = bac(k), g = giaNang(k, n), b = the(bieu(d.bt), `${d.ten} ${n}/${d.max}`, d.ta, !duoc('nangcap') ? `Mở ở cấp ${MO.nangcap.cap}` : n >= d.max ? 'Đã tối đa' : so(g) + ' xu'); if (!duoc('nangcap')) b.className = 'khoa'; b.onclick = () => n >= d.max ? tin('Đã nâng tối đa rồi') : mua(g, () => { t.nang[k] = n + 1 }, 'nangcap'); return b })))
    }
    // Thú cưng là của riêng từng người, ghi trong t.nv.pet. Đổi cảnh trại hay chợ thì mang theo
    let pet = null, choXu = 90; const pp = choThu(toi.x, toi.z); function dungPet(doiCho) { const k = PET[t.nv.pet] ? t.nv.pet : ''; if ((pet?.userData.k || '') !== k) { if (pet) { pet.removeFromParent(); pet.traverse(o => o.isMesh && o.geometry.dispose()); pet = null } if (k) pet = thuCung(k) } if (doiCho) Object.assign(pp, choThu(toi.x, toi.z)); if (pet) X.canhNay().add(pet) }
    /* Danh hiệu */
    const moDanh = () => moBang(`Danh hiệu (${t.danh.length}/${DANH.length})`, doan(`Huy chương giao hàng: ${DON.bac.map((b, i) => `${b.bt} ${so(t.hc[i])}`).join('   ')}`), h('div', 'duong', ...DANH.map(([k, n, ten, xu], i) => h('div', t.danh.includes(i) ? 'qua' : '', h('b', '', t.danh.includes(i) ? '✓' : '•'), h('span', '', `${ten}: ${{ dat: 'mở thêm đất', xu: 'bán hàng được xu' }[k] || VIEC[k].toLowerCase()} ${so(Math.min(n, t.tk[k] || 0))}/${so(n)}, thưởng ${so(xu)} xu`)))))
    /* Ao cá */
    const oAo = (x, z) => Math.hypot(x - AO[0], z - AO[1]) < AO[2] + 0.75, choAo = () => CHO_AO + 4 * bac('ao'), caLon = q => nay() >= q.xong, dongCa = {}
    const viecAo = () => t.ao.some(caLon) ? 'votca' : t.ao.some(q => !q.an) ? 'choca' : 'nuoica'
    const nhacAo = () => { const v = viecAo(); return v === 'votca' || !t.ao.length ? '' : v === 'choca' ? `Cho cá ăn ${t.ao.filter(q => !q.an).length * AN_CA} xu` : `Cá ${phutChu(Math.max(0, Math.min(...t.ao.map(q => q.xong)) - nay()) / 6e4).replace(' giây', 's')}` }
    function lamAo(v) {
        const toe = n => bat(AO[0], 0.2, AO[1], n, ['#c9efff', '#fff', '#6cc8f5'], { r: 0.06, cao: 4, xa: 2 })
        if (v === 'votca') { const ds = t.ao.filter(caLon); if (!ds.length) return; t.ao = t.ao.filter(q => !caLon(q)); toe(24); ds.forEach((q, i) => nhan(q.k, toi.x + (i % 3 - 1) * 0.6, 1.4 + Math.floor(i / 3) * 0.35, toi.z)); dem('cau', ds.length); not(660, 0.1, 0, 'triangle', 0.14, 990); hienSo(); luu() }
        else if (v === 'choca') { const ds = t.ao.filter(q => !q.an && !caLon(q)), g = ds.length * AN_CA; if (t.xu < g) return tin(`Thức ăn cho cá giá ${g} xu, bạn chưa đủ`); t.xu -= g; for (const q of ds) { q.an = 1; q.xong -= (q.xong - nay()) * TUOI_BOT } toe(12); not(420, 0.09, 0, 'triangle', 0.14, 560); hienSo(); luu() }
        else moAo()
    }
    function thaCa(k) { const d = CA[k]; if (!daDat('ch_ca')) return vaoXay('ch_ca'); if (t.cap < capCa(k)) return tin(`${d.ten} mở ở cấp ${capCa(k)}`); if (t.ao.length >= choAo()) return tin('Ao đầy rồi, vớt cá lớn lên trước nhé'); if (t.xu < d.giong) return tin(`Cần ${d.giong} xu, bạn chưa đủ`); t.xu -= d.giong; t.ao.push({ k, t0: nay(), xong: nay() + d.phut * 6e4, an: 0 }); not(500, 0.12, 0, 'sine', 0.12, 260); lai(moAo) }
    function moAo() { if (khoaMo('ao')) return; if (!daDat('ch_ca')) { const kho = coDo('ch_ca'), khoa = t.cap < TRAI_CA.cap; return moBang('Ao cá', doan(kho ? 'Ao đang ở trong kho, lấy ra đặt đâu cũng được.' : 'Mua ao cá rồi đặt ở đâu tuỳ bạn, có ao mới thả cá nuôi được.'), nut(kho ? 'Lấy ao ra đặt' : khoa ? `Ao cá mở ở cấp ${TRAI_CA.cap}` : `Mua ao cá ${so(TRAI_CA.gia)} xu`, 'muc' + (khoa ? '' : ' xanh'), () => vaoXay('ch_ca'))) } moBang(`Ao cá (${t.ao.length}/${choAo()})`, doan('Bấm để thả cá giống. Ra ao cho cá ăn thì cá mau lớn, lớn rồi vớt lên bán hoặc nấu ăn.'), h('div', 'luoi', ...Object.entries(CA).map(([k, d]) => { const khoa = t.cap < capCa(k), n = t.ao.filter(q => q.k === k).length, b = the(X.anh(hinh(k)), d.ten, khoa ? `Mở ở cấp ${capCa(k)}` : `Giống ${d.giong} xu`, `Bán ${so(giaBan(k))} xu, ${phutChu(d.phut)}`, n && `Đang nuôi ${n}`); if (khoa) b.className = 'khoa'; b.onclick = () => thaCa(k); return b }))) }
    function veCa(g) { const so1 = {}; t.ao.forEach((q, i) => { if (!CA[q.k] || AO[0] > 900) return; const b = dongCa[q.k] ??= batch(s, dongGoi(ca(CA[q.k].mau)), CHO_AO + 4 * NANG.ao.max, { bong: false, dong: true }), lon = Math.min(1, Math.max(0, (nay() - q.t0) / (q.xong - q.t0))), r = 0.55 + (i * 0.37 % 1) * 1.25, a = i * 2.4 + g * (0.22 + (i % 3) * 0.07); datCho(b, so1[q.k] ??= 0, AO[0] + Math.sin(a) * r, 0.1 + (lon >= 1 ? Math.max(0, Math.sin(g * 1.7 + i)) * 0.12 : 0), AO[1] + Math.cos(a) * r, a + Math.PI / 2 + Math.sin(g * 6 + i) * 0.12, 0.7 + lon * 0.75); so1[q.k]++ }); for (const k in dongCa) xongCho(dongCa[k], so1[k] || 0) }
    /* Cầu vồng sau mưa */
    let cauVong = 0; const cv = nhom(); ['#ff5a4a', '#ff9a3a', '#ffe14d', '#6ed44a', '#4aa8ff', '#9a6af0'].forEach((m, i) => { const o = new T.Mesh(new T.TorusGeometry(46 - i * 1.5, 0.78, 5, 40, Math.PI), new T.MeshBasicMaterial({ color: m, transparent: true, opacity: 0, depthWrite: false, fog: false })); cv.add(o) }); cv.position.set(4, -4, -85); cv.visible = false; s.add(cv)
    const hienCauVong = () => { if (W.toi > 0.4) return; cauVong = 60; reo() }
    /* Mỗi khung hình */
    let cho1 = 0, choNgay = 0
    function chay(dt, g) {
        veCa(g)
        if (cauVong > 0) cauVong -= dt; const sang = Math.min(1, cauVong / 5) * 0.42; cv.visible = sang > 0; if (cv.visible) for (const o of cv.children) o.material.opacity = sang
        if (pet) { theoChu(pet, pp, toi, dt, g, X.oCho() ? 0.05 : 0); if (X.choi() && (choXu -= dt) < 0) { choXu = 90 + Math.random() * 60; const n = 5 + NGAU(6 + t.cap * 2); t.xu += n; pp.mung = 2; hienSo(); luu() } }
        if ((choNgay -= dt) < 0) { choNgay = 30; kiemNgay() }
        if ((cho1 -= dt) < 0) { cho1 = 1; nhipCho(); nhipBep(); if (t.voi.mo) for (let j = 0; j < t.dat.length; j++) { const o = t.o[j]; if (o?.k && !o.tuoi && !chin(o)) { o.tuoi = 1; o.t0 -= (o.t0 + o.dai - nay()) * TUOI_BOT; const [x, z] = tamO(j); if (Math.hypot(x - toi.x, z - toi.z) < 12) bat(x, 0.8, z, 3, ['#9fe0ff', '#fff'], { r: 0.05, cao: 1.8, song: 0.6 }); veLai(); luu() } } }
    }
    kiemNgay(); W.veDatMo(); W.datDan(t.dan, t.con); dungPet()
    return { chay, dem, nhan, giaBan, bienGioi, bac, moDat, moKho, moXuong, moTiem, moDanh, moNuoi, moCho, dungPet, mungPet() { pp.mung = 2.5 }, get pet() { return pet && { n: pet, ...pp } }, banCho, giaCho, dsCho, choMua, hinhMon, muaCon, datDuoc, giaDat, thieuDat, soDat, muaDat, doiO, thuO, muaVoi, nau, layMon, moAo, thaCa, lamAo, oAo, viecAo, nhacAo, hienCauVong, kiemNgay, get cauVong() { return cauVong } }
}
