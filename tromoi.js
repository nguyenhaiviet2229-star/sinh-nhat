// Hình vẽ của nông trại nhìn chéo: ruộng, cây, thú, đồ trang trí, nhà, máy cày. Dùng lại các hàm vẽ ở ve.js và thu.js
const kep = (v, a, b) => Math.max(a, Math.min(b, v))
const TRANH = (() => {
    const R = 48, C = 24 // nửa bề ngang và nửa bề cao của một ô đất
    const P = (x, y, z = 0) => [(x - y) * R, (x + y) * C - z]
    const da = (c, ds, mau) => { c.beginPath(); for (const p of ds) c.lineTo(p[0], p[1]); c.closePath(); c.fillStyle = mau; c.fill() }
    const o = (c, k, mau) => da(c, [P(-k, -k), P(k, -k), P(k, k), P(-k, k)], mau)
    const la = (c, x, y, d, r, g, mau) => { c.save(); c.translate(x, y); c.rotate(g); bau(c, 0, -d / 2, r, d / 2, mau); c.restore() }
    const qua = (c, x, y, r, mau) => { tron(c, x, y, r, mau); tron(c, x - r * 0.3, y - r * 0.35, r * 0.28, 'rgba(255,255,255,.65)') }
    const bong = (c, a, b, y = 1) => bau(c, 0, y, a, b, 'rgba(45,65,20,.26)')

    // Hình tĩnh vẽ sẵn một lần rồi dán lại cho nhẹ máy
    const kho = new Map(); let ti = 2.5
    function datTi(v) { if (v !== ti) { ti = v; kho.clear() } }
    function dan(c, khoa, x, y, [w, h, ax, ay], ve) {
        let cv = kho.get(khoa)
        if (!cv) { cv = document.createElement('canvas'); cv.width = Math.ceil(w * ti); cv.height = Math.ceil(h * ti); const k = cv.getContext('2d'); k.scale(ti, ti); k.translate(ax, ay); ve(k); kho.set(khoa, cv) }
        c.drawImage(cv, x - ax, y - ay, cv.width / ti, cv.height / ti)
    }

    /* Cây trồng, gốc ở (0, 0) */
    const GOC = {
        cai(c, chin) { [-1.25, 1.25, -0.65, 0.65, 0].forEach((g, i) => la(c, 0, 0, chin ? 18 : 13, 5.5, g, i % 2 ? '#5fae3c' : '#74c24c')); if (chin) { tron(c, 0, -9, 9, '#8fd968'); tron(c, -2, -11, 5.5, '#c3f0a4') } },
        carot(c, chin) { if (chin) { bau(c, 0, -2, 7, 6, '#ff8a3d'); hopTron(c, -4, -2, 6, 1.6, 1, '#dd6a1c') } for (const g of [-0.7, -0.25, 0.25, 0.7]) la(c, 0, chin ? -5 : 0, chin ? 21 : 14, 3.2, g, g > 0 ? '#4fa53a' : '#68bb4b') },
        dau(c, chin) { [-1.1, 1.1, -0.4, 0.4].forEach((g, i) => la(c, 0, 0, chin ? 17 : 13, 6, g, i % 2 ? '#4c9a3b' : '#62b04a')); if (chin) for (const [x, y] of [[-8, -3], [7, -4], [0, -9]]) { c.beginPath(); c.moveTo(x - 5, y - 3); c.quadraticCurveTo(x, y - 7, x + 5, y - 3); c.lineTo(x, y + 6); c.closePath(); c.fillStyle = '#e8323c'; c.fill(); tron(c, x - 1.5, y - 1, 0.9, '#ffe08a'); tron(c, x + 1.8, y, 0.9, '#ffe08a') } },
        lua(c, chin) { for (const x of [-7, -3.5, 0, 3.5, 7]) { const h = (chin ? 34 : 22) - Math.abs(x), m = chin ? '#e0ad3c' : '#8cc152'; net(c, m, 1.8, () => { c.moveTo(x * 0.5, 0); c.lineTo(x, -h) }); if (chin) bau(c, x, -h, 2.8, 7, '#f4c950', x * 0.03) } },
        ngo(c, chin) { const h = chin ? 48 : 28; hopTron(c, -1.7, -h, 3.4, h, 1, '#5d9a34'); [-1, 1, -0.7, 0.7].forEach((g, i) => la(c, 0, -h * (0.12 + i * 0.17), h * 0.45, 3.4, g, i % 2 ? '#6fb33f' : '#84c74d')); if (chin) { for (const g of [-0.4, 0, 0.4]) la(c, 0, -h + 2, 10, 1.3, g, '#e7c767'); bau(c, 5, -24, 4.4, 9, '#ffd23f', 0.25); bau(c, 7, -19, 3.4, 7, '#6fb33f', 0.35) } },
        cachua(c, chin) { hopTron(c, -1.3, chin ? -44 : -30, 2.6, chin ? 44 : 30, 1, '#a8743f'); const h = chin ? 1 : 0.7; for (const [x, y, r] of [[-5, -8, 8], [6, -13, 8], [-4, -22, 8], [4, -31, 7]]) tron(c, x * h, y * h, r * h, y < -15 ? '#63b047' : '#4f993a'); if (chin) for (const [x, y] of [[-8, -11], [8, -18], [-6, -26], [3, -7]]) qua(c, x, y, 4.6, '#e8382f') },
        huong(c, chin) { const h = chin ? 50 : 28; hopTron(c, -1.6, -h, 3.2, h, 1, '#5d9a34'); la(c, 0, -h * 0.25, 15, 5, -1, '#6fb33f'); la(c, 0, -h * 0.42, 15, 5, 1, '#84c74d'); if (chin) { for (let i = 0; i < 12; i++) { const g = i * TAU / 12; bau(c, Math.cos(g) * 9, -h + Math.sin(g) * 9, 5.4, 2.8, i % 2 ? '#ffc928' : '#ffb01f', g) } tron(c, 0, -h, 6.4, '#7a4a28') } else tron(c, 0, -h, 4.5, '#84c74d') },
        bi(c, chin) { for (const [x, y] of [[-20, -3], [20, -2], [-11, 5], [12, 6], [0, -11]]) bau(c, x, y, 11, 6.5, x > 0 ? '#5fae3c' : '#4f993a'); if (chin) { for (const [x, m] of [[-13, '#e9741d'], [13, '#e9741d'], [-7, '#f58a2c'], [7, '#f58a2c'], [0, '#ff9f45']]) bau(c, x, -12, 9.5, 15, m); hopTron(c, -2.4, -33, 5, 9, 2, '#5d8a34') } else for (const x of [-8, 8]) hoa(c, x, -5, 4.5, '#ffb52e') },
        dua(c, chin) { for (const [x, y] of [[-22, -2], [21, -3], [-10, 6], [13, 6], [0, -11]]) bau(c, x, y, 11, 6.5, x > 0 ? '#5fae3c' : '#4f993a'); if (chin) { bau(c, 0, -11, 21, 15, '#3f9a45'); c.save(); c.beginPath(); c.ellipse(0, -11, 21, 15, 0, 0, TAU); c.clip(); for (const x of [-15, -5, 5, 15]) net(c, '#24682f', 3.4, () => { c.moveTo(x, -28); c.quadraticCurveTo(x * 1.35, -11, x, 6) }); c.restore(); bau(c, -7, -18, 6, 3, 'rgba(255,255,255,.4)', -0.3) } else for (const x of [-8, 8]) hoa(c, x, -5, 4.5, '#ffe58a') },
    }
    const CAO = { cai: 24, carot: 28, dau: 22, lua: 42, ngo: 60, cachua: 46, huong: 66, bi: 42, dua: 36 }, TO = { bi: 1, dua: 1 }
    // g: 0 mới gieo, 1 mầm, 2 đang lớn, 3 chín
    function cayTrong(c, k, g, x, y) {
        dan(c, `${k}${g}`, x, y, [96, 100, 48, 72], (d) => {
            for (const [a, b] of TO[k] ? [[0, 2]] : [[0, -12], [-22, 0], [22, 0], [0, 12]]) {
                d.save(); d.translate(a, b)
                if (g === 0) { bau(d, 0, 0, 7, 3.6, '#6b4526'); tron(d, -2, -1, 1.5, '#f0d9a8'); tron(d, 2, 0, 1.5, '#f0d9a8') } else {
                    bong(d, TO[k] ? 26 : 9, TO[k] ? 11 : 4)
                    if (g === 1) { la(d, 0, 0, 11, 3.4, -0.7, '#7ccf57'); la(d, 0, 0, 11, 3.4, 0.7, '#68bb4b') } else GOC[k](d, g === 3)
                }
                d.restore()
            }
        })
    }
    function luongDat(c, uot, x, y) {
        dan(c, `dat${uot ? 1 : 0}`, x, y, [100, 54, 50, 27], (d) => {
            o(d, 0.48, uot ? '#5d3c22' : '#7c5230'); o(d, 0.44, uot ? '#744c2c' : '#a3714a')
            for (const v of [-0.33, -0.11, 0.11, 0.33]) net(d, uot ? '#5f3d23' : '#875a37', 3, () => { d.moveTo(...P(-0.38, v)); d.lineTo(...P(0.38, v)) })
        })
    }

    /* Cây ăn quả và cây rừng */
    const TAN = [['#4d9440', '#6bb350', '#8ccb6c'], ['#3f8537', '#569f45', '#76b95c'], ['#b8621f', '#dd8430', '#f3a84c'], ['#7f9f93', '#c5d8d5', '#f4f9fa']]
    const vom = (c, x, y, r, m) => { tron(c, x, y + 3, r, m[0]); tron(c, x, y, r * 0.93, m[1]); tron(c, x - r * 0.24, y - r * 0.28, r * 0.52, m[2]) }
    const MAU_QUA = { tao: '#e0342c', cam: '#ff8f1f', dao: '#ff9aa8', xoai: '#ffc22e' }
    function than(c, m) { bong(c, 30, 13); hopTron(c, -5.5, -36, 11, 38, 4, '#8a5a30'); hopTron(c, -3.5, -36, 3, 36, 1, '#a8743f'); vom(c, -17, -48, 19, m); vom(c, 17, -48, 19, m); vom(c, 0, -67, 23, m) }
    const cayQua = (c, k, chin, mua, x, y) => dan(c, `${k}${chin ? 1 : 0}${mua}`, x, y, [90, 116, 45, 98], (d) => {
        than(d, TAN[mua]); if (chin) for (const [a, b] of [[-22, -42], [-8, -54], [9, -46], [24, -50], [-9, -72], [10, -66]]) qua(d, a, b, 5.4, MAU_QUA[k]); else if (mua === 0) for (const [a, b] of [[-20, -50], [12, -62], [22, -42], [-4, -76]]) hoa(d, a, b, 3.6, k === 'dao' ? '#ff9dbd' : '#fff')
    })
    const rung = (c, so, mua, x, y) => dan(c, `rung${so}${mua}`, x, y, [90, 116, 45, 98], (d) => {
        if (so === 0) than(d, TAN[mua])
        else if (so === 1) { bong(d, 24, 11); hopTron(d, -4, -14, 8, 15, 2, '#7a4a28'); const m = mua === 3 ? ['#9db9b3', '#cfe0dd', '#f4f9fa'] : ['#2f7340', '#3c874c', '#4d9c5c']; [[27, -10, -44], [22, -32, -64], [16, -54, -82]].forEach(([r, a, b], i) => { d.beginPath(); d.moveTo(-r, a); d.quadraticCurveTo(0, a + 9, r, a); d.lineTo(0, b); d.closePath(); d.fillStyle = m[i]; d.fill() }) }
        else if (so === 2) { bong(d, 24, 10); vom(d, -11, -9, 12, TAN[mua]); vom(d, 11, -8, 11, TAN[mua]); vom(d, 0, -14, 13, TAN[mua]) }
        else { bong(d, 20, 9); da(d, [[-18, 2], [-14, -13], [-3, -19], [11, -14], [18, 0], [6, 7], [-8, 7]], '#9a978f'); da(d, [[-14, -13], [-3, -19], [11, -14], [2, -8]], '#c2bfb6') }
    })

    /* Thú */
    const CO_THU = { ga: 0.32, heo: 0.38, cuu: 0.38, bo: 0.43 }
    function conVat(c, k, t, x, y, i) {
        const s = CO_THU[k], lon = t * 0.5 + i, di = Math.sin(lon), xx = x + di * 13, yy = y + 6 + Math.sin(lon * 0.7) * 3, nhay = Math.abs(Math.sin(t * 4 + i)) * 2
        c.save(); c.translate(xx, yy); bong(c, 62 * s, 22 * s, 0); c.translate(0, -nhay); c.scale(s, s); veThu(c, k, { nhin: Math.cos(lon) > 0 ? 1 : -1, mat: (t + i) % 9 < 1.4 ? 'vui' : 'thuong' }, t + i); c.restore()
    }

    /* Đồ trang trí */
    const HOA = { hoado: '#ef4668', hoavang: '#fff', hoatim: '#a77be8' }
    const DO = {
        duong(c) { o(c, 0.5, '#c9a071'); o(c, 0.45, '#dbb989'); for (const [x, y, r] of [[-0.24, -0.2, 9], [0.2, -0.24, 8], [0, 0.05, 10], [-0.26, 0.24, 8], [0.27, 0.22, 9]]) { const p = P(x, y); bau(c, p[0], p[1] + 1.5, r, r * 0.5, '#a8855a'); bau(c, ...p, r, r * 0.5, '#eee0c6') } },
        rao(c) { bong(c, 7, 3); hopTron(c, -4, -27, 8, 28, 3, '#9a673a'); hopTron(c, -2.5, -26, 3, 25, 1, '#bd8650') },
        ghe(c) { bong(c, 30, 11); for (const x of [-20, 14]) hopTron(c, x, -13, 6, 15, 2, '#6f4524'); hopTron(c, -26, -30, 52, 6, 2, '#a8743f'); hopTron(c, -26, -22, 52, 6, 2, '#a8743f'); hopTron(c, -28, -14, 56, 8, 3, '#c98a55') },
        den(c) { bong(c, 11, 5); hopTron(c, -6, -5, 12, 7, 2, '#4b4744'); hopTron(c, -2, -50, 4, 48, 1, '#5e5955'); da(c, [[-8, -52], [8, -52], [10, -66], [-10, -66]], '#ffe49a'); da(c, [[-13, -66], [13, -66], [0, -76]], '#4b4744') },
        bunhin(c) { bong(c, 16, 6); hopTron(c, -2.5, -42, 5, 44, 1, '#8a5a30'); hopTron(c, -26, -38, 52, 5, 2, '#8a5a30'); hopTron(c, -13, -42, 26, 28, 6, '#3f7fc4'); for (const s of [-1, 1]) hopTron(c, s * 17 - 8, -42, 16, 11, 4, '#3f7fc4'); hopTron(c, 1, -26, 9, 9, 1, VANG); tron(c, 0, -51, 11, '#ffe3b0'); for (const s of [-1, 1]) tron(c, s * 4, -52, 1.6, DEM); net(c, DEM, 1.4, () => c.arc(0, -49, 4, 0.3, 2.8)); bau(c, 0, -59, 18, 4.5, '#e2ae3a'); hopTron(c, -9, -72, 18, 13, 5, '#f4c542') },
        phun(c) { bong(c, 38, 17); bau(c, 0, -4, 36, 17, '#a59d90'); bau(c, 0, -10, 36, 17, '#d6d0c4'); bau(c, 0, -10, 29, 13, '#4fa9dc'); hopTron(c, -4, -38, 8, 29, 2, '#c4bdb0'); bau(c, 0, -38, 15, 6.5, '#d6d0c4'); bau(c, 0, -39.5, 11, 4.5, '#7cc8ee') },
        coixay(c) { bong(c, 30, 13); da(c, [[-22, 2], [22, 2], [13, -76], [-13, -76]], '#fff3dc'); da(c, [[4, 6], [22, 2], [13, -76], [4, -76]], '#e6d3b0'); bau(c, 0, 2, 22, 7, '#e6d3b0'); da(c, [[-18, -74], [18, -74], [0, -100]], '#cf4a3c'); hopTron(c, -7, -21, 13, 25, 5, '#8a5230'); hopTron(c, -5, -50, 10, 12, 3, '#6fb6dc') },
        aoca(c) { bau(c, 0, 1, 42, 20, '#b99a68'); bau(c, 0, 0, 38, 17.5, '#4fa9dc'); bau(c, -4, -2, 27, 11, '#76c4ea'); for (const [x, y] of [[-24, 5], [23, -6]]) { bau(c, x, y, 8, 4, '#5fae3c'); tron(c, x, y - 2, 2.6, '#ff9dbd') } for (const x of [-37, -33, 35]) hopTron(c, x, -19, 2, 20, 1, '#5d9a34') },
    }
    for (const k in HOA) DO[k] = (c) => { [[0, -11], [-20, -1], [20, -1], [0, 9], [-10, 3], [11, 4]].forEach(([x, y]) => { la(c, x, y, 14, 2.6, -0.5, '#4f993a'); la(c, x, y, 14, 2.6, 0.5, '#6bb350'); if (k === 'hoatim') for (let i = 0; i < 4; i++) bau(c, x, y - 11 - i * 3.6, 3.6 - i * 0.6, 2.6, HOA[k]); else hoa(c, x, y - 14, 5, HOA[k]) }) }
    // ke: hàng rào nối sang bốn ô bên cạnh nào
    function doVat(c, k, t, x, y, i, chin, mua, ke) {
        if (MAU_QUA[k]) return cayQua(c, k, chin, mua, x, y)
        if (CO_THU[k]) return conVat(c, k, t, x, y, i)
        if (k === 'rao') for (const [a, b] of ke) { const p = P(a / 2, b / 2); for (const z of [9, 19]) { net(c, '#8a5a30', 5, () => { c.moveTo(x, y - z); c.lineTo(x + p[0], y + p[1] - z) }); net(c, '#b98350', 3, () => { c.moveTo(x, y - z - 0.6); c.lineTo(x + p[0], y + p[1] - z - 0.6) }) } }
        dan(c, `do${k}`, x, y, [104, 134, 52, 106], DO[k])
        if (k === 'phun') for (let j = 0; j < 14; j++) { const q = (t * 0.9 + j / 14) % 1, g = j * 2.4; tron(c, x + Math.cos(g) * q * 24, y - 42 - Math.sin(q * Math.PI) * 20 + q * 32 + Math.sin(g) * q * 8, 2.2, 'rgba(225,246,255,.9)') }
        if (k === 'coixay') { c.save(); c.translate(x, y - 74); c.rotate(t * 0.9); for (let j = 0; j < 4; j++) { c.rotate(TAU / 4); hopTron(c, -1.5, -42, 3, 42, 1, '#8a5a30'); hopTron(c, 1, -42, 11, 32, 1, 'rgba(255,250,235,.95)') } tron(c, 0, 0, 4, '#8a5a30'); c.restore() }
        if (k === 'aoca') { const q = (t * 0.35 + i * 0.3) % 1; if (q < 0.25) { const u = q / 0.25; c.save(); c.translate(x - 14 + u * 28, y - Math.sin(u * Math.PI) * 24); c.rotate(-0.9 + u * 1.8); veCa(c, { mau: '#ff9a6b', r: 8, h: 1 }, t); c.restore() } }
    }
    // Thứ thu được, vẽ trong bong bóng trên đầu
    function sanPham(c, k) {
        if (MAU_QUA[k]) { qua(c, 0, 1, 8, MAU_QUA[k]); la(c, 1, -6, 7, 2.4, 0.9, '#4fa53a') }
        else if (k === 'ga') { bau(c, 0, 0, 7, 9, '#fff1dc'); vienTron(c, 0, 0, 0.1, '#fff', 0.1); net(c, '#dcb98a', 1.3, () => c.ellipse(0, 0, 7, 9, 0, 0, TAU)) }
        else if (k === 'bo') { hopTron(c, -3, -10, 6, 5, 1, '#4a8cff'); hopTron(c, -5.5, -6, 11, 16, 3, '#fff'); net(c, '#9fb6c9', 1.4, () => c.roundRect(-5.5, -6, 11, 16, 3)); hopTron(c, -5.5, 0, 11, 5, 0, '#8fc4ff') }
        else if (k === 'cuu') { tron(c, 0, 0, 9, '#f3e3d4'); for (const r of [3, 6]) net(c, '#d3b69b', 1.4, () => c.arc(0, 0, r, r, r + 4.5)) }
        else if (k === 'heo') { hopTron(c, -3.5, -1, 7, 10, 3, '#fff1dc'); c.beginPath(); c.arc(0, 0, 9, Math.PI, 0); c.closePath(); c.fillStyle = '#b5703c'; c.fill(); tron(c, -3, -4, 1.6, '#e8c29a'); tron(c, 4, -3, 1.4, '#e8c29a') }
        else if (k === 'aoca') { c.save(); c.translate(2, 0); veCa(c, { mau: '#ff9a6b', r: 7.5, h: 1 }, 0); c.restore() }
        else if (GOC[k]) { const s = 20 / CAO[k]; c.translate(0, 9); c.scale(s, s); GOC[k](c, true) }
    }
    function bongBong(c, k, t, x, y) { y += Math.sin(t * 3 + x) * 2.5; dan(c, `bb${k}`, x, y, [38, 44, 19, 38], (d) => { d.translate(0, -19); da(d, [[-6, 11], [6, 11], [0, 19]], '#fff'); tron(d, 0, 0, 16, '#fff'); vienTron(d, 0, 0, 15, '#ffd23f', 2); sanPham(d, k) }) }
    const giot = (c, x, y) => { c.beginPath(); c.moveTo(x, y - 8); c.quadraticCurveTo(x + 7, y + 1, x, y + 5); c.quadraticCurveTo(x - 7, y + 1, x, y - 8); c.fillStyle = '#4fb3ee'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.stroke() }

    /* Nhà kho, góc trên cùng ở (0, 0), rộng 3 x 3 ô */
    function nha(c, mua, t, x, y) {
        dan(c, `nha${mua === 3 ? 1 : 0}`, x, y, [320, 300, 160, 146], (d) => {
            const a = 0.28, b = 2.72, m = 1.5, z = 64, n = 130, e = 54
            da(d, [P(a, a), P(b + 0.35, a), P(b + 0.35, b + 0.2), P(a, b + 0.2)], 'rgba(45,65,20,.25)')
            da(d, [P(a, b), P(b, b), P(b, b, z), P(a, b, z)], '#d9503f'); da(d, [P(b, a), P(b, b), P(b, b, z), P(b, m, n), P(b, a, z)], '#b93c30')
            for (let i = 1; i < 9; i++) { const q = a + (b - a) * i / 9; net(d, 'rgba(255,255,255,.2)', 1.5, () => { d.moveTo(...P(q, b)); d.lineTo(...P(q, b, z)); d.moveTo(...P(b, q)); d.lineTo(...P(b, q, z)) }) }
            const cua = (ds, m1) => { da(d, ds, m1); net(d, '#fff', 3.4, () => { ds.forEach(p => d.lineTo(...p)); d.closePath() }) }
            cua([P(b, 1.02), P(b, 1.98), P(b, 1.98, 46), P(b, 1.02, 46)], '#8a5230'); net(d, '#fff', 2.6, () => { d.moveTo(...P(b, 1.02)); d.lineTo(...P(b, 1.98, 46)); d.moveTo(...P(b, 1.98)); d.lineTo(...P(b, 1.02, 46)) })
            cua([P(b, 1.3, 74), P(b, 1.7, 74), P(b, 1.7, 98), P(b, 1.3, 98)], '#ffe49a')
            for (const q of [0.62, 1.62]) cua([P(q, b, 22), P(q + 0.62, b, 22), P(q + 0.62, b, 46), P(q, b, 46)], '#ffe49a')
            const mai = mua === 3 ? '#eef4f6' : '#7b5a48'
            da(d, [P(a - 0.15, b + 0.2, e), P(b + 0.15, b + 0.2, e), P(b + 0.15, m, n + 2), P(a - 0.15, m, n + 2)], mai)
            for (let i = 1; i < 5; i++) { const q = b + 0.2 - (b + 0.2 - m) * i / 5, zz = e + (n + 2 - e) * i / 5; net(d, mua === 3 ? '#d3e0e4' : '#674839', 2, () => { d.moveTo(...P(a - 0.15, q, zz)); d.lineTo(...P(b + 0.15, q, zz)) }) }
            net(d, '#fff', 6, () => { d.moveTo(...P(b + 0.15, a - 0.2, e)); d.lineTo(...P(b + 0.15, m, n + 2)); d.lineTo(...P(b + 0.15, b + 0.2, e)) })
            const k = P(0.95, 1.95, 106); hopTron(d, k[0] - 8, k[1] - 32, 16, 34, 2, '#a59d90'); hopTron(d, k[0] - 10, k[1] - 35, 20, 7, 2, '#c4bdb0')
        })
        const k = P(0.95, 1.95, 142); for (let i = 0; i < 4; i++) { const q = (t * 0.25 + i / 4) % 1; tron(c, x + k[0] + Math.sin(q * 5) * 8 + q * 14, y + k[1] - q * 44, 4 + q * 9, `rgba(255,255,255,${0.55 * (1 - q)})`) }
    }

    /* Người và máy cày. h: 1 nhìn phải, -1 nhìn trái */
    function muRom(c) { bau(c, 0, -31, 44, 11, '#d99a24'); bau(c, 0, -33, 44, 10.5, '#f7cf57'); c.beginPath(); c.moveTo(-24, -34); c.quadraticCurveTo(-21, -61, 0, -61); c.quadraticCurveTo(21, -61, 24, -34); c.closePath(); c.fillStyle = '#ffe08a'; c.fill(); net(c, '#e5483d', 6, () => { c.moveTo(-22, -37); c.quadraticCurveTo(0, -31, 22, -37) }) }
    // viec: đang làm gì, p: 0 đến 1
    function nguoi(c, loai, h, di, viec, p, t, mu) {
        bong(c, 21, 9, 0); const nhip = di ? Math.abs(Math.sin(t * 11)) * 5 : 0
        c.save(); c.translate(0, -nhip); c.scale(0.4, 0.4)
        veThu(c, loai, { nhin: h, mat: viec === 'thu' || viec === 'vuot' ? 'vui' : 'thuong', dam: viec ? Math.sin(p * Math.PI) : 0, dep: di ? 0 : Math.sin(t * 3) * 0.02 }, t)
        if (mu) { c.save(); c.translate(0, -84); muRom(c); c.restore() }
        c.restore()
        if (viec === 'cuoc' || viec === 'gieo' || viec === 'don') { c.save(); c.translate(h * 18, -20); c.rotate(h * (-0.7 + Math.sin(p * Math.PI) * 1.9)); hopTron(c, -1.5, -26, 3, 34, 1, '#8a5a30'); hopTron(c, h > 0 ? -2 : -10, -28, 12, 5, 1, '#8d9aa3'); c.restore() }
        if (viec === 'tuoi') { c.save(); c.translate(h * 26, -24); c.scale(h, 1); c.rotate(0.45); binhTuoi(c); c.restore(); for (let i = 0; i < 6; i++) { const q = (p * 2 + i / 6) % 1; tron(c, h * (42 + i % 3 * 4 + q * 5), -20 + q * 22, 1.9, '#7cc8ff') } }
    }
    function binhTuoi(c) { net(c, '#3b74b8', 3, () => c.arc(-6, -2, 8, 1.6, 4.9)); net(c, '#4a8cff', 4, () => { c.moveTo(6, 3); c.lineTo(17, -6) }); hopTron(c, -8, -8, 16, 16, 3, '#4a8cff'); bau(c, 0, -8, 8, 2.6, '#2f62a5'); bau(c, 18, -7, 2.6, 4.4, '#8fc4ff', -0.6) }
    function mayCay(c, loai, h, di, t) {
        bong(c, 44, 15, 0); c.save(); c.scale(h, 1); if (di) c.translate(0, Math.sin(t * 30) * 0.8)
        const banh = (x, r) => { tron(c, x, -r, r, '#3b3431'); vienTron(c, x, -r, r * 0.8, '#5b514c', 2); tron(c, x, -r, r * 0.52, '#ffd23f'); c.save(); c.translate(x, -r); c.rotate(di ? t * 160 / r : 0); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); hopTron(c, -1, 0, 2, r * 0.5, 0, '#c9961a') } c.restore() }
        for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; tron(c, 20 - q * 14, -58 - q * 16, 3 + q * 5, `rgba(255,255,255,${0.6 * (1 - q)})`) }
        hopTron(c, 18, -56, 4, 24, 1, '#4b4744')
        c.save(); c.translate(-13, -24); c.scale(0.36, 0.36); veThu(c, loai, { nhin: 1, mat: di ? 'vui' : 'thuong' }, t); c.translate(0, -84); muRom(c); c.restore()
        hopTron(c, 0, -37, 38, 24, 7, '#a92c24'); hopTron(c, 0, -37, 38, 19, 7, '#e5483d'); hopTron(c, 5, -33, 24, 4, 2, 'rgba(255,255,255,.4)'); tron(c, 36, -26, 4, '#ffe45c'); hopTron(c, -30, -26, 34, 12, 4, '#a92c24')
        banh(-16, 18); net(c, '#e5483d', 6, () => c.arc(-16, -18, 21, Math.PI * 1.05, Math.PI * 1.85)); banh(26, 11); c.restore()
    }

    /* Hình nhỏ cho nút bấm */
    function icon(k, co = 48) {
        const cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = cv.height = co * 3; c.scale(co / 16, co / 16) // vẽ trong khung 48
        c.translate(24, 44)
        const ti2 = (s) => c.scale(s, s)
        if (GOC[k]) { ti2(38 / CAO[k]); GOC[k](c, true) }
        else if (MAU_QUA[k]) { ti2(0.45); than(c, TAN[1]); for (const [a, b] of [[-22, -42], [-8, -54], [9, -46], [24, -50], [0, -72]]) qua(c, a, b, 7, MAU_QUA[k]) }
        else if (THU[k]) { ti2(k === 'tho' ? 0.44 : 0.52); c.translate(0, -36); dauThu(c, k, 'vui', 0, 1) }
        else if (DO[k]) { const s = { duong: 0.46, rao: 1.1, ghe: 0.8, den: 0.52, bunhin: 0.54, phun: 0.62, coixay: 0.4, aoca: 0.54 }[k] || 0.85; c.translate(0, ['duong', 'aoca', 'phun', 'hoado', 'hoavang', 'hoatim'].includes(k) ? -11 : -2); ti2(s); if (k === 'rao') { for (const z of [9, 19]) hopTron(c, -19, -z - 2, 38, 4, 1, '#b98350'); for (const x of [-13, 13]) { c.save(); c.translate(x, 0); DO.rao(c); c.restore() } } else DO[k](c); if (k === 'coixay') { c.translate(0, -74); c.rotate(0.6); for (let j = 0; j < 4; j++) { c.rotate(TAU / 4); hopTron(c, -1.5, -42, 3, 42, 1, '#8a5a30'); hopTron(c, 1, -42, 11, 32, 1, '#fff') } } }
        else if (k === 'tay') { c.translate(-2, -17); ti2(1.25); binhTuoi(c) }
        else if (k === 'cuoc') { c.translate(-9, -2); c.rotate(0.5); hopTron(c, -2, -38, 4.5, 40, 2, '#a8743f'); hopTron(c, -4, -42, 18, 7, 2, '#8d9aa3') }
        else if (k === 'xay') { ti2(0.92); da(c, [[-15, 0], [15, 0], [15, -20], [-15, -20]], '#e5483d'); da(c, [[-20, -19], [20, -19], [0, -39]], '#7b5a48'); hopTron(c, -5, -14, 10, 14, 1, '#fff3dc') }
        else if (k === 'don') { c.translate(-7, -4); c.rotate(0.55); hopTron(c, -2, -36, 4.5, 26, 2, '#a8743f'); hopTron(c, -6, -40, 12, 5, 2, '#a8743f'); hopTron(c, -8, -13, 16, 17, 6, '#8d9aa3') }
        else if (k === 'may') { ti2(0.5); c.translate(0, -4); mayCay(c, 'meo', 1, false, 0.1) }
        return cv
    }
    return { R, C, P, da, o, datTi, cayTrong, luongDat, rung, doVat, bongBong, giot, nha, nguoi, mayCay, icon, phang: (c, k, x, y) => dan(c, `do${k}`, x, y, [104, 134, 52, 106], DO[k]) }
})()
