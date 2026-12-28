// Vẽ nông trại, nhìn từ trên xuống
const W = 2800, H = 2000
const TAU = Math.PI * 2
const HONG = '#ff4f8f', VANG = '#ffd23f', NGOC = '#48d1cc', CAM = '#ff8a3d', XANH = '#4a8cff', LA = '#8bd450', KEM = '#fff6e6', DEM = '#5a4030'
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
// Đồ vật đứng yên, r là bán kính va chạm
const DO_CHOI = [
    { ve: nhaKho, x: 740, y: 1130, r: 98 }, { ve: gieng, x: 1080, y: 1285, r: 66 }, { ve: coiXay, x: 2170, y: 720, r: 82, g: 0.3 },
    { ve: romCuon, x: 1440, y: 200, r: 60 }, { ve: buNhin, x: 2630, y: 1270, r: 62 }, { ve: chuongGa, x: 230, y: 700, r: 72, g: -0.15 },
    { ve: xeKeo, x: 2640, y: 260, r: 72, g: 0.4 }, { ve: ao, x: 215, y: 1770, r: 100 }, { ve: luong, x: 1400, y: 1850, r: 66 },
    { ve: romCuon, x: 730, y: 1880, r: 56, s: 0.9 }, { ve: binhSua, x: 2095, y: 1440, r: 60 },
    { ve: luong, x: 780, y: 480, r: 66, q: 3 }, { ve: romCuon, x: 2120, y: 520, r: 60, g: 0.5 }, { ve: luong, x: 1190, y: 1810, r: 0, an: true },
].filter(d => !d.an)
// Nấm nảy, đâm vào là bật ra
const COC = [{ x: 960, y: 775, r: 42 }, { x: 885, y: 905, r: 42 }, { x: 1035, y: 905, r: 42 }].map(c => ({ ...c, nay: 0 }))
const CAY = [[90, 90], [330, 80], [780, 90], [1230, 90], [1650, 80], [2130, 110], [2500, 90], [2710, 520], [2710, 1090], [2720, 1440], [2700, 1890], [2250, 1890], [1950, 1910], [1620, 1910], [470, 1890], [80, 1520], [80, 960], [85, 520], [390, 900], [650, 950], [1270, 420], [1560, 480], [2230, 1010], [2230, 1330], [1250, 760], [1560, 1330], [630, 1400], [740, 1620], [1560, 1880]]
const VONG = { x: 1780, y: 840 }
const DAN = { x: 1645, y: 1450, thanh: 8, rong: 46 } // luống hoa biết hát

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
function noi(c, ve) { c.save(); c.shadowColor = 'rgba(45,65,20,.36)'; c.shadowBlur = 18; c.shadowOffsetX = 12; c.shadowOffsetY = 16; ve(); c.restore() }
function sao(c, x, y, r, mau, g = 0) { c.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * 0.48 : r, a = g + i * TAU / 10 - Math.PI / 2; c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k) } c.closePath(); c.fillStyle = mau; c.fill() }
function vienTron(c, x, y, r, mau, day) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = mau; c.lineWidth = day; c.stroke() }

