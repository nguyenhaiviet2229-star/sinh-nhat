// Nông trại: luật chơi, điều khiển và giao diện
// Mọi hình đều vẽ bằng code, không dùng ảnh trong thư mục anh. Script gộp file (gopweb.mjs) tìm chữ ANH_GOP để biết đã gắn ảnh, nên giữ dòng này
const NONG_TRAI = (() => {
    const $ = id => document.getElementById(id), { R, C, P } = TRANH
    const CAY = CAU_HINH.cay, DO = CAU_HINH.do, PHUT = 60000, KHOA = 'nong-trai-farm'
    const san = $('san'), ct = san.getContext('2d')
    const N = 30, L = 6, M = N / L // bản đồ 30 x 30 ô, chia thành 5 x 5 mảnh đất
    const NHA = { x: 13, y: 12, c: 3 }
    const TEN_MUA = ['Xuân', 'Hạ', 'Thu', 'Đông']
    const CO = [['#93c763', '#a0d170', '#7fb24f', '#86b956'], ['#84bb50', '#91c65c', '#6fa53f', '#78ad48'], ['#cdb95c', '#d8c66d', '#b5a045', '#b9a64f'], ['#dfe9ec', '#edf4f6', '#c2d1d5', '#cbd9dc']]
    const so = n => Math.round(n).toLocaleString('vi-VN')
    const nay = () => Date.now()
    const ngauO = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return v - Math.floor(v) }

    /* Dữ liệu nông trại, lưu ngay trên máy. o: ô đất theo số thứ tự y * N + x */
    const moi = () => ({ xu: CAU_HINH.xuDau, xp: 0, cap: 1, o: {}, dat: [12, 17], don: [], nv: 'meo', giup: [], xang: 100, hd: 0, tieng: true, luc: nay() })
    let t = moi(), coCu = false
    try {
        const cu = JSON.parse(localStorage.getItem(KHOA))
        if (cu && cu.o) { t = Object.assign(t, cu); coCu = true; for (const i in t.o) { const q = t.o[i]; if (q.l === 'cay' ? !CAY[q.k] : q.l === 'vat' ? !DO[q.k] : q.l !== 'dat') delete t.o[i] } t.don = t.don.filter(d => CAY[d.k] || DO[d.k]) }
    } catch {}
    let canLuu = false, xoaHet = false
    function luu() { if (xoaHet) return; canLuu = false; t.luc = nay(); try { localStorage.setItem(KHOA, JSON.stringify(t)) } catch {} }
    setInterval(() => { if (canLuu && !$('thanh').hidden) luu() }, 1500)
    addEventListener('pagehide', () => { if (!$('thanh').hidden) luu() })
    document.addEventListener('visibilitychange', () => { if (document.hidden && !$('thanh').hidden) luu() })

    const mua = () => Math.floor(nay() / (CAU_HINH.phutMoiMua * PHUT)) % 4
    const mua4 = d => d.mua && d.mua.includes(mua())
    const dangMua = () => mua() !== 3 && Math.floor(nay() / 30000) % 9 === 4
    const trongO = (x, y) => x >= 0 && y >= 0 && x < N && y < N
    const manh = (x, y) => Math.floor(y / L) * M + Math.floor(x / L)
    let datMo = new Set(t.dat)
    const moO = (x, y) => trongO(x, y) && datMo.has(manh(x, y))
    const laNha = (x, y) => x >= NHA.x && x < NHA.x + 3 && y >= NHA.y && y < NHA.y + 3
    const manhKe = (m) => { const x = m % M, y = m / M | 0; return !datMo.has(m) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a >= 0 && x + a < M && y + b >= 0 && y + b < M && datMo.has((y + b) * M + x + a)) }
    const giaDat = () => Math.round(150 * 1.35 ** (t.dat.length - 2) / 10) * 10
    const canXp = n => Math.round(30 * n ** 1.4)
    const chin = q => nay() >= q.e

    /* Âm thanh */
    let am, loa
    function moTieng() { const A = window.AudioContext || window.webkitAudioContext; if (am || !A) return; am = new A(); loa = am.createGain(); loa.gain.value = t.tieng ? 0.5 : 0; loa.connect(am.destination) }
    function not(tan, dai = 0.2, tre = 0, dang = 'triangle', to = 0.22) {
        if (!am) return; if (am.state !== 'running') am.resume()
        const a = am.createOscillator(), g = am.createGain(), l = am.currentTime + tre
        a.type = dang; a.frequency.value = tan; g.gain.setValueAtTime(0, l); g.gain.linearRampToValueAtTime(to, l + 0.015); g.gain.exponentialRampToValueAtTime(0.001, l + dai); a.connect(g).connect(loa); a.start(l); a.stop(l + dai + 0.05)
    }
    const reo = () => [523, 659, 784, 1047].forEach((n, i) => not(n, 0.3, i * 0.08, 'triangle', 0.25))
    const KEU = { cuoc: () => not(130, 0.12, 0, 'triangle', 0.4), gieo: () => not(420, 0.1, 0, 'sine', 0.3), tuoi: () => { not(900, 0.12, 0, 'sine', 0.12); not(1100, 0.12, 0.06, 'sine', 0.1) }, thu: () => { not(660, 0.12); not(990, 0.16, 0.06) }, dat: () => { not(220, 0.12, 0, 'triangle', 0.4); not(440, 0.16, 0.08) }, don: () => not(170, 0.15, 0, 'triangle', 0.35), vuot: () => { not(880, 0.12, 0, 'sine'); not(1170, 0.16, 0.09, 'sine') } }

    /* Trạng thái màn hình */
    const hat = taoHat(), cam = { x: 0, y: 0 }, phim = {}
    let rong, cao, dpr, zoom = 1, gio = 0, dangChoi = false, theo = true
    let cc = 'tay', hatGiong = CAY[t.hatGiong] ? t.hatGiong : 'cai', doChon = DO[t.doChon] ? t.doChon : 'duong', xeBat = false
    const taoNguoi = (loai, x, y) => ({ loai, x, y, h: 1, viec: [], lam: 0, di: false, nghi: 0 })
    const toi = taoNguoi(t.nv, 15.5, 16.4)
    let ban = t.giup.map((l, i) => taoNguoi(l, 13.5 + i * 1.6, 16.8))

    let hetTin = 0
    function tin(s, dai = 2.2) { $('tin').textContent = s; $('tin').hidden = false; clearTimeout(hetTin); hetTin = setTimeout(() => { $('tin').hidden = true }, dai * 1000) }
    const HUONG_DAN = [['cuoc', 'Bấm Cuốc rồi chạm vào bãi cỏ'], ['gieo', 'Bấm Gieo, chọn hạt rồi chạm vào ô đất'], ['tuoi', 'Bấm Chăm rồi chạm vào cây để tưới, cây sẽ lớn nhanh gấp đôi'], ['thu', 'Cây chín có ngôi sao, chạm vào để hái'], ['donhang', 'Mở Đơn hàng xem các bạn đang cần gì']]
    function hocXong(b) { const i = HUONG_DAN.findIndex(d => d[0] === b); if (i === t.hd || (i > t.hd && b !== 'donhang')) { t.hd = i + 1; hienSo() } }
    function hienSo() {
        $('so-cap').textContent = `Cấp ${t.cap}`; $('vach-xp').style.transform = `scaleX(${kep(t.xp / canXp(t.cap), 0, 1)})`; $('so-xu').textContent = so(t.xu)
        $('nut-don').classList.toggle('co', t.don.some(d => d.c >= d.n))
        const h = HUONG_DAN[t.hd]; $('bao').hidden = !h; if (h) $('bao').textContent = h[1]
        canLuu = true
    }
    function themXp(n) {
        t.xp += n; let len = false
        while (t.xp >= canXp(t.cap)) { t.xp -= canXp(t.cap); t.cap++; len = true }
        if (!len) return
        const thuong = t.cap * 20; t.xu += thuong; reo()
        const mo = [...Object.values(CAY), ...Object.values(DO)].filter(d => d.cap === t.cap).map(d => d.ten)
        const [x, y] = P(toi.x, toi.y); hat.them('sao', x, y - 40, 16)
        tin(`Lên cấp ${t.cap}! Thưởng ${thuong} xu.${mo.length ? ` Mở khoá: ${mo.join(', ')}.` : ''}`, 5)
    }

    /* Đơn hàng của các bạn thú */
    function taoDon() {
        const co = Object.keys(CAY).filter(k => CAY[k].cap <= t.cap).slice(-5), nuoi = [...new Set(Object.values(t.o).filter(q => q.l === 'vat' && DO[q.k].phut).map(q => q.k))]
        let ds = [...co, ...nuoi].filter(k => !t.don.some(d => d.k === k)); if (!ds.length) ds = co
        const k = ds[NGAU(ds.length)], d = CAY[k] || DO[k], n = CAY[k] ? 6 + NGAU(7) : 2 + NGAU(3), bn = Object.keys(THU).filter(b => !t.don.some(q => q.ban === b))
        return { k, n, c: 0, ban: bn[NGAU(bn.length)], xu: Math.round((20 + d.ban * n * 0.7) / 5) * 5, xp: Math.round(8 + d.xp * n * 0.5) }
    }
    while (t.don.length < 3) t.don.push(taoDon())

    /* Làm việc trên một ô */
    // Trả về việc cần làm ở ô đó với dụng cụ c, không có gì làm thì null
    function viecGi(x, y, c) {
        if (!moO(x, y) || laNha(x, y)) return null
        const q = t.o[y * N + x]
        if (!q) return { cuoc: 'cuoc', gieo: 'cuoc', xay: 'dat' }[c] || null
        if (q.l === 'cay') return chin(q) ? 'thu' : c === 'don' ? 'don' : q.w ? null : 'tuoi'
        if (q.l === 'vat') return DO[q.k].phut && chin(q) ? 'thu' : c === 'don' ? 'don' : c === 'tay' && THU[q.k] ? 'vuot' : null
        return { gieo: 'gieo', don: 'don', xay: 'dat' }[c] || null
    }
    function thieuTien(d) { toi.viec = []; tin(`Chưa đủ xu mua ${d.ten.toLowerCase()} (${so(d.gia)} xu)`) }
    function tuoiCay(q) { q.w = 1; q.e = nay() + Math.max(0, q.e - nay()) / 2 }
    function thucHien(x, y, viec, v) {
        const i = y * N + x, q = t.o[i], [px, py] = P(x + 0.5, y + 0.5), chu = (s, z = 40) => hat.them('chu', px, py - z, 1, s)
        if (viec === 'cuoc') t.o[i] = { l: 'dat' }
        else if (viec === 'gieo') { const d = CAY[v.k]; if (t.xu < d.gia) { thieuTien(d); return false } t.xu -= d.gia; t.o[i] = { l: 'cay', k: v.k, s: nay(), e: nay() + d.phut * PHUT, w: 0, m: mua4(d) ? 1 : 0 } }
        else if (viec === 'tuoi') { tuoiCay(q); themXp(1); hat.them('nuoc', px, py - 10, 5) }
        else if (viec === 'thu') {
            const d = CAY[q.k] || DO[q.k], tien = Math.round(d.ban * (q.m ? 1.5 : 1)); t.xu += tien; chu(`+${tien}`, q.l === 'vat' ? 60 : 30); hat.them('sao', px, py - 24, 3)
            for (const o of t.don) if (o.k === q.k && o.c < o.n && ++o.c === o.n) { tin(`Đủ hàng cho ${THU[o.ban].ten} rồi, mở Đơn hàng nhận thưởng nhé`, 3.5); reo() }
            if (q.l === 'cay') t.o[i] = { l: 'dat' }; else { q.s = nay(); q.e = nay() + d.phut * PHUT }
            themXp(d.xp)
        } else if (viec === 'dat') {
            const d = DO[v.k]; if (t.xu < d.gia) { thieuTien(d); return false }
            t.xu -= d.gia; t.o[i] = { l: 'vat', k: v.k, s: nay(), e: nay() + (d.phut || 0) * PHUT }; hat.them('sao', px, py - 20, 4); themXp(Math.max(1, Math.round(d.gia / 20)))
        } else if (viec === 'don') { if (q.l === 'cay') t.o[i] = { l: 'dat' }; else { if (q.l === 'vat') { const hoan = Math.floor(DO[q.k].gia / 2); t.xu += hoan; if (hoan) chu(`+${hoan}`) } delete t.o[i] } }
        else if (viec === 'vuot') { hat.them('tim', px, py - 40, 4); tin(`${DO[q.k].ten}: ${conLai(q.e - nay())} nữa có ${DO[q.k].sp.toLowerCase()}`) }
        hocXong(viec); return true
    }
    const coXe = (v, a) => a === toi && xeBat && !['di', 'xay', 'don'].includes(v.cc)
    // Các ô cần làm trong một lần: đi bộ thì 1 ô, máy cày thì 3 x 3
    function phamVi(v, a) {
        const ds = []; if (v.cc === 'di') return ds; const r = coXe(v, a) ? 1 : 0
        for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) { const w = viecGi(v.x + c, v.y + b, v.cc); if (w && !(r && w === 'vuot')) ds.push([v.x + c, v.y + b, w]) }
        return ds
    }

    /* Đi lại, vòng qua nhà */
    const X0 = NHA.x - 0.1, X1 = NHA.x + 3.1, Y0 = NHA.y - 0.1, Y1 = NHA.y + 3.1
    const GOC = [[X0 - 0.2, Y0 - 0.2], [X1 + 0.2, Y0 - 0.2], [X1 + 0.2, Y1 + 0.2], [X0 - 0.2, Y1 + 0.2]]
    function cat(a, b) { // đoạn thẳng a-b có đi xuyên nhà không
        let u = 0, v = 1
        for (const [p, q, lo, hi] of [[a[0], b[0], X0, X1], [a[1], b[1], Y0, Y1]]) { const d = q - p; if (Math.abs(d) < 1e-9) { if (p <= lo || p >= hi) return false } else { const m = (lo - p) / d, n = (hi - p) / d; u = Math.max(u, Math.min(m, n)); v = Math.min(v, Math.max(m, n)) } }
        return u < v
    }
    const dai = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
    function changToi(a, b) {
        if (!cat(a, b)) return b
        let tot = b, it = Infinity
        for (const g of GOC) {
            if (dai(a, g) < 0.02 || cat(a, g)) continue
            const con = cat(g, b) ? Math.min(...GOC.map(k => k === g || cat(g, k) || cat(k, b) ? 1e6 : dai(g, k) + dai(k, b))) : dai(g, b)
            if (dai(a, g) + con < it) { it = dai(a, g) + con; tot = g }
        }
        return tot
    }
    function buoc(a, dt) {
        if (a.lam > 0) {
            if ((a.lam -= dt) > 0) return
            a.lam = 0; const v = a.viec[0]; if (!v) return
            const ds = phamVi(v, a); let cuoc = false, xong = 0
            if (ds.length && coXe(v, a)) t.xang = Math.max(0, t.xang - 4)
            for (const [x, y, w] of ds) { if (!thucHien(x, y, w, v)) break; xong++; if (w === 'cuoc') cuoc = true }
            if (xong) { (KEU[ds[0][2]] || KEU.dat)(); hienSo() }
            if (xeBat && t.xang < 4) { xeBat = false; hienMay(); tin('Máy cày hết xăng, đợi một lát sẽ đầy lại') }
            if (!(cuoc && v.cc === 'gieo') && a.viec[0] === v) a.viec.shift()
            return
        }
        const v = a.viec[0]; if (!v) { a.di = false; return }
        if (v.cc !== 'di' && !phamVi(v, a).length) { a.viec.shift(); return }
        const b = v.cc === 'di' ? [v.x, v.y] : [v.x + 0.5, v.y + 0.5], d = dai([a.x, a.y], b), voi = v.cc === 'di' ? 0.03 : 0.75
        if (d <= voi) { a.di = false; if (v.cc === 'di') a.viec.shift(); else { const e = (b[0] - a.x) - (b[1] - a.y); if (Math.abs(e) > 0.05) a.h = Math.sign(e); a.lam = a.dai = coXe(v, a) ? 0.32 : a === toi ? 0.24 : 0.5; a.dang = phamVi(v, a)[0][2] } return }
        const g = changToi([a.x, a.y], b), dg = dai([a.x, a.y], g) || 1, q = Math.min(dg, (a !== toi ? 2.4 : xeBat ? 6 : 4.6) * dt)
        const dx = (g[0] - a.x) / dg * q, dy = (g[1] - a.y) / dg * q; a.x += dx; a.y += dy; a.di = true; if (Math.abs(dx - dy) > 0.002) a.h = Math.sign(dx - dy)
    }
    // Bạn phụ việc tự tìm cây khát hoặc đã chín gần nhất
    function timViec(a, dt) {
        if (a.viec.length || (a.nghi -= dt) > 0) return
        a.nghi = 0.8; let tot = null, it = Infinity
        for (const i in t.o) { const x = i % N, y = i / N | 0, w = viecGi(x, y, 'tay'); if ((w !== 'thu' && w !== 'tuoi') || [toi, ...ban].some(b => b.viec.some(v => v.x === x && v.y === y))) continue; const d = dai([a.x, a.y], [x, y]); if (d < it) { it = d; tot = { x, y, cc: 'tay' } } }
        if (tot) a.viec.push(tot); else { a.nghi = 2 + Math.random() * 3; const x = toi.x + Math.random() * 5 - 2.5, y = toi.y + Math.random() * 5 - 2.5; if (moO(Math.floor(x), Math.floor(y)) && !cat([x, y], [x + 0.01, y])) a.viec.push({ x, y, cc: 'di' }) }
    }
    function phimDi(dt) {
        const x = (phim.ArrowRight || phim.KeyD ? 1 : 0) - (phim.ArrowLeft || phim.KeyA ? 1 : 0), y = (phim.ArrowDown || phim.KeyS ? 1 : 0) - (phim.ArrowUp || phim.KeyW ? 1 : 0)
        if (!x && !y) return false
        toi.viec = []; toi.lam = 0; theo = true; let a = x + y * 1.4, b = y * 1.4 - x; const d = Math.hypot(a, b) || 1, q = (xeBat ? 6 : 4.6) * dt; a *= q / d; b *= q / d
        const duoc = (m, n) => moO(Math.floor(m), Math.floor(n)) && !(m > X0 && m < X1 && n > Y0 && n < Y1)
        if (duoc(toi.x + a, toi.y)) toi.x += a; if (duoc(toi.x, toi.y + b)) toi.y += b
        if (x) toi.h = x; toi.di = true; return true
    }

    /* Chạm và vuốt */
    const oTai = (px, py) => { const wx = (px - rong / 2) / zoom + cam.x, wy = (py - cao / 2) / zoom + cam.y; return { wx, wy, x: Math.floor((wx / R + wy / C) / 2), y: Math.floor((wy / C - wx / R) / 2) } }
    const conLai = (ms) => { const s = Math.ceil(ms / 1000), g = s / 3600 | 0, p = (s % 3600) / 60 | 0; return g ? `${g} giờ ${p} phút` : p ? `${p} phút ${s % 60} giây` : `${s} giây` }
    function themViec(x, y) {
        if (!viecGi(x, y, cc) || toi.viec.length > 200 || toi.viec.some(v => v.x === x && v.y === y && v.cc === cc)) return false
        toi.viec = toi.viec.filter(v => v.cc !== 'di'); toi.viec.push({ x, y, cc, k: cc === 'gieo' ? hatGiong : doChon }); return true
    }
    function cham(px, py) {
        let { x, y, wx, wy } = oTai(px, py)
        // Cây và thú cao hơn ô đất, chạm vào thân vẫn tính là trúng
        if ((cc === 'tay' || cc === 'don') && (!viecGi(x, y, 'tay') || cc === 'don')) for (const j of [3, 2, 1]) { const q = t.o[(y + j) * N + x + j]; if (!trongO(x + j, y + j) || !q || q.l !== 'vat') continue; const [a, b] = P(x + j + 0.5, y + j + 0.5); if (Math.abs(wx - a) < 28 && wy > b - DO[q.k].cao) { x += j; y += j; break } }
        if (themViec(x, y)) return not(560, 0.06, 0, 'sine', 0.12)
        const [nx, ny] = P(NHA.x, NHA.y), q = trongO(x, y) && t.o[y * N + x]
        if (!q && (laNha(x, y) || (Math.abs(wx - nx) < 110 && wy > ny - 60 && wy < ny + 70))) return moDon()
        if (!moO(x, y)) { const m = trongO(x, y) ? manh(x, y) : -1; if (m >= 0 && manhKe(m)) moMuaDat(m); else tin('Mua mảnh đất kế bên trước đã nhé'); return }
        if (q && q.l !== 'dat') {
            const d = CAY[q.k] || DO[q.k]; if (d.phut && !chin(q)) tin(`${d.ten}: còn ${conLai(q.e - nay())}`); else if (cc === 'xay') tin('Ô này có đồ rồi'); else if (cc === 'tay') diToi(wx, wy); return
        }
        if (cc === 'cuoc') return tin('Ô này cuốc rồi, bấm Gieo để trồng')
        if (cc === 'don') return tin('Ô này trống rồi')
        diToi(wx, wy)
    }
    function diToi(wx, wy) { const x = (wx / R + wy / C) / 2, y = (wy / C - wx / R) / 2; if (cat([x, y], [x + 0.01, y])) return; toi.viec = [{ x, y, cc: 'di' }]; toi.lam = 0; theo = true }
    const tay = new Map(); let kieu = '', goc = null, cuoi = null
    const vuotDuoc = o => cc === 'tay' ? ['thu', 'tuoi'].includes(viecGi(o.x, o.y, 'tay')) : cc === 'xay' ? !!DO[doChon].re : moO(o.x, o.y)
    const cap2 = () => { const [a, b] = [...tay.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 } }
    san.addEventListener('pointerdown', (e) => {
        if (!dangChoi) return; try { san.setPointerCapture(e.pointerId) } catch {}
        tay.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (tay.size === 1) { kieu = 'cho'; goc = cuoi = { x: e.clientX, y: e.clientY } } else if (tay.size === 2) { kieu = 'hai'; cuoi = cap2() }
    })
    san.addEventListener('pointermove', (e) => {
        if (!tay.has(e.pointerId)) return; const p = { x: e.clientX, y: e.clientY }; tay.set(e.pointerId, p)
        if (kieu === 'hai') { if (tay.size < 2) return; const n = cap2(); theo = false; cam.x -= (n.x - cuoi.x) / zoom; cam.y -= (n.y - cuoi.y) / zoom; phongTo(n.d / cuoi.d, n.x, n.y); cuoi = n; return }
        if (kieu === 'cho') { if (Math.hypot(p.x - goc.x, p.y - goc.y) < 10) return; kieu = vuotDuoc(oTai(goc.x, goc.y)) ? 'to' : 'keo' }
        if (kieu === 'keo') { theo = false; cam.x -= (p.x - cuoi.x) / zoom; cam.y -= (p.y - cuoi.y) / zoom; giuCam() }
        if (kieu === 'to') { theo = false; const n = Math.ceil(Math.hypot(p.x - cuoi.x, p.y - cuoi.y) / 14) || 1; for (let i = 0; i <= n; i++) { const o = oTai(cuoi.x + (p.x - cuoi.x) * i / n, cuoi.y + (p.y - cuoi.y) * i / n), q = trongO(o.x, o.y) && t.o[o.y * N + o.x]; if (cc === 'don' && q && q.l === 'vat' && !DO[q.k].re) continue; if (viecGi(o.x, o.y, cc) !== 'vuot') themViec(o.x, o.y) } }
        cuoi = p
    })
    for (const s of ['pointerup', 'pointercancel']) san.addEventListener(s, (e) => { if (!tay.delete(e.pointerId)) return; if (s === 'pointerup' && kieu === 'cho') cham(goc.x, goc.y); if (!tay.size) kieu = ''; else if (kieu !== 'hai') kieu = 'thoi' })
    function phongTo(k, px, py) { const cu = zoom; zoom = kep(zoom * k, 0.5, 1.7); cam.x += (px - rong / 2) * (1 / cu - 1 / zoom); cam.y += (py - cao / 2) * (1 / cu - 1 / zoom); giuCam() }
    function giuCam() { cam.x = kep(cam.x, -N * R * 0.92, N * R * 0.92); cam.y = kep(cam.y, 60, N * 2 * C - 60) }
    addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); if (dangChoi && e.target === san) { theo = false; phongTo(Math.exp(-e.deltaY * 0.0012), e.clientX, e.clientY) } }, { passive: false })
    addEventListener('keydown', (e) => {
        if (e.code === 'Escape') return dongBang()
        if (!dangChoi || !$('bang').hidden) return
        if (/^(Arrow|Key[WASD]$)/.test(e.code)) { phim[e.code] = true; e.preventDefault() }
        if (e.code === 'Space') { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); themViec(Math.floor(toi.x), Math.floor(toi.y)) }
        const i = '12345'.indexOf(e.key); if (i >= 0) $('cu').children[i].click()
    })
    addEventListener('keyup', (e) => { delete phim[e.code] })
    addEventListener('blur', () => { for (const k in phim) delete phim[k] })
    // Khoá các cử chỉ của trình duyệt điện thoại (phóng to, kéo trang, bôi chữ, vuốt quay lại)
    for (const s of ['contextmenu', 'dblclick', 'selectstart', 'dragstart', 'gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(s, e => e.preventDefault(), { passive: false })
    document.addEventListener('touchstart', (e) => { if (e.cancelable && e.target === san) e.preventDefault() }, { passive: false })
    document.addEventListener('touchmove', (e) => { const m = e.target.closest && e.target.closest('.cuon'); if (e.cancelable && (e.touches.length > 1 || !m || m.scrollHeight <= m.clientHeight + 1)) e.preventDefault() }, { passive: false })
    let chamTruoc = 0
    document.addEventListener('touchend', (e) => { const n = Date.now(); if (e.cancelable && n - chamTruoc < 350 && !e.target.closest('button')) e.preventDefault(); chamTruoc = n }, { passive: false })
    function giuTrang() { try { history.pushState({ game: 1 }, '') } catch {} }
    addEventListener('popstate', () => { dongBang(); giuTrang() })

    /* Vẽ một khung hình */
    const quang = document.createElement('canvas')
    { quang.width = quang.height = 128; const c = quang.getContext('2d'), g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,205,110,.75)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128) }
    function doToi() { const q = nay() % 300000 / 300000; return q < 0.62 ? 0 : q < 0.7 ? (q - 0.62) / 0.08 : q < 0.92 ? 1 : (1 - q) / 0.08 }
    function khung(dt) {
        const m = mua(), mau = CO[m], c = ct, s = dpr * zoom, nr = rong / zoom / 2, nc = cao / zoom / 2
        c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = mau[3]; c.fillRect(0, 0, rong, cao)
        c.setTransform(s, 0, 0, s, (rong / 2 - cam.x * zoom) * dpr, (cao / 2 - cam.y * zoom) * dpr)
        c.textAlign = 'center'; c.textBaseline = 'middle'
        for (const k of datMo) { const x = k % M * L, y = (k / M | 0) * L; TRANH.da(c, [P(x, y, -7), P(x + L, y, -7), P(x + L, y + L, -7), P(x, y + L, -7)], mau[2]) }
        for (const k of datMo) { const x = k % M * L, y = (k / M | 0) * L; TRANH.da(c, [P(x, y), P(x + L, y), P(x + L, y + L), P(x, y + L)], mau[0]) }
        const ds = [], sau = [], den = []
        const thay = (px, py, tren, duoi) => Math.abs(px - cam.x) < nr + 60 && py > cam.y - nc - duoi && py < cam.y + nc + tren
        for (let x = -5; x < N + 5; x++) for (let y = -5; y < N + 5; y++) {
            const [px, py] = P(x + 0.5, y + 0.5); if (!thay(px, py, 120, 30)) continue
            const r = ngauO(x, y)
            if (!moO(x, y)) {
                if (r > 0.42) continue
                const che = [1, 2, 3].some(j => moO(x - j, y - j) || moO(x - j + 1, y - j) || moO(x - j, y - j + 1)), l = che || r > 0.3 ? (r * 100 | 0) % 4 ? 2 : 3 : (r * 100 | 0) % 2
                ds.push([x + y + 1, () => TRANH.rung(c, l, m, px + (r * 97 % 1 - 0.5) * 24, py)]); continue
            }
            if (laNha(x, y)) continue
            const i = y * N + x, q = t.o[i]
            if (!q) { if ((x + y) % 2) { c.save(); c.translate(px, py); TRANH.o(c, 0.5, mau[1]); c.restore() } if (r < 0.16) hoa(c, px + (r * 173 % 1 - 0.5) * 40, py, 2.6, m === 3 ? '#fff' : r < 0.06 ? '#ffe58a' : '#fff'); else if (r > 0.72) net(c, mau[2], 2, () => { const a = px + (r * 57 % 1 - 0.5) * 40; for (const g of [-4, 0, 4]) { c.moveTo(a, py); c.lineTo(a + g, py - 7) } }); continue }
            if (q.l === 'vat') {
                const d = DO[q.k]; if (d.phang) { TRANH.phang(c, q.k, px, py); continue }
                const ke = q.k === 'rao' ? [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const n = trongO(x + a, y + b) && t.o[(y + b) * N + x + a]; return n && n.k === 'rao' }) : null, xong = d.phut && chin(q)
                ds.push([x + y + 1, () => TRANH.doVat(c, q.k, gio, px, py, i, xong, m, ke)]); if (xong) sau.push(() => TRANH.bongBong(c, q.k, gio, px, py - d.cao + 4)); if (q.k === 'den') den.push([px, py - 58, 150]); continue
            }
            TRANH.luongDat(c, q.w, px, py); if (q.l !== 'cay') continue
            const p = (nay() - q.s) / Math.max(1, q.e - q.s), g = p >= 1 ? 3 : p > 0.5 ? 2 : p > 0.12 ? 1 : 0
            ds.push([x + y + 1, () => TRANH.cayTrong(c, q.k, g, px, py)])
            if (g === 3) sau.push(() => sao(c, px, py - 44 - Math.abs(Math.sin(gio * 3 + i)) * 6, 8, VANG, Math.sin(gio * 2 + i) * 0.4)); else if (!q.w) sau.push(() => TRANH.giot(c, px, py - 26 + Math.sin(gio * 3 + i) * 2))
        }
        // Ô đang chờ làm
        c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.9)'
        for (const v of toi.viec) if (v.cc !== 'di') { const r = coXe(v, toi) ? 1.45 : 0.45, x = v.x + 0.5, y = v.y + 0.5; c.beginPath(); for (const [a, b] of [[-r, -r], [r, -r], [r, r], [-r, r]]) c.lineTo(...P(x + a, y + b)); c.closePath(); c.stroke() } else { const p = P(v.x, v.y); c.beginPath(); c.ellipse(p[0], p[1], 13, 6.5, 0, 0, TAU); c.stroke() }
        { const [x, y] = P(NHA.x, NHA.y); ds.push([NHA.x + NHA.y + 3, () => TRANH.nha(c, m, gio, x, y)]); den.push([x + 60, y + 80, 220]) }
        for (const a of [...ban, toi]) { const [x, y] = P(a.x, a.y); ds.push([a.x + a.y + 0.01, () => { c.save(); c.translate(x, y); if (a === toi && xeBat) TRANH.mayCay(c, a.loai, a.h, a.di || a.lam > 0, gio); else TRANH.nguoi(c, a.loai, a.h, a.di, a.lam > 0 ? a.dang : '', a.lam > 0 ? 1 - a.lam / a.dai : 0, gio, a === toi); c.restore() }]) }
        ds.sort((a, b) => a[0] - b[0]); for (const d of ds) d[1]()
        for (const f of sau) f()
        // Biển giá ở mảnh đất mua được
        const gia = `${so(giaDat())} xu`
        for (let k = 0; k < M * M; k++) if (manhKe(k)) { const [x, y] = P(k % M * L + L / 2, (k / M | 0) * L + L / 2); if (!thay(x, y, 80, 40)) continue; hopTron(c, x - 4, y - 26, 8, 34, 2, '#7a4a28'); hopTron(c, x - 54, y - 66, 108, 46, 8, '#8a5a30'); hopTron(c, x - 50, y - 62, 100, 38, 6, '#d9a566'); c.fillStyle = '#4a3426'; c.font = `700 14px ${CHU}`; c.fillText('Mua đất', x, y - 52); c.font = `700 16px ${CHU}`; c.fillText(gia, x, y - 34) }
        hat.ve(c, dt)

        const toiTroi = doToi()
        if (toiTroi > 0) {
            c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = `rgba(22,32,92,${toiTroi * 0.42})`; c.fillRect(0, 0, rong, cao)
            c.setTransform(s, 0, 0, s, (rong / 2 - cam.x * zoom) * dpr, (cao / 2 - cam.y * zoom) * dpr); c.globalCompositeOperation = 'lighter'; c.globalAlpha = toiTroi * 0.75
            for (const [x, y, r] of den) c.drawImage(quang, x - r / 2, y - r / 2, r, r)
            c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'
        }
        c.setTransform(dpr, 0, 0, dpr, 0, 0)
        if (dangMua()) net(c, 'rgba(215,238,255,.65)', 1.6, () => { for (let i = 0; i < 80; i++) { const x = (i * 97.3 + gio * 90) % (rong + 40) - 20, y = (i * 61.7 + gio * (760 + i % 5 * 60)) % (cao + 40) - 20; c.moveTo(x, y); c.lineTo(x + 2.5, y + 15) } })
        else if (m === 3) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); for (let i = 0; i < 50; i++) { const x = (i * 83.1 + Math.sin(gio + i) * 16 + rong) % rong, y = (i * 57.9 + gio * (34 + i % 4 * 12)) % (cao + 20) - 10, r = 1.6 + i % 3; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU) } c.fill() }
    }

    /* Bảng chọn */
    function h(the, lop, ...con) { const e = document.createElement(the); if (lop) e.className = lop; if (the === 'button') e.type = 'button'; e.append(...con.filter(x => x !== null && x !== undefined && x !== false)); return e }
    const nut = (chu, lop, bam) => { const b = h('button', lop, chu); b.onclick = bam; return b }
    function moBang(ten, ...con) { for (const k in phim) delete phim[k]; $('bang-ten').textContent = ten; $('bang-trong').replaceChildren(...con); if ($('bang').hidden) $('bang-trong').scrollTop = 0; $('bang').hidden = false }
    function dongBang() { $('bang').hidden = true }
    $('bang-dong').onclick = dongBang
    $('bang').addEventListener('pointerdown', (e) => { if (e.target === $('bang')) $('bang').dataset.ngoai = 1; else delete $('bang').dataset.ngoai })
    $('bang').addEventListener('click', (e) => { if (e.target === $('bang') && $('bang').dataset.ngoai) dongBang() })
    const thoiGian = p => p >= 60 ? `${p / 60 | 0} giờ${p % 60 ? ` ${p % 60} phút` : ''}` : p >= 1 ? `${p} phút` : `${Math.round(p * 60)} giây`
    function o(k, d, dangChon, dong, bam) {
        const khoa = d.cap > t.cap, b = h('button', `mon${khoa ? ' khoa' : ''}${dangChon ? ' chon' : ''}`, TRANH.icon(k), h('span', '', d.ten, ...(khoa ? [h('small', '', `Mở ở cấp ${d.cap}`)] : dong)))
        b.onclick = () => khoa ? tin(`${d.ten} mở ở cấp ${d.cap}`) : bam(); return b
    }
    function moGieo() {
        moBang('Chọn hạt giống', h('div', 'luoi', ...Object.entries(CAY).map(([k, d]) => o(k, d, k === hatGiong, [h('small', '', `${d.gia ? `${d.gia} xu` : 'Miễn phí'}, bán ${d.ban}`), h('small', mua4(d) ? 'hop-mua' : '', mua4(d) ? `${thoiGian(d.phut)}, đúng mùa x1,5` : `${thoiGian(d.phut)}, hợp ${d.mua.map(i => TEN_MUA[i].toLowerCase()).join(', ')}`)], () => { hatGiong = t.hatGiong = k; canLuu = true; chonCu('gieo'); dongBang(); tin('Chạm hoặc vuốt lên đất để gieo') }))))
    }
    let theXay = 'do'
    function moXay() {
        const the = h('div', 'the', ...[['cay', 'Cây ăn quả'], ['vat', 'Con vật'], ['do', 'Trang trí']].map(([k, s]) => nut(s, k === theXay ? 'chon' : '', () => { theXay = k; moXay() })))
        moBang('Xây nông trại', the, h('div', 'luoi', ...Object.entries(DO).filter(([, d]) => d.nhom === theXay).map(([k, d]) => o(k, d, k === doChon && cc === 'xay', [h('small', '', `${so(d.gia)} xu`), d.phut && h('small', '', `${d.sp} ${d.ban} xu, ${thoiGian(d.phut)}`)], () => { doChon = t.doChon = k; canLuu = true; chonCu('xay'); dongBang(); tin(d.re ? 'Chạm hoặc vuốt để đặt' : `Chạm vào ô trống để đặt ${d.ten.toLowerCase()}`) }))))
    }
    function moDon() {
        hocXong('donhang')
        moBang('Đơn hàng', ...t.don.map((d, i) => {
            const du = d.c >= d.n, v = h('i', ''), ten = CAY[d.k] ? CAY[d.k].ten : DO[d.k].sp; v.style.transform = `scaleX(${d.c / d.n})`
            return h('div', 'don', TRANH.icon(d.ban), h('div', '', h('b', '', `${THU[d.ban].ten} cần ${d.n} ${ten.toLowerCase()}`), h('small', '', `Đã có ${d.c}/${d.n}. Thưởng ${so(d.xu)} xu, ${d.xp} điểm`), h('i', 'vach', v)),
                nut(du ? 'Nhận' : 'Đổi', `nut-be${du ? ' chinh' : ''}`, () => { if (du) { t.xu += d.xu; reo(); tin(`${THU[d.ban].ten} cảm ơn bạn! +${so(d.xu)} xu`); themXp(d.xp) } t.don.splice(i, 1, taoDon()); hienSo(); moDon() }))
        }), h('p', '', 'Thu hoạch xong là hàng tự tính vào đơn, bạn vẫn được tiền bán như thường.'))
    }
    function moMuaDat(k) {
        const g = giaDat(), b = nut(`Mua ${so(g)} xu`, 'nut-be chinh rong', () => { if (t.xu < g || datMo.has(k)) return; t.xu -= g; t.dat.push(k); datMo.add(k); themXp(20); reo(); hienSo(); dongBang(); const p = P(k % M * L + L / 2, (k / M | 0) * L + L / 2); hat.them('sao', ...p, 20) }); b.disabled = t.xu < g
        moBang('Mở rộng đất', h('p', '', `Mảnh này có 36 ô, bạn đang có ${so(t.xu)} xu.${t.xu < g ? ` Còn thiếu ${so(g - t.xu)} xu.` : ''}`), b)
    }
    function moMenu() {
        let chac = false
        const xoa = nut('Chơi lại từ đầu', 'nut-be rong', () => { if (!chac) { chac = true; xoa.textContent = 'Xoá hết nông trại? Bấm lần nữa để chắc chắn'; return } xoaHet = true; try { localStorage.removeItem(KHOA) } catch {} location.reload() })
        const tieng = nut(`Tiếng: ${t.tieng ? 'bật' : 'tắt'}`, 'nut-be rong', () => { t.tieng = !t.tieng; if (loa) loa.gain.value = t.tieng ? 0.5 : 0; canLuu = true; tieng.textContent = `Tiếng: ${t.tieng ? 'bật' : 'tắt'}` })
        moBang('Menu', h('h3', '', 'Bạn là ai?'), h('div', 'luoi nho', ...Object.keys(THU).map((k) => { const b = h('button', `mon${k === t.nv ? ' chon' : ''}`, TRANH.icon(k)); b.setAttribute('aria-label', THU[k].ten); b.onclick = () => { t.nv = toi.loai = k; canLuu = true; moMenu() }; return b })),
            h('h3', '', 'Bạn phụ việc, tự tưới và hái'), ...CAU_HINH.giup.map((g) => {
                const co = t.giup.includes(g.thu), b = nut(co ? 'Đang làm' : g.cap > t.cap ? `Cấp ${g.cap}` : 'Thuê', `nut-be${!co && g.cap <= t.cap ? ' chinh' : ''}`, () => { if (t.xu < g.gia) return tin(`Còn thiếu ${so(g.gia - t.xu)} xu`); t.xu -= g.gia; t.giup.push(g.thu); ban.push(taoNguoi(g.thu, toi.x + 0.8, toi.y + 0.4)); reo(); hienSo(); moMenu() }); b.disabled = co || g.cap > t.cap
                return h('div', 'don', TRANH.icon(g.thu), h('div', '', h('b', '', THU[g.thu].ten), h('small', '', co ? 'Đang ở nông trại của bạn' : `${so(g.gia)} xu, trả một lần`)), b)
            }),
            h('h3', '', 'Cách chơi'), h('p', '', 'Chăm: chạm để đi, tưới, hái, vuốt ve thú. Vuốt qua nhiều ô để làm liền một mạch, kéo chỗ trống để xem quanh trại, hai ngón để phóng to. Máy cày làm một lần 9 ô, xăng tự đầy lại. Dọn đồ thì được trả nửa tiền.'), tieng, xoa)
    }

    /* Thanh dụng cụ */
    function chonCu(k) { cc = k; hienCu() }
    function hienCu() {
        $('cu').replaceChildren(...[['tay', 'Chăm', 'tay'], ['cuoc', 'Cuốc', 'cuoc'], ['gieo', 'Gieo', hatGiong], ['xay', 'Xây', cc === 'xay' ? doChon : 'xay'], ['don', 'Dọn', 'don']].map(([k, ten, hinh]) => { const b = h('button', '', TRANH.icon(hinh), ten); b.setAttribute('aria-pressed', cc === k); b.onclick = () => { if (k === 'gieo') moGieo(); else if (k === 'xay') moXay(); else chonCu(k) }; return b }))
    }
    function hienMay() { $('may').setAttribute('aria-pressed', xeBat); $('may').firstElementChild.style.transform = `scaleY(${t.xang / 100})` }
    $('may').lastElementChild.append(TRANH.icon('may', 58)); $('may').setAttribute('aria-label', 'Máy cày')
    $('may').onclick = () => { if (!xeBat && t.xang < 12) return tin('Máy cày đang đổ xăng, đợi một lát nhé'); xeBat = !xeBat; hienMay(); $('may').blur(); not(xeBat ? 110 : 80, 0.35, 0, 'sawtooth', 0.12); tin(xeBat ? 'Lên máy cày: mỗi lần làm 9 ô' : 'Xuống máy cày') }
    $('nut-don').onclick = moDon; $('nut-menu').onclick = moMenu

    /* Vào game */
    document.querySelectorAll('.ten').forEach((e) => { e.textContent = CAU_HINH.ten }); document.title = CAU_HINH.ten
    if (coCu) { const n = Object.values(t.o).filter(q => (q.l === 'cay' || (q.l === 'vat' && DO[q.k].phut)) && chin(q)).length; $('chao').textContent = n ? `Mừng bạn về! Có ${n} chỗ đang chờ thu hoạch.` : 'Mừng bạn về! Nông trại vẫn đang lớn từng chút.'; t.xang = Math.min(100, t.xang + Math.max(0, nay() - t.luc) / 2000) }
    $('bat-dau').onclick = () => { moTieng(); giuTrang(); $('mo-dau').hidden = true; for (const k of ['thanh', 'cu', 'may']) $(k).hidden = false; $('bat-dau').blur(); dangChoi = true; hienCu(); hienMay(); hienSo(); reo() }

    function coLai() { rong = innerWidth; cao = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); san.width = rong * dpr; san.height = cao * dpr; TRANH.datTi(dpr * 1.25) }
    addEventListener('resize', coLai); coLai()
    zoom = kep(Math.min(rong, cao) / 430, 0.8, 1.2); [cam.x, cam.y] = P(toi.x, toi.y); cam.y += cao * 0.16 / zoom

    let truoc = performance.now(), nhip = 0
    function vong(luc) {
        const dt = kep((luc - truoc) / 1000, 0, 0.05); truoc = luc; gio += dt
        if (dangChoi) {
            if (!phimDi(dt)) buoc(toi, dt)
            for (const a of ban) { timViec(a, dt); buoc(a, dt) }
            t.xang = Math.min(100, t.xang + dt * 0.5)
            if ((nhip += dt) > 0.5) {
                nhip = 0; hienMay(); const s = dangMua() ? 'Mưa' : TEN_MUA[mua()]; if ($('so-mua').textContent !== s) $('so-mua').textContent = s
                // Trời mưa thì cây khát được tưới dần
                if (dangMua()) { const kho = Object.values(t.o).filter(q => q.l === 'cay' && !q.w && !chin(q)); for (let i = 0; i < 3 && kho.length; i++) tuoiCay(kho.splice(NGAU(kho.length), 1)[0]); canLuu = true }
            }
            if (theo) { const [x, y] = P(toi.x, toi.y), k = Math.min(1, dt * 5); cam.x += (x - cam.x) * k; cam.y += (y + 10 - cam.y) * k; giuCam() }
        }
        khung(dt); requestAnimationFrame(vong)
    }
    requestAnimationFrame(vong)
    return { get t() { return t }, toi, viecGi, cham }
})()
