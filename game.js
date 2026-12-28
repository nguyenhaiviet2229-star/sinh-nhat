const $ = id => document.getElementById(id)
const san = $('san'), ct = san.getContext('2d'), giay = $('phao-giay'), cg = giay.getContext('2d')
const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)').matches
const TI_LE = 1.4
let nen = veNen(TI_LE)
// Font tải xong thì vẽ lại nền một lần cho đúng chữ
document.fonts.load(`20px 'Bungee'`).then(() => { nen = veNen(TI_LE) }).catch(() => {})
const banDo = veBanDo(150)

const kep = (v, a, b) => Math.max(a, Math.min(b, v))
const gocGon = g => Math.atan2(Math.sin(g), Math.cos(g))
const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

const xe = { x: 1400, y: 1345, g: -Math.PI / 2, vx: 0, vy: 0, toc: 0, truot: 0, lai: 0, cao: 0, bay: 0 }
const cam = { x: 1400, y: 1560 }
const diem = VI_TRI.slice(0, CAU_HINH.diem.length).map(d => ({ ...d, xong: false, trong: false }))
const sang = Array(DAN.thanh).fill(0)
const vat = [] // bí ngô, bó rơm, xe húc vào là văng đi
let bui = [], vet = [], duoi = [], chuBay = [], manhGiay = []
let dangChoi = false, oBanh = false, daThoi = false, rong, cao, zoom, dpr, thoiGian = 0
let tongDiem = 0, gio = 0, binh = 1, dangNitro = false, dayThem = 0, diemDrift = 0, nghiDrift = 0

// Lời chào xếp thành các ô chữ trước vạch xuất phát, tối đa 9 ô một hàng
const hangChu = ['']
for (const tu of CAU_HINH.loiChao.toUpperCase().split(' ')) { const cuoi = hangChu.at(-1); if (cuoi && cuoi.length + 1 + tu.length > 9) hangChu.push(tu); else hangChu[hangChu.length - 1] = cuoi ? `${cuoi} ${tu}` : tu }
hangChu.forEach((hang, h) => [...hang].forEach((ch, i, ds) => { if (ch !== ' ') vat.push({ loai: 'khoi', chu: ch, x: 1400 + (i - (ds.length - 1) / 2) * 54, y: 1234 - (hangChu.length - 1 - h) * 58, r: 24, g: (i % 2 ? 1 : -1) * 0.05 }) }))
;[[560, 1420], [900, 640], [1180, 620], [700, 250], [1620, 420], [2080, 270], [2300, 620], [2250, 1180], [2180, 1420], [1980, 1600], [1230, 1480], [660, 1760], [360, 1420], [340, 560], [1560, 700], [1180, 1050], [1600, 1010], [2480, 1240], [1950, 960], [1660, 1760]]
    .forEach(([x, y], i) => vat.push({ loai: i % 3 ? 'rom' : 'bi', x, y, r: i % 3 ? 22 : 29, g: i }))
vat.forEach((v, i) => Object.assign(v, { vx: 0, vy: 0, mau: MAU[i % 6] }))

// Sao rải dọc đường, chừa chỗ đặt ảnh, dốc và miếng tăng tốc
const dsSao = []
for (let i = 0; i < DUONG.length; i++) for (const u of [0.2, 0.4, 0.6, 0.8]) {
    const p = trenDuong(i, u), le = ((i * 4 + u * 5) % 3 - 1) * 30, s = { x: p.x - Math.sin(p.g) * le, y: p.y + Math.cos(p.g) * le, an: false }
    if ([...diem, ...DOC, ...TANG_TOC].every(o => xa(o, s) > 85)) dsSao.push(s)
}

// Ảnh: có 1.jpg, 1.png... trong thư mục anh thì dùng, không thì vẽ bạn thú
const anh = diem.map((_, i) => {
    const img = new Image(), thu = ['jpg', 'jpeg', 'png', 'webp'].map(d => `anh/${i + 1}.${d}`).filter(f => typeof ANH_GOP === 'undefined' || ANH_GOP[f]).map(f => typeof ANH_GOP === 'undefined' ? f : ANH_GOP[f]).concat(chanDung(i))
    img.onerror = () => { if (thu.length) img.src = thu.shift() }
    img.src = thu.shift()
    return img
})

/* Âm thanh */
let am, loa, coTieng = true, mayNo, tiengNo
function moTieng() {
    const A = window.AudioContext || window.webkitAudioContext; if (am || !A) return
    am = new A(); loa = am.createGain(); loa.gain.value = coTieng ? 0.5 : 0; loa.connect(am.destination)
    mayNo = am.createOscillator(); tiengNo = am.createGain(); const loc = am.createBiquadFilter()
    mayNo.type = 'sawtooth'; mayNo.frequency.value = 55; loc.frequency.value = 420; tiengNo.gain.value = 0; mayNo.connect(loc).connect(tiengNo).connect(loa); mayNo.start()
}
function not(tan, dai = 0.2, tre = 0, dang = 'triangle', to = 0.25) {
    if (!am) return
    const o = am.createOscillator(), g = am.createGain(), t = am.currentTime + tre
    o.type = dang; o.frequency.value = tan; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + dai)
    o.connect(g).connect(loa); o.start(t); o.stop(t + dai + 0.05)
}
const reo = () => [523, 659, 784, 1047].forEach((n, i) => not(n, 0.3, i * 0.07, 'square', 0.1))
function nhacMung() {
    const D = 294, E = 330, G = 392, A = 440, B = 494
    let t = 0
    for (const [n, d] of [[G, 1], [G, 1], [G, 1], [D, 1], [E, 1], [E, 1], [D, 2], [B, 1], [B, 1], [A, 1], [A, 1], [G, 3]]) { not(n * 1.5, d * 0.4, t); t += d * 0.3 }
}

