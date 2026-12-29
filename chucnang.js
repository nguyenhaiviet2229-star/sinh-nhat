// Chức năng thêm của Nông Trại Thị Cà: đất, kho, xưởng, ao cá, việc ngày, nâng cấp, thú cưng, cầu vồng
import { T, vl, VL, luoi, hop, tru, cau as khoiCau, nhom, ong, hoaTiet, gopKhoi } from './chung.js'
import { CAY, QUA, NUOI, GIA_VOI, BAN_DO, DAT, CA, TRAI_CA, CHO_AO, AN_CA, DON, CB, NANG, giaNang, NHOM_BEP, CHO, phienCho, monCho, nhanCho, NV0, laCay, PET, PHAN, VIEC, DANH, TUOI_BOT, so, phutChu } from './luat.js'
import { thuCung, ca } from './vatnuoi.js'
import { batch, datCho, xongCho, napDat, tamLuoi } from './thegioi.js'
import { dongGoi } from './cay.js'
const MAC = { voi: {}, kho: {}, cat: false, bep: [], nang: {}, phan: 0, pet: null, tk: {}, cho: null, danh: [], sotay: {}, anDan: {}, quay: [] }
export function macDinh(t) { t.dan ??= {}; t.ao ??= []; t.hc ??= [t.soDon || 0, 0, 0]; if (t.kho) delete t.kho.ung; for (const k in NUOI) t.dan[k] ??= t.nuoi?.[k] ? 1 : 0;
    // bản lưu cũ đang nuôi dở thì giữ lại 1 con
    for (const k in MAC) if (t[k] === undefined || t[k] === null && MAC[k] !== null) t[k] = structuredClone(MAC[k]); t.khoDo ??= {}; t.khoO ??= []; return t }