function duongPath(c) {
    c.beginPath(); c.moveTo(...nut(0))
    for (let i = 0; i < DUONG.length; i++) { const [a, b, d, e] = [nut(i - 1), nut(i), nut(i + 1), nut(i + 2)]; c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]) }
    c.closePath(); c.moveTo(1400, 560); c.lineTo(1400, 1450)
}
const BONG = 'rgba(45,65,20,.28)', DAT = '#b87850', DAT_DAM = '#a3663f'
// Một góc quả nhỏ, dùng lại hình trong trò hái nông sản (veQua ở tro.js)
function nhaKho(c) {
    noi(c, () => hopTron(c, -92, -72, 184, 144, 8, '#9e2f26')); c.fillStyle = '#cf4a3c'; c.fillRect(-92, -64, 184, 62); c.fillStyle = '#b93c30'; c.fillRect(-92, 2, 184, 62)
    c.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 9; i++) c.fillRect(-86 + i * 21, -64, 3, 128)
    hopTron(c, -96, -6, 192, 12, 4, '#fff'); for (const y of [-74, 64]) hopTron(c, -96, y, 192, 10, 4, '#fff')
    for (const x of [-46, 46]) { noi(c, () => hopTron(c, x - 17, -17, 34, 34, 5, '#fff')); hopTron(c, x - 11, -11, 22, 22, 3, '#8a5230') }
}
function gieng(c) { noi(c, () => tron(c, 0, 0, 64, '#b9b2a6')); for (let i = 0; i < 12; i++) { const g = i * TAU / 12; hopTron(c, Math.cos(g) * 52 - 11, Math.sin(g) * 52 - 9, 22, 18, 7, i % 2 ? '#d6d0c4' : '#a59d90') } tron(c, 0, 0, 38, '#4fa9dc'); bau(c, -10, -10, 16, 8, 'rgba(255,255,255,.5)', -0.5); noi(c, () => { hopTron(c, -66, -7, 132, 14, 5, '#a8683a'); hopTron(c, -14, -16, 28, 32, 6, '#7a4a28') }) }
function coiXay(c) {
    noi(c, () => tron(c, 0, 0, 50, '#fff')); tron(c, 0, 0, 42, '#cf4a3c'); tron(c, 0, 0, 26, '#b93c30')
    noi(c, () => { for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * TAU / 4); hopTron(c, -4, -100, 8, 100, 3, '#a8683a'); hopTron(c, 2, -100, 30, 72, 4, KEM); c.fillStyle = '#d9b27c'; for (let j = 0; j < 4; j++) c.fillRect(2, -90 + j * 17, 30, 5); c.restore() } }); tron(c, 0, 0, 12, '#a8683a'); tron(c, 0, 0, 6, VANG)
}
function romCuon(c) { noi(c, () => tron(c, 0, 0, 58, '#e2a92f')); for (const [r, m] of [[52, '#f4c542'], [40, '#e8b02e'], [30, '#f4c542'], [19, '#e8b02e'], [10, '#f9d768']]) tron(c, 0, 0, r, m); c.strokeStyle = 'rgba(140,85,15,.35)'; c.lineWidth = 2.5; for (let i = 0; i < 18; i++) { const g = i * 1.3, r = 14 + (i * 17) % 34; c.beginPath(); c.moveTo(Math.cos(g) * r, Math.sin(g) * r); c.lineTo(Math.cos(g + 0.25) * (r + 9), Math.sin(g + 0.25) * (r + 9)); c.stroke() } }
function buNhin(c) {
    noi(c, () => { hopTron(c, -72, -12, 144, 14, 5, '#a8683a'); hopTron(c, -7, -20, 14, 100, 4, '#a8683a') }); noi(c, () => { hopTron(c, -34, -22, 68, 66, 12, HONG); hopTron(c, -62, -20, 40, 26, 9, HONG); hopTron(c, 22, -20, 40, 26, 9, HONG) })
    for (let i = 0; i < 3; i++) { hopTron(c, -34, -12 + i * 19, 68, 5, 2, 'rgba(255,255,255,.45)'); hopTron(c, -22 + i * 20, -22, 5, 66, 2, 'rgba(255,255,255,.45)') } hopTron(c, -4, 16, 20, 20, 3, VANG)
    noi(c, () => tron(c, 0, -46, 26, '#ffe3b0')); for (const s of [-1, 1]) { tron(c, s * 9, -44, 3.6, DEM); bau(c, s * 15, -36, 5, 3, '#ff9fb8') } c.beginPath(); c.arc(0, -40, 8, 0.2, Math.PI - 0.2); c.strokeStyle = DEM; c.lineWidth = 2.5; c.stroke()
    noi(c, () => { bau(c, 0, -62, 42, 11, '#f4c542'); hopTron(c, -21, -92, 42, 32, 12, '#f4c542') }); hopTron(c, -21, -70, 42, 7, 2, HONG)
}
function chuongGa(c) { noi(c, () => hopTron(c, -66, -54, 132, 108, 8, KEM)); c.fillStyle = '#d98b4a'; c.fillRect(-66, -48, 132, 46); c.fillStyle = '#c67838'; c.fillRect(-66, 2, 132, 46); c.fillStyle = 'rgba(90,50,20,.25)'; for (let i = 0; i < 4; i++) for (const y of [-38, 12]) c.fillRect(-66, y + i * 11 - (i > 2 ? 2 : 0), 132, 2.5); hopTron(c, -70, -5, 140, 10, 4, '#8a5230'); for (const [x, y] of [[-30, -78], [34, 74], [78, 12]]) { bau(c, x + 3, y + 5, 14, 11, BONG); bau(c, x, y, 14, 11, '#ffe066'); tron(c, x + 10, y - 4, 8, '#ffe066'); tron(c, x + 13, y - 6, 1.8, DEM); c.fillStyle = CAM; c.fillRect(x + 17, y - 5, 5, 3.5) } }
function xeKeo(c) { noi(c, () => { for (const x of [-46, 26]) for (const y of [-54, 38]) hopTron(c, x, y, 30, 16, 6, DEM); hopTron(c, -64, -42, 128, 84, 8, '#a8683a'); hopTron(c, 60, -5, 36, 10, 4, '#a8683a') }); hopTron(c, -56, -34, 112, 68, 5, '#c98a55');[[-34, -14, 3], [0, -18, 2], [32, -12, 0], [-18, 16, 4], [18, 16, 1]].forEach(([x, y, m]) => veQua(c, m, x, y, 21)) }
function ao(c) {
    noi(c, () => bau(c, 0, 0, 122, 100, '#f7dfae')); bau(c, 0, 0, 108, 87, '#6cc6ee'); bau(c, -14, -12, 80, 58, '#86d4f5'); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; for (const [x, y] of [[-50, -36], [26, 44], [52, -30]]) { c.beginPath(); c.arc(x, y, 16, 0.3, 1.9); c.stroke() }
    for (const [x, y, r] of [[-62, 26, 19], [64, 18, 16], [-8, -58, 15]]) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, 0.5, TAU); c.fillStyle = '#6cc04a'; c.fill(); tron(c, x - 4, y - 3, 6, HONG); tron(c, x - 4, y - 3, 2.5, VANG) }
    for (const [x, y, s] of [[-14, 6, 1], [30, -8, 0.7], [44, 22, 0.7]]) { c.save(); c.translate(x, y); c.scale(s, s); bau(c, 4, 6, 24, 16, 'rgba(30,90,140,.25)'); bau(c, 0, 0, 24, 16, '#fff'); bau(c, -6, 0, 13, 8, '#f3e3ea'); tron(c, 20, -8, 11, '#fff'); tron(c, 24, -11, 2.2, DEM); hopTron(c, 28, -10, 11, 6, 3, CAM); c.restore() }
}
function luong(c, d) { noi(c, () => hopTron(c, -84, -58, 168, 116, 10, DAT)); for (let j = 0; j < 3; j++) { hopTron(c, -78, -52 + j * 37, 156, 30, 8, DAT_DAM); for (let i = 0; i < 4; i++) veQua(c, ((d.q || 2) + j) % 5, -56 + i * 37, -38 + j * 37, 15) } }
function binhSua(c) { for (const [x, y, s] of [[-26, -18, 1], [28, -12, 0.9], [2, 30, 1]]) { c.save(); c.translate(x, y); c.scale(s, s); noi(c, () => tron(c, 0, 0, 31, '#b9c4ca')); tron(c, 0, 0, 24, '#fff'); tron(c, 0, 0, 16, '#cdd6db'); hopTron(c, -20, -4, 40, 8, 4, '#8d9aa3'); c.restore() } }
// Cây xanh, cây táo, vài cây đào
function cay(c, x, y, i) {
    const r = 46 + (i * 7) % 18, dao = i % 6 === 2
    ;(dao ? ['#d9708f', '#ee8fab', '#f8b3c7', '#fcd3de'] : i % 2 ? ['#3f7d3a', '#4f9447', '#63aa57', '#80c06f'] : ['#4b8a35', '#5d9f41', '#74b552', '#93cb6c']).forEach((m, k) => { const q = r * (1 - k * 0.25), ve = () => { c.beginPath(); for (let j = 0; j < 9; j++) { const a = j * TAU / 9 + k * 0.4 + i; c.moveTo(x, y); c.arc(x + Math.cos(a) * q * 0.66, y + Math.sin(a) * q * 0.66, q * 0.4, 0, TAU) } c.moveTo(x, y); c.arc(x, y, q * 0.7, 0, TAU); c.fillStyle = m; c.fill() }; k ? ve() : noi(c, ve) })
    if (i % 3 === 0) for (let j = 0; j < 7; j++) { const g = j * 2.4 + i, k = r * (0.25 + j * 0.09); tron(c, x + Math.cos(g) * k, y + Math.sin(g) * k, 6, '#d8352c'); tron(c, x + Math.cos(g) * k - 2, y + Math.sin(g) * k - 2, 2, 'rgba(255,255,255,.7)') }
}
function hoa(c, x, y, r, m) { for (let i = 0; i < 5; i++) { const g = i * TAU / 5; tron(c, x + Math.cos(g) * r * 0.75, y + Math.sin(g) * r * 0.75, r * 0.55, m) } tron(c, x, y, r * 0.42, VANG) }
function hangRao(c, x, y, dai, doc) { c.save(); c.translate(x, y); if (doc) c.rotate(Math.PI / 2); hopTron(c, 3, 4, dai, 6, 2, BONG); for (const b of [-6, 5]) hopTron(c, 0, b - 2, dai, 6, 2, '#b98350'); for (let i = 0; i <= dai; i += 60) { hopTron(c, i - 3, -9, 13, 28, 3, BONG); hopTron(c, i - 6, -14, 13, 28, 3, '#9a673a'); hopTron(c, i - 4, -12, 4, 24, 2, 'rgba(255,255,255,.2)') } c.restore() }
// Thửa ruộng: lua (lúa chín), rau (luống rau), ngo (ngô), dat (đất mới cày), co (cỏ non). Nằm dưới đường
const RUONG = [[1130, 1610, 440, 260, 0, 'rau', 4], [230, 1390, 330, 430, 0.04, 'lua'], [215, 330, 330, 420, -0.05, 'dat'], [900, 560, 420, 330, 0.03, 'ngo'], [1690, 520, 330, 300, -0.04, 'rau', 0], [2300, 1000, 330, 440, 0.05, 'lua'], [2630, 640, 260, 380, 0, 'rau', 2], [2620, 1660, 280, 430, -0.03, 'ngo'], [1950, 1560, 400, 250, 0.1, 'dat'], [780, 1500, 300, 230, -0.06, 'lua'], [560, 960, 250, 260, 0, 'dat'], [2560, 180, 380, 240, 0, 'lua'], [1230, 330, 260, 240, 0.05, 'dat'], [400, 1800, 260, 260, 0, 'co']]
function ruong(c, [x, y, w, h, g, loai, q], so) {
    const nn = k => { const v = Math.sin((k + so * 71) * 127.1) * 43758.5; return v - Math.floor(v) }
    c.save(); c.translate(x, y); c.rotate(g); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 16)
    c.fillStyle = { lua: '#dcb04a', rau: '#8f6239', ngo: '#7d9c3f', dat: '#94673e', co: '#b2dc84' }[loai]; c.fill(); c.lineWidth = 8; c.strokeStyle = 'rgba(80,110,40,.45)'; c.stroke(); c.clip()
    if (loai === 'lua') { for (let i = 0; i < w * h / 230; i++) { const a = nn(i) * w - w / 2, b = nn(i + 5000) * h - h / 2; c.strokeStyle = ['#edc766', '#c99a35', '#f5d987'][i % 3]; c.lineWidth = 3; c.beginPath(); c.moveTo(a, b); c.lineTo(a + 5, b - 13); c.stroke() } }
    else for (let j = -h / 2 + 22, k = 0; j < h / 2; j += 38, k++) {
        c.fillStyle = loai === 'ngo' ? '#6b8a33' : loai === 'co' ? '#a5d276' : '#7c5230'; c.fillRect(-w / 2, j + 8, w, 10); if (loai === 'dat') { c.fillStyle = '#a87a4e'; c.fillRect(-w / 2, j - 12, w, 7) }
        if (loai === 'rau') for (let i = -w / 2 + 24; i < w / 2; i += 42) veQua(c, (q + (k % 2)) % 5, i, j - 5, 14)
        if (loai === 'ngo') for (let i = -w / 2 + 16; i < w / 2; i += 30) { for (const s of [-0.9, 0, 0.9]) bau(c, i + s * 9, j - 6, 4, 14, k % 2 ? '#a6cc55' : '#93bd48', s); if ((i + k * 30 | 0) % 4 < 2) bau(c, i, j - 6, 4, 7, '#ffd23f') }
    }
    c.restore()
}