/* Điều khiển */
const phim = {}, cham = { giu: false, x: 0, y: 0 }
let phimNitro = false, nutNitro = false
const HUONG = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }
addEventListener('keydown', (e) => {
    if (!dangChoi) return
    if (HUONG[e.code]) { phim[e.code] = true; e.preventDefault() }
    if (e.code === 'Space') { phimNitro = true; e.preventDefault() }
})
addEventListener('keyup', (e) => { delete phim[e.code]; if (e.code === 'Space') phimNitro = false })
addEventListener('blur', thaTay)
function thaTay() { for (const k in phim) delete phim[k]; cham.giu = phimNitro = nutNitro = false; $('nitro').classList.remove('bam') }
const ghiCham = (e) => { cham.x = e.clientX; cham.y = e.clientY }
san.addEventListener('pointerdown', (e) => { cham.giu = true; cham.id = e.pointerId; ghiCham(e); san.setPointerCapture(e.pointerId) })
san.addEventListener('pointermove', (e) => { if (!cham.giu || e.pointerId === cham.id) ghiCham(e) })
for (const s of ['pointerup', 'pointercancel']) san.addEventListener(s, (e) => { if (e.pointerId === cham.id) cham.giu = false })
$('nitro').addEventListener('pointerdown', (e) => { e.preventDefault(); nutNitro = true; $('nitro').classList.add('bam'); $('nitro').setPointerCapture(e.pointerId) })
for (const s of ['pointerup', 'pointercancel']) $('nitro').addEventListener(s, () => { nutNitro = false; $('nitro').classList.remove('bam') })
// Khoá các cử chỉ của trình duyệt điện thoại (phóng to, kéo trang, bôi chữ, vuốt quay lại). Cử chỉ trong game dùng pointer nên không ảnh hưởng
for (const s of ['contextmenu', 'dblclick', 'selectstart', 'dragstart', 'gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(s, e => e.preventDefault(), { passive: false })
const cuonDuoc = (e) => { const m = e.target.closest && !e.target.closest('canvas, #nen') && e.target.closest('.man, #menu'); return m && m.scrollHeight > m.clientHeight + 1 }
document.addEventListener('touchstart', (e) => { if (e.cancelable && (e.touches.length > 1 && !e.target.closest('button') || e.target.closest('canvas'))) e.preventDefault() }, { passive: false })
document.addEventListener('touchmove', (e) => { if (e.cancelable && (e.touches.length > 1 || !cuonDuoc(e))) e.preventDefault() }, { passive: false })
let chamTruoc = 0
document.addEventListener('touchend', (e) => { const nay = Date.now(); if (e.cancelable && nay - chamTruoc < 350 && !e.target.closest('button')) e.preventDefault(); chamTruoc = nay }, { passive: false })
addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault() }, { passive: false })
// Vuốt hoặc bấm quay lại thì vẫn ở trong game, muốn thoát thì bấm X của webview
function giuTrang() { try { history.pushState({ game: 1 }, '') } catch {} }
addEventListener('popstate', giuTrang)

