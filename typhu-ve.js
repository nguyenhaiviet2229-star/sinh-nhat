// Hình vẽ của cờ tỷ phú: nhà nổi khối, xúc xắc, quân cờ trên đế vàng, đống xu, sân khấu. Dùng lại các hàm ở ve.js, tro.js, thu.js
const TPVE = (() => {
    const pha = (m, p, dich) => { const n = parseInt(m.slice(1), 16), f = v => Math.round(v + (dich - v) * p); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})` }
    const nhat = (m, p) => pha(m, p, 255), dam = (m, p) => pha(m, p, 0)
    const da = (x, mau, ...d) => { x.beginPath(); d.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = mau; x.fill() }
    const doc = (x, y1, y2, a, b) => { const g = x.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, a); g.addColorStop(1, b); return g }

    // Một khối nhà mái dốc nhìn chéo: mặt trước, hông phải, dốc mái phải. (a, y) là giữa chân tường trước
    function khoiNha(x, a, y, w, cao, noc, sau, tuong, mai) {
        const p = a + w / 2, t = a - w / 2, dx = sau, dy = -sau * 0.55, e = 2.2
        da(x, dam(tuong, 0.2), [p, y], [p + dx, y + dy], [p + dx, y - cao + dy], [p, y - cao])
        da(x, tuong, [t, y], [t, y - cao], [a, y - cao - noc], [p, y - cao], [p, y])
        da(x, dam(mai, 0.12), [a, y - cao - noc - 1.5], [p + e, y - cao + e * 0.6], [p + e + dx, y - cao + e * 0.6 + dy], [a + dx, y - cao - noc - 1.5 + dy])
        x.strokeStyle = nhat(mai, 0.25); x.lineWidth = 0.7; for (const q of [0.35, 0.7]) { x.beginPath(); x.moveTo(a + (p + e - a) * q, y - cao - noc + (noc + e) * q); x.lineTo(a + (p + e - a) * q + dx, y - cao - noc + (noc + e) * q + dy); x.stroke() }
        x.lineJoin = x.lineCap = 'round'; x.lineWidth = 2.8; x.strokeStyle = mai; x.beginPath(); x.moveTo(t - e, y - cao + e * 0.6); x.lineTo(a, y - cao - noc - 1); x.lineTo(p + e, y - cao + e * 0.6); x.stroke()
    }
    const cuaSo = (x, a, b, w, c) => { x.fillStyle = '#fff'; x.fillRect(a - 0.8, b - 0.8, w + 1.6, c + 1.6); x.fillStyle = '#6fc3ea'; x.fillRect(a, b, w, c) }
    // Nhà cấp 0 đến 4, chân ở y = 0, rộng khoảng 40
    function nha(x, l, mau = '#e5483d') {
        const nen = (r) => { da(x, dam(mau, 0.3), [-r, 1], [r - 5, 1], [r + 4, -4], [r + 4, -1.5], [r - 5, 4], [-r, 4]); da(x, nhat(mau, 0.35), [-r, 1], [-r + 9, -5], [r + 4, -5], [r - 5, 1]) }
        if (!l) { da(x, '#8a5a35', [-17, 1], [-8, -8], [19, -8], [10, 1]); da(x, '#6f4522', [-17, 1], [10, 1], [19, -8], [19, -5], [10, 4], [-17, 4]); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) bau(x, -9 + i * 6.5 + j * 4, -1.6 - j * 4, 1.5, 2.4, '#7fc24a'); hopTron(x, 9, -25, 2, 21, 1, '#fff3dc'); da(x, mau, [11, -25], [22, -21], [11, -17]); return }
        nen([0, 14, 17, 20, 22][l])
        if (l === 1) { khoiNha(x, -2, 0, 15, 7, 8, 7, '#f7dc97', '#d99a24'); hopTron(x, -4.5, -6.5, 5, 6.5, 1, '#7a4a28') }
        if (l === 2) { hopTron(x, 7, -27, 4, 10, 0.6, '#9b673f'); khoiNha(x, -3, 0, 20, 10, 9, 9, '#fff3dc', mau); hopTron(x, -10, -8.5, 5.5, 8.5, 1, '#7a4a28'); cuaSo(x, -1.5, -8, 5, 4.5) }
        if (l === 3) { khoiNha(x, -4, 0, 25, 13, 11, 11, '#d6483b', mau === '#e5483d' ? '#7a4a28' : mau); x.strokeStyle = '#fff'; x.lineWidth = 1.2; x.strokeRect(-9, -10, 10, 10); x.beginPath(); x.moveTo(-9, -10); x.lineTo(1, 0); x.moveTo(1, -10); x.lineTo(-9, 0); x.stroke(); tron(x, -4, -16, 3, '#fff'); tron(x, -4, -16, 1.8, '#6fc3ea') }
        if (l === 4) { khoiNha(x, 5, -5, 24, 17, 9, 9, '#ffe3b3', mau); cuaSo(x, 9, -18, 4.5, 5); khoiNha(x, -11, 0, 14, 22, 11, 6, '#fff3dc', mau); hopTron(x, -14, -9, 6, 9, 2.5, '#7a4a28'); cuaSo(x, -13.5, -19, 5, 5); cuaSo(x, 9, -10, 4.5, 5); x.fillStyle = '#7a4a28'; x.fillRect(-11.6, -43, 1.3, 10); da(x, VANG, [-10.4, -43], [-2, -40.4], [-10.4, -37.8]) }
    }
    const CHAM = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]]]
    // Xúc xắc: mặt trước là số đổ được, thấy thêm mặt trên và hông
    function xucXac(x, a, b, r, n, g = 0) {
        const s = r * 0.42; bau(x, a + s * 0.4, b + r * 1.12, r * 1.25, r * 0.28, 'rgba(40,50,15,.28)')
        x.save(); x.translate(a - s * 0.4, b + s * 0.25); x.rotate(g); x.lineJoin = 'round'; x.lineWidth = r * 0.3
        const q = r * 0.86
        x.strokeStyle = '#e9dcc4'; da(x, '#e9dcc4', [q, -q], [q + s, -q - s * 0.8], [q + s, q - s * 0.8], [q, q]); x.stroke()
        x.strokeStyle = '#fffdf6'; da(x, '#fffdf6', [-q, -q], [-q + s, -q - s * 0.8], [q + s, -q - s * 0.8], [q, -q]); x.stroke()
        hopTron(x, -r, -r, r * 2, r * 2, r * 0.36, doc(x, -r, r, '#ffffff', '#f3e9d6')); x.strokeStyle = 'rgba(160,130,90,.35)'; x.lineWidth = r * 0.05; x.stroke()
        for (const [u, v] of CHAM[n]) { const m = n === 1 || n === 4; tron(x, u * r * 0.5, v * r * 0.5, r * (n === 1 ? 0.27 : 0.18), m ? '#d9382c' : '#3a291c') }
        x.restore()
    }
    // Đế tròn viền vàng và con vật đứng trên. cao: chiều cao cả con tính bằng điểm ảnh
    function de(x, r, mau) { bau(x, 0, r * 0.3, r * 1.15, r * 0.48, 'rgba(40,40,10,.3)'); bau(x, 0, r * 0.16, r, r * 0.42, '#b67a12'); bau(x, 0, r * 0.08, r, r * 0.42, '#ffd65a'); bau(x, 0, 0, r * 0.9, r * 0.36, '#fff'); bau(x, 0, -r * 0.03, r * 0.76, r * 0.29, mau) }
    function quan(x, a, b, cao, loai, mau, o = {}, t = 0) {
        const r = cao * 0.36, k = cao / 138; x.save(); x.translate(a, b); if (o.nhay) { bau(x, 0, r * 0.2, r, r * 0.36, 'rgba(40,40,10,.22)'); x.translate(0, -o.nhay) }
        de(x, r, mau); x.scale(k, k); veThu(x, loai, { mat: o.mat || 'thuong' }, t); x.restore()
    }
    const dongXu = (x, a, b, r) => { bau(x, a, b + r * 0.12, r, r * 0.42, '#b9780c'); bau(x, a, b, r, r * 0.42, '#ffcf3a'); bau(x, a, b, r * 0.68, r * 0.27, '#f2ae1b') }
    function dongTien(x, a, b, r) { bau(x, a, b + r * 0.5, r * 3.2, r * 1.1, 'rgba(60,40,10,.22)'); for (const [u, v, n] of [[-0.1, -0.7, 4], [-1.6, 0, 3], [1.5, -0.1, 5], [0, 0.35, 2]]) for (let i = 0; i < n; i++) dongXu(x, a + u * r + (i % 2) * r * 0.08, b + v * r - i * r * 0.3, r) }

    // Đồng cỏ và sân khấu tròn quanh bàn cờ. ban: khung bàn cờ trên màn hình, không có thì chỉ vẽ cảnh
    function canh(cv, w, h, tl, ban) {
        cv.width = w * tl; cv.height = h * tl; const x = cv.getContext('2d'); x.scale(tl, tl)
        const cx = ban ? ban.x + ban.w / 2 : w / 2, cy = ban ? ban.y + ban.h / 2 : h * 0.4, xa = Math.hypot(w, h)
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, xa * 0.62); g.addColorStop(0, '#c6ea8c'); g.addColorStop(0.6, '#8fcb58'); g.addColorStop(1, '#5fa63d'); x.fillStyle = g; x.fillRect(0, 0, w, h)
        x.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * xa, cy + Math.sin(a) * xa); x.lineTo(cx + Math.cos(a + 0.17) * xa, cy + Math.sin(a + 0.17) * xa); x.fill() }
        const u = Math.max(0.42, Math.min(1, Math.min(w, h) / 900)); let hat = 7; const ng = () => (hat = hat * 16807 % 2147483647) / 2147483647
        for (let i = 0; i < 46; i++) hoa(x, ng() * w, ng() * h, 5 + ng() * 4, ['#fff', '#ff9dbd', '#ffd23f', '#c9a6ff'][i % 4])
        if (ban) {
            const a = ban.w * 0.5 + Math.min(ban.w, ban.h) * 0.17, b = ban.h * 0.5 + Math.min(ban.w, ban.h) * 0.13, san = (p, dy, m) => { x.beginPath(); x.roundRect(cx - a - p, cy - b - p + dy, (a + p) * 2, (b + p) * 2, Math.min(a, b) * 0.62 + p); x.fillStyle = m; x.fill() }
            san(12, 20, 'rgba(40,60,15,.3)'); san(10, 12, '#8d5a2c'); san(10, 0, '#d99a56'); san(5, 0, '#fff3dc'); san(0, 0, '#f3cf94')
            x.save(); x.beginPath(); x.roundRect(cx - a, cy - b, a * 2, b * 2, Math.min(a, b) * 0.62); x.clip(); x.strokeStyle = 'rgba(160,100,40,.22)'; x.lineWidth = 2; for (let y = cy - b; y < cy + b; y += 22) { x.beginPath(); x.moveTo(cx - a, y); x.lineTo(cx + a, y); x.stroke() } x.restore()
        }
        const goc = [[0, 0, 0], [w, 0, 2], [0, h, 1], [w, h, 6]]; for (const [a, b, i] of goc) for (const [p, q, s] of [[8, 14, 1.15], [92, -6, 0.8], [-8, 104, 0.85]]) { x.save(); x.translate(a + (a ? -p : p) * u, b + (b ? -q : q) * u); x.scale(u * s, u * s); cay(x, 0, 0, i + (p > 50 ? 3 : 0)); x.restore() }
    }
    // Hình mở đầu: con vật đã chọn đứng giữa hai căn nhà
    function bia(cv, loai) {
        const w = 390, h = 170, tl = 2; cv.width = w * tl; cv.height = h * tl; const x = cv.getContext('2d'); x.scale(tl, tl)
        x.fillStyle = doc(x, 0, h, '#8fd6f7', '#e3f6ff'); x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; x.beginPath(); x.moveTo(195, 150); x.lineTo(195 + Math.cos(a) * 300, 150 + Math.sin(a) * 300); x.lineTo(195 + Math.cos(a + 0.2) * 300, 150 + Math.sin(a + 0.2) * 300); x.fill() }
        for (const [a, b] of [[48, 30], [318, 24]]) { tron(x, a, b, 11, '#fff'); tron(x, a + 15, b - 6, 15, '#fff'); tron(x, a + 31, b, 11, '#fff') }
        bau(x, 80, 172, 190, 62, '#a9dc74'); bau(x, 320, 174, 190, 66, '#97d162'); bau(x, 195, 178, 260, 40, '#84c450')
        const n = (a, b, s, l, m) => { x.save(); x.translate(a, b); x.scale(s, s); nha(x, l, m); x.restore() }
        n(40, 118, 1.35, 2, '#2f7fd6'); n(345, 116, 1.35, 1, '#8b4fd0'); n(98, 142, 2.05, 4, '#e5483d'); n(292, 142, 2.1, 3, '#2f9d76')
        quan(x, 195, 146, 118, loai, '#e5483d', { mat: 'vui' }, 0.3); xucXac(x, 142, 143, 13, 5, -0.12); xucXac(x, 246, 143, 13, 6, 0.12); dongTien(x, 40, 156, 7); dongTien(x, 352, 156, 7)
    }
    return { nhat, dam, nha, xucXac, quan, de, dongTien, canh, bia, doc }
})()
