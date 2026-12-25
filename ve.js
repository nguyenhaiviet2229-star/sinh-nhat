// Vẽ khu đồ chơi, tất cả nhìn từ trên xuống
const W = 2800, H = 2000
const TAU = Math.PI * 2
const HONG = '#ff4f8f', VANG = '#ffd23f', NGOC = '#48d1cc', CAM = '#ff8a3d', XANH = '#4a8cff', LA = '#8bd450', KEM = '#fff6e6', DEM = '#3f4f91'
const MAU = [HONG, VANG, NGOC, CAM, XANH, LA]
const CHU = "'Be Vietnam Pro', 'Segoe UI', sans-serif", CHU_TO = "'Bungee', 'Be Vietnam Pro', sans-serif"

const DUONG = [[500, 1650], [420, 1150], [650, 700], [520, 330], [1050, 260], [1400, 560], [1850, 260], [2380, 380], [2420, 900], [2050, 1180], [2380, 1620], [1800, 1740], [1400, 1450], [980, 1740]]
const TAM = { x: 1400, y: 1000 }
// x, y: chỗ dừng trên đường. ax, ay: chỗ đặt ảnh
const VI_TRI = [
    { x: 420, y: 1150, ax: 180, ay: 1150, n: -0.08 }, { x: 650, y: 700, ax: 440, ay: 700, n: 0.05 },
    { x: 520, y: 330, ax: 235, ay: 330, n: 0.07 },
    { x: 1050, y: 260, ax: 1030, ay: 520, n: -0.05 }, { x: 1850, y: 260, ax: 1860, ay: 520, n: 0.06 },
    { x: 2420, y: 900, ax: 2655, ay: 890, n: 0.07 }, { x: 2050, y: 1180, ax: 1790, ay: 1200, n: -0.06 },
    { x: 2380, y: 1620, ax: 2640, ay: 1620, n: 0.05 }, { x: 980, y: 1740, ax: 930, ay: 1460, n: -0.05 },
]
// Đồ chơi đứng yên, r là bán kính va chạm
const DO_CHOI = [
    { ve: tayCam, x: 740, y: 1130, r: 98 }, { ve: rubik, x: 1080, y: 1285, r: 68, g: 0.3 }, { ve: phiTieu, x: 2170, y: 720, r: 82 },
    { ve: drone, x: 1440, y: 200, r: 66, g: 0.4 }, { ve: robot, x: 2630, y: 1270, r: 86, g: -0.2 }, { ve: taiNghe, x: 230, y: 700, r: 70, g: -0.3 },
    { ve: xeDua, x: 2640, y: 260, r: 72, g: 0.7 }, { ve: mayGame, x: 215, y: 1770, r: 100, g: 0.12 }, { ve: vanTruot, x: 1400, y: 1850, r: 62, g: 0.2 },
    { ve: rubik, x: 730, y: 1880, r: 62, g: -0.25, s: 0.9 }, { ve: dan, x: 2095, y: 1440, r: 66, g: 3.3 },
    { ve: lego, x: 780, y: 480, r: 62 }, { ve: lego, x: 2120, y: 520, r: 62, g: 0.5 }, { ve: lego, x: 1190, y: 1810, r: 62, g: -0.4 },
]
// Cọc nảy kiểu pinball
const COC = [{ x: 960, y: 775, r: 42 }, { x: 885, y: 905, r: 42 }, { x: 1035, y: 905, r: 42 }].map(c => ({ ...c, nay: 0 }))
const CAY = [[90, 90], [330, 80], [780, 90], [1230, 90], [1650, 80], [2130, 110], [2500, 90], [2710, 520], [2710, 1090], [2720, 1440], [2700, 1890], [2250, 1890], [1950, 1910], [1620, 1910], [470, 1890], [80, 1520], [80, 960], [85, 520], [390, 900], [650, 950], [1270, 420], [1560, 480], [2230, 1010], [2230, 1330], [1250, 760], [1560, 1330], [630, 1400], [740, 1620], [1560, 1880]]
const VONG = { x: 1780, y: 840 }
const DAN = { x: 1645, y: 1450, thanh: 8, rong: 46 }