/* Tự lái: chọn trò trong menu là máy cày chạy dọc đường đất tới đó */
let tuLai = null
const MANG = [] // các điểm trên đường, nối với nhau thành mạng
{
    const N = 12, n = DUONG.length * N
    for (let i = 0; i < n; i++) { const p = trenDuong(i / N | 0, i % N / N); MANG.push({ x: p.x, y: p.y, ke: [(i + 1) % n, (i + n - 1) % n] }) }
    // Lối tắt qua vòng xoay giữa trại
    const tat = [[1400, 700], [1400, 810], [1290, 880], [1235, 1000], [1290, 1115], [1400, 1165], [1400, 1300]], dau = [5 * N, ...tat.map((_, i) => n + i), 12 * N]
    tat.forEach(([x, y]) => MANG.push({ x, y, ke: [] }))
    for (let i = 1; i < dau.length; i++) { MANG[dau[i]].ke.push(dau[i - 1]); MANG[dau[i - 1]].ke.push(dau[i]) }
}
const ganNhat = o => MANG.reduce((a, p, i) => xa(p, o) < xa(MANG[a], o) ? i : a, 0)
function timDuong(tu, den) {
    const a = ganNhat(tu), b = ganNhat(den), xaT = MANG.map(() => Infinity), truocDo = [], xet = new Set(MANG.keys()); xaT[a] = 0
    while (xet.size) {
        let u = -1; for (const i of xet) if (u < 0 || xaT[i] < xaT[u]) u = i
        xet.delete(u); if (u === b) break
        for (const v of MANG[u].ke) { const d = xaT[u] + xa(MANG[u], MANG[v]); if (d < xaT[v]) { xaT[v] = d; truocDo[v] = u } }
    }
    const ds = [{ x: den.x, y: den.y }]; for (let i = b; i !== undefined; i = truocDo[i]) ds.unshift(MANG[i])
    return ds
}
function chayToi(den, ten, toi) {
    thaTay(); $('xem-anh').hidden = true; dongMenu(); dangChoi = true
    tuLai = { ds: timDuong(xe, den), i: 0, den, toi, gio: 0, ket: 0 }
    $('bao').textContent = `Đang tới ${ten}`; $('bao').hidden = false
}
function toiNoi() { const t = tuLai; tuLai = null; hienAnh(); t.toi() }
function buocTuLai(dt) {
    const t = tuLai; t.gio += dt
    t.ket = Math.hypot(xe.vx, xe.vy) < 60 && t.gio > 0.6 ? t.ket + dt : 0
    if (t.ket > 0.7) t.xuyen = true // kẹt thì cho đi xuyên qua vật cản
    if (t.gio > 20) { xe.x = t.den.x; xe.y = t.den.y }
    while (t.i < t.ds.length - 1 && xa(t.ds[t.i], xe) < 105) t.i++
    if (xa(t.den, xe) < 58) toiNoi()
}

function huongLai() {
    if (tuLai) { const p = tuLai.ds[tuLai.i]; return { g: Math.atan2(p.y - xe.y, p.x - xe.x), manh: kep(xa(tuLai.den, xe) / 260, 0.45, 1) } }
    let x = 0, y = 0
    for (const k in phim) { x += HUONG[k][0]; y += HUONG[k][1] }
    if (x || y) return { g: Math.atan2(y, x), manh: 1 }
    if (!cham.giu) return null
    const dx = cham.x - ((xe.x - cam.x) * zoom + rong / 2), dy = cham.y - ((xe.y - cam.y) * zoom + cao / 2), d = Math.hypot(dx, dy)
    return d > 24 ? { g: Math.atan2(dy, dx), manh: Math.min(1, d / 110) } : null
}

function congDiem(n, chu, x = xe.x, y = xe.y - 60) { tongDiem += n; $('so-diem').textContent = tongDiem; if (chu) chuBay.push({ chu, x, y, s: 1 }) }
const CHAN = [...DO_CHOI, { x: TAM.x, y: TAM.y, r: 92 }, { x: VONG.x, y: VONG.y, r: 192 }]
// Đẩy vật tròn a ra khỏi vật tròn b, trả về hướng đẩy nếu có chạm
function day(a, ra, b) {
    const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1, lan = ra + b.r - d
    if (lan <= 0) return null
    a.x += dx / d * lan; a.y += dy / d * lan
    return { x: dx / d, y: dy / d }
}
let lucKeu = 0
const keu = (...a) => { if (thoiGian > lucKeu) { not(...a); lucKeu = thoiGian + 0.12 } }