export function taoChucNang(X) {
    const { t, s, W, toi, tin, reo, not, bat, h, nut, moBang, dongBang, themXp, hienSo, chuBay, tenMon, hinh, nay, tamO, veLai, chin, AO, QUAY, coDo, daDat, vaoXay } = X
    const luu = () => X.luu(), bac = k => t.nang[k] || 0, ngay = () => new Date().toLocaleDateString('sv')
    const NGUON = k => CAY[k] || QUA[k] || CA[k] || CB[k], NGAU = n => Math.floor(Math.random() * n), dangGiaCao = k => !!t.cho?.mon.includes(k)
    const giaBan = k => Math.round(NGUON(k).ban * (1 + bac('gio') * 0.04) * (dangGiaCao(k) ? 1.5 : 1)), sucKho = () => 200 + 40 * bac('kho'), trongKho = () => Object.values(t.kho).reduce((a, b) => a + b, 0)
    const themXu = n => { t.xu += n; dem('xu', n) }, hinhMon = k => CA[k] || CB[k] ? h('span', 'bt', NGUON(k).bt) : X.anh(hinh(k)), the = (hinhVe, ten, ...dong) => h('button', '', hinhVe, ten, ...dong.filter(Boolean).map(d => h('small', '', d)))
    const bieu = b => h('span', 'bt', b), doan = c => h('p', '', c), lai = f => { hienSo(); luu(); f() }
    /* Đếm việc, việc trong ngày, thành tích */
    function dem(k, n = 1) {
        t.tk[k] = (t.tk[k] || 0) + n; luu()
        DANH.forEach(([m, can, ten, xu], i) => { if (m === k && t.tk[k] >= can && !t.danh.includes(i)) { t.danh.push(i); t.xu += xu; tin(`Danh hiệu mới: ${ten}! Thưởng ${so(xu)} xu`, 4); reo() } })
    }
    function kiemNgay() {
        const n = ngay()
        if (t.cho?.ngay !== n) { const ds = [...Object.keys(CAY), ...Object.keys(QUA)].filter(k => CAY[k] ? CAY[k].cap <= t.cap : laCay(k) ? k === 'tao' || t.tt.some(d => d.k === 'c_' + k) : Object.keys(NUOI).some(n => (NUOI[n].sp === k || NUOI[n].sp2 === k) && t.dan[n])); t.cho = { ngay: n, mon: Array.from({ length: Math.min(3, ds.length) }, () => ds.splice(NGAU(ds.length), 1)[0]) }; luu() }
    }
    /* Nhận một món: luôn cất kho, kho đầy thì mới bán ngay (đồ đơn hàng cần vẫn cất) */
    function nhan(k, x, y, z) {
        if (X.thieuDon(k) > 0 || trongKho() < sucKho()) { t.kho[k] = (t.kho[k] || 0) + 1; chuBay(x, y, z, `+1 ${tenMon(k).toLowerCase()}`); luu() } else { const g = giaBan(k); themXu(g); chuBay(x, y, z, `+${so(g)} xu`) }
        themXp(NGUON(k).xp * (cauVong > 0 ? 2 : 1))
    }
    /* Đất */
    const soDat = () => t.dat.reduce((a, d) => a + (d ? 1 : 0), 0) + t.khoO.length, toiDaDat = () => Math.min(DAT.max, DAT.dau + t.cap * DAT.moiCap), bienGioi = () => BAN_DO
    // Giá mở n ô: ô có sẵn trong kho thì không tốn xu
    const giaDat = n => { let g = 0; for (let i = 0; i < n - t.khoO.length; i++) g += DAT.gia(Math.max(0, soDat() - DAT.dau) + i); return g }, thieuDat = n => { const moi = Math.max(0, n - t.khoO.length), g = giaDat(n); return soDat() + moi > toiDaDat() ? toiDaDat() >= DAT.max ? `Trang trại có tối đa ${DAT.max} ô đất` : `Cấp ${t.cap} có tối đa ${toiDaDat()} ô đất, lên cấp để mở thêm nhé` : t.xu < g ? `Cần ${so(g)} xu, bạn chưa đủ` : '' }
    const datDuoc = (a, b) => { const [x, z] = tamLuoi(a, b); return !X.vuongDo({ k: 'dat', x, z, g: 0 }) }
    function datO(o) { let i = t.dat.indexOf(null); if (i < 0) i = t.dat.length; t.dat[i] = o; t.o[i] = (t.khoO.length ? t.khoO.pop() : null) || {}; const [x, z] = tamLuoi(...o); bat(x, 0.2, z, 12, ['#a5622c', '#8bd450', '#ffd23f'], { r: 0.1, cao: 3 }) }
    const xongDat = () => { napDat(t.dat); W.veDatMo(); veLai(); luu() }
    function muaDat(ds) {
        ds = ds.filter(o => datDuoc(...o)); if (!ds.length) return false; const loi = thieuDat(ds.length); if (loi) return tin(loi, 3), false; const moi = Math.max(0, ds.length - t.khoO.length); t.xu -= giaDat(ds.length); ds.forEach(datO); xongDat(); if (moi) dem('dat', moi); hienSo(); return true
    }
    function thuO(i) { t.khoO.push(t.o[i]?.k ? t.o[i] : null); delete t.o[i]; t.dat[i] = null; xongDat() }
    function doiO(i, o) { t.dat[i] = o; xongDat() }
    function muaVoi(o) { const g = GIA_VOI; if (t.voi.mo) return; if (t.xu < g) return tin(`Cần ${so(g)} xu, bạn chưa đủ`); t.xu -= g; t.voi.mo = 1; reo(); tin('Cả ruộng đã có vòi tưới tự động'); lai(() => moDat(o)) }
    function moDat(o) {
        const gia = giaDat(1) ? so(giaDat(1)) + ' xu' : 'lấy từ kho'
        moBang('Mở rộng đất', doan(o ? 'Mở ruộng ngay chỗ vừa chạm:' : 'Chạm vào chỗ cỏ trống nào cũng mở được ruộng ở đó, hoặc bấm nút này rồi chọn chỗ đặt:'), nut(`Mua 1 ô đất: ${gia}`, 'muc xanh', () => { if (!o) return X.vaoXay('dat'); if (muaDat([o])) { reo(); tin('Đã đặt 1 ô ruộng, gieo hạt thôi'); dongBang() } }), doan(`Bạn có ${soDat()}/${toiDaDat()} ô đất${t.khoO.length ? `, ${t.khoO.length} ô đang ở trong kho` : ''}. Mỗi cấp được thêm ${DAT.moiCap} ô.`), t.voi.mo ? doan('Cả ruộng đã có vòi tưới tự động.') : nut(`Lắp vòi tưới tự động ${so(GIA_VOI)} xu`, 'muc', () => muaVoi(o)))
    }
    /* Kho */
    function moKho(muc = 'nong') {
        const ve = () => moKho(muc), suc = doan(`Kho đang có ${trongKho()}/${sucKho()} món.`)
        if (muc === 'tt' || muc === 'dat') return moBang(muc === 'tt' ? 'Kho: Trang trí' : 'Kho: Cây, chuồng', ...X.phanKhoDo(muc))
        const mon = muc === 'mon', ds = Object.keys(t.kho).filter(k => t.kho[k] > 0 && NGUON(k) && !!CB[k] === mon), ban = (k, n) => { n = Math.min(n, t.kho[k]); if (n < 1) return; t.kho[k] -= n; if (!t.kho[k]) delete t.kho[k]; themXu(giaBan(k) * n); not(880, 0.1, 0, 'triangle', 0.12, 1200) }
        const o = h('div', 'luoi', ...ds.map(k => { const b = the(hinhMon(k), tenMon(k) + (dangGiaCao(k) ? ' ⭐' : ''), mon ? `Có ${t.kho[k]}, bán ở chợ` : `Có ${t.kho[k]}, bán ${so(giaBan(k))} xu`); b.onclick = () => { if (mon) return moCho(); ban(k, 1); lai(ve) }; return b }))
        if (mon) return moBang('Kho: Món ăn', suc, doan(ds.length ? 'Bấm vào món để mang ra chợ bán.' : 'Chưa có món nào. Vào mục Nấu ăn để nấu nhé.'), o)
        moBang('Kho: Nông sản', suc, doan(ds.length ? 'Hái về là vào đây. Bấm nông sản để bán 1, món có ⭐ hôm nay được giá gấp rưỡi.' : 'Chưa có nông sản nào. Đi hái về là vào đây ngay.'), o, ...(ds.length ? [nut('Bán hết, chừa đồ của đơn hàng', 'muc do', () => { for (const k of ds) ban(k, t.kho[k] - X.canDon(k)); lai(ve) })] : []))
    }

    /* Xưởng nấu ăn */
    const soBep = () => 2 + bac('xuong')
    function layMon() { let n = 0; for (const b of [...t.bep]) if (nay() >= b.xong) { t.bep.splice(t.bep.indexOf(b), 1); t.kho[b.k] = (t.kho[b.k] || 0) + 1; themXp(CB[b.k].xp); dem('bep'); n++ } if (n) { tin(`Lấy ${n} món vừa nấu, đã cất vào kho`); not(784, 0.12, 0, 'triangle', 0.13, 1047) } return n }
    function nau(k) { const d = CB[k]; if (t.cap < d.cap) return tin(`${d.ten} mở ở cấp ${d.cap}`); if (t.bep.length >= soBep()) return tin('Hết bếp trống rồi, chờ món đang nấu xong nhé'); const thieu = Object.entries(d.can).find(([m, n]) => (t.kho[m] || 0) < n); if (thieu) return tin(`Kho thiếu ${tenMon(thieu[0]).toLowerCase()}. Nhớ bật "cất vào kho"`, 3); for (const [m, n] of Object.entries(d.can)) if (!(t.kho[m] -= n)) delete t.kho[m]; t.bep.push({ k, xong: nay() + d.phut * 6e4 }); not(300, 0.2, 0, 'triangle', 0.12, 500); lai(() => moXuong(k)) }
    /* Bấm biểu tượng để chọn món, bên dưới hiện nguyên liệu và nút nấu */
    let nhomBep = 'nuoc', monChon = null; const nhomCua = k => Object.keys(NHOM_BEP).find(n => NHOM_BEP[n].mon.includes(k))
    function moXuong(k) {
        if (CB[k]) { monChon = k; nhomBep = nhomCua(k) } else if (NHOM_BEP[k]) nhomBep = k; const { ten, mon } = NHOM_BEP[nhomBep], ds = [...mon].sort((a, b) => CB[a].cap - CB[b].cap); if (!mon.includes(monChon)) monChon = ds[0]; layMon(); hienSo()
        const m = monChon, d = CB[m], khoa = t.cap < d.cap, can = Object.entries(d.can), du = can.every(([q, n]) => (t.kho[q] || 0) >= n), cho = dsCho().includes(m)
        moBang('Nấu ăn: ' + ten, h('p', 'bep', `Bếp ${t.bep.length}/${soBep()}`, ...(t.bep.length ? t.bep.map(b => h('span', '', `${CB[b.k].bt} ${phutChu((b.xong - nay()) / 6e4)}`)) : [' đang trống'])), h('div', 'luoi mon4', ...ds.map(q => { const b = h('button', (t.cap < CB[q].cap ? 'khoa ' : '') + (q === m ? 'chon' : ''), bieu(CB[q].bt), CB[q].ten, ...(t.kho[q] ? [h('i', '', String(t.kho[q]))] : [])); b.onclick = () => moXuong(q); return b })),
            h('div', 'cong-thuc', h('div', '', bieu(d.bt), h('b', '', d.ten), h('small', '', `Nấu ${phutChu(d.phut)}. ${cho ? `Chợ đang mua ${so(giaCho(m))} xu` : 'Phiên này chợ chưa mua'}`)), h('div', 'can', ...can.map(([q, n]) => h('span', (t.kho[q] || 0) >= n ? 'du' : '', hinhMon(q), `${tenMon(q)} ${Math.min(n, t.kho[q] || 0)}/${n}`))), nut(khoa ? `Mở ở cấp ${d.cap}` : du ? 'Nấu' : 'Chưa đủ nguyên liệu', 'muc' + (!khoa && du ? ' xanh' : ''), () => nau(m))), nut('🏪 Xem chợ đang mua gì', 'muc', () => moCho()))
    }
    /* Chợ nông sản: mỗi phiên mua 6 món nấu, bán là có xu ngay */
    let nhoCho = ''; let ds6 = []; const phien = () => phienCho(nay()), dsCho = () => { const c = phien() + '/' + t.cap; if (c !== nhoCho) { nhoCho = c; ds6 = monCho(phien(), t.cap) } return ds6 }, giaCho = k => Math.round(giaBan(k) * nhanCho(k, phien()) * (1 + bac('quay') * 0.05)), choMua = () => QUAY[0] < 900 && dsCho().some(k => t.kho[k] > 0)
    const conCho = () => { const g = Math.max(0, Math.ceil(((phien() + 1) * CHO.phut * 6e4 - nay()) / 1000)); return `${Math.floor(g / 60)}:${String(g % 60).padStart(2, '0')}` }; let gioCho = null, phienMo = 0
    function banCho(k, n = 1) { n = Math.min(n, t.kho[k] || 0); if (n < 1 || !dsCho().includes(k)) return 0; const g = giaCho(k) * n; if (!(t.kho[k] -= n)) delete t.kho[k]; themXu(g); not(880, 0.1, 0, 'triangle', 0.12, 1200); return g }
    // Đồng hồ đếm ngược, hết phiên thì đổi món ngay trên bảng. Món bày ở quầy đời trước thì trả đủ xu một lần
    function nhipCho() { if (t.quay.length && X.choi() && X.laTruong()) { themXu(t.quay.reduce((a, q) => a + (q.gia || 0), 0)); t.quay = []; hienSo() } if (gioCho?.isConnected && X.bangMo()) { if (phien() !== phienMo) moCho(); else gioCho.textContent = conCho() } }
    function moCho() {
        if (!daDat('quay')) return moBang('Chợ nông sản', doan(coDo('quay') ? 'Chợ đang ở trong kho, lấy ra đặt đâu cũng được.' : 'Chợ mua món bạn nấu với giá cao. Chọn chỗ đặt chợ, không tốn xu.'), nut('Đặt chợ', 'muc xanh', () => vaoXay('quay'))); phienMo = phien(); gioCho = h('b', 'gio-cho', conCho())
        const ds = [...dsCho()].sort((a, b) => CB[a].cap - CB[b].cap), thua = k => Math.max(0, (t.kho[k] || 0) - X.canDon(k)), tong = ds.reduce((a, k) => a + thua(k) * giaCho(k), 0)
        moBang('Chợ nông sản', h('p', '', `Phiên này chợ mua ${ds.length} món. Đổi món sau `, gioCho), h('div', 'luoi ba', ...ds.map(k => { const n = t.kho[k] || 0, b = the(bieu(CB[k].bt), CB[k].ten, `${so(giaCho(k))} xu`, n ? `Có ${n}, bấm để bán` : t.cap < CB[k].cap ? `Nấu được ở cấp ${CB[k].cap}` : 'Chưa có, đi nấu'); b.className = n ? 'co' : t.cap < CB[k].cap ? 'khoa' : ''; b.onclick = () => { if (!n) return moXuong(k); const g = banCho(k); tin(`Bán 1 ${CB[k].ten.toLowerCase()} được ${so(g)} xu`); lai(moCho) }; return b })), ...(tong ? [nut(`Bán hết được ${so(tong)} xu, chừa đồ của đơn hàng`, 'muc xanh', () => { let g = 0; for (const k of ds) g += banCho(k, thua(k)); reo(); tin(`Bán ở chợ được ${so(g)} xu`); lai(moCho) })] : []))
    }
    const khach = X.taoNguoi({ ...NV0, kieuToc: 'bim', mauToc: '#b9b4ae', doMac: 'vay', mauDo: '#8a4fc0', mauAo: '#fff3dc', kieuMu: 'nonla', gang: false }); khach.visible = false; s.add(khach)
    /* Chuồng và mua vật nuôi */
    function muaCon(k) { const d = NUOI[k], ten = d.ten.toLowerCase(); if (!daDat('ch_' + k)) return vaoXay('ch_' + k); if (t.dan[k] >= d.max) return tin(`Chuồng chỉ nuôi được ${d.max} con ${ten}`); if (t.xu < d.giaCon) return tin(`Cần ${so(d.giaCon)} xu, bạn chưa đủ`); t.xu -= d.giaCon; t.dan[k] = (t.dan[k] || 0) + 1; W.datDan(t.dan); tin(`Có thêm 1 con ${ten} ${d.bt}`); reo(); lai(moNuoi) }
    function moNuoi() { moBang('Vật nuôi', doan(`Mỗi loài ở một chuồng riêng, đặt đâu cũng được. Có chuồng rồi mua con về, cho ăn ở máng và chờ đủ ngày trong game (1 ngày là ${DON.phut} phút).`), h('div', 'luoi', ...Object.entries(NUOI).sort((a, b) => a[1].cap - b[1].cap).map(([k, d]) => { const khoa = t.cap < d.cap, co = daDat('ch_' + k), b = the(bieu(d.bt), co ? `${d.ten} ${t.dan[k] || 0}/${d.max}` : d.ten, khoa ? `Mở ở cấp ${d.cap}` : !co ? coDo('ch_' + k) ? 'Lấy chuồng từ kho' : `Mua chuồng ${so(d.giaChuong)} xu` : t.dan[k] >= d.max ? 'Đã đủ đàn' : `Mua 1 con ${so(d.giaCon)} xu`, `Nuôi ${d.ngay} ngày, cho ${QUA[d.sp].ten.toLowerCase()}${d.sp2 ? ' và ' + QUA[d.sp2].ten.toLowerCase() : ''}`); if (khoa) b.className = 'khoa'; b.onclick = () => muaCon(k); return b }))) }
    /* Nâng cấp, phân bón, thú cưng */
    function moTiem() {
        const mua = (g, f) => { if (t.xu < g) return tin(`Cần ${so(g)} xu, bạn chưa đủ`); t.xu -= g; f(); not(660, 0.1, 0, 'triangle', 0.13, 990); lai(moTiem) }, gp = PHAN.gia * PHAN.goi
        const phan = the(bieu('💩'), 'Phân bón', `${PHAN.goi} bao ${so(gp)} xu`, `Đang có ${t.phan}`); phan.onclick = () => mua(gp, () => { t.phan += PHAN.goi })
        moBang('Cửa hàng', doan('Phân bón giảm nửa thời gian còn lại của cây đã tưới. Thú cưng đi theo bạn và thỉnh thoảng nhặt được xu.'), h('div', 'luoi', phan, ...Object.entries(PET).map(([k, d]) => { const co = t.pet?.co.includes(k), b = the(bieu(d.bt), d.ten, t.cap < d.cap ? `Mở ở cấp ${d.cap}` : t.pet?.k === k ? 'Đang đi cùng' : co ? 'Bấm để dắt theo' : so(d.gia) + ' xu'); if (t.pet?.k === k) b.className = 'chon'; b.onclick = () => { if (t.cap < d.cap) return tin(`${d.ten} mở ở cấp ${d.cap}`); const theo = () => { t.pet = { k, co: [...new Set([...(t.pet?.co || []), k])] }; dungPet() }; if (co) { theo(); lai(moTiem) } else mua(d.gia, theo) }; return b }), ...Object.entries(NANG).map(([k, d]) => { const n = bac(k), g = giaNang(k, n), b = the(bieu(d.bt), `${d.ten} ${n}/${d.max}`, d.ta, n >= d.max ? 'Đã tối đa' : so(g) + ' xu'); b.onclick = () => n >= d.max ? tin('Đã nâng tối đa rồi') : mua(g, () => { t.nang[k] = n + 1 }); return b })))
    }
    let pet = null, choXu = 90; const pp = { x: toi.x - 1.2, z: toi.z + 1, g: 0 }; function dungPet() { if (pet) { pet.removeFromParent(); pet.traverse(o => o.isMesh && o.geometry.dispose()); pet = null } if (t.pet && PET[t.pet.k]) { pet = gopKhoi(thuCung(t.pet.k)); s.add(pet) } }
    /* Danh hiệu, cách chơi */
    const moDanh = () => moBang(`Danh hiệu (${t.danh.length}/${DANH.length})`, doan(`Huy chương giao hàng: ${DON.bac.map((b, i) => `${b.bt} ${so(t.hc[i])}`).join('   ')}`), h('div', 'duong', ...DANH.map(([k, n, ten, xu], i) => h('div', t.danh.includes(i) ? 'qua' : '', h('b', '', t.danh.includes(i) ? '✓' : '•'), h('span', '', `${ten}: ${{ dat: 'mở thêm đất', xu: 'bán hàng được xu' }[k] || VIEC[k].toLowerCase()} ${so(Math.min(n, t.tk[k] || 0))}/${so(n)}, thưởng ${so(xu)} xu`)))))
    const moCach = () => moBang('Cách chơi', ...['Cuốc đất, gieo hạt, tưới cho nhanh lớn, chín thì hái. Tắt game cây vẫn lớn.', 'Lên cấp thì mua được chuồng mới, mỗi loài một chuồng. Mua con về, cho ăn ở máng, đủ ngày thì nhặt trứng, thịt, sữa, len, mật. Gà 1 ngày, heo 3 ngày, bò 5 ngày trong game.', 'Mua ao cá đặt đâu tuỳ bạn, mua cá giống thả xuống, cho ăn thì cá mau lớn, lớn rồi bấm Vớt.', 'Hái gì cũng về kho. Mở Kho để bán, hoặc nấu món ăn rồi mang ra chợ bán.', `Chợ nông sản mỗi phiên mua ${CHO.mon} món nấu với giá cao, cứ ${CHO.phut} phút đổi món một lần. Chạm vào chợ để bán.`, `Mỗi ngày trong game dài ${DON.phut} phút gồm sáng, trưa, tối. Mỗi ngày có một đơn hàng, giao xong được nhiều xu và huy chương. Nên nấu sẵn vài món thịt, món cá để dành.`, 'Chạm vào chỗ cỏ trống bất kỳ là mở được ruộng ở đó. Hạt giống chỉ gieo được trên ruộng đã mở. Cây ăn quả thì mua về trồng chỗ nào trống cũng được.', 'Lên cấp thì được mở thêm ô ruộng, lắp vòi để tự tưới.', 'Muốn dời ô đất, chuồng, ao, chợ, cây hay đồ trang trí: giữ ngón tay 1 giây vào món đó rồi chọn Di chuyển hoặc Thu về kho. Cũng có thể mở Kho, bấm Thu đồ về kho, lại gần món đó bấm Thu, rồi lấy từ kho ra đặt chỗ khác.', 'Trời mưa tưới giúp cả ruộng. Mưa xong có cầu vồng thì được gấp đôi điểm.'].map(doan))
    /* Ao cá */
    const oAo = (x, z) => Math.hypot(x - AO[0], z - AO[1]) < AO[2] + 0.75, choAo = () => CHO_AO + 4 * bac('ao'), caLon = q => nay() >= q.xong, dongCa = {}
    const viecAo = () => t.ao.some(caLon) ? 'votca' : t.ao.some(q => !q.an) ? 'choca' : 'nuoica'
    const nhacAo = () => { const v = viecAo(); if (v === 'votca') return `${t.ao.filter(caLon).length} con cá lớn rồi, bấm Vớt`; if (v === 'choca') return `Cho cá ăn ${t.ao.filter(q => !q.an).length * AN_CA} xu, cá mau lớn hơn`; return t.ao.length ? `Ao có ${t.ao.length}/${choAo()} con, con sớm nhất lớn sau ${phutChu((Math.min(...t.ao.map(q => q.xong)) - nay()) / 6e4)}` : 'Ao đang trống, thả cá giống vào nuôi nhé' }
    function lamAo(v) {
        const toe = n => bat(AO[0], 0.2, AO[1], n, ['#c9efff', '#fff', '#6cc8f5'], { r: 0.06, cao: 4, xa: 2 })
        if (v === 'votca') { const ds = t.ao.filter(caLon); if (!ds.length) return; t.ao = t.ao.filter(q => !caLon(q)); toe(24); ds.forEach((q, i) => nhan(q.k, toi.x + (i % 3 - 1) * 0.6, 1.4 + Math.floor(i / 3) * 0.35, toi.z)); dem('cau', ds.length); not(660, 0.1, 0, 'triangle', 0.14, 990); tin(`Vớt được ${ds.length} con cá`); hienSo(); luu() }
        else if (v === 'choca') { const ds = t.ao.filter(q => !q.an && !caLon(q)), g = ds.length * AN_CA; if (t.xu < g) return tin(`Thức ăn cho cá giá ${g} xu, bạn chưa đủ`); t.xu -= g; for (const q of ds) { q.an = 1; q.xong -= (q.xong - nay()) * TUOI_BOT } toe(12); not(420, 0.09, 0, 'triangle', 0.14, 560); hienSo(); luu() }
        else moAo()
    }
    function thaCa(k) { const d = CA[k]; if (!daDat('ch_ca')) return vaoXay('ch_ca'); if (t.cap < d.cap) return tin(`${d.ten} mở ở cấp ${d.cap}`); if (t.ao.length >= choAo()) return tin('Ao đầy rồi, vớt cá lớn lên trước nhé'); if (t.xu < d.giong) return tin(`Cần ${d.giong} xu, bạn chưa đủ`); t.xu -= d.giong; t.ao.push({ k, t0: nay(), xong: nay() + d.phut * 6e4, an: 0 }); not(500, 0.12, 0, 'sine', 0.12, 260); lai(moAo) }
    function moAo() { if (!daDat('ch_ca')) { const kho = coDo('ch_ca'), khoa = t.cap < TRAI_CA.cap; return moBang('Ao cá', doan(kho ? 'Ao đang ở trong kho, lấy ra đặt đâu cũng được.' : 'Mua ao cá rồi đặt ở đâu tuỳ bạn, có ao mới thả cá nuôi được.'), nut(kho ? 'Lấy ao ra đặt' : khoa ? `Ao cá mở ở cấp ${TRAI_CA.cap}` : `Mua ao cá ${so(TRAI_CA.gia)} xu`, 'muc' + (khoa ? '' : ' xanh'), () => vaoXay('ch_ca'))) } moBang(`Ao cá (${t.ao.length}/${choAo()})`, doan('Bấm để thả cá giống. Ra ao cho cá ăn thì cá mau lớn, lớn rồi vớt lên bán hoặc nấu ăn.'), h('div', 'luoi', ...Object.entries(CA).map(([k, d]) => { const khoa = t.cap < d.cap, n = t.ao.filter(q => q.k === k).length, b = the(bieu(d.bt), d.ten, khoa ? `Mở ở cấp ${d.cap}` : `Giống ${d.giong} xu`, `Bán ${so(giaBan(k))} xu, ${phutChu(d.phut)}`, n && `Đang nuôi ${n}`); if (khoa) b.className = 'khoa'; b.onclick = () => thaCa(k); return b }))) }
    function veCa(g) { const so1 = {}; t.ao.forEach((q, i) => { if (!CA[q.k] || AO[0] > 900) return; const b = dongCa[q.k] ??= batch(s, dongGoi(ca(CA[q.k].mau)), CHO_AO + 4 * NANG.ao.max, { bong: false, dong: true }), lon = Math.min(1, Math.max(0, (nay() - q.t0) / (q.xong - q.t0))), r = 0.55 + (i * 0.37 % 1) * 1.25, a = i * 2.4 + g * (0.22 + (i % 3) * 0.07); datCho(b, so1[q.k] ??= 0, AO[0] + Math.sin(a) * r, 0.1 + (lon >= 1 ? Math.max(0, Math.sin(g * 1.7 + i)) * 0.12 : 0), AO[1] + Math.cos(a) * r, a + Math.PI / 2 + Math.sin(g * 6 + i) * 0.12, 0.7 + lon * 0.75); so1[q.k]++ }); for (const k in dongCa) xongCho(dongCa[k], so1[k] || 0) }
    /* Cầu vồng sau mưa */
    let cauVong = 0; const cv = nhom(); ['#ff5a4a', '#ff9a3a', '#ffe14d', '#6ed44a', '#4aa8ff', '#9a6af0'].forEach((m, i) => { const o = new T.Mesh(new T.TorusGeometry(46 - i * 1.5, 0.78, 5, 40, Math.PI), new T.MeshBasicMaterial({ color: m, transparent: true, opacity: 0, depthWrite: false, fog: false })); cv.add(o) }); cv.position.set(4, -4, -85); cv.visible = false; s.add(cv)
    const hienCauVong = () => { if (W.toi > 0.4) return; cauVong = 60; tin('Cầu vồng kìa! Một phút này được gấp đôi điểm', 3); reo() }
    /* Mỗi khung hình */
    let cho1 = 0, choNgay = 0
    function chay(dt, g) {
        veCa(g)
        if (cauVong > 0) cauVong -= dt; const sang = Math.min(1, cauVong / 5) * 0.42; cv.visible = sang > 0; if (cv.visible) for (const o of cv.children) o.material.opacity = sang
        if (pet) { const dx = toi.x - pp.x, dz = toi.z - pp.z, d = Math.hypot(dx, dz), chayNhanh = d > 1.5 ? Math.min(9, d * 2.6) : 0; if (d > 14) { pp.x = toi.x - 1; pp.z = toi.z + 1 } else if (chayNhanh) { pp.g = Math.atan2(dx, dz); pp.x += dx / d * chayNhanh * dt; pp.z += dz / d * chayNhanh * dt } pet.position.set(pp.x, chayNhanh ? Math.abs(Math.sin(g * 13)) * 0.12 : 0, pp.z); pet.rotation.y = pp.g; if (X.choi() && (choXu -= dt) < 0) { choXu = 90 + Math.random() * 60; const n = 5 + NGAU(6 + t.cap * 2); t.xu += n; chuBay(pp.x, 0.9, pp.z, `+${n} xu`); tin(`${PET[t.pet.k].ten} nhặt được ${n} xu`); hienSo(); luu() } }
        khach.visible = QUAY[0] < 900; if (khach.visible) { const [x, z, h] = QUAY; khach.position.set(x - 0.2 * Math.sin(h), 0.3 + Math.abs(Math.sin(g * 1.6)) * 0.02, z - 0.2 * Math.cos(h)); khach.rotation.y = h + Math.sin(g * 0.5) * 0.25 }
        if ((choNgay -= dt) < 0) { choNgay = 30; kiemNgay() }
        if ((cho1 -= dt) < 0) { cho1 = 1; nhipCho(); if (t.voi.mo) for (let j = 0; j < t.dat.length; j++) { const o = t.o[j]; if (o?.k && !o.tuoi && !chin(o)) { o.tuoi = 1; o.t0 -= (o.t0 + o.dai - nay()) * TUOI_BOT; const [x, z] = tamO(j); if (Math.hypot(x - toi.x, z - toi.z) < 12) bat(x, 0.8, z, 3, ['#9fe0ff', '#fff'], { r: 0.05, cao: 1.8, song: 0.6 }); veLai(); luu() } } }
    }
    kiemNgay(); W.veDatMo(); W.datDan(t.dan); dungPet()
    return { chay, dem, nhan, giaBan, bienGioi, bac, moDat, moKho, moXuong, moTiem, moDanh, moCach, moNuoi, moCho, banCho, giaCho, dsCho, choMua, hinhMon, muaCon, datDuoc, giaDat, thieuDat, soDat, muaDat, doiO, thuO, muaVoi, nau, layMon, moAo, thaCa, lamAo, oAo, viecAo, nhacAo, hienCauVong, kiemNgay, get cauVong() { return cauVong } }
}
