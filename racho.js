// Ra chợ: cảnh riêng tách khỏi nông trại, chỉ dựng khi ra chợ lần đầu. Trong chợ có tiệm quần áo, tiệm thú cưng, chợ nông sản và Casino
import { T, NET, vl, hoaTiet, gopKhoi } from './chung.js'
import { dungCho, CUA, DAT_SAP, COT, CHAU, KHACH, DI_DAO, DAO } from './cho-lang.js'
import { thuCung, dangThu } from './thucung.js'
import { MO, PET, CAP_PET, DO_MUA, NV0, giaDo, coDoMac, so } from './luat.js'
import { TOC, DO, MU, GIAY, MAU_MU } from './nguoi.js'
import { banCao } from './nhay.js'
const NEN = 0.05, BK = 11.7, VAO = { x: 0, z: 7.4, g: Math.PI }
// Hộp của mỗi tiệm (nửa rộng, sâu trước, sâu sau) để chặn người và nhận chạm
const HOP = { quanao: [2.8, 2.5, 1.95], thucung: [2.8, 2.5, 1.95], trochoi: [2.8, 2.5, 1.95], nongsan: [3.1, 1.95, 2.5] }
// Tiệm nào theo tính năng nào trong bảng MO: chưa mở thì treo biển ổ khoá trước cửa. Tiệm thú cưng chưa tới cấp vẫn vào xem được, chỉ không mua được
const KHOA = { quanao: 'quanao', thucung: 'pet', trochoi: 'casino' }
// Màu hợp với từng bộ khi mặc thử lần đầu, mua rồi đổi màu ở mục Sửa nhân vật
const MAU_HOP = { aodai: { mauAo: '#d8433a', mauQuan: '#fff3dc' }, gaubong: { mauAo: '#c98a5a' }, sieunhan: { mauAo: '#3a62a8', mauDo: '#d8433a' }, congchua: { mauDo: '#ff8fb8' }, depbong: { mauGiay: '#fff3dc' }, canh: { mauGiay: '#7fb2e8' } }
const NHOM = { doMac: ['👗', 'Quần áo', DO], kieuToc: ['💇', 'Tóc', TOC], kieuMu: ['🎩', 'Mũ', MU], kieuGiay: ['👟', 'Giày', GIAY] }
export function taoCho(X) {
    const { t, s, cam, r, N, toi, tin, h, nut, moBang, not, reo, $, luu, hienSo, dungGon, anh, hinhNv, hinhThu } = X
    let canh = null, oCho = false, dangDi = false, cho = null, nang = null, dao = [], dung = [], traiCu = null, ngay = 0
    const tronChan = [[0, -2.2, 1.72], ...DAT_SAP.map(([, x, z]) => [x, z, 1.25]), ...COT.map(([x, z]) => [x, z, 0.16]), ...CHAU.map(([x, z]) => [x, z, 0.42]), ...KHACH.slice(1).map(([x, z]) => [x, z, 0.32])]
    const trongTiem = (k, x, z) => { const c = CUA[k], a = Math.cos(c.g), b = Math.sin(c.g), dx = x - c.x, dz = z - c.z; return [dx * a - dz * b, dx * b + dz * a] }, raTiem = (k, u, v) => { const c = CUA[k], a = Math.cos(c.g), b = Math.sin(c.g); return [c.x + u * a + v * b, c.z - u * b + v * a] }
    function bienTen(c) { const m = new T.MeshStandardMaterial({ roughness: 0.7, map: hoaTiet(512, 112, (g, w, q) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, q); g.fillStyle = '#6b3a4c'; g.font = "800 66px 'Be Vietnam Pro',sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, w / 2, q / 2 + 5, w - 36) }) }); return new T.Mesh(new T.PlaneGeometry(2.74, 0.6), m) }
    function bienKhoa(c) { const m = new T.SpriteMaterial({ transparent: true, fog: false, toneMapped: false, map: hoaTiet(384, 128, (g, w, q) => { g.fillStyle = '#fff8ee'; g.strokeStyle = '#8a3450'; g.lineWidth = 8; g.beginPath(); g.roundRect(6, 6, w - 12, q - 12, 40); g.fill(); g.stroke(); g.lineWidth = 11; g.strokeStyle = '#8d6a77'; g.beginPath(); g.arc(72, 54, 18, Math.PI, 0); g.lineTo(90, 66); g.moveTo(54, 54); g.lineTo(54, 66); g.stroke(); g.fillStyle = '#f0b52e'; g.beginPath(); g.roundRect(42, 60, 60, 42, 9); g.fill(); g.fillStyle = '#6b3a4c'; g.fillRect(68, 72, 8, 18); g.font = "800 68px 'Be Vietnam Pro',sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`Cấp ${c}`, 238, q / 2 + 4, 236) }) }), b = new T.Sprite(m); b.scale.set(2.1, 0.7, 1); return b }
    const khoa = {}, xemKhoa = () => { for (const k in khoa) khoa[k].visible = !X.duoc(KHOA[k]) }
    function dungCanh() {
        canh = new T.Scene(); canh.background = hoaTiet(4, 256, (g, w, q) => { const m = g.createLinearGradient(0, 0, 0, q); m.addColorStop(0, '#8ecbf2'); m.addColorStop(0.55, '#cfeafb'); m.addColorStop(1, '#fdf1ee'); g.fillStyle = m; g.fillRect(0, 0, w, q) }); canh.fog = new T.Fog('#dff0fa', 26, 62); canh.environment = X.phanChieu; canh.environmentIntensity = 0.45
        nang = new T.DirectionalLight('#fff0d8', 2.5); nang.castShadow = true; nang.shadow.mapSize.set(1536, 1536); nang.shadow.normalBias = 0.04; nang.shadow.bias = -0.0008; Object.assign(nang.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 }); canh.add(new T.HemisphereLight('#fff6f2', '#e8c4ac', 1.35), nang, nang.target)
        cho = gopKhoi(dungCho()); for (const k in CUA) { const c = CUA[k], b = bienTen(c.bien), ns = k === 'nongsan', [x, z] = raTiem(k, 0, ns ? 1.37 : 1.79); b.position.set(x, (ns ? 4.12 : 3.42) + 0.03, z); b.rotation.y = c.g; cho.add(b) } canh.add(cho); napCao()
        for (const k in KHOA) { const b = khoa[k] = bienKhoa(MO[KHOA[k]].cap), [x, z] = raTiem(k, 0, 3); b.position.set(x, 2, z); canh.add(b) } xemKhoa()
    }
    // Người đứng chợ: tạo dáng xong gộp cả người thành một khối nên rất nhẹ. Người đi dạo thì giữ khớp để bước chân
    function dungKhach([x, z, g, k, o]) { const cu = NET.game; NET.game = false; try { return dungGon(() => { const n = N.nguoi({ ...NV0, gang: false, ...o }), b = new T.Group(); N.tuThe(n, k, 1.1); b.add(n); gopKhoi(b); b.position.set(x, o.cao || NEN, z); b.rotation.y = g; canh.add(b); dung.push({ b, y: b.position.y, g, i: dung.length }); return b }) } finally { NET.game = cu } }
    function dungDao(o, i) { const n = dungGon(() => N.nguoi({ ...NV0, gang: false, ...o })); X.boBong(n); canh.add(n); dao.push({ n, a: i * 2.6, c: i ? -1 : 1, v: 1.25 + i * 0.25, pha: 0 }) }
    const nghi = ms => new Promise(f => setTimeout(f, ms)), veGoc = n => n.traverse(o => { const g = o.userData.goc0; if (g && o !== n) { o.position.copy(g[0]); o.rotation.copy(g[1]) } })
    async function chuan() { if (canh) return; dungCanh(); await nghi(10); for (const [i, k] of KHACH.entries()) { dungKhach(k); if (i % 3 === 2) await nghi(10) } if (!t.nhe) DI_DAO.forEach(dungDao); await nghi(10); r.compile(canh, cam) }
    /* Đi và về */
    async function vao() {
        if (oCho || dangDi || !X.duocDi() || X.khoaMo('pho')) return; dangDi = true; const man = $('man-cho'); man.textContent = 'Đang ra phố…'; man.hidden = false; await nghi(40)
        try { await chuan(); X.dap(); traiCu = { x: toi.x, z: toi.z, g: toi.g }; oCho = true; X.dongBang(); $('hud').classList.add('o-cho'); Object.assign(toi, VAO, { v: 0, lam: 0, dich: null }); X.doiCanh(); not(523, 0.12, 0, 'triangle', 0.12, 784); if (!t.daCho) { t.daCho = 1; luu(); } } catch (e) { console.error(e); tin('Chưa ra phố được, thử lại nhé') } finally { man.hidden = true; dangDi = false }
    }
    function ve() { if (!oCho || dangDi) return; oCho = false; $('hud').classList.remove('o-cho'); Object.assign(toi, traiCu, { v: 0, lam: 0, dich: null }); X.doiCanh(); X.dongBang(); not(784, 0.12, 0, 'triangle', 0.12, 523) }
    /* Mở tiệm */
    const mo = k => { if (k === 'nongsan') return X.moCho(); if (k === 'quanao') return X.khoaMo('quanao') || moQuanAo(); if (k === 'thucung') return moThuCung(); const g = window.NT?.TROCHOI; g?.mo ? g.mo() : tin('Casino sắp mở, quay lại sau nhé') }
    function tra(g) { if (t.xu < g) return tin(`Cần ${so(g)} xu, bạn chưa đủ`), false; t.xu -= g; hienSo(); luu(); reo(); return true }
    const the = (hinh, ten, dong, lop, f) => { const b = h('button', lop, hinh, ten, h('small', '', dong)); b.onclick = f; return b }
    let xemThu = 'cho', nhomDo = 'doMac'; const xemDo = {}
    const khungXem = (hinh, ten, dong, ...nutBam) => h('div', 'xem-hang', hinh, h('div', '', h('b', '', ten), h('small', '', dong), ...nutBam))
    const khoaThu = k => t.cap < PET[k].cap && !coDoMac(t.nv, 'pet', k), nhacThu = k => tin(`${PET[k].ten}: cần lên cấp ${PET[k].cap} mới mua được`)
    // Đường mua thú cưng duy nhất: chưa đủ cấp thì không mua được, không trừ xu
    function muaThu(k) { const d = PET[k]; if (!d || coDoMac(t.nv, 'pet', k)) return false; if (t.cap < d.cap) return nhacThu(k), false; if (!tra(d.gia)) return false; t.nv.co = [...(t.nv.co || []), 'pet:' + k]; return true }
    // Lên cấp lúc đang xem tiệm thì vẽ lại cho ổ khoá mở ngay
    const lenCap = () => { if (X.bangMo() && $('bang').querySelector('h2').textContent === 'Tiệm thú cưng') moThuCung() }
    function moThuCung() {
        const nv = t.nv, k = xemThu, d = PET[k], co = coDoMac(nv, 'pet', k), theo = nv.pet === k, dat = v => { nv.pet = v; X.doiNv(); X.dungPet(); luu(); moThuCung() }
        moBang('Tiệm thú cưng', khungXem(anh(hinhThu(k)), d.ten, theo ? 'Đang đi cùng bạn' : co ? 'Đã là của bạn' : `Giá ${so(d.gia)} xu`, theo ? nut('Cho ở nhà', 'muc', () => dat('')) : co ? nut('Dắt theo', 'muc xanh', () => { dat(k); X.mungPet() }) : khoaThu(k) ? nut(`🔒 Mở ở cấp ${d.cap}`, 'muc', () => muaThu(k)) : nut(`Mua ${so(d.gia)} xu`, 'muc xanh', () => { if (!muaThu(k)) return; dat(k); X.mungPet() })),
            h('p', '', (t.cap < CAP_PET ? `Lên cấp ${CAP_PET} mới mua được thú cưng. ` : '') + 'Thú cưng là của riêng bạn, đi theo và thỉnh thoảng nhặt được xu.'), h('div', 'luoi ba', ...Object.entries(PET).map(([q, p]) => the(anh(hinhThu(q)), p.ten, nv.pet === q ? 'Đi cùng bạn' : coDoMac(nv, 'pet', q) ? 'Đã có' : khoaThu(q) ? `Mở ở cấp ${p.cap}` : so(p.gia) + ' xu', (khoaThu(q) ? 'khoa o-khoa ' : '') + (q === k ? 'chon' : ''), () => { xemThu = q; not(620, 0.07); moThuCung(); if (khoaThu(q)) nhacThu(q) }))))
    }
    const khoac = (nv, k, v) => ({ [k]: v, ...(k === 'kieuMu' ? { mauMu: MAU_MU[v] } : {}), ...MAU_HOP[v] }), GOC = { doMac: 'ca', kieuToc: 'dau', kieuMu: 'mu', kieuGiay: 'chan' }
    function moQuanAo(n = nhomDo) {
        nhomDo = n; const nv = t.nv, ds = Object.keys(DO_MUA[n]), v = xemDo[n] ??= ds[0], [, , ten] = NHOM[n], co = coDoMac(nv, n, v), mac = nv[n] === v, g = giaDo(n, v), soi = q => ({ ...nv, ...(n === 'kieuToc' ? { kieuMu: 'khong' } : {}), ...khoac(nv, n, q) }), dat = () => { Object.assign(nv, khoac(nv, n, v)); X.doiNv(); luu(); moQuanAo() }
        moBang('Tiệm quần áo', h('div', 'nhomcon bon', ...Object.entries(NHOM).map(([k, [bt, chu]]) => X.nutTab(bt, chu, k === n, () => { not(620, 0.07); moQuanAo(k) }))),
            khungXem(anh(hinhNv(soi(v), GOC[n])), ten[v], mac ? 'Bạn đang mặc' : co ? 'Đã là của bạn' : `Giá ${so(g)} xu`, mac ? nut('Đổi màu', 'muc', X.moTao) : co ? nut('Mặc vào', 'muc xanh', dat) : nut(`Mua ${so(g)} xu`, 'muc xanh', () => { if (X.khoaMo('quanao') || !tra(g)) return; nv.co = [...(nv.co || []), n + ':' + v]; dat() })),
            h('div', 'luoi ba', ...ds.map(q => the(anh(hinhNv(soi(q), GOC[n])), ten[q], nv[n] === q ? 'Đang mặc' : coDoMac(nv, n, q) ? 'Đã có' : so(giaDo(n, q)) + ' xu', q === v ? 'chon' : '', () => { xemDo[n] = q; not(620, 0.07); moQuanAo() }))), h('p', '', 'Mua rồi là của riêng bạn. Đồ có sẵn vẫn miễn phí.'), nut('Mở tủ đồ của bạn', 'muc', X.moTao))
    }
    /* Chiều cao để nhảy: đo từ hình thật của cả khu phố, bỏ qua dây cờ treo cao. Khách và các tiệm thì không nhảy qua */
    let cao0 = null; const TRAN = 4.1; function napCao() { cao0 = banCao(cho, { tran: TRAN, o: 0.15 }) }
    const cao = (x, z) => { for (const [a, b] of KHACH) if (Math.hypot(a - x, b - z) < 0.45) return 99; for (const k in HOP) { const [a, tr, sa] = HOP[k], [u, v] = trongTiem(k, x, z); if (Math.abs(u) < a && v < tr && v > -sa) return 99 } const h = cao0 ? cao0.tai(x, z) - NEN : 0; return h < 0.16 ? 0 : h }
    /* Đi lại trong chợ */
    function chan(p, R, mot) {
        for (let lan = 0; lan < 2; lan++) { for (const k in HOP) { const [a, tr, sa] = HOP[k], [u, v] = trongTiem(k, p.x, p.z), A = a + R, B = tr + R, C = sa + R; if (Math.abs(u) >= A || v >= B || v <= -C) continue; const ds = [[A - u, A, v], [A + u, -A, v], [B - v, u, B], [k === 'trochoi' ? 99 : v + C, u, -C]].sort((x, y) => x[0] - y[0])[0]; [p.x, p.z] = raTiem(k, ds[1], ds[2]); if (mot && ds[0] > mot) return }
        for (const [x, z, d] of tronChan) { const a = p.x - x, b = p.z - z, k = Math.hypot(a, b), m = d + R; if (k < m && k > 0) { p.x = x + a / k * m; p.z = z + b / k * m; if (mot && m - k > mot) return } } const k = Math.hypot(p.x, p.z); if (k > BK) { p.x *= BK / k; p.z *= BK / k } }
    }
    const tiaT = new T.Ray(), hop = new T.Box3(), vt = new T.Vector3()
    function cham(tia, mp, di) { let gan = 1e9, k0 = null; for (const k in HOP) { const [a, tr, sa] = HOP[k], c = CUA[k], ca = Math.cos(c.g), sb = Math.sin(c.g), [u, v] = trongTiem(k, tia.origin.x, tia.origin.z), d = tia.direction; tiaT.origin.set(u, tia.origin.y, v); tiaT.direction.set(d.x * ca - d.z * sb, d.y, d.x * sb + d.z * ca); hop.min.set(-a, 0, -sa); hop.max.set(a, 5, tr); if (hop.containsPoint(tiaT.origin) || !tiaT.intersectBox(hop, vt)) continue; const l = vt.distanceTo(tiaT.origin); if (l < gan) { gan = l; k0 = k } } if (k0 && gan < 40) return mo(k0); if (tia.intersectPlane(mp, vt) && Math.hypot(vt.x, vt.z) < BK + 4) { const p = { x: vt.x, z: vt.z }; chan(p, 0.32); di({ x: p.x, z: p.z, gan: 0.25 }) } }
    /* Máy quay thấp hơn ở trại để thấy cả mặt tiền; chui vào trong tiệm thì nâng lên khỏi mái */
    let caoNay = 3; function mayQuay(goc, zoom, dt, tam = toi) {
        const doc = cam.aspect < 1, xa = (doc ? 5.4 : 4.6) + zoom * 3.4, bx = tam.x + Math.sin(goc) * xa, bz = tam.z + Math.cos(goc) * xa; let cao = 2.7 + zoom * 2.3; for (const k in HOP) { const [a, tr, sa] = HOP[k], [u, v] = trongTiem(k, bx, bz); if (Math.abs(u) < a + 0.8 && v < tr + 0.8 && v > -sa - 0.8) cao = Math.max(cao, 6.2) }
        caoNay = dt < 0 ? cao : caoNay + (cao - caoNay) * (1 - Math.exp(-3 * dt)); cam.position.set(bx, caoNay, bz); const tr = doc ? 2.6 : 3; cam.lookAt(cam.position.x - Math.sin(goc) * (xa + tr), doc ? 1.75 : 1.45, cam.position.z - Math.cos(goc) * (xa + tr))
    }
    function chay(dt, g) {
        if (!oCho) return; xemKhoa(); nang.target.position.set(toi.x, 0, toi.z - 2); nang.position.set(toi.x - 9, 19, toi.z + 9); nang.castShadow = X.coBong()
        for (const d of dung) { d.b.position.y = d.y + Math.abs(Math.sin(g * 2.1 + d.i * 1.7)) * (d.i % 4 === 3 ? 0.1 : 0.035); d.b.rotation.y = d.g + Math.sin(g * 0.6 + d.i * 2.1) * 0.22; d.b.rotation.z = Math.sin(g * 1.4 + d.i) * 0.025 }
        for (const d of dao) { const x = DAO.x + Math.sin(d.a) * DAO.r, z = DAO.z + Math.cos(d.a) * DAO.r, gan = Math.hypot(x - toi.x, z - toi.z) < 0.9, v = gan ? 0 : d.v; d.a += d.c * v / DAO.r * dt; veGoc(d.n); d.n.position.set(x, NEN, z); d.n.rotation.y = d.a + d.c * Math.PI / 2; if (v) { d.pha += dt * 6.6; N.tuThe(d.n, 'di', d.pha); d.n.userData.than.position.y += Math.abs(Math.cos(d.pha)) * 0.05 } else N.tuThe(d.n, 'vay') }
        
    }
    function veHinh() { const sang = r.toneMappingExposure; r.toneMappingExposure = 0.92; r.render(canh, cam); r.toneMappingExposure = sang }
    return { vao, ve, mo, muaThu, xemThuCung: moThuCung, khoa, lenCap, chan, cao, CAO_MAX: TRAN - 1.85, get vatCan() { return [['Đài phun nước', 0, -2.2, 1.72], ...DAT_SAP.map(([k, x, z]) => ['Sạp ' + k, x, z, 1.25]), ...COT.map(([x, z]) => ['Cột đèn', x, z, 0.16]), ...CHAU.map(([x, z]) => ['Chậu cây', x, z, 0.42]), ...KHACH.slice(1).map(([x, z]) => ['Khách', x, z, 0.32]), ...Object.keys(HOP).map(k => ['Tiệm ' + k, CUA[k].x, CUA[k].z, 2.8])] }, cham, chay, mayQuay, veHinh, CUA, NEN, get o() { return oCho }, get canh() { return canh }, get dangDi() { return dangDi }, get traiCu() { return traiCu } }
}