function capNhat(dt) {
    if (!daThoi) gio += dt
    if (tuLai) { buocTuLai(dt); if (!dangChoi) return }
    const h = huongLai(), duoiDat = xe.cao <= 0
    // Nitro
    dangNitro = (phimNitro || nutNitro) && binh > 0.02 && !!h
    binh = kep(binh + (dangNitro ? -0.42 : 0.1) * dt, 0, 1)
    dayThem = Math.max(0, dayThem - dt)
    const nhanh = dangNitro || dayThem > 0

    let lai = 0, dich = 0
    if (h) { const lech = gocGon(h.g - xe.g); lai = kep(lech, -0.6, 0.6); if (duoiDat) xe.g += kep(lech * 9, -4.6, 4.6) * dt; dich = (tuLai ? 600 : nhanh ? 450 : 285) * h.manh }
    xe.lai += (lai - xe.lai) * Math.min(1, dt * 10)
    // Tách vận tốc thành phần tiến và phần trượt ngang, bám đường kém thì thành drift
    const cx = Math.cos(xe.g), sx = Math.sin(xe.g)
    xe.toc = xe.vx * cx + xe.vy * sx; xe.truot = -xe.vx * sx + xe.vy * cx
    if (duoiDat) { xe.toc += (dich - xe.toc) * Math.min(1, dt * (nhanh ? 4 : h ? 2.4 : 2)); xe.truot *= Math.exp(-dt * (tuLai ? 9 : nhanh ? 2.1 : 3.6)) }
    xe.vx = xe.toc * cx - xe.truot * sx; xe.vy = xe.toc * sx + xe.truot * cx
    xe.x += xe.vx * dt; xe.y += xe.vy * dt
    if (xe.x < 50 || xe.x > W - 50) xe.vx *= -0.4
    if (xe.y < 50 || xe.y > H - 50) xe.vy *= -0.4
    xe.x = kep(xe.x, 50, W - 50); xe.y = kep(xe.y, 50, H - 50)
    const tocDo = Math.hypot(xe.vx, xe.vy)

    // Bay qua dốc
    if (xe.cao > 0 || xe.bay > 0) { xe.bay -= 620 * dt; xe.cao += xe.bay * dt; if (xe.cao <= 0) { xe.cao = xe.bay = 0; keu(110, 0.18, 0, 'sine', 0.5); for (let i = 0; i < 8; i++) bui.push({ x: xe.x + Math.cos(i) * 26, y: xe.y + Math.sin(i) * 26, s: 1 }) } }
    else if (tocDo > 200 && !tuLai) for (const d of DOC) if (xa(d, xe) < 48) { xe.bay = 130 + tocDo * 0.36; xe.cao = 1; congDiem(100, 'Bay +100'); not(300, 0.3, 0, 'triangle', 0.2); not(600, 0.35, 0.08, 'triangle', 0.2) }
    if (duoiDat && !tuLai) for (const p of TANG_TOC) if (xa(p, xe) < 58 && dayThem < 0.5) { dayThem = 1; binh = Math.min(1, binh + 0.25); keu(220, 0.4, 0, 'sawtooth', 0.12) }

    // Va chạm
    if (xe.cao < 26 && !(tuLai && tuLai.xuyen)) {
        for (const b of CHAN) { const n = day(xe, 27, b); if (n) { const k = xe.vx * n.x + xe.vy * n.y; if (k < 0) { if (k < -150) keu(120, 0.16, 0, 'sine', 0.5); xe.vx -= 1.35 * k * n.x; xe.vy -= 1.35 * k * n.y; diemDrift = 0 } } }
        for (const b of COC) { const n = day(xe, 27, b); if (n) { xe.vx = n.x * 400; xe.vy = n.y * 400; b.nay = 1; congDiem(25, '+25', b.x, b.y - 50); keu(700, 0.15, 0, 'square', 0.12) } }
    }
    for (const b of COC) b.nay = Math.max(0, b.nay - dt * 4)

    // Drift
    if (duoiDat && !tuLai && Math.abs(xe.truot) > 78 && xe.toc > 60) {
        diemDrift += dt * 90; nghiDrift = 0.25
        for (const s of [-46, 34]) vet.push({ x: xe.x + cx * s, y: xe.y + sx * s, vx: xe.vx * dt, vy: xe.vy * dt, s: 1 })
        if (Math.random() < dt * 40) bui.push({ x: xe.x - cx * 44, y: xe.y - sx * 44, s: 1 })
    } else if (diemDrift && (nghiDrift -= dt) <= 0) { const n = Math.round(diemDrift / 5) * 5; if (n >= 20) { congDiem(n, `Drift +${n}`); binh = Math.min(1, binh + n / 400) } diemDrift = 0 }
    for (const v of vet) v.s -= dt * 0.45
    vet = vet.filter(v => v.s > 0).slice(-260)
    if (nhanh && h && Math.random() < dt * 30) bui.push({ x: xe.x - cx * 56, y: xe.y - sx * 56, s: 1 })
    for (const b of bui) b.s -= dt * 2
    bui = bui.filter(b => b.s > 0)

    for (const s of dsSao) if (!s.an && xe.cao < 40 && xa(s, xe) < 50) { s.an = true; congDiem(10, '+10', s.x, s.y - 20); binh = Math.min(1, binh + 0.06); not(880 + (dsSao.filter(o => o.an).length % 8) * 60, 0.14, 0, 'square', 0.07) }

    vat.forEach((v, i) => {
        const dx = v.x - xe.x, dy = v.y - xe.y, d = Math.hypot(dx, dy) || 1, lan = v.r + 27 - d
        if (lan > 0 && xe.cao < 26) {
            const luc = Math.max(tocDo * 1.35, 60)
            v.x += dx / d * lan; v.y += dy / d * lan; v.vx = dx / d * luc; v.vy = dy / d * luc
            if (tocDo > 150 && thoiGian > (v.nghi || 0)) { congDiem(5, '+5', v.x, v.y - 30); v.nghi = thoiGian + 1 }
            keu(v.loai === 'rom' ? 260 : 180, 0.12, 0, 'triangle', 0.35)
        }
        for (const b of [...CHAN, ...COC]) { const n = day(v, v.r, b); if (n) { const k = v.vx * n.x + v.vy * n.y; if (k < 0) { v.vx -= 1.7 * k * n.x; v.vy -= 1.7 * k * n.y } } }
        for (let j = i + 1; j < vat.length; j++) { const u = vat[j], n = day(v, v.r, u); if (n) { u.vx -= n.x * 40; u.vy -= n.y * 40; v.vx *= 0.8; v.vy *= 0.8 } }
        v.x += v.vx * dt; v.y += v.vy * dt; v.g += (v.vx + v.vy) * dt * 0.012
        if (v.x < v.r + 20 || v.x > W - v.r - 20) v.vx *= -0.7
        if (v.y < v.r + 20 || v.y > H - v.r - 20) v.vy *= -0.7
        v.x = kep(v.x, v.r + 20, W - v.r - 20); v.y = kep(v.y, v.r + 20, H - v.r - 20)
        const ma = Math.exp(-dt * (v.loai === 'bi' ? 0.9 : 2.4)); v.vx *= ma; v.vy *= ma
    })

    // Chạy qua luống hoa thì hoa hát
    const p = Math.floor((xe.x - DAN.x) / DAN.rong), tren = duoiDat && Math.abs(xe.y - DAN.y) < 100 && p >= 0 && p < DAN.thanh
    if (tren && p !== capNhat.phim) { not([523, 587, 659, 698, 784, 880, 988, 1047][p], 0.6, 0, 'sine', 0.45); sang[p] = 0.25 }
    capNhat.phim = tren ? p : -1
    sang.forEach((s, i) => { sang[i] = s - dt })

    // Vệt sáng sau xe, mỗi bạn thêm một màu
    duoi.push({ x: xe.x - cx * 48, y: xe.y - sx * 48, g: xe.g }); if (duoi.length > 34) duoi.shift()

    if (tiengNo) { mayNo.frequency.setTargetAtTime(52 + tocDo * 0.17 + (nhanh ? 35 : 0), am.currentTime, 0.06); tiengNo.gain.setTargetAtTime(tocDo > 15 ? 0.05 + tocDo / 9000 : 0.025, am.currentTime, 0.1) }

    diem.forEach((d, i) => { const o = xa(d, xe); if (o < 62 && !d.trong) { d.trong = true; if (tuLai) return; if (!d.xong) moTro(i); else if (tocDo < 120) moAnh(i) } else if (o > 100) d.trong = false })
    const ob = xa(TAM, xe)
    if (ob < 175 && !oBanh && !tuLai && !daThoi && diem.every(d => d.xong)) { oBanh = true; moBanh() } else if (ob > 230) oBanh = false
}

