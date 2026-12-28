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
    /* Trang phục: quần yếm và mũ, vẽ đè lên thú. Gốc ở chân, đầu ở (0, -84) */
    const AO = ['#3f74c4', '#d8453a', '#3f9a56', '#f0a52c', '#8a5cc8', '#e2659a', '#2f9c9c', '#5b4a42']
    const MU = {
        rom: ['Mũ rơm', c => muRom(c)],
        luoi: ['Mũ lưỡi trai', (c, h) => { c.save(); c.scale(h || 1, 1); bau(c, 22, -34, 24, 6, '#b3312a'); c.beginPath(); c.moveTo(-27, -32); c.quadraticCurveTo(-27, -62, 0, -62); c.quadraticCurveTo(27, -62, 27, -32); c.closePath(); c.fillStyle = '#e0463a'; c.fill(); c.beginPath(); c.moveTo(2, -33); c.quadraticCurveTo(0, -58, 12, -59); c.quadraticCurveTo(26, -52, 26, -33); c.closePath(); c.fillStyle = '#fff3dc'; c.fill(); tron(c, 0, -62, 3.4, '#b3312a'); c.restore() }],
        len: ['Mũ len', c => { c.beginPath(); c.moveTo(-28, -32); c.quadraticCurveTo(-28, -64, 0, -64); c.quadraticCurveTo(28, -64, 28, -32); c.closePath(); c.fillStyle = '#3f9a8c'; c.fill(); for (const x of [-16, 0, 16]) net(c, '#5fbcae', 4, () => { c.moveTo(x, -40); c.lineTo(x * 0.6, -58) }); hopTron(c, -31, -40, 62, 12, 6, '#fff3dc'); tron(c, 0, -66, 9, '#fff3dc') }],
        caoboi: ['Mũ cao bồi', c => { c.beginPath(); c.moveTo(-48, -40); c.quadraticCurveTo(-30, -26, 0, -28); c.quadraticCurveTo(30, -26, 48, -40); c.quadraticCurveTo(26, -34, 0, -36); c.quadraticCurveTo(-26, -34, -48, -40); c.closePath(); c.fillStyle = '#7a4a28'; c.fill(); c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = '#7a4a28'; c.stroke(); c.beginPath(); c.moveTo(-23, -35); c.quadraticCurveTo(-23, -66, -11, -65); c.quadraticCurveTo(0, -58, 11, -65); c.quadraticCurveTo(23, -66, 23, -35); c.closePath(); c.fillStyle = '#9a6236'; c.fill(); hopTron(c, -23, -42, 46, 7, 2, '#4b2c17'); sao(c, 0, -38.5, 5, '#ffd23f') }],
        no: ['Nơ', c => { for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -44); c.quadraticCurveTo(s * 14, -64, s * 25, -56); c.quadraticCurveTo(s * 30, -44, s * 25, -33); c.quadraticCurveTo(s * 14, -28, 0, -44); c.fillStyle = '#ff5f94'; c.fill() } tron(c, 0, -44, 6.5, '#d3266a') }],
        vua: ['Vương miện', c => { c.beginPath(); c.moveTo(-23, -33); c.lineTo(-27, -57); c.lineTo(-12, -46); c.lineTo(0, -64); c.lineTo(12, -46); c.lineTo(27, -57); c.lineTo(23, -33); c.closePath(); c.fillStyle = '#ffcf3a'; c.fill(); hopTron(c, -23, -38, 46, 7, 2, '#e6a41e'); for (const [x, m] of [[-13, '#e0463a'], [0, '#3f8fe0'], [13, '#3f9a56']]) tron(c, x, -34.5, 2.6, m); for (const [x, y] of [[-27, -57], [0, -64], [27, -57]]) tron(c, x, y, 3.2, '#fff3b0') }],
        khong: ['Không đội', () => {}],
    }
    function trangPhuc(c, d, h) {
        const m = AO[d.ao] || AO[0]; c.save(); c.beginPath(); c.ellipse(0, -32, 28.5, 30.5, 0, 0, TAU); c.clip(); c.fillStyle = m; c.fillRect(-30, -30, 60, 32); hopTron(c, -14, -47, 28, 20, 4, m); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(-30, -9, 60, 10); for (const s of [-1, 1]) net(c, m, 5, () => { c.moveTo(s * 12, -44); c.lineTo(s * 17, -62) }); hopTron(c, -7, -39, 14, 9, 2, 'rgba(255,255,255,.28)'); for (const s of [-1, 1]) tron(c, s * 11, -43.5, 2.4, '#ffd23f'); c.restore()
        c.save(); c.translate(0, -84); (MU[d.mu] || MU.rom)[1](c, h); c.restore()
    }
    // viec: đang làm gì, p: 0 đến 1
    function nguoi(c, loai, h, di, viec, p, t, mu) {
        bong(c, 21, 9, 0); const nhip = di ? Math.abs(Math.sin(t * 11)) * 5 : 0
        c.save(); c.translate(0, -nhip); c.scale(0.4, 0.4)
        veThu(c, loai, { nhin: h, mat: viec === 'thu' || viec === 'vuot' ? 'vui' : 'thuong', dam: viec ? Math.sin(p * Math.PI) : 0, dep: di ? 0 : Math.sin(t * 3) * 0.02 }, t)
        if (mu) trangPhuc(c, mu, h)
        c.restore()
        if (viec === 'cuoc' || viec === 'gieo' || viec === 'don') { c.save(); c.translate(h * 18, -20); c.rotate(h * (-0.7 + Math.sin(p * Math.PI) * 1.9)); hopTron(c, -1.5, -26, 3, 34, 1, '#8a5a30'); hopTron(c, h > 0 ? -2 : -10, -28, 12, 5, 1, '#8d9aa3'); c.restore() }
        if (viec === 'tuoi') { c.save(); c.translate(h * 26, -24); c.scale(h, 1); c.rotate(0.45); binhTuoi(c); c.restore(); for (let i = 0; i < 6; i++) { const q = (p * 2 + i / 6) % 1; tron(c, h * (42 + i % 3 * 4 + q * 5), -20 + q * 22, 1.9, '#7cc8ff') } }
    }
    function binhTuoi(c) { net(c, '#3b74b8', 3, () => c.arc(-6, -2, 8, 1.6, 4.9)); net(c, '#4a8cff', 4, () => { c.moveTo(6, 3); c.lineTo(17, -6) }); hopTron(c, -8, -8, 16, 16, 3, '#4a8cff'); bau(c, 0, -8, 8, 2.6, '#2f62a5'); bau(c, 18, -7, 2.6, 4.4, '#8fc4ff', -0.6) }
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
        return cv
    }
    return { R, C, P, da, o, datTi, cayTrong, luongDat, rung, doVat, bongBong, giot, nha, nguoi, trangPhuc, MU, AO, icon, sanPham, phang: (c, k, x, y) => dan(c, `do${k}`, x, y, [104, 134, 52, 106], DO[k]) }
})()