const nut = i => DUONG[(i + DUONG.length) % DUONG.length]
// Điểm nằm trên đường: khúc i, vị trí u từ 0 đến 1, kèm góc của đường
function trenDuong(i, u) {
    const [a, b, d, e] = [nut(i - 1), nut(i), nut(i + 1), nut(i + 2)], p = [0, 1].map(k => [b[k], b[k] + (d[k] - a[k]) / 6, d[k] - (e[k] - b[k]) / 6, d[k]]), v = 1 - u
    const [x, y] = p.map(q => v * v * v * q[0] + 3 * v * v * u * q[1] + 3 * v * u * u * q[2] + u * u * u * q[3])
    const [dx, dy] = p.map(q => v * v * (q[1] - q[0]) + 2 * v * u * (q[2] - q[1]) + u * u * (q[3] - q[2]))
    return { x, y, g: Math.atan2(dy, dx) }
}
const TANG_TOC = [[0, 0.5], [4, 0.5], [7, 0.5], [10, 0.5]].map(a => trenDuong(...a))
const DOC = [[2, 0.5], [6, 0.5], [8, 0.5], [11, 0.5]].map(a => trenDuong(...a))
// Bỏ cây nào lấn ra đường
const CAY_VE = CAY.filter(([x, y]) => !DUONG.some((_, i) => Array.from({ length: 20 }, (_, k) => trenDuong(i, k / 20)).some(p => Math.hypot(p.x - x, p.y - y) < 132)))

function tron(c, x, y, r, mau) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = mau; c.fill() }
function bau(c, x, y, a, b, mau, g = 0) { c.beginPath(); c.ellipse(x, y, a, b, g, 0, TAU); c.fillStyle = mau; c.fill() }
function hopTron(c, x, y, w, h, r, mau) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = mau; c.fill() }
function noi(c, ve) { c.save(); c.shadowColor = 'rgba(62,84,150,.33)'; c.shadowBlur = 18; c.shadowOffsetX = 12; c.shadowOffsetY = 16; ve(); c.restore() }
function sao(c, x, y, r, mau, g = 0) { c.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * 0.48 : r, a = g + i * TAU / 10 - Math.PI / 2; c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k) } c.closePath(); c.fillStyle = mau; c.fill() }
function vienTron(c, x, y, r, mau, day) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = mau; c.lineWidth = day; c.stroke() }