// Ngoài khung nhìn thì khỏi vẽ, đỡ nặng máy
const thay = (x, y, r) => Math.abs(x - cam.x) < rong / zoom / 2 + r && Math.abs(y - cam.y) < cao / zoom / 2 + r

function veKhung() {
    ct.setTransform(dpr * zoom, 0, 0, dpr * zoom, (rong / 2 - cam.x * zoom) * dpr, (cao / 2 - cam.y * zoom) * dpr)
    const nx = cam.x - rong / zoom / 2, ny = cam.y - cao / zoom / 2, x0 = Math.max(0, nx), y0 = Math.max(0, ny)
    const nw = Math.min(W, nx + rong / zoom) - x0, nh = Math.min(H, ny + cao / zoom) - y0
    if (nw < rong / zoom - 1 || nh < cao / zoom - 1) { ct.fillStyle = '#7fb04f'; ct.fillRect(nx, ny, rong / zoom, cao / zoom) }
    ct.drawImage(nen, x0 * TI_LE, y0 * TI_LE, nw * TI_LE, nh * TI_LE, x0, y0, nw, nh)
    const t = itChuyenDong ? 0 : thoiGian, du = diem.every(d => d.xong)
    if (thay(DAN.x + 184, DAN.y, 300)) veDan(ct, sang)
    if (thay(VONG.x, VONG.y, 230)) veVongDua(ct, thoiGian)
    ct.lineCap = 'round'; ct.lineWidth = 9
    for (const v of vet) if (thay(v.x, v.y, 30)) { ct.strokeStyle = `rgba(110,70,35,${v.s * 0.5})`; ct.beginPath(); ct.moveTo(v.x - v.vx, v.y - v.vy); ct.lineTo(v.x + 0.1, v.y); ct.stroke() }
    diem.forEach((d, i) => thay((d.x + d.ax) / 2, (d.y + d.ay) / 2, 270) && veAnh(ct, d, anh[i], i, d.xong, t))
    for (const s of dsSao) if (!s.an && thay(s.x, s.y, 30)) { sao(ct, s.x + 3, s.y + 5, 17, 'rgba(45,65,20,.3)', t); sao(ct, s.x, s.y, 17, VANG, t); sao(ct, s.x, s.y, 8, '#fff3b8', t) }
    if (thay(TAM.x, TAM.y, 200)) veBanh(ct, thoiGian, du && !daThoi, daThoi)
    for (const b of COC) if (thay(b.x, b.y, 60)) veCoc(ct, b, t)
    for (const v of vat) { if (!thay(v.x, v.y, 50)) continue; ct.save(); ct.translate(v.x, v.y); v.loai === 'bi' ? veBi(ct, v.r, v.g) : v.loai === 'rom' ? veRom(ct, v.r, v.g) : veKhoi(ct, v.r, v.mau, v.g, v.chu); ct.restore() }
    for (const b of bui) tron(ct, b.x, b.y, 6 + (1 - b.s) * 15, `rgba(255,255,255,${b.s * 0.7})`)
    const mauDuoi = diem.map((d, i) => d.xong && MAU[i % 6]).filter(Boolean)
    if (Math.hypot(xe.vx, xe.vy) > 40) mauDuoi.forEach((m, k) => {
        const le = (k - (mauDuoi.length - 1) / 2) * 5; ct.strokeStyle = m; ct.lineWidth = 5; ct.lineCap = 'butt'
        for (let q = 0; q < 3; q++) { ct.globalAlpha = 0.3 + q * 0.3; ct.beginPath(); for (let j = q * 11; j <= Math.min(q * 11 + 11, duoi.length - 1); j++) ct.lineTo(duoi[j].x - Math.sin(duoi[j].g) * le, duoi[j].y + Math.cos(duoi[j].g) * le); ct.stroke() }
        ct.globalAlpha = 1
    })
    veMooc(ct, xe, diem.map((d, i) => d.xong && CAU_HINH.diem[i].ban).filter(l => THU[l]), thoiGian)
    veXe(ct, xe.x, xe.y, xe.g, xe.lai, kep(xe.truot / 400 + xe.lai * 0.6, -1, 1), xe.cao, dangNitro || dayThem > 0, thoiGian)
    ct.textAlign = 'center'; ct.textBaseline = 'middle'; ct.lineJoin = 'round'
    for (const b of chuBay) { ct.globalAlpha = Math.min(1, b.s * 2); ct.font = `${b.chu.length > 4 ? 34 : 24}px ${CHU_TO}`; ct.lineWidth = 8; ct.strokeStyle = DEM; const y = b.y - (1 - b.s) * 50; ct.strokeText(b.chu, b.x, y); ct.fillStyle = VANG; ct.fillText(b.chu, b.x, y) }
    ct.globalAlpha = 1

    if (!dangChoi) return
    // Mũi tên chỉ tới bạn gần nhất, đủ bạn thì chỉ về giữa trại
    if (tuLai || !(du && daThoi)) {
        const toi = tuLai ? tuLai.den : du ? TAM : diem.filter(d => !d.xong).reduce((a, b) => xa(a, xe) < xa(b, xe) ? a : b)
        if (xa(toi, xe) > 220) { const g = Math.atan2(toi.y - xe.y, toi.x - xe.x); ct.save(); ct.translate(xe.x + Math.cos(g) * 105, xe.y + Math.sin(g) * 105); ct.rotate(g); ct.beginPath(); ct.moveTo(20, 0); ct.lineTo(-12, -17); ct.lineTo(-4, 0); ct.lineTo(-12, 17); ct.closePath(); ct.lineWidth = 7; ct.strokeStyle = DEM; ct.stroke(); ct.fillStyle = VANG; ct.fill(); ct.restore() }
    }
    // Bản đồ nhỏ
    const br = rong < 600 ? 118 : 160, k = br / W
    ct.setTransform(dpr, 0, 0, dpr, 14 * dpr, (cao - H * k - (rong < 600 ? 28 : 16)) * dpr); ct.drawImage(banDo, 0, 0, br, H * k)
    diem.forEach((d) => tron(ct, d.x * k, d.y * k, 4, d.xong ? '#8fae6c' : '#e8590c')); if (du && !daThoi) tron(ct, TAM.x * k, TAM.y * k, 6, CAM)
    tron(ct, xe.x * k, xe.y * k, 6, KEM); tron(ct, xe.x * k, xe.y * k, 4.5, HONG)
}