/* Xe máy cày dựng khối 3D, quay được mọi hướng. Toạ độ xe: f tới trước, s sang bên, z lên cao */
const XE = (() => {
    const K = Math.SQRT1_2, SANG = [-0.36, 0.42, 0.83], nhoMau = new Map()
    function mauSang(m, k) {
        const q = Math.round(k * 24), khoa = m + q; let r = nhoMau.get(khoa)
        if (!r) { const n = parseInt(m.length < 5 ? m.slice(1).replace(/./g, '$&$&') : m.slice(1), 16), v = q / 24; r = `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(x => Math.round(v <= 1 ? x * v : x + (255 - x) * (v - 1))).join()})`; nhoMau.set(khoa, r) }
        return r
    }
    const tru3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    const chuan = (a) => { const d = Math.hypot(...a) || 1; return a.map(v => v / d) }
    const giua = ds => [0, 1, 2].map(i => ds.reduce((s, p) => s + p[i], 0) / ds.length)
    // Một khối lồi gồm nhiều mặt, pháp tuyến luôn quay ra ngoài
    function gop(mat, mau) {
        const tam = giua(mat.flat()), ds = []
        for (const p of mat) { const o = giua(p); let n = [0, 0, 0]; for (let i = 0; i < p.length; i++) { const v = cheo(tru3(p[i], o), tru3(p[(i + 1) % p.length], o)); n = n.map((x, j) => x + v[j]) } n = chuan(n); if (n[0] * (o[0] - tam[0]) + n[1] * (o[1] - tam[1]) + n[2] * (o[2] - tam[2]) < 0) n = n.map(v => -v); ds.push({ p, n, mau }) }
        return { tam, mat: ds, dan: [] }
    }
    // Khối có tiết diện hông là đa giác [f, z], vát cạnh cho tròn trịa
    function khoi(td, s0, s1, mau, vat = 2) {
        const cf = td.reduce((s, p) => s + p[0], 0) / td.length, cz = td.reduce((s, p) => s + p[1], 0) / td.length
        const co = td.map(([f, z]) => { const d = Math.hypot(f - cf, z - cz) || 1, k = Math.max(0, 1 - vat / d); return [cf + (f - cf) * k, cz + (z - cz) * k] })
        const v = [[co, s0], [td, s0 + vat], [td, s1 - vat], [co, s1]].map(([d, s]) => d.map(([f, z]) => [f, s, z])), mat = [v[0], v[3]]
        for (let i = 0; i < 3; i++) for (let j = 0; j < td.length; j++) { const n = (j + 1) % td.length; mat.push([v[i][j], v[i][n], v[i + 1][n], v[i + 1][j]]) }
        return gop(mat, mau)
    }
    const hop = (f0, f1, s0, s1, z0, z1, mau, vat = 1) => khoi([[f0, z0], [f1, z0], [f1, z1], [f0, z1]], s0, s1, mau, vat)
    function ong(a, b, r0, r1, mau, n = 10) {
        const d = chuan(tru3(b, a)), u = chuan(cheo(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), w = cheo(d, u)
        const vong = (o, r) => Array.from({ length: n }, (_, i) => { const g = i * TAU / n; return o.map((x, j) => x + (u[j] * Math.cos(g) + w[j] * Math.sin(g)) * r) }), p = vong(a, r0), q = vong(b, r1)
        return gop([p, q, ...p.map((_, i) => [p[i], p[(i + 1) % n], q[(i + 1) % n], q[i]])], mau)
    }
    const canh = (k, s, ds, mau) => { for (const d of [-1, 1]) k.dan.push({ p: ds.map(([f, z]) => [f, d * (s + 0.15), z]), n: [0, d, 0], mau }) }
    const truoc = (k, f, s0, s1, z0, z1, mau) => k.dan.push({ p: [[f, s0, z0], [f, s1, z0], [f, s1, z1], [f, s0, z1]], n: [1, 0, 0], mau })
    const dia = (f, z, r, n = 12) => Array.from({ length: n }, (_, i) => [f + Math.cos(i * TAU / n) * r, z + Math.sin(i * TAU / n) * r])

    function banh(f, s, r, w, vanh, tam, lan) {
        const N = 20, mat = [], v = [[-w / 2, r * 0.84], [-w * 0.32, r], [w * 0.32, r], [w / 2, r * 0.84]].map(([y, q]) => Array.from({ length: N }, (_, i) => [f + Math.cos(i * TAU / N) * q, s + y, r + Math.sin(i * TAU / N) * q]))
        mat.push(v[0], v[3]); for (let i = 0; i < 3; i++) for (let j = 0; j < N; j++) { const n = (j + 1) % N; mat.push([v[i][j], v[i][n], v[i + 1][n], v[i + 1][j]]) }
        const k = gop(mat, '#4a4343'), G = r > 14 ? 13 : 9
        for (let i = 0; i < G; i++) for (const d of [-1, 1]) { // gai lốp hình chữ V
            const g = lan + (i + (d > 0 ? 0.5 : 0)) * TAU / G, e = 0.17, q = r + 0.9, m = (a, y) => [f + Math.cos(a) * q, s + y, r + Math.sin(a) * q]
            k.dan.push({ p: [m(g, 0), m(g + e, 0), m(g + e + 0.16, d * w * 0.46), m(g + 0.16, d * w * 0.46)], n: [Math.cos(g + 0.1), 0, Math.sin(g + 0.1)], mau: '#6a6060' })
        }
        for (const d of [-1, 1]) {
            const y = s + d * (w / 2 + 0.2), them = (ds, m) => k.dan.push({ p: ds.map(([a, b]) => [a, y, b]), n: [0, d, 0], mau: m })
            them(dia(f, r, r * 0.66, 18), '#2e2828'); them(dia(f, r, r * 0.6, 18), vanh)
            for (let i = 0; i < 6; i++) { const g = lan + i * TAU / 6; them(dia(f + Math.cos(g) * r * 0.39, r + Math.sin(g) * r * 0.39, r * 0.1, 7), '#4a4343') }
            them(dia(f, r, r * 0.23, 10), tam)
        }
        return k
    }
    // Chắn bùn cong ôm bánh sau
    const chanBun = (f, s, r, w, mau, a = 0.75, b = 2.85, n = 5) => Array.from({ length: n }, (_, i) => { const g = a + (b - a) * i / n, h = a + (b - a) * (i + 1) / n, d = (q, l) => [f + Math.cos(q) * l, r + Math.sin(q) * l]; return khoi([d(g, r + 1.5), d(g, r + 5), d(h, r + 5), d(h, r + 1.5)], s - w / 2 - 1.5, s + w / 2 + 1.5, mau, 0.8) })

    const BAC = '#cfd6da', DEN = '#3c3838'
    const KIEU = {
        codien: { bs: 18, wb: 12, bt: 11, vanh: '#f3e7cf', tam: '#d93a2b', mau: '#e0402f' },
        cam: { bs: 18, wb: 13, bt: 11, vanh: '#ff8a2a', tam: '#3c3838', mau: '#f47a1f' },
        ngoc: { bs: 18, wb: 12, bt: 11, vanh: '#f6ead2', tam: '#e2557f', mau: '#3fb3a6' },
        keo: { bs: 17, wb: 12, bt: 11, vanh: '#7fe0c8', tam: '#ff6fae', mau: '#ff7fb8' },
        tim: { bs: 15, wb: 12, bt: 11, vanh: '#ffcf3a', tam: '#5b4a8c', mau: '#a487e0' },
        lua: { bs: 21, wb: 15, bt: 10, vanh: '#ffa31f', tam: '#6a3fa8', mau: '#ff9a1a' },
    }
    const kho = {}
    // Thân xe của từng kiểu, dựng một lần
    function than(ten) {
        if (kho[ten]) return kho[ten]
        const q = KIEU[ten], ds = [], them = (...k) => { ds.push(...k); return k[0] }
        them(hop(-22, 34, -6, 6, 9, 18, DEN)); them(hop(22, 27, -14, 14, 8, 13, '#5a5452'))
        them(hop(-25, 3, -11, 11, 17, 22, mauDam(q.mau, 0.82))); them(hop(-25, -11, -7, 7, 22, 27, ten === 'keo' ? '#fff' : DEN, 2)); them(hop(-28, -24, -7, 7, 24, 40, ten === 'keo' ? '#fff' : DEN, 1.5))
        them(ong([1, 0, 34], [-5, 0, 40], 1, 1, DEN, 6)); them(ong([-5, 0, 39], [-6, 0, 40.2], 6, 6, DEN, 12))
        for (const d of [-1, 1]) them(...chanBun(-16, d * 19, q.bs, q.wb, ten === 'ngoc' ? '#e2557f' : ten === 'cam' ? DEN : q.mau))
        const denPha = (f, s, z, r = 4) => { for (const d of [-1, 1]) { them(ong([f - 3, d * s, z], [f + 2, d * s, z], r * 0.7, r, BAC)); them(ong([f + 2, d * s, z], [f + 2.8, d * s, z], r * 0.82, r * 0.7, '#fff3b0')) } }
        const khoiXa = (f, s, z0, z1, m = BAC) => { them(ong([f, s, z0], [f, s, z0 + (z1 - z0) * 0.55], 2.6, 2.6, m)); them(ong([f, s, z0 + (z1 - z0) * 0.55], [f, s, z1], 1.7, 1.9, m)); q.ong = [f, s, z1] }
        if (ten === 'codien' || ten === 'ngoc' || ten === 'keo') {
            const mui = ten === 'ngoc' ? '#e2557f' : ten === 'keo' ? '#7fe0c8' : q.mau, b = them(khoi([[1, 17], [31, 17], [31, 41], [27, 43], [1, 43]], -10, 10, q.mau, 3.2))
            const m = them(khoi([[31, 16], [38, 16], [40, 20], [40, 36], [37, 41], [31, 42]], -10.5, 10.5, mui, 2.6)), nen = ten === 'codien' ? '#7d1c14' : ten === 'ngoc' ? '#8c2c4c' : '#fff'
            for (let i = 0; i < 4; i++) truoc(m, 40.2, -7.4, 7.4, 19 + i * 4.3, 21.7 + i * 4.3, nen)
            canh(b, 10, [[5, 35], [27, 35], [27, 37], [5, 37]], ten === 'keo' ? '#fff' : ten === 'ngoc' ? '#ffd35e' : '#ffd9c9')
            if (ten === 'codien') for (let i = 0; i < 4; i++) canh(b, 10, [[8 + i * 4, 21], [10 + i * 4, 21], [10 + i * 4, 31], [8 + i * 4, 31]], '#7d1c14')
            if (ten === 'ngoc') { them(ong([39, 0, 39], [41, 0, 39], 3, 2.2, '#ffd35e')); canh(b, 10, [[3, 18], [29, 18], [29, 26], [3, 30]], '#e2557f') }
            if (ten === 'keo') { for (const [f, z, r] of [[7, 24, 2.7], [14, 30, 2.7], [20, 23, 2.7], [26, 30, 2.7]]) canh(b, 10, dia(f, z, r), '#fff'); for (const [f, s] of [[7, -4], [13, 4], [19, -4], [25, 4]]) b.dan.push({ p: dia(f, s, 2.5).map(([x, y]) => [x, y, 43.2]), n: [0, 0, 1], mau: '#fff' })
                them(ong([5, -7, 42], [5, -7, 58], 0.9, 0.9, '#fff', 6)); const k = them(ong([4, -7, 64], [6.5, -7, 64], 7, 7, '#ff4f8f', 14)); for (const x of [3.8, 6.7]) for (const [r, m2] of [[5, '#fff'], [3.2, '#ff4f8f'], [1.5, '#fff']]) k.dan.push({ p: dia(-7, 64, r).map(([y, z]) => [x, y, z]), n: [x < 5 ? -1 : 1, 0, 0], mau: m2 }) }
            denPha(37, 13.5, 33); khoiXa(20, 5, 43, 66)
        } else if (ten === 'cam') {
            const b = them(khoi([[0, 17], [37, 17], [41, 21], [40, 28], [30, 37], [0, 43]], -10.5, 10.5, q.mau, 2.4))
            canh(b, 10.5, [[6, 20], [33, 20], [29, 28], [6, 33]], DEN); for (let i = 0; i < 4; i++) canh(b, 10.6, [[9 + i * 5, 22], [11 + i * 5, 22], [10 + i * 5, 29.5 - i], [8 + i * 5, 29.5 - i]], '#ff9d4d')
            const n = chuan([9, 0, 10]); for (const d of [-1, 1]) b.dan.push({ p: [[39, d * 3, 29], [39, d * 9, 29], [33.5, d * 9, 34.1], [33.5, d * 4.5, 34.1]].map(p => [p[0] + 0.3, p[1], p[2] + 0.3]), n, mau: '#fff6c8' })
            truoc(b, 40.9, -7, 7, 21.5, 26, DEN); khoiXa(8, 9, 40, 62, DEN)
            for (const d of [-1, 1]) them(ong([-29, d * 9, 22], [-29, d * 9, 70], 1.5, 1.5, DEN, 7)); them(ong([-29, -9, 70], [-29, 9, 70], 1.5, 1.5, DEN, 7))
        } else if (ten === 'tim') {
            const b = them(khoi([[0, 15], [34, 15], [41, 18], [41, 24], [34, 31], [18, 36], [0, 38]], -12, 12, q.mau, 4))
            canh(b, 12, [[3, 17], [36, 17], [38, 20], [3, 22]], '#ffcf3a'); canh(b, 12, [[8, 25], [28, 25], [22, 30], [8, 32]], '#5b4a8c')
            truoc(b, 41.2, -8, 8, 18.6, 21.5, '#5b4a8c'); const n = chuan([7, 0, 7]); for (const d of [-1, 1]) b.dan.push({ p: [[40, d * 3, 25.4], [40, d * 9, 25.4], [36, d * 9, 29.4], [36, d * 5, 29.4]].map(p => [p[0] + 0.3, p[1], p[2] + 0.3]), n, mau: '#fff6c8' })
            them(khoi([[0, 37], [4, 37], [-2, 50], [-4, 50]], -10, 10, '#6fc6e8', 0.8)); khoiXa(-22, 11, 24, 44, DEN)
        } else {
            const b = them(khoi([[1, 17], [36, 17], [36, 40], [1, 42]], -9, 9, q.mau, 2.4)), m = them(khoi([[36, 14], [41, 14], [41, 40], [36, 43]], -9.5, 9.5, BAC, 2))
            for (let i = 0; i < 5; i++) truoc(m, 41.2, -7 + i * 3, -5.2 + i * 3, 17, 38, DEN)
            canh(b, 9, [[36, 19], [36, 38], [27, 36], [30, 32], [15, 34], [22, 28.5], [6, 28], [21, 24], [12, 20], [30, 22]], '#7a45c0'); canh(b, 9.1, [[36, 23], [36, 34], [30, 31], [22, 28.5], [30, 26]], '#ffd23f')
            them(hop(9, 28, -6, 6, 42, 48, '#8f979c')); for (let i = 0; i < 3; i++) them(ong([12.5 + i * 6, 0, 48], [12.5 + i * 6, 0, 54], 2.6, 3.6, BAC, 9)) // máy lộ trên nắp
            for (const d of [-1, 1]) { for (let i = 0; i < 3; i++) them(ong([14 + i * 6, d * 8, 30], [10 + i * 6, d * 13.5, 22], 1.9, 1.9, BAC, 7)); them(ong([26, d * 14, 21], [2, d * 15, 19], 2.4, 2.6, BAC, 8)) }
            denPha(41, 12.5, 26, 4.4); q.ong = [2, 15, 20]; q.ong2 = [2, -15, 20]
        }
        return kho[ten] = ds
    }
    function mauDam(m, k) { const n = parseInt(m.slice(1), 16); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * k).toString(16).padStart(2, '0')).join('') }
    const chieu = (a) => { const ca = Math.cos(a), sa = Math.sin(a); return ([f, s, z]) => { const x = f * ca - s * sa, y = f * sa + s * ca; return [(x - y) * K, (x + y) * K * 0.5 - z * 0.866, (x + y) * K * 0.866 + z * 0.5, x, y] } }
    const diem = (ten, a, p) => { const [x, y] = chieu(a)(p); return [x * TI, y * TI] }, TI = 1.16
    // a: hướng xe trong ô đất, lan: góc bánh đã lăn, nay: độ cao nảy lên
    function ve(c, ten, loai, a, t, { lan = 0, nay = 0, vui = false, do: bo = { mu: 'rom', ao: 0 } } = {}) {
        const q = KIEU[ten] || KIEU.codien, ds = than(KIEU[ten] ? ten : 'codien'), ch = chieu(a), ca = Math.cos(a), sa = Math.sin(a)
        c.save(); c.scale(TI, TI)
        for (const [r, m] of [[1.12, 0.12], [0.98, 0.2]]) { c.beginPath(); for (let i = 0; i < 24; i++) { const g = i * TAU / 24, p = ch([5 + Math.sign(Math.cos(g)) * Math.abs(Math.cos(g)) ** 0.6 * 40 * r, Math.sign(Math.sin(g)) * Math.abs(Math.sin(g)) ** 0.6 * 27 * r, 0]); c.lineTo(p[0], p[1]) } c.closePath(); c.fillStyle = `rgba(35,45,20,${m})`; c.fill() }
        c.translate(0, -nay); c.lineJoin = 'round'
        const ve1 = [...ds, banh(-16, -19, q.bs, q.wb, q.vanh, q.tam, -lan / q.bs), banh(-16, 19, q.bs, q.wb, q.vanh, q.tam, -lan / q.bs), banh(24.5, -16, q.bt, 8, q.vanh, q.tam, -lan / q.bt), banh(24.5, 16, q.bt, 8, q.vanh, q.tam, -lan / q.bt)].map(k => [ch(k.tam)[2], k])
        if (loai) ve1.push([ch([-15, 0, 40])[2], null])
        ve1.sort((x, y) => x[0] - y[0])
        const mat = (d, vien) => {
            const nx = d.n[0] * ca - d.n[1] * sa, ny = d.n[0] * sa + d.n[1] * ca; if ((nx + ny) * K * 0.866 + d.n[2] * 0.5 <= 0.01) return
            c.beginPath(); for (const p of d.p) { const v = ch(p); c.lineTo(v[0], v[1]) } c.closePath()
            const as = nx * SANG[0] + ny * SANG[1] + d.n[2] * SANG[2]; c.fillStyle = mauSang(d.mau, 0.74 + as * 0.3 + Math.max(0, as - 0.82) * 1.3); c.fill(); if (vien) { c.strokeStyle = c.fillStyle; c.lineWidth = 0.7; c.stroke() }
        }
        for (const [, k] of ve1) {
            if (!k) { const p = ch([-17, 0, 25]); c.save(); c.translate(p[0], p[1]); c.scale(0.37, 0.37); veThu(c, loai, { nhin: Math.cos(a) - Math.sin(a) >= 0 ? 1 : -1, mat: vui ? 'vui' : 'thuong' }, t); TRANH.trangPhuc(c, bo, Math.cos(a) - Math.sin(a) >= 0 ? 1 : -1); c.restore(); continue }
            for (const d of k.mat) mat(d, true); for (const d of k.dan) mat(d, false)
        }
        c.restore()
    }
    function icon(ten, co = 48, a = 0.18) { const cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = cv.height = co * 3; c.scale(co / 16, co / 16); c.translate(22, 36); c.scale(0.52, 0.52); ve(c, ten, null, a, 0); return cv }
    const ongXa = (ten, a) => [KIEU[ten].ong, KIEU[ten].ong2].filter(Boolean).map(p => diem(ten, a, p))
    return { ve, icon, ongXa, diem, than, KIEU }
})()