// Nền chỉ vẽ một lần rồi dùng lại mỗi khung hình
function veNen(tiLe) {
    const cv = document.createElement('canvas'); cv.width = W * tiLe; cv.height = H * tiLe
    const c = cv.getContext('2d'); c.scale(tiLe, tiLe)
    c.fillStyle = '#9ccb6b'; c.fillRect(0, 0, W, H)
    for (let i = 0; i < 90; i++) bau(c, (i * 733 + 91) % W, (i * 1187 + 57) % H, 90 + i % 7 * 22, 50 + i % 5 * 16, i % 2 ? '#a7d477' : '#93c363', i)
    RUONG.forEach((r, i) => ruong(c, r, i))
    // Bụi cỏ và hoa dại rải cố định
    for (let i = 0; i < 420; i++) { const x = (i * 1433 + 191) % W, y = (i * 887 + 157) % H; if (RUONG.some(r => Math.abs(x - r[0]) < r[2] / 2 + 14 && Math.abs(y - r[1]) < r[3] / 2 + 14)) continue; if (i % 5 === 0) hoa(c, x, y, 7 + i % 3, ['#fff', '#ffe58a', '#ff9dbd', '#fff'][i / 5 % 4 | 0]); else { c.strokeStyle = i % 2 ? '#7bb14d' : '#86bd57'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); for (const g of [-7, 0, 7]) { c.moveTo(x, y); c.lineTo(x + g, y - 13 + Math.abs(g) * 0.4) } c.stroke() } }
    c.lineJoin = 'round'; c.lineCap = 'butt'
    // Đường đất, hai bên cắm cọc gỗ
    c.save(); c.shadowColor = BONG; c.shadowBlur = 20; duongPath(c); c.lineWidth = 146; c.strokeStyle = '#86b956'; c.stroke(); c.restore()
    duongPath(c); c.lineWidth = 142; c.strokeStyle = '#a3703f'; c.setLineDash([13, 46]); c.stroke(); c.setLineDash([])
    duongPath(c); c.lineWidth = 122; c.strokeStyle = '#b98a5b'; c.stroke(); duongPath(c); c.lineWidth = 114; c.strokeStyle = '#d2a676'; c.stroke()
    for (const [r, m] of [[74, '#c1935f'], [44, '#d2a676']]) { duongPath(c); c.lineWidth = r; c.strokeStyle = m; c.stroke() }
    duongPath(c); c.lineWidth = 16; c.strokeStyle = '#a5c777'; c.setLineDash([26, 58]); c.lineCap = 'round'; c.stroke(); c.setLineDash([]); c.lineCap = 'butt'
    DUONG.forEach((_, i) => { for (let k = 0; k < 6; k++) { const p = trenDuong(i, k / 6 + 0.05), q = ((i * 5 + k * 7) % 9 - 4) * 12; bau(c, p.x - Math.sin(p.g) * q, p.y + Math.cos(p.g) * q, 5 + k % 3, 4, k % 2 ? '#b08355' : '#e2c199', k) } })
    // Vạch xuất phát
    for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#7a4a28'; c.fillRect(1340 + i * 12, 1262 + j * 12, 12, 12) }
    // Miếng tăng tốc và dốc bay bằng ván gỗ
    for (const p of TANG_TOC) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); hopTron(c, -52, -44, 104, 88, 10, '#7a4a28'); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-40 + i * 30, -30); c.lineTo(-16 + i * 30, 0); c.lineTo(-40 + i * 30, 30); c.strokeStyle = VANG; c.lineWidth = 11; c.stroke() } c.restore() }
    for (const p of DOC) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); noi(c, () => hopTron(c, -46, -50, 92, 100, 4, '#c98a55')); c.fillStyle = '#b87642'; for (let i = 0; i < 5; i++) c.fillRect(-46, -34 + i * 20, 92, 3); c.fillStyle = VANG; for (const x of [-34, 24]) c.fillRect(x, -50, 10, 100); c.restore() }
    // Sân lễ hội ở giữa trại
    noi(c, () => tron(c, TAM.x, TAM.y, 208, '#b98350')); tron(c, TAM.x, TAM.y, 196, '#e6c594')
    vienTron(c, TAM.x, TAM.y, 140, 'rgba(150,100,50,.28)', 26); for (let i = 0; i < 60; i++) { const g = i * 2.4, r = 100 + (i * 29) % 86; c.strokeStyle = '#f3d98f'; c.lineWidth = 3; c.beginPath(); c.moveTo(TAM.x + Math.cos(g) * r, TAM.y + Math.sin(g) * r); c.lineTo(TAM.x + Math.cos(g) * r + 12, TAM.y + Math.sin(g) * r + 5); c.stroke() }
    for (let i = 0; i < 28; i++) { const g = i * TAU / 28; if (Math.abs(Math.sin(g)) > 0.93) continue; hopTron(c, TAM.x + Math.cos(g) * 201 - 8, TAM.y + Math.sin(g) * 201 - 8, 16, 16, 5, '#8a5a30') }
    // Vườn nấm nảy
    noi(c, () => tron(c, 960, 858, 146, '#6fa64a')); tron(c, 960, 858, 136, '#83ba5a'); for (let i = 0; i < 14; i++) hoa(c, 960 + Math.cos(i * 2.4) * (30 + i * 7), 858 + Math.sin(i * 2.4) * (30 + i * 7), 7, i % 2 ? '#fff' : '#ff8fb6')
    // Bãi thả thú
    noi(c, () => tron(c, VONG.x, VONG.y, 192, '#b98350')); tron(c, VONG.x, VONG.y, 183, '#8cc35e'); tron(c, VONG.x, VONG.y, 118, '#9dd06e'); for (let i = 0; i < 24; i++) { const g = i * TAU / 24; hopTron(c, VONG.x + Math.cos(g) * 187 - 7, VONG.y + Math.sin(g) * 187 - 7, 14, 14, 4, '#8a5a30') }
    c.save(); c.translate(VONG.x - 6, VONG.y + 4); c.scale(0.8, 0.8); romCuon(c); c.restore(); cay(c, VONG.x + 62, VONG.y - 48, 1)
    for (const d of DO_CHOI) { c.save(); c.translate(d.x, d.y); c.rotate(d.g || 0); c.scale(d.s || 1, d.s || 1); d.ve(c, d); c.restore() }
    CAY_VE.forEach(([x, y], i) => cay(c, x, y, i))
    hangRao(c, 20, 20, W - 40); hangRao(c, 20, H - 20, W - 40); hangRao(c, 20, 20, H - 40, true); hangRao(c, W - 20, 20, H - 40, true)
    return cv
}
function veBanDo(rong) {
    const cv = document.createElement('canvas'), k = rong * 2 / W; cv.width = rong * 2; cv.height = H * k
    const c = cv.getContext('2d'); c.scale(k, k); c.beginPath(); c.roundRect(0, 0, W, H, 150); c.clip(); c.fillStyle = '#c3e39d'; c.fillRect(0, 0, W, H); c.lineJoin = c.lineCap = 'round'; duongPath(c); c.lineWidth = 105; c.strokeStyle = '#cfa97c'; c.stroke(); tron(c, TAM.x, TAM.y, 150, '#cfa97c')
    return cv
}