function banGiay(n = 110) {
    if (itChuyenDong) n = 24
    for (let i = 0; i < n; i++) { const trai = i % 2, g = trai ? -0.9 - Math.random() * 0.5 : -2.24 + Math.random() * 0.5, v = (0.7 + Math.random() * 0.9) * Math.min(cao, 900); manhGiay.push({ x: trai ? 0 : rong, y: cao * 0.85, vx: Math.cos(g) * v * 0.8, vy: Math.sin(g) * v * 1.25, g: Math.random() * 6, q: Math.random() * 10 - 5, m: MAU[i % 6], s: 2.6 }) }
}
function veGiay(dt) {
    if (!manhGiay.length) return
    cg.setTransform(dpr, 0, 0, dpr, 0, 0); cg.clearRect(0, 0, rong, cao)
    manhGiay = manhGiay.filter(m => (m.s -= dt) > 0 && m.y < cao + 30)
    for (const m of manhGiay) { m.vx *= 1 - dt * 1.3; m.vy = m.vy * (1 - dt * 1.3) + 620 * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.g += m.q * dt; cg.save(); cg.translate(m.x, m.y); cg.rotate(m.g); cg.scale(1, Math.cos(m.g * 2)); cg.globalAlpha = Math.min(1, m.s * 2); cg.fillStyle = m.m; cg.fillRect(-6, -4, 12, 8); cg.restore() }
    if (!manhGiay.length) cg.clearRect(0, 0, rong, cao)
}