function tayCam(c) {
    noi(c, () => { c.beginPath(); c.moveTo(-60, -52); c.bezierCurveTo(-20, -62, 20, -62, 60, -52); c.bezierCurveTo(108, -44, 122, 60, 96, 74); c.bezierCurveTo(74, 84, 58, 34, 36, 30); c.lineTo(-36, 30); c.bezierCurveTo(-58, 34, -74, 84, -96, 74); c.bezierCurveTo(-122, 60, -108, -44, -60, -52); c.fillStyle = KEM; c.fill() })
    hopTron(c, -78, -26, 40, 14, 3, DEM); hopTron(c, -65, -39, 14, 40, 3, DEM)
    ;[[58, -36, VANG], [74, -20, HONG], [58, -4, LA], [42, -20, XANH]].forEach(([x, y, m]) => tron(c, x, y, 9, m))
    for (const s of [-1, 1]) { tron(c, s * 28, 10, 18, '#c9d6d4'); tron(c, s * 28, 10, 13, DEM); tron(c, s * 28 - 2, 7, 7, '#8fa0e6') }
    hopTron(c, -14, -34, 28, 14, 4, HONG)
}
function rubik(c) { noi(c, () => hopTron(c, -66, -66, 132, 132, 10, '#5a68a6')); const m = [HONG, KEM, XANH, VANG, HONG, LA, CAM, XANH, KEM]; for (let i = 0; i < 9; i++) { const x = -61 + (i % 3) * 42, y = -61 + (i / 3 | 0) * 42; hopTron(c, x, y, 38, 38, 6, m[i]); hopTron(c, x + 4, y + 4, 30, 9, 4, 'rgba(255,255,255,.22)') } }
function phiTieu(c) {
    noi(c, () => tron(c, 0, 0, 82, '#5a68a6'))
    for (const [r, a, b] of [[70, HONG, NGOC], [62, KEM, '#4556a0'], [40, HONG, NGOC], [33, KEM, '#4556a0']]) for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, i * TAU / 20, (i + 1) * TAU / 20); c.fillStyle = i % 2 ? a : b; c.fill() }
    tron(c, 0, 0, 11, NGOC); tron(c, 0, 0, 5, HONG)
    noi(c, () => { c.save(); c.translate(3, -2); c.rotate(-0.7); hopTron(c, 0, -3, 52, 6, 3, '#c9d6d4'); c.fillStyle = VANG; c.beginPath(); c.moveTo(38, 0); c.lineTo(68, -14); c.lineTo(58, 0); c.lineTo(68, 14); c.fill(); c.restore() })
}
function drone(c) {
    noi(c, () => { c.strokeStyle = '#c9d6d4'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-46, -46); c.lineTo(46, 46); c.moveTo(46, -46); c.lineTo(-46, 46); c.stroke(); hopTron(c, -24, -30, 48, 60, 15, KEM) })
    for (const x of [-46, 46]) for (const y of [-46, 46]) { tron(c, x, y, 30, 'rgba(255,246,230,.16)'); vienTron(c, x, y, 30, y < 0 ? HONG : NGOC, 4); bau(c, x, y, 27, 4, 'rgba(255,246,230,.75)', x * y); tron(c, x, y, 6, DEM) }
    tron(c, 0, -14, 10, DEM); tron(c, 0, -14, 5, NGOC); hopTron(c, -12, 8, 24, 8, 4, HONG)
}
function robot(c) {
    noi(c, () => { hopTron(c, -78, -4, 24, 66, 12, '#7f9ea3'); hopTron(c, 54, -4, 24, 66, 12, '#7f9ea3'); hopTron(c, -34, 60, 26, 36, 8, '#7f9ea3'); hopTron(c, 8, 60, 26, 36, 8, '#7f9ea3'); hopTron(c, -50, -10, 100, 82, 14, CAM) })
    noi(c, () => { hopTron(c, -4, -96, 8, 26, 3, '#7f9ea3'); hopTron(c, -44, -78, 88, 64, 14, KEM) }); tron(c, 0, -98, 9, HONG)
    hopTron(c, -34, -66, 68, 36, 10, DEM); tron(c, -16, -48, 9, NGOC); tron(c, 16, -48, 9, NGOC)
    hopTron(c, -30, 8, 60, 40, 6, DEM); [18, 32, 24, 36, 12].forEach((h, i) => { c.fillStyle = MAU[i]; c.fillRect(-25 + i * 10.5, 44 - h * 0.9, 7, h * 0.9) })
}
function taiNghe(c) {
    noi(c, () => { c.beginPath(); c.arc(0, 6, 52, Math.PI, TAU); c.strokeStyle = KEM; c.lineWidth = 17; c.stroke(); hopTron(c, -72, 0, 38, 62, 16, HONG); hopTron(c, 34, 0, 38, 62, 16, HONG) })
    c.beginPath(); c.arc(0, 6, 52, Math.PI + 0.5, TAU - 0.5); c.strokeStyle = '#4556a0'; c.lineWidth = 6; c.stroke(); hopTron(c, -42, 6, 14, 50, 7, '#4556a0'); hopTron(c, 28, 6, 14, 50, 7, '#4556a0')
}
function xeDua(c) {
    noi(c, () => { for (const x of [-46, 30]) for (const y of [-42, 26]) hopTron(c, x, y, 28, 17, 5, '#5a68a6'); hopTron(c, -72, -34, 144, 68, 22, XANH) })
    hopTron(c, -72, -9, 144, 18, 2, KEM); hopTron(c, -30, -26, 56, 52, 10, DEM); hopTron(c, -20, -22, 32, 44, 7, XANH); hopTron(c, -20, -9, 32, 18, 0, KEM)
    hopTron(c, -80, -36, 14, 72, 4, HONG); tron(c, 64, -22, 6, VANG); tron(c, 64, 22, 6, VANG)
}
function mayGame(c) {
    noi(c, () => hopTron(c, -70, -104, 140, 208, 12, HONG)); hopTron(c, -58, -96, 116, 26, 5, VANG)
    c.fillStyle = DEM; c.font = `22px ${CHU_TO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Level 10', 0, -82, 104)
    hopTron(c, -58, -62, 116, 92, 6, '#4556a0')
    const hinh = ['00100100', '01111110', '11011011', '11111111', '10100101']; hinh.forEach((h, y) => [...h].forEach((o, x) => { if (+o) { c.fillStyle = LA; c.fillRect(-32 + x * 8, -48 + y * 8, 8, 8) } })); c.fillStyle = NGOC; c.fillRect(-12, 14, 24, 7); c.fillRect(-3, 8, 6, 7)
    hopTron(c, -62, 40, 124, 48, 6, '#a81f58'); tron(c, -34, 64, 14, DEM); tron(c, -36, 60, 10, KEM);[[10, 70, VANG], [32, 60, NGOC], [48, 74, LA]].forEach(([x, y, m]) => tron(c, x, y, 8, m))
}
function vanTruot(c) {
    noi(c, () => { for (const x of [-62, 44]) for (const y of [-36, 22]) hopTron(c, x, y, 20, 14, 5, VANG); hopTron(c, -96, -28, 192, 56, 28, NGOC) })
    hopTron(c, -90, -23, 180, 46, 23, '#4556a0'); for (const x of [-56, -46, 46, 56]) for (const y of [-8, 8]) tron(c, x, y, 2.5, '#c9d6d4')
    c.fillStyle = HONG; c.beginPath(); c.moveTo(-6, -18); c.lineTo(14, -18); c.lineTo(4, -3); c.lineTo(16, -3); c.lineTo(-12, 20); c.lineTo(-3, 3); c.lineTo(-15, 3); c.fill()
}
function dan(c) {
    noi(c, () => { hopTron(c, -9, -118, 18, 120, 3, '#8a5a3a'); hopTron(c, -15, -138, 30, 28, 6, '#5e3a24'); bau(c, 0, 0, 34, 32, CAM); bau(c, 0, 42, 48, 42, CAM) })
    c.fillStyle = '#4556a0'; c.fillRect(-7, -112, 14, 118); tron(c, 0, 18, 15, '#4556a0'); hopTron(c, -18, 52, 36, 7, 3, '#4556a0')
    c.strokeStyle = '#e6eceb'; c.lineWidth = 1.2; for (const x of [-4, -1.3, 1.3, 4]) { c.beginPath(); c.moveTo(x, -128); c.lineTo(x, 55); c.stroke() }
}
function lego(c) { [[-62, -32, 124, 64, XANH], [-32, -62, 64, 64, VANG]].forEach(([x, y, w, h, m]) => { noi(c, () => hopTron(c, x, y, w, h, 5, m)); for (let i = x + 16; i < x + w; i += 31) for (let j = y + 16; j < y + h; j += 32) { tron(c, i + 2, j + 3, 10, 'rgba(62,84,150,.19)'); tron(c, i, j, 10, m); tron(c, i - 2, j - 2, 6, 'rgba(255,255,255,.28)') } }) }
function cay(c, x, y, i) { const r = 44 + (i * 7) % 16; ['#3fae86', '#58c499', '#79d6af', '#a0e8c8'].forEach((m, k) => { const q = r * (1 - k * 0.25), ve = () => { c.beginPath(); for (let j = 0; j < 16; j++) { const a = j * TAU / 16 + k * 0.4 + i, d = j % 2 ? q * 0.72 : q; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) } c.closePath(); c.fillStyle = m; c.fill() }; k ? ve() : noi(c, ve) }) }

function duongPath(c) {
    c.beginPath(); c.moveTo(...nut(0))
    for (let i = 0; i < DUONG.length; i++) { const [a, b, d, e] = [nut(i - 1), nut(i), nut(i + 1), nut(i + 2)]; c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]) }
    c.closePath(); c.moveTo(1400, 560); c.lineTo(1400, 1450)
}
// Nền chỉ vẽ một lần rồi dùng lại mỗi khung hình
function veNen(tiLe) {
    const cv = document.createElement('canvas'); cv.width = W * tiLe; cv.height = H * tiLe
    const c = cv.getContext('2d'); c.scale(tiLe, tiLe)
    c.fillStyle = '#bfeae6'; c.fillRect(0, 0, W, H)
    for (let x = 0; x < W; x += 200) for (let y = 0; y < H; y += 200) if ((x + y) / 200 % 2) { c.fillStyle = '#cff2ed'; c.fillRect(x, y, 200, 200) }
    c.lineJoin = 'round'
    c.save(); c.shadowColor = 'rgba(62,84,150,.28)'; c.shadowBlur = 26; duongPath(c); c.lineWidth = 142; c.strokeStyle = KEM; c.stroke(); c.restore()
    duongPath(c); c.lineWidth = 142; c.strokeStyle = HONG; c.setLineDash([36, 36]); c.stroke(); c.setLineDash([])
    duongPath(c); c.lineWidth = 120; c.strokeStyle = '#98a3cf'; c.stroke()
    duongPath(c); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.9)'; c.setLineDash([30, 34]); c.stroke(); c.setLineDash([])
    // Vạch xuất phát
    for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i + j) % 2 ? KEM : '#5a68a6'; c.fillRect(1340 + i * 12, 1262 + j * 12, 12, 12) }
    // Miếng tăng tốc và dốc bay
    for (const p of TANG_TOC) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); hopTron(c, -52, -44, 104, 88, 8, '#5a68a6'); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-40 + i * 30, -32); c.lineTo(-16 + i * 30, 0); c.lineTo(-40 + i * 30, 32); c.strokeStyle = NGOC; c.lineWidth = 11; c.stroke() } c.restore() }
    for (const p of DOC) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); noi(c, () => hopTron(c, -46, -50, 92, 100, 4, VANG)); c.beginPath(); c.rect(-46, -50, 92, 100); c.clip(); c.fillStyle = '#4d5da3'; for (let i = -4; i < 6; i++) { c.beginPath(); c.moveTo(i * 34, -50); c.lineTo(i * 34 + 17, -50); c.lineTo(i * 34 - 33, 50); c.lineTo(i * 34 - 50, 50); c.fill() } c.fillStyle = CAM; c.fillRect(-9, -50, 18, 100); c.restore() }
    // Quảng trường bánh kem
    noi(c, () => tron(c, TAM.x, TAM.y, 208, KEM)); tron(c, TAM.x, TAM.y, 194, '#ffe1ec')
    for (let i = 0; i < 20; i++) { c.beginPath(); c.arc(TAM.x, TAM.y, 188, i * TAU / 20, (i + 1) * TAU / 20); c.arc(TAM.x, TAM.y, 150, (i + 1) * TAU / 20, i * TAU / 20, true); c.fillStyle = i % 2 ? HONG : '#ffe1ec'; c.fill() }
    // Sân cọc nảy
    noi(c, () => tron(c, 960, 858, 146, '#a9b8f0')); vienTron(c, 960, 858, 138, KEM, 5)
    // Đường đua mô hình
    noi(c, () => tron(c, VONG.x, VONG.y, 192, '#98a3cf')); vienTron(c, VONG.x, VONG.y, 189, KEM, 5); vienTron(c, VONG.x, VONG.y, 176, 'rgba(255,255,255,.7)', 2); vienTron(c, VONG.x, VONG.y, 148, 'rgba(255,255,255,.7)', 2)
    tron(c, VONG.x, VONG.y, 128, '#86dcae'); vienTron(c, VONG.x, VONG.y, 128, KEM, 5); cay(c, VONG.x - 28, VONG.y - 20, 2); cay(c, VONG.x + 48, VONG.y + 36, 5)
    for (const d of DO_CHOI) { c.save(); c.translate(d.x, d.y); c.rotate(d.g || 0); c.scale(d.s || 1, d.s || 1); d.ve(c); c.restore() }
    CAY_VE.forEach(([x, y], i) => cay(c, x, y, i))
    c.strokeStyle = HONG; c.lineWidth = 12; c.strokeRect(10, 10, W - 20, H - 20)
    return cv
}
function veBanDo(rong) {
    const cv = document.createElement('canvas'), k = rong * 2 / W; cv.width = rong * 2; cv.height = H * k
    const c = cv.getContext('2d'); c.scale(k, k); c.beginPath(); c.roundRect(0, 0, W, H, 150); c.clip(); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.lineJoin = c.lineCap = 'round'; duongPath(c); c.lineWidth = 105; c.strokeStyle = '#b4bfe3'; c.stroke(); tron(c, TAM.x, TAM.y, 150, '#b4bfe3')
    return cv
}

function veDan(c, sang) {
    for (let i = 0; i < DAN.thanh; i++) { const x = DAN.x + i * DAN.rong; hopTron(c, x + 5, DAN.y - 92, DAN.rong - 5, 200, 6, 'rgba(62,84,150,.25)'); hopTron(c, x, DAN.y - 100, DAN.rong - 5, 200, 6, sang[i] > 0 ? MAU[i % 6] : KEM); if (sang[i] <= 0) hopTron(c, x + 5, DAN.y + 76, DAN.rong - 15, 16, 4, MAU[i % 6]) }
    for (const i of [1, 2, 4, 5, 6]) hopTron(c, DAN.x + i * DAN.rong - 15, DAN.y - 100, 26, 108, 4, '#4d5da3')
}
function veVongDua(c, t) { [[162, 0.9, HONG], [138, 1.05, VANG]].forEach(([r, v, m], i) => { const g = t * v + i * 2; c.save(); c.translate(VONG.x + Math.cos(g) * (r + 6), VONG.y + Math.sin(g) * (r + 6)); c.rotate(g + Math.PI / 2); hopTron(c, -18, -8, 44, 24, 6, 'rgba(62,84,150,.28)'); hopTron(c, -22, -11, 44, 22, 7, m); hopTron(c, -8, -8, 17, 16, 4, DEM); c.restore() }) }
function veCoc(c, b, t) { const r = b.r * (1 + b.nay * 0.22); tron(c, b.x + 8, b.y + 11, r, 'rgba(62,84,150,.28)'); tron(c, b.x, b.y, r, b.nay > 0.1 ? KEM : HONG); tron(c, b.x, b.y, r * 0.74, KEM); tron(c, b.x, b.y, r * 0.56, b.nay > 0.1 ? VANG : HONG); sao(c, b.x, b.y, r * 0.36, KEM, t * 0.6) }
function veBong(c, r, g) { tron(c, 6, 9, r, 'rgba(62,84,150,.25)'); tron(c, 0, 0, r, KEM); c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); c.rotate(g); const m = (x, y, q) => { c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(x + Math.cos(i * TAU / 5) * q, y + Math.sin(i * TAU / 5) * q); c.closePath(); c.fillStyle = '#4d5da3'; c.fill() }; m(0, 0, r * 0.36); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + 0.63; m(Math.cos(a) * r, Math.sin(a) * r, r * 0.34) } c.restore() }
function veNon(c, r, g) { c.save(); c.rotate(g); hopTron(c, -r + 5, -r + 7, r * 2, r * 2, 5, 'rgba(62,84,150,.25)'); hopTron(c, -r, -r, r * 2, r * 2, 5, '#d9591c'); tron(c, 0, 0, r * 0.78, CAM); tron(c, 0, 0, r * 0.56, KEM); tron(c, 0, 0, r * 0.36, CAM); tron(c, 0, 0, r * 0.14, '#7a2f0c'); c.restore() }
function veKhoi(c, r, mau, g, chu) { c.save(); c.rotate(g); hopTron(c, -r + 6, -r + 9, r * 2, r * 2, 7, 'rgba(62,84,150,.25)'); hopTron(c, -r, -r, r * 2, r * 2, 7, mau); hopTron(c, -r + 5, -r + 4, r * 2 - 10, r * 2 - 13, 5, '#4d5da3'); c.fillStyle = mau; c.font = `${r * 1.05}px ${CHU_TO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(chu, 0, 0, r * 1.6); c.restore() }

function veBanh(c, t, sang, tat) {
    c.save(); c.translate(TAM.x, TAM.y)
    if (sang) { const k = (t * 0.8) % 1; vienTron(c, 0, 0, 95 + k * 100, `rgba(255,210,63,${1 - k})`, 8) }
    tron(c, 12, 16, 92, 'rgba(62,84,150,.28)'); tron(c, 0, 0, 92, '#a9c8c9'); tron(c, 0, 0, 82, HONG); vienTron(c, 0, 0, 74, KEM, 7); tron(c, 0, 0, 56, KEM); tron(c, 0, 0, 49, '#ff85b1')
    const n = Math.min(CAU_HINH.tuoi, 12)
    for (let i = 0; i < n; i++) { const g = i * TAU / n - Math.PI / 2, r = n > 1 ? 34 : 0, x = Math.cos(g) * r, y = Math.sin(g) * r; if (tat) { tron(c, x, y, 5, i % 2 ? NGOC : VANG); tron(c, x, y, 2, DEM); continue } tron(c, x, y, 11 + Math.sin(t * 9 + i) * 2, 'rgba(255,214,92,.5)'); tron(c, x, y, 5, '#ffc23d'); tron(c, x, y, 2.5, '#fffbe0') }
    c.fillStyle = '#7a1740'; c.font = `22px ${CHU_TO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(CAU_HINH.tuoi, 0, 1)
    c.restore()
}
function veAnh(c, d, img, so, xong, t) {
    if (!xong) { const k = (t * 0.7 + so * 0.2) % 1; vienTron(c, d.x, d.y, 42 + k * 30, `rgba(255,79,143,${1 - k})`, 5) }
    tron(c, d.x, d.y, 42, xong ? '#58c499' : HONG); tron(c, d.x, d.y, 34, '#fff')
    c.fillStyle = xong ? '#2a8f66' : '#d3266a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = xong ? `700 34px ${CHU}` : `32px ${CHU_TO}`; c.fillText(xong ? '✓' : so + 1, d.x, d.y + 2)
    c.save(); c.translate(d.ax, d.ay); c.rotate(d.n)
    hopTron(c, -84, -92, 190, 218, 4, 'rgba(62,84,150,.28)'); hopTron(c, -95, -108, 190, 218, 4, '#fff')
    if (!xong) { hopTron(c, -84, -97, 168, 168, 2, MAU[so % 6]); c.fillStyle = '#fff'; c.font = `92px ${CHU_TO}`; c.fillText('?', 0, -10) } else if (img.naturalWidth) { const a = img.naturalWidth, b = img.naturalHeight, m = Math.min(a, b); c.drawImage(img, (a - m) / 2, (b - m) / 2, m, m, -84, -97, 168, 168) }
    c.fillStyle = '#4556a0'; c.font = `700 17px ${CHU}`; c.fillText(xong ? CAU_HINH.diem[so].tieuDe : troCua(so).ten, 0, 91, 172); c.restore()
}

// Xe quay mặt sang phải (+x). cao: độ cao khi bay qua dốc
function veXe(c, x, y, g, lai, nghieng, cao, nitro, t) {
    c.save(); c.translate(x + 7 + cao * 0.5, y + 10 + cao * 0.8); c.rotate(g); bau(c, 0, 0, 52, 21, 'rgba(62,84,150,.28)'); c.restore()
    c.save(); c.translate(x, y); c.rotate(g)
    c.scale(1 + cao / 170, 1 + cao / 170)
    if (nitro) for (const [d, r, m] of [[34, 11, CAM], [24, 8, VANG], [13, 5, KEM]]) { const k = d + Math.sin(t * 60) * 7; c.beginPath(); c.moveTo(-50, -r); c.quadraticCurveTo(-54 - k, 0, -50, r); c.fillStyle = m; c.fill() }
    hopTron(c, -54, -7, 26, 14, 6, '#5a68a6')
    c.save(); c.translate(39, 0); c.rotate(lai); hopTron(c, -13, -7, 30, 14, 6, '#5a68a6'); hopTron(c, -9, -8, 18, 16, 6, '#d3266a'); c.restore()
    c.beginPath(); c.moveTo(-50, -7); c.lineTo(-40, -18); c.lineTo(-12, -13); c.lineTo(6, -12); c.lineTo(22, -19); c.lineTo(36, -11); c.lineTo(43, 0); c.lineTo(36, 11); c.lineTo(22, 19); c.lineTo(6, 12); c.lineTo(-12, 13); c.lineTo(-40, 18); c.lineTo(-50, 7); c.closePath(); c.lineJoin = 'round'; c.fillStyle = HONG; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#a81f58'; c.stroke()
    c.fillStyle = KEM; c.beginPath(); c.moveTo(24, -4); c.lineTo(41, -2); c.lineTo(41, 2); c.lineTo(24, 4); c.fill()
    hopTron(c, -52, -10, 6, 20, 2, '#ff3b3b'); hopTron(c, -42, -10, 48, 20, 8, '#4d5da3')
    c.save(); c.translate(24, 0); c.rotate(lai)
    c.lineCap = 'round'; c.strokeStyle = '#c9d6d4'; c.lineWidth = 5; c.beginPath(); c.moveTo(-4, -27); c.lineTo(3, 0); c.lineTo(-4, 27); c.stroke()
    c.strokeStyle = '#5a68a6'; c.lineWidth = 8; c.beginPath(); c.moveTo(-5, -30); c.lineTo(-3, -22); c.moveTo(-5, 30); c.lineTo(-3, 22); c.stroke(); bau(c, 11, 0, 5, 9, '#fff3b0'); c.restore()
    c.translate(0, nghieng * 7)
    c.strokeStyle = '#4556a0'; c.lineWidth = 10; c.beginPath(); c.moveTo(-14, -14); c.quadraticCurveTo(4, -27, 18, -24 - nghieng * 5); c.moveTo(-14, 14); c.quadraticCurveTo(4, 27, 18, 24 - nghieng * 5); c.stroke()
    tron(c, 19, -24 - nghieng * 5, 5.5, KEM); tron(c, 19, 24 - nghieng * 5, 5.5, KEM); bau(c, -15, 0, 13, 20, '#6f86e0'); hopTron(c, -34, -13, 20, 26, 7, VANG); hopTron(c, -30, -8, 8, 16, 3, '#d9a90f')
    tron(c, -5, 0, 16.5, KEM); c.save(); c.beginPath(); c.arc(-5, 0, 16.5, 0, TAU); c.clip(); c.fillStyle = HONG; c.fillRect(-24, -5, 40, 10); c.restore(); c.beginPath(); c.arc(-5, 0, 13.5, -0.85, 0.85); c.strokeStyle = '#4d5da3'; c.lineWidth = 6; c.lineCap = 'butt'; c.stroke()
    c.restore()
}