/* Hiệu ứng: đất đá văng, nước bắn, khói bụi, nông sản bay về ví. x, y là điểm chạm đất, z là độ cao */
const taoHieuUng = () => {
    let ds = [], bay = []; const TOI_DA = 340, ng = (a, b) => a + Math.random() * (b - a)
    const MAU_DAT = ['#6b4123', '#7e5030', '#94623a', '#5a361d'], SAO4 = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 8; i++) { const g = i * TAU / 8, q = i % 2 ? r * 0.26 : r; c.lineTo(x + Math.cos(g) * q, y + Math.sin(g) * q) } c.closePath(); c.fill() }
    const them = h => { if (ds.length < TOI_DA) ds.push({ z: 0, vx: 0, vy: 0, vz: 0, g: 0, vg: 0, s: 1, song: 1, ...h }) }
    const vang = (x, y, n, tao, xa = 90, cao = 190) => { for (let i = 0; i < n; i++) { const g = Math.random() * TAU, v = ng(0.25, 1) * xa; them({ x: x + ng(-14, 14), y: y + ng(-7, 7), vx: Math.cos(g) * v, vy: Math.sin(g) * v * 0.5, vz: ng(0.45, 1) * cao, g: ng(0, 6), vg: ng(-9, 9), roi: 1, ...tao(i) }) } }
    const cucDat = () => { const n = 7; return { loai: 'dat', r: ng(3.5, 10), mau: MAU_DAT[NGAU(4)], hinh: Array.from({ length: n }, () => ng(0.75, 1.12)), song: ng(0.7, 1.05) } }
    const o = {
        dat(x, y, n) { vang(x, y, n, cucDat, 80, 230); o.bui(x, y, Math.ceil(n / 3), '#a98058') },
        bui(x, y, n = 1, mau = '#d8c39a', r = 9) { for (let i = 0; i < n; i++) them({ loai: 'bui', x: x + ng(-16, 16), y: y + ng(-7, 7), z: ng(0, 6), vx: ng(-26, 26), vy: ng(-9, 9), vz: ng(8, 26), r: ng(0.7, 1.3) * r, mau, song: ng(0.5, 0.9) }) },
        nuoc(x, y, n) { vang(x, y, n, () => ({ loai: 'nuoc', r: ng(2, 5.2), song: 0.9, mau: Math.random() < 0.55 ? '#ffffff' : '#9fe0ff' }), 70, 150); o.vong(x, y, '#e8f8ff', 34) },
        xay(x, y) { vang(x, y, 7, cucDat, 80, 190); vang(x, y, 9, i => ({ loai: i % 3 ? 'oc' : 'bulong', r: ng(4.5, 7.5), song: ng(0.9, 1.25) }), 95, 270); vang(x, y, 4, () => ({ loai: 'go', r: ng(7, 11), song: 1 }), 90, 230); o.bui(x, y, 8, '#efe2c4', 13); o.vong(x, y, '#ffffff', 50) },
        la(x, y, n, mau, z = 0) { vang(x, y, n, () => ({ loai: 'la', z, r: ng(3.5, 6), mau: mau[NGAU(mau.length)], song: ng(0.9, 1.4), nhe: 1 }), 75, 130) },
        lap(x, y, n, mau = '#fff3a8') { for (let i = 0; i < n; i++) them({ loai: 'lap', x: x + ng(-26, 26), y: y + ng(-10, 10), z: ng(4, 46), vz: ng(8, 34), r: ng(5, 11), mau, song: ng(0.4, 0.95), g: 0 }) },
        vong(x, y, mau, r) { them({ loai: 'vong', x, y, r, mau, song: 0.5 }) },
        khoi(x, y, z = 0, dam = false) { them({ loai: 'bui', x: x + ng(-1.5, 1.5), y, z, vx: ng(-8, 8), vz: ng(26, 46), r: ng(4, 7), mau: dam ? '#8f8a86' : '#f4f1ea', song: ng(0.6, 1) }) },
        mung(x, y) { for (let k = 0; k < 3; k++) o.vong(x, y, ['#ffd23f', '#ffffff', '#ff7fb8'][k], 60 + k * 34); vang(x, y, 60, i => ({ loai: 'giay', r: ng(4, 7), z: 20, mau: ['#ffd23f', '#ff5a8a', '#5ac8fa', '#8bd450', '#b98cf0', '#ff9a3d'][i % 6], song: ng(1.2, 2.1), nhe: 1 }), 150, 390); o.lap(x, y - 10, 16) },
        // Nông sản nảy lên rồi bay về ô xu trên màn hình
        ve_vi(hinh, x, y, tre = 0) { if (bay.length < 40) bay.push({ hinh, x, y, tre, t: 0, g: ng(-0.5, 0.5), l: ng(-22, 22) }) },
        ve(c, dt) {
            for (const h of ds) {
                h.s -= dt / h.song; if (h.nhe && h.vz < 0) h.vz = Math.max(h.vz, -58)
                h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.g += h.vg * dt
                if (h.roi) { h.vz -= (h.nhe ? 330 : 620) * dt; if (h.z <= 0 && h.vz < 0) { h.z = 0; if (h.loai === 'nuoc') { h.s = 0; if (Math.random() < 0.4) them({ loai: 'vong', x: h.x, y: h.y, r: 9, mau: '#e8f8ff', song: 0.35 }); continue } h.vz *= h.nhe ? 0 : -0.34; h.vx *= 0.45; h.vy *= 0.45; h.vg *= 0.4 } }
                const s = Math.max(0, h.s), X = h.x, Y = h.y - h.z, co = Math.min(1, s * 3.2)
                if (h.loai === 'vong') { const q = 1 - s; c.globalAlpha = s; c.beginPath(); c.ellipse(X, Y, h.r * (0.25 + q * 0.75), h.r * (0.25 + q * 0.75) / 2, 0, 0, TAU); c.strokeStyle = h.mau; c.lineWidth = 1 + 4 * s; c.stroke(); c.globalAlpha = 1; continue }
                if (h.loai === 'bui') { c.globalAlpha = Math.min(0.62, s * 0.9); tron(c, X, Y, h.r * (0.6 + (1 - s) * 1.5), h.mau); c.globalAlpha = 1; continue }
                if (h.loai === 'lap') { c.fillStyle = h.mau; SAO4(c, X, Y, h.r * Math.sin(s * Math.PI)); continue }
                if (h.loai === 'nuoc') { bau(c, X, Y, h.r * 0.8, h.r * (1 + Math.min(0.7, Math.abs(h.vz) / 260)), h.mau); continue }
                if (h.r > 4 && h.z > 2) { c.globalAlpha = 0.18; bau(c, X, h.y, h.r * 0.8, h.r * 0.4, '#2d4114'); c.globalAlpha = 1 }
                c.save(); c.translate(X, Y); c.rotate(h.g); c.scale(co, co)
                if (h.loai === 'dat') {
                    const v = (k, m, dx, dy) => { const L = h.hinh.length, d = i => { const g = i * TAU / L, q = h.hinh[(i + L) % L] * h.r * k; return [Math.cos(g) * q + dx, Math.sin(g) * q + dy] }; c.beginPath(); for (let i = 0; i <= L; i++) { const a = d(i), b = d(i + 1), x2 = (a[0] + b[0]) / 2, y2 = (a[1] + b[1]) / 2; i ? c.quadraticCurveTo(a[0], a[1], x2, y2) : c.moveTo(x2, y2) } c.fillStyle = m; c.fill() }
                    v(1.15, h.mau, 0, 0); v(0.6, 'rgba(255,214,160,.28)', -h.r * 0.2, -h.r * 0.22)
                } else if (h.loai === 'oc') { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(Math.cos(i * TAU / 6) * h.r, Math.sin(i * TAU / 6) * h.r); c.closePath(); c.fillStyle = '#9aa7b4'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#d9e2ea'; c.stroke(); tron(c, 0, 0, h.r * 0.46, '#56616d') }
                else if (h.loai === 'bulong') { hopTron(c, -h.r * 0.34, -h.r * 0.4, h.r * 0.68, h.r * 1.8, 1.5, '#9aa7b4'); for (let i = 0; i < 4; i++) hopTron(c, -h.r * 0.42, h.r * (0.2 + i * 0.3), h.r * 0.84, h.r * 0.12, 0.5, '#6d7986'); hopTron(c, -h.r * 0.8, -h.r * 0.95, h.r * 1.6, h.r * 0.7, 2, '#c9d3dc') }
                else if (h.loai === 'go') { hopTron(c, -h.r, -h.r * 0.24, h.r * 2, h.r * 0.48, 1.5, '#c98a55'); hopTron(c, -h.r * 0.8, -h.r * 0.16, h.r * 1.5, h.r * 0.12, 0.5, '#e6b27c') }
                else if (h.loai === 'la') { c.scale(1, 0.35 + Math.abs(Math.sin(h.g * 1.7)) * 0.65); c.beginPath(); c.moveTo(-h.r, 0); c.quadraticCurveTo(0, -h.r, h.r, 0); c.quadraticCurveTo(0, h.r, -h.r, 0); c.fillStyle = h.mau; c.fill() }
                else { c.scale(1, Math.cos(h.g * 2)); hopTron(c, -h.r / 2, -h.r / 2, h.r, h.r * 0.7, 1, h.mau) }
                c.restore()
            }
            ds = ds.filter(h => h.s > 0)
        },
        // Vẽ theo toạ độ màn hình. toMan đổi điểm trong trại ra màn hình, dich là ô xu; trả về số món vừa tới nơi
        veBay(c, dt, toMan, dich, co) {
            let toi = 0
            for (const b of bay) {
                if ((b.tre -= dt) > 0) continue; b.t += dt; const [x, y] = toMan(b.x, b.y), A = 0.42, B = 0.55
                let X, Y, s, g = 0
                if (b.t < A) { const q = b.t / A; X = x + b.l * q * co; Y = y - Math.sin(q * Math.PI * 0.62) * 62 * co; s = Math.min(1, q * 2.4) * (1 + Math.sin(q * Math.PI) * 0.35); g = b.g * q }
                else { const q = Math.min(1, (b.t - A) / B), e = q * q, x0 = x + b.l * co, y0 = y - Math.sin(Math.PI * 0.62) * 62 * co; X = x0 + (dich[0] - x0) * e; Y = y0 + (dich[1] - y0) * e - Math.sin(q * Math.PI) * 34; s = 1 - q * 0.5; g = b.g + q * 4; if (q >= 1) { b.xong = true; toi++ } }
                const w = 40 * co * s; c.save(); c.translate(X, Y); c.rotate(g); c.drawImage(b.hinh, -w / 2, -w / 2, w, w); c.restore()
            }
            bay = bay.filter(b => !b.xong); return toi
        },
        so: () => ds.length,
    }
    return o
}