/* Kỷ lục lưu ngay trên máy */
const docKyLuc = () => { try { return +localStorage.getItem('nong-trai-ky-luc') || 0 } catch { return 0 } }
const ghiKyLuc = (n) => { try { localStorage.setItem('nong-trai-ky-luc', n) } catch {} }
const doiGio = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`

/* Các màn */
function hienAnh() { const n = diem.filter(d => d.xong).length; $('so-anh').textContent = `${n}/${diem.length}`; $('bao').textContent = 'Đủ bạn rồi! Chọn Lễ hội trong menu nhé'; $('bao').hidden = n < diem.length || daThoi }
function dung() { dangChoi = false; tuLai = null; dongMenu(); thaTay(); xe.vx = xe.vy = xe.toc = xe.truot = 0; xe.cao = xe.bay = 0; dangNitro = false; dayThem = 0; duoi = []; if (tiengNo) tiengNo.gain.setTargetAtTime(0, am.currentTime, 0.05) }
let diemDangMo = 0, troChoi = null, luotTro = 0
function moTro(i) {
    const luot = ++luotTro, tro = troCua(i)
    dung(); diemDangMo = i
    $('tro-ten').textContent = tro.ten; $('tro-cach').textContent = tro.cach; $('tro-tien').textContent = ''
    $('tro-thua').hidden = true; $('tro').hidden = false; $('xem-anh').hidden = true; $('tro-bo').textContent = diem[i].xong ? 'Quay lại' : 'Bỏ qua, đón bạn luôn'
    if (document.activeElement) document.activeElement.blur()
    let het = false
    const ket = (f) => { if (het || luot !== luotTro) return; het = true; setTimeout(() => { if (luot === luotTro) f() }, 650) }
    troChoi = tro.chay({
        anh: anh[i], keu: not, tien: (s) => { $('tro-tien').textContent = s },
        thang: () => { if (!het && luot === luotTro) { reo(); ket(() => { if (!diem[i].xong) congDiem(300); dongTro(); moAnh(i) }) } },
        thua: s => ket(() => { not(180, 0.35, 0, 'triangle', 0.4); $('tro-thua').firstElementChild.textContent = s; $('tro-thua').hidden = false; $('tro-lai').focus({ preventScroll: true }) }),
    })
}
function dongTro() { luotTro++; dongSan(); troChoi = null; $('tro').hidden = true }
function moAnh(i) {
    diemDangMo = i
    const d = diem[i], moi = !d.xong
    dung(); d.xong = true
    if (moi) { congDiem(200); binh = 1; banGiay(); reo() }
    $('anh').src = anh[i].src; $('anh').alt = CAU_HINH.diem[i].tieuDe
    $('anh-tieu-de').textContent = CAU_HINH.diem[i].tieuDe; $('anh-chu').textContent = CAU_HINH.diem[i].chu
    hienAnh(); $('xem-anh').hidden = false; $('di-tiep').focus({ preventScroll: true })
}
function dongAnh() { $('xem-anh').hidden = true; dangChoi = true; moMenu() }

/* Menu trò chơi ở góc phải */
function hinhMuc(loai) { const c = document.createElement('canvas'), k = 2; c.width = c.height = 44 * k; const x = c.getContext('2d'); x.scale(k, k); x.translate(22, loai === 'tho' ? 30 : 25); x.scale(loai === 'tho' ? 0.31 : 0.38, loai === 'tho' ? 0.31 : 0.38); dauThu(x, loai, 'vui', 0, 1); return c }
function muc(loai, ten, ghi, lop, bam) { const b = document.createElement('button'), s = document.createElement('span'), g = document.createElement('small'); b.type = 'button'; b.className = `muc ${lop}`; s.textContent = ten; g.textContent = ghi; s.append(g); b.append(hinhMuc(loai), s); b.onclick = bam; return b }
function moMenu() {
    const ds = diem.map((d, i) => { const c = CAU_HINH.diem[i], ten = troCua(i).ten; return muc(THU[c.ban] ? c.ban : 'meo', ten, d.xong ? 'Đã thắng' : c.tieuDe, d.xong ? 'xong' : '', () => chayToi(d, ten, () => moTro(i))) })
    if (diem.every(d => d.xong) && !daThoi) ds.unshift(muc('meo', 'Lễ hội thu hoạch', 'Cả trại đang đợi bạn', 'rong', () => chayToi({ x: 1400, y: 1165 }, 'lễ hội', () => { oBanh = true; moBanh() })))
    if (typeof ANH_GOP === 'undefined') ds.unshift(muc('heo', 'Cờ tỷ phú', 'Mua ruộng, xây nhà, thu tiền thuê', 'rong', () => chayToi(MANG[ganNhat({ x: 2300, y: 700 })], 'cối xay chơi cờ tỷ phú', moTyPhu)))
    $('ds-tro').replaceChildren(...ds); $('menu').hidden = false; $('menu').scrollTop = 0; $('nitro').classList.add('an'); $('nut-menu').textContent = 'Đóng'; $('nut-menu').setAttribute('aria-expanded', true); thaTay()
}
// Cờ tỷ phú là trang riêng, mở đè lên nông trại
function moTyPhu() { dung(); const f = document.createElement('iframe'); f.id = 'ty-phu'; f.title = 'Cờ tỷ phú'; f.allow = 'web-share; clipboard-write; autoplay'; f.src = 'typhu.html?v=30397879'; document.body.append(f); f.focus() }
addEventListener('message', (e) => { const f = $('ty-phu'); if (!f || e.source !== f.contentWindow || e.data !== 've-trai') return; f.remove(); dangChoi = true; moMenu() })
function dongMenu() { $('menu').hidden = true; $('nitro').classList.remove('an'); $('nut-menu').textContent = 'Trò chơi'; $('nut-menu').setAttribute('aria-expanded', false) }
$('nut-menu').onclick = () => { $('nut-menu').blur(); $('menu').hidden ? moMenu() : dongMenu() }
function thoi(b) { if (!b || b.disabled) return; b.disabled = true; b.classList.add('nho'); not(300 + [...$('nen').children].indexOf(b) * 50, 0.25, 0, 'sine', 0.3); if (!document.querySelector('.cu-rot:not(.nho)')) thoiXong() }
function moBanh() {
    dung()
    $('banh-tieu-de').textContent = 'Lễ hội thu hoạch!'; $('banh-chu').textContent = 'Các bạn đói rồi. Vuốt ngang luống để nhổ hết cà rốt nhé.'
    $('nen').replaceChildren(...Array.from({ length: kep(CAU_HINH.soCaRot, 1, 12) }, (_, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cu-rot'; b.setAttribute('aria-label', `Nhổ củ ${i + 1}`); b.onclick = () => thoi(b); return b }))
    $('banh').hidden = false; nhacMung()
}
$('nen').addEventListener('pointermove', (e) => { const o = document.elementFromPoint(e.clientX, e.clientY); if (o && o.classList.contains('cu-rot')) thoi(o) })
function thoiXong() {
    daThoi = true; hienAnh()
    const cu = docKyLuc(), n = dsSao.filter(s => s.an).length
    if (tongDiem > cu) ghiKyLuc(tongDiem)
    $('banh-chu').textContent = CAU_HINH.loiChuc; $('kq-diem').textContent = tongDiem; $('kq-sao').textContent = `${n}/${dsSao.length}`; $('kq-gio').textContent = doiGio(gio)
    $('kq-ky-luc').textContent = tongDiem > cu ? 'Kỷ lục mới!' : `Kỷ lục: ${cu} điểm`
    $('ket-qua').hidden = false; $('choi-lai').focus({ preventScroll: true }); reo(); banGiay(180); setTimeout(() => banGiay(140), 700)
}

$('di-tiep').onclick = dongAnh
$('choi-tro').onclick = () => moTro(diemDangMo)
$('tro-lai').onclick = () => moTro(diemDangMo)
$('tro-bo').onclick = () => { dongTro(); moAnh(diemDangMo) }
$('choi-tiep').onclick = () => { $('banh').hidden = true; dangChoi = true }
$('choi-lai').onclick = () => location.reload()
$('bat-dau').onclick = () => { moTieng(); giuTrang(); $('mo-dau').hidden = true; $('thanh').hidden = $('nitro').hidden = false; $('bat-dau').blur(); hienAnh(); dangChoi = true; reo(); moMenu() }
$('tieng').onclick = () => { coTieng = !coTieng; if (loa) loa.gain.value = coTieng ? 0.5 : 0; $('tieng').textContent = `Tiếng: ${coTieng ? 'bật' : 'tắt'}`; $('tieng').setAttribute('aria-pressed', coTieng); $('tieng').blur() }
document.querySelectorAll('.ten').forEach((e) => { e.textContent = CAU_HINH.ten })
document.querySelector('.so-diem-dung').textContent = diem.length
document.title = CAU_HINH.ten
if (docKyLuc()) { $('ky-luc').hidden = false; $('ky-luc').textContent = `Kỷ lục: ${docKyLuc()} điểm` }

function coLai() { rong = innerWidth; cao = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); zoom = kep(Math.min(rong, cao) / 820, 0.56, 1.3); for (const c of [san, giay]) { c.width = rong * dpr; c.height = cao * dpr } }
addEventListener('resize', coLai); coLai()

let truoc = performance.now()
const thanhNitro = $('nitro').firstElementChild
function vong(nay) {
    const dt = Math.max(0, Math.min(0.04, (nay - truoc) / 1000)); truoc = nay; thoiGian += dt
    if (dangChoi) { capNhat(dt); const g = doiGio(gio); if ($('so-gio').textContent !== g) $('so-gio').textContent = g; thanhNitro.style.transform = `scaleY(${binh})` }
    for (const b of chuBay) b.s -= dt * 1.1
    chuBay = chuBay.filter(b => b.s > 0)
    const nua = rong / zoom / 2, nuaC = cao / zoom / 2, k = Math.min(1, dt * 4.5)
    const cx = nua * 2 > W ? W / 2 : kep(xe.x + xe.vx * 0.3, nua, W - nua), cy = (nuaC * 2 > H ? H / 2 : kep(xe.y + xe.vy * 0.3, nuaC, H - nuaC)) + ($('mo-dau').hidden ? 0 : cao * 0.24 / zoom)
    cam.x += (cx - cam.x) * k; cam.y += (cy - cam.y) * k
    // Đang chơi trò thì cảnh phía sau đứng yên, đỡ nặng máy
    if ($('tro').hidden && !$('ty-phu')) veKhung()
    veGiay(dt); requestAnimationFrame(vong)
}
requestAnimationFrame(vong)