// Luống hoa biết hát
function veDan(c, sang) {
    for (let i = 0; i < DAN.thanh; i++) {
        const x = DAN.x + i * DAN.rong, r = DAN.rong - 5, s = sang[i] > 0; hopTron(c, x + 5, DAN.y - 92, r, 200, 8, BONG); hopTron(c, x, DAN.y - 100, r, 200, 8, s ? '#ffe08a' : i % 2 ? DAT : DAT_DAM)
        for (let j = 0; j < 4; j++) hoa(c, x + r / 2, DAN.y - 74 + j * 50, s ? 17 : 13, ['#e8453c', '#fff', '#ffb52e', '#b07be0'][(i + j) % 4])
    }
}
// Các bạn thú đi dạo quanh bãi
function veVongDua(c, t) { ['bo', 'cuu', 'heo', 'ga', 'cuu'].forEach((l, i) => { const g = t * 0.22 + i * TAU / 5, x = VONG.x + Math.cos(g) * 142, y = VONG.y + Math.sin(g) * 142 - Math.abs(Math.sin(t * 5 + i)) * 5; bau(c, x + 4, y + 26, 26, 9, BONG); c.save(); c.translate(x, y + 26); c.scale(0.5, 0.5); veThu(c, l, { nhin: -Math.sin(g) > 0 ? 1 : -1, mat: i % 2 ? 'vui' : 'thuong' }, t + i); c.restore() }) }
function veCoc(c, b, t) { const r = b.r * (1 + b.nay * 0.22), m = b.nay > 0.1 ? VANG : '#d8402f'; tron(c, b.x + 8, b.y + 11, r, BONG); tron(c, b.x, b.y, r, '#fff'); tron(c, b.x, b.y, r * 0.93, m); for (const [g, q, k] of [[0, 0, 0.24], [0.4, 0.58, 0.17], [1.7, 0.6, 0.14], [3, 0.58, 0.18], [4.2, 0.6, 0.13], [5.3, 0.6, 0.16]]) tron(c, b.x + Math.cos(g) * r * q, b.y + Math.sin(g) * r * q, r * k, '#fff') }
function veBi(c, r, g) { tron(c, 6, 9, r, BONG); c.save(); c.rotate(g); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; bau(c, Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36, r * 0.62, r * 0.52, i % 2 ? '#ff9a4d' : '#f28228', a) } tron(c, 0, 0, r * 0.3, '#e06f1c'); hopTron(c, -4, -r * 0.42, 8, r * 0.5, 3, '#5fa84a'); c.restore() }
function veRom(c, r, g) { c.save(); c.rotate(g); hopTron(c, -r + 5, -r + 7, r * 2, r * 2, 5, BONG); hopTron(c, -r, -r, r * 2, r * 2, 5, '#f4c542'); c.fillStyle = '#e2a92f'; for (let i = 0; i < 4; i++) c.fillRect(-r + 4, -r + 6 + i * r * 0.48, r * 2 - 8, 3); c.fillStyle = HONG; for (const x of [-0.5, 0.3]) c.fillRect(r * x, -r, r * 0.2, r * 2); c.restore() }
function veKhoi(c, r, mau, g, chu) { c.save(); c.rotate(g); hopTron(c, -r + 6, -r + 9, r * 2, r * 2, 7, BONG); hopTron(c, -r, -r, r * 2, r * 2, 7, '#c98a55'); hopTron(c, -r + 4, -r + 4, r * 2 - 8, r * 2 - 8, 5, '#fff'); c.fillStyle = '#d3266a'; c.font = `${r * 1.1}px ${CHU_TO}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(chu, 0, 1, r * 1.6); c.restore() }

// Giỏ nông sản khổng lồ giữa trại
function veBanh(c, t, sang, xong) {
    c.save(); c.translate(TAM.x, TAM.y)
    if (sang) { const k = (t * 0.8) % 1; vienTron(c, 0, 0, 95 + k * 100, `rgba(255,79,143,${1 - k})`, 8) }
    tron(c, 12, 16, 92, BONG); tron(c, 0, 0, 92, '#a8683a'); for (let i = 0; i < 28; i++) { const g = i * TAU / 28; bau(c, Math.cos(g) * 83, Math.sin(g) * 83, 11, 7, i % 2 ? '#d89a62' : '#c98a55', g + 0.8) } tron(c, 0, 0, 73, '#8a5230')
    for (let i = 0; i < 9; i++) { const g = i * TAU / 9, s = xong || sang ? Math.sin(t * 6 + i) * 3 : 0; veQua(c, i % 5, Math.cos(g) * 46, Math.sin(g) * 46 + s, 25) } veQua(c, 2, -15, 2, 25); veQua(c, 0, 16, 4, 25)
    c.restore()
}
// Chân dung bạn thú, dùng làm ảnh ở điểm dừng
function chanDung(i) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 600; const c = cv.getContext('2d'); c.scale(1.5, 1.5)
    c.fillStyle = '#bfe6f7'; c.fillRect(0, 0, 400, 400); tron(c, 315, 80, 36, '#ffe08a'); for (const [x, y] of [[70, 84], [215, 58]]) { tron(c, x, y, 18, '#fff'); tron(c, x + 22, y - 8, 24, '#fff'); tron(c, x + 46, y, 17, '#fff') }
    bau(c, 90, 330, 230, 110, '#c9ecae'); bau(c, 330, 345, 220, 110, '#b6e39b'); for (let k = 0; k < 9; k++) { hopTron(c, k * 50 - 8, 232, 18, 74, 5, '#fff') } for (const y of [246, 276]) hopTron(c, 0, y, 400, 11, 3, '#fff'); c.fillStyle = '#c9ecae'; c.fillRect(0, 304, 400, 96)
    for (let k = 0; k < 10; k++) hoa(c, (k * 87 + 24) % 400, 330 + (k * 37) % 62, 10, k % 2 ? '#fff' : '#ff9dbd')
    const l = (CAU_HINH.diem[i] || {}).ban || 'meo'; bau(c, 200, 362, 84, 15, 'rgba(90,120,60,.25)'); c.translate(200, 360); const s = l === 'tho' ? 1.75 : 2.05; c.scale(s, s); veThu(c, THU[l] ? l : 'meo', { mat: 'vui' }, 1)
    return cv.toDataURL('image/png')
}
function veAnh(c, d, img, so, xong, t) {
    if (!xong) { const k = (t * 0.7 + so * 0.2) % 1; vienTron(c, d.x, d.y, 42 + k * 30, `rgba(255,79,143,${1 - k})`, 5) }
    tron(c, d.x, d.y, 42, xong ? '#58b46a' : HONG); tron(c, d.x, d.y, 34, '#fff')
    c.fillStyle = xong ? '#2f7f42' : '#d3266a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = xong ? `700 34px ${CHU}` : `32px ${CHU_TO}`; c.fillText(xong ? '✓' : so + 1, d.x, d.y + 2)
    c.save(); c.translate(d.ax, d.ay); c.rotate(d.n)
    hopTron(c, -84, -92, 190, 218, 8, BONG); hopTron(c, -95, -108, 190, 218, 8, '#fff')
    if (!xong) { hopTron(c, -84, -97, 168, 168, 5, [HONG, '#ff8a3d', '#6cc04a', '#c58bff', '#48b9d8'][so % 5]); c.fillStyle = '#fff'; c.font = `92px ${CHU_TO}`; c.fillText('?', 0, -10) } else if (img.naturalWidth) { const a = img.naturalWidth, b = img.naturalHeight, m = Math.min(a, b); c.drawImage(img, (a - m) / 2, (b - m) / 2, m, m, -84, -97, 168, 168) }
    c.fillStyle = '#4a3426'; c.font = `700 17px ${CHU}`; c.fillText(xong ? CAU_HINH.diem[so].tieuDe : troCua(so).ten, 0, 91, 172); c.restore()
}

// Máy cày đỏ, thân quay theo hướng chạy (+x là mũi xe), Mèo Cam luôn ngồi thẳng cho thấy mặt. cao: độ cao khi bay qua dốc
function banhXe(c, a, b, w, h) { hopTron(c, a - w / 2, b - h / 2, w, h, h * 0.36, '#3b3431'); c.fillStyle = '#5b514c'; for (let i = 5; i < w - 4; i += 7) c.fillRect(a - w / 2 + i, b - h / 2 + 1, 3, h - 2); hopTron(c, a - w * 0.2, b - h * 0.16, w * 0.4, h * 0.32, 3, '#ffd23f') }
function veXe(c, x, y, g, lai, nghieng, cao, nitro, t) {
    const S = 1.16, k = S * (1 + cao / 170)
    c.save(); c.translate(x + 8 + cao * 0.5, y + 11 + cao * 0.8); c.rotate(g); c.scale(S, S); hopTron(c, -46, -40, 62, 80, 14, BONG); hopTron(c, 4, -25, 60, 50, 14, BONG); c.restore()
    c.save(); c.translate(x, y); c.rotate(g); c.scale(k, k)
    if (nitro) for (const [d, r, m] of [[36, 13, CAM], [25, 9, VANG], [13, 5, '#fff']]) { const q = d + Math.sin(t * 60) * 7; c.beginPath(); c.moveTo(-44, -r); c.quadraticCurveTo(-48 - q, 0, -44, r); c.fillStyle = m; c.fill() }
    // Trục và bánh: sau to, trước nhỏ quay theo tay lái
    hopTron(c, -25, -32, 8, 64, 3, '#6d625c'); hopTron(c, 37, -22, 6, 44, 3, '#6d625c')
    for (const s of [-1, 1]) { banhXe(c, -21, s * 33, 50, 19); c.save(); c.translate(40, s * 23); c.rotate(lai); banhXe(c, 0, 0, 27, 12); c.restore() }
    // Mũi xe
    hopTron(c, 0, -17, 60, 34, 11, '#a92c24'); hopTron(c, 0, -15, 57, 30, 10, '#e5483d'); hopTron(c, 6, -10, 42, 7, 3.5, 'rgba(255,255,255,.4)'); hopTron(c, 2, -2.5, 50, 5, 2, '#fff3dc')
    hopTron(c, 53, -12, 7, 24, 3, '#fff3dc'); c.fillStyle = '#a92c24'; for (const b of [-7, -1.5, 4]) c.fillRect(54, b, 5, 3); for (const s of [-1, 1]) { tron(c, 55, s * 14, 5.5, '#fff3dc'); tron(c, 56, s * 14, 3.6, '#ffe45c') }
    // Ống khói
    for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; tron(c, 27 - q * 26, 9 + Math.sin(q * 5 + i) * 3, 4 + q * 7, `rgba(255,255,255,${0.55 * (1 - q)})`) }
    tron(c, 28, 9, 6, '#6d625c'); tron(c, 28, 9, 3.4, '#2f2927')
    // Thân sau, chắn bùn, ghế, vô lăng
    hopTron(c, -44, -23, 48, 46, 9, '#a92c24'); hopTron(c, -42, -21, 45, 42, 8, '#e5483d'); for (const s of [-1, 1]) { hopTron(c, -45, s * 28 - 8, 46, 16, 8, '#a92c24'); hopTron(c, -43, s * 28 - 6.5, 42, 12, 6, '#f2675c'); hopTron(c, -36, s * 28 - 4.5, 26, 3.5, 2, 'rgba(255,255,255,.45)') }
    hopTron(c, -39, -14, 30, 28, 9, '#7a4a28'); vienTron(c, 2, 0, 9, '#3b3431', 3.5)
    c.restore()
    // Mèo Cam đội mũ rơm
    c.save(); c.translate(x - Math.cos(g) * 20 * k - Math.sin(g) * nghieng * 5, y - Math.sin(g) * 20 * k + Math.cos(g) * nghieng * 5 - 7); c.rotate(nghieng * 0.16); c.scale(k * 0.47, k * 0.47)
    bau(c, 0, 30, 34, 20, '#4f8fd6'); for (const s of [-1, 1]) hopTron(c, s * 15 - 4, 16, 8, 26, 3, '#3b74b8'); dauThu(c, 'meo', cao > 0 || nitro ? 'vui' : 'thuong', Math.cos(g), t)
    bau(c, 0, -31, 44, 11, '#d99a24'); bau(c, 0, -33, 44, 10.5, '#f7cf57'); c.beginPath(); c.moveTo(-24, -34); c.quadraticCurveTo(-21, -61, 0, -61); c.quadraticCurveTo(21, -61, 24, -34); c.closePath(); c.fillStyle = '#ffe08a'; c.fill(); c.beginPath(); c.moveTo(-24, -34); c.lineTo(-23, -43); c.quadraticCurveTo(0, -37, 23, -43); c.lineTo(24, -34); c.quadraticCurveTo(0, -28, -24, -34); c.fillStyle = '#e5483d'; c.fill()
    c.restore()
}
// Thùng gỗ kéo sau xe, chở các bạn đã đón
const mooc = { x: 0, y: 0, g: 0, co: false }
function veMooc(c, xe, ds, t) {
    const S = 1.16, n = Math.min(ds.length, 4), hx = xe.x - Math.cos(xe.g) * 54, hy = xe.y - Math.sin(xe.g) * 54, D = 62
    let dx = hx - mooc.x, dy = hy - mooc.y, d = Math.hypot(dx, dy)
    if (!mooc.co || d > 220 || d < 1) { dx = Math.cos(xe.g); dy = Math.sin(xe.g); d = 1; mooc.co = true }
    mooc.x = hx - dx / d * D; mooc.y = hy - dy / d * D; mooc.g = Math.atan2(dy, dx)
    const k = S * (1 + xe.cao / 200)
    c.save(); c.translate(mooc.x + 7 + xe.cao * 0.4, mooc.y + 10 + xe.cao * 0.6); c.rotate(mooc.g); hopTron(c, -42, -36, 84, 72, 10, BONG); c.restore()
    c.save(); c.translate(mooc.x, mooc.y); c.rotate(mooc.g); c.scale(k, k)
    hopTron(c, 30, -3, 26, 6, 3, '#6d625c'); for (const s of [-1, 1]) banhXe(c, -2, s * 30, 30, 13)
    hopTron(c, -36, -27, 72, 54, 6, '#8a5a30'); hopTron(c, -31, -22, 62, 44, 4, '#c98a55'); c.fillStyle = '#b87642'; for (let i = 1; i < 4; i++) c.fillRect(-31, -22 + i * 11, 62, 2)
    for (let i = 0; i < 16; i++) { c.strokeStyle = i % 2 ? '#f7d774' : '#e2ae3a'; c.lineWidth = 2.5; c.lineCap = 'round'; const a = -26 + (i * 23) % 50, b = -17 + (i * 13) % 33; c.beginPath(); c.moveTo(a, b); c.lineTo(a + 6, b + (i % 3 - 1) * 4); c.stroke() }
    c.restore()
    const cho = n === 1 ? [[0, 0]] : n === 2 ? [[-14, 0], [14, 0]] : [[-15, -12], [15, -12], [-15, 12], [15, 12]]
    ds.slice(-4).map((l, i) => { const [a, b] = cho[i], cs = Math.cos(mooc.g), sn = Math.sin(mooc.g); return { l, i, x: mooc.x + (a * cs - b * sn) * k, y: mooc.y + (a * sn + b * cs) * k } }).sort((p, q) => p.y - q.y).forEach((p) => { c.save(); c.translate(p.x, p.y - 6 - Math.abs(Math.sin(t * 5 + p.i * 1.4)) * Math.min(4, Math.hypot(xe.vx, xe.vy) / 60)); c.scale(k * 0.33, k * 0.33); dauThu(c, p.l, 'vui', 0, t + p.i); c.restore() })
}
