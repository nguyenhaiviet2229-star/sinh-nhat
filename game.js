// Nông trại: luật chơi, điều khiển và giao diện
// Mọi hình đều vẽ bằng code, không dùng ảnh trong thư mục anh. Script gộp file (gopweb.mjs) tìm chữ ANH_GOP để biết đã gắn ảnh, nên giữ dòng này
const NONG_TRAI = (() => {
    const $ = id => document.getElementById(id), { R, C, P } = TRANH
    const CAY = CAU_HINH.cay, DO = CAU_HINH.do, XEC = CAU_HINH.xe, PHUT = 60000, KHOA = 'nong-trai-farm'
    const san = $('san'), ct = san.getContext('2d')
    const N = 30, L = 6, M = N / L // bản đồ 30 x 30 ô, chia thành 5 x 5 mảnh đất
    const NHA = { x: 13, y: 12, c: 3 }
    const TEN_MUA = ['Xuân', 'Hạ', 'Thu', 'Đông']
    const CO = [['#86c94a', '#95d657', '#639c34', '#76b740'], ['#74bb3c', '#83c848', '#568e2c', '#66a834'], ['#cdb95c', '#d8c66d', '#b5a045', '#b9a64f'], ['#dfe9ec', '#edf4f6', '#c2d1d5', '#cbd9dc']]
    const so = n => Math.round(n).toLocaleString('vi-VN')
    const nay = () => Date.now() + MANG.lech
    const ngauO = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return v - Math.floor(v) }

    /* Dữ liệu nông trại, lưu ngay trên máy. o: ô đất theo số thứ tự y * N + x */
    const moi = () => ({ xu: CAU_HINH.xuDau, xp: 0, cap: 1, o: {}, dat: [12, 17], don: [], nv: 'meo', mu: 'rom', ao: 0, coNv: false, xe: 'codien', xes: ['codien'], giup: [], xang: 100, hd: 0, tieng: true, luc: nay() })
    // Đang ở trại chung thì mã trại nằm ở đây, dữ liệu trại do máy chủ giữ
    const MA = MANG.co && MANG.tk ? MANG.kho.doc('nt-phong') : null, RIENG = ['nv', 'mu', 'ao', 'coNv', 'xe', 'xang', 'hd', 'tieng', 'hatGiong', 'doChon']; let trai = null
    let t = moi(), coCu = false
    if (MA) { const r = MANG.kho.doc('nt-rieng') || {}; for (const k of RIENG) if (r[k] !== undefined) t[k] = r[k]; if (!THU[t.nv]) t.nv = 'meo'; if (!XEC[t.xe]) t.xe = 'codien'; t.o = {}; t.don = [] }
    else try {
        const cu = JSON.parse(localStorage.getItem(KHOA))
        if (cu && cu.o) { t = Object.assign(t, cu); coCu = true; for (const i in t.o) { const q = t.o[i]; if (q.l === 'cay' ? !CAY[q.k] : q.l === 'vat' ? !DO[q.k] : q.l !== 'dat') delete t.o[i] } t.don = t.don.filter(d => CAY[d.k] || DO[d.k]); t.xes = t.xes.filter(k => XEC[k]); if (!t.xes.includes(t.xe)) t.xe = 'codien'; if (!t.xes.includes('codien')) t.xes.unshift('codien') }
    } catch {}
    let canLuu = false, xoaHet = false
    function luu() { if (xoaHet) return; canLuu = false; if (MA) return MANG.kho.ghi('nt-rieng', Object.fromEntries(RIENG.map(k => [k, t[k]]))); t.luc = nay(); try { localStorage.setItem(KHOA, JSON.stringify(t)) } catch {} }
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
    const tongXp = () => { let s = t.xp; for (let i = 1; i < t.cap; i++) s += canXp(i); return s }
    function datTong(n) { const cu = t.cap; t.cap = 1; while (n >= canXp(t.cap)) n -= canXp(t.cap++); t.xp = n; if (dangChoi && t.cap > cu) { reo(); tin(`Cả trại lên cấp ${t.cap}!`, 4) } }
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
    const hat = taoHat(), hu = taoHieuUng(), nhe = matchMedia('(prefers-reduced-motion: reduce)').matches, cam = { x: 0, y: 0 }, phim = {}
    let rong, cao, dpr, zoom = 1, gio = 0, dangChoi = false, theo = true
    let cc = 'tay', hatGiong = CAY[t.hatGiong] ? t.hatGiong : 'cai', doChon = DO[t.doChon] ? t.doChon : 'duong', xeBat = false
    const taoNguoi = (loai, x, y) => ({ loai, x, y, h: 1, g: 0.15, lan: 0, viec: [], lam: 0, di: false, nghi: 0 })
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
        const mo = [...Object.values(CAY), ...Object.values(DO), ...Object.values(XEC)].filter(d => d.cap === t.cap).map(d => d.ten)
        const [x, y] = P(toi.x, toi.y); hu.mung(x, y)
        tin(`Lên cấp ${t.cap}! Thưởng ${thuong} xu.${mo.length ? ` Mở khoá: ${mo.join(', ')}.` : ''}`, 5)
    }

    /* Đơn hàng của các bạn thú */
    function taoDon() {
        const co = Object.keys(CAY).filter(k => CAY[k].cap <= t.cap).slice(-5), nuoi = [...new Set(Object.values(t.o).filter(q => q.l === 'vat' && DO[q.k].phut).map(q => q.k))]
        let ds = [...co, ...nuoi].filter(k => !t.don.some(d => d.k === k)); if (!ds.length) ds = co
        const k = ds[NGAU(ds.length)], d = CAY[k] || DO[k], n = CAY[k] ? 6 + NGAU(7) : 2 + NGAU(3), bn = Object.keys(THU).filter(b => !t.don.some(q => q.ban === b))
        return { k, n, c: 0, ban: bn[NGAU(bn.length)], xu: Math.round((20 + d.ban * n * 0.7) / 5) * 5, xp: Math.round(8 + d.xp * n * 0.5) }
    }
    if (!MA) while (t.don.length < 3) t.don.push(taoDon())

    /* Làm việc trên một ô */
    // Trả về việc cần làm ở ô đó với dụng cụ c, không có gì làm thì null
    function viecGi(x, y, c) {
        if (!moO(x, y) || laNha(x, y) || (trai && !trai.noi)) return null
        const q = t.o[y * N + x]
        if (!q) return { cuoc: 'cuoc', gieo: 'cuoc', xay: 'dat' }[c] || null
        if (q.l === 'cay') return chin(q) ? 'thu' : c === 'don' ? 'don' : q.w ? null : 'tuoi'
        if (q.l === 'vat') return DO[q.k].phut && chin(q) ? 'thu' : c === 'don' ? 'don' : c === 'tay' && THU[q.k] ? 'vuot' : null
        return { gieo: 'gieo', don: 'don', xay: 'dat' }[c] || null
    }
    function thieuTien(d) { toi.viec = []; tin(`Chưa đủ xu mua ${d.ten.toLowerCase()} (${so(d.gia)} xu)`) }
    function tuoiCay(q) { q.w = 1; q.e = nay() + Math.max(0, q.e - nay()) / 2 }
    function thucHien(x, y, viec, v) {
        const i = y * N + x, q = t.o[i], [px, py] = P(x + 0.5, y + 0.5), chu = (s, z = 40) => hat.them('chu', px, py - z, 1, s), it = xeBat ? 0.5 : 1
        if (viec === 'cuoc') { t.o[i] = { l: 'dat' }; hu.dat(px, py, Math.round(14 * it)); nayO(i) }
        else if (viec === 'gieo') { const d = CAY[v.k]; if (t.xu < d.gia) { thieuTien(d); return false } t.xu -= d.gia; t.o[i] = { l: 'cay', k: v.k, s: nay(), e: nay() + d.phut * PHUT, w: 0, m: mua4(d) ? 1 : 0 }; hu.dat(px, py, Math.round(6 * it)); nayO(i) }
        else if (viec === 'tuoi') { tuoiCay(q); themXp(1); hu.nuoc(px, py, Math.round(16 * it)); nayO(i) }
        else if (viec === 'thu') {
            const d = CAY[q.k] || DO[q.k], tien = Math.round(d.ban * (q.m ? 1.5 : 1)); t.xu += tien; chu(`+${tien}`, q.l === 'vat' ? 60 : 30); hu.lap(px, py, Math.round(6 * it)); const sl = q.l === 'cay' && it === 1 ? 3 : 1; for (let j = 0; j < sl; j++) hu.ve_vi(hinhSp(q.k), px, py - (q.l === 'vat' ? 30 : 10), j * 0.08 + (xeBat ? Math.random() * 0.25 : 0)); if (q.l === 'cay') hu.dat(px, py, Math.round(5 * it)); hu.la(px, py, Math.round((d.nhom === 'cay' ? 12 : 5) * it), LA_MAU[d.nhom === 'cay' ? mua() : 1], d.nhom === 'cay' ? 50 : 10); nayO(i)
            for (const o of t.don) if (o.k === q.k && o.c < o.n && ++o.c === o.n) { tin(`Đủ hàng cho ${THU[o.ban].ten} rồi, mở Đơn hàng nhận thưởng nhé`, 3.5); reo() }
            if (q.l === 'cay') t.o[i] = { l: 'dat' }; else { q.s = nay(); q.e = nay() + d.phut * PHUT }
            themXp(d.xp)
        } else if (viec === 'dat') {
            const d = DO[v.k]; if (t.xu < d.gia) { thieuTien(d); return false }
            t.xu -= d.gia; t.o[i] = { l: 'vat', k: v.k, s: nay(), e: nay() + (d.phut || 0) * PHUT }; if (d.re) { hu.dat(px, py, 5); hu.bui(px, py, 3) } else hu.xay(px, py); nayO(i); themXp(Math.max(1, Math.round(d.gia / 20)))
        } else if (viec === 'don') { hu.dat(px, py, 9); hu.bui(px, py, 5); if (q.l === 'cay') t.o[i] = { l: 'dat' }; else { if (q.l === 'vat') { const hoan = Math.floor(DO[q.k].gia / 2); t.xu += hoan; if (hoan) chu(`+${hoan}`) } delete t.o[i] } }
        else if (viec === 'vuot') { hat.them('tim', px, py - 40, 4); tin(`${DO[q.k].ten}: ${conLai(q.e - nay())} nữa có ${DO[q.k].sp.toLowerCase()}`) }
        hocXong(viec); return true
    }
    // Người khác vừa làm gì ở ô i thì cũng hiện hiệu ứng ở đó
    function nguoiLam(i, cu, q) {
        nayO(i); const x = i % N, y = i / N | 0, [px, py] = P(x + 0.5, y + 0.5); let viec = 'don'
        if (!cu && q && q.l === 'dat') { viec = 'cuoc'; hu.dat(px, py, 9) } else if (q && q.l === 'cay' && (!cu || cu.l !== 'cay')) { viec = 'gieo'; hu.dat(px, py, 5) } else if (q && q.l === 'cay' && q.w) { viec = 'tuoi'; hu.nuoc(px, py, 12) }
        else if (cu && (CAY[cu.k] || DO[cu.k]) && cu.l !== 'dat' && (q && (q.l === 'dat' || q.k === cu.k))) { viec = 'thu'; hu.lap(px, py, 5); hu.la(px, py, 5, LA_MAU[1], 10) } else if (q && q.l === 'vat') { viec = 'dat'; hu.xay(px, py) } else hu.bui(px, py, 5)
        let gan = null, it = 3; for (const b of banBe.values()) { const d = dai([b.x, b.y], [x + 0.5, y + 0.5]); if (d < it) { it = d; gan = b } } if (gan) { gan.lam = gan.dai = 0.35; gan.dang = viec }
    }
    // Bạn chơi chung: vị trí nhận vài lần mỗi giây, ở giữa thì trượt cho mượt
    const banBe = new Map()
    function capNhatBan(dt) {
        const co = new Set()
        for (const [id, v] of trai.nguoi()) {
            co.add(id); let b = banBe.get(id); if (!b) { b = taoNguoi(v.nv, v.x, v.y); b.ban = []; banBe.set(id, b); if (dangChoi) { tin(`${v.ten} vừa vào trại`); const [x, y] = P(v.x, v.y); hu.mung(x, y) } }
            b.loai = THU[v.nv] ? v.nv : 'meo'; b.ten = String(v.ten || 'Bạn').slice(0, 20); b.xe = XEC[v.xe] ? v.xe : 'codien'; b.do = { mu: v.mu, ao: v.ao }; b.xb = !!v.xb; b.dichBan = v.ban || []; truot(b, v.x, v.y, dt)
        }
        for (const [id, b] of banBe) if (!co.has(id)) { banBe.delete(id); if (dangChoi) tin(`${b.ten} đã ra khỏi trại`) }
        // Một máy trong nhóm lo phần bạn phụ việc và mưa, các máy khác xem theo
        if (!trai.chuNha()) { const c = [...banBe.values()].find(b => b.dichBan.length); if (c) ban.forEach((a, i) => { const d = c.dichBan[i]; a.viec = []; if (d) truot(a, d[0], d[1], dt) }) }
    }
    function truot(b, x, y, dt) { if (!(x > -1 && y > -1 && x < N + 1 && y < N + 1)) return; const dx = x - b.x, dy = y - b.y, d = Math.hypot(dx, dy); if (b.lam > 0) b.lam = Math.max(0, b.lam - dt); if (d > 7) { b.x = x; b.y = y } b.di = d > 0.06; if (!b.di) return; const q = Math.min(1, dt * 5.5); b.x += dx * q; b.y += dy * q; quay(b, dx, dy, d * q, dt); if (Math.abs(dx - dy) > 0.05) b.h = Math.sign(dx - dy) }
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
            const ds = phamVi(v, a); let cuoc = false, xong = 0; const xc = XEC[t.xe]
            if (ds.length && coXe(v, a)) t.xang = Math.max(0, t.xang - xc.xang)
            for (const [x, y, w] of ds) { if (!thucHien(x, y, w, v)) break; xong++; if (w === 'cuoc') cuoc = true }
            if (xong) { (KEU[ds[0][2]] || KEU.dat)(); hienSo() }
            if (xeBat && t.xang < 4) { xeBat = false; hienMay(); tin('Máy cày hết xăng, đợi một lát sẽ đầy lại') }
            if (!(cuoc && v.cc === 'gieo') && a.viec[0] === v) a.viec.shift()
            return
        }
        const v = a.viec[0]; if (!v) { a.di = false; return }
        if (v.cc !== 'di' && !phamVi(v, a).length) { a.viec.shift(); return }
        const b = v.cc === 'di' ? [v.x, v.y] : [v.x + 0.5, v.y + 0.5], d = dai([a.x, a.y], b), voi = v.cc === 'di' ? 0.03 : 0.75
        if (d <= voi) { a.di = false; if (v.cc === 'di') a.viec.shift(); else { const e = (b[0] - a.x) - (b[1] - a.y); if (Math.abs(e) > 0.05) a.h = Math.sign(e); a.lam = a.dai = coXe(v, a) ? 0.32 : a === toi ? 0.28 : 0.5; a.dang = phamVi(v, a)[0][2] } return }
        const g = changToi([a.x, a.y], b), dg = dai([a.x, a.y], g) || 1, q = Math.min(dg, (a !== toi ? 2.4 : xeBat ? XEC[t.xe].nhanh : 4.6) * dt)
        const dx = (g[0] - a.x) / dg * q, dy = (g[1] - a.y) / dg * q; a.x += dx; a.y += dy; a.di = true; quay(a, dx, dy, q, dt); if (Math.abs(dx - dy) > 0.002) a.h = Math.sign(dx - dy)
    }
    // Xoay dần theo hướng đi, bánh lăn theo quãng đường
    function quay(a, dx, dy, q, dt) {
        if (q > 1e-4) { const l = Math.atan2(dy, dx) - a.g; a.g += Math.atan2(Math.sin(l), Math.cos(l)) * Math.min(1, dt * 11) }
        a.lan += q * 58; if (a !== toi || !xeBat) return
        if ((vetXa += q) > 0.13) { vetXa = 0; vet.push([a.x, a.y, a.g, gio]); if (vet.length > 90) vet.shift() }
        if (!nhe && Math.random() < dt * 22) { const [x, y] = P(a.x - Math.cos(a.g) * 0.45, a.y - Math.sin(a.g) * 0.45); hu.bui(x, y, 1, mua() === 3 ? '#ffffff' : '#c9ab7c', 7) }
    }
    let vetXa = 0; const vet = []
    // Ô vừa có việc thì nảy lên một nhịp, cây sang giai đoạn mới cũng vậy
    const nayLuc = new Map(), giaiDoan = new Map(), nayO = i => nayLuc.set(+i, gio)
    const LA_MAU = [['#ffb3cf', '#ffd6e4', '#8fd060'], ['#5fae3c', '#8fd060', '#3f8f3a'], ['#e8792b', '#f3a93c', '#c9502a'], ['#ffffff', '#dfeef5', '#b9d3df']]
    const khoSp = {}
    function hinhSp(k) { if (!khoSp[k]) { const v = khoSp[k] = document.createElement('canvas'), c = v.getContext('2d'); v.width = v.height = 120; c.scale(3.6, 3.6); c.translate(16.7, 16.7); TRANH.sanPham(c, k) } return khoSp[k] }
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
        toi.viec = []; toi.lam = 0; theo = true; let a = x + y * 1.4, b = y * 1.4 - x; const d = Math.hypot(a, b) || 1, q = (xeBat ? XEC[t.xe].nhanh : 4.6) * dt; a *= q / d; b *= q / d; quay(toi, a, b, q, dt)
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
        if (trai && !trai.noi) return tin('Mất mạng, đang nối lại')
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
        if (!dangChoi || !$('bang').hidden || e.target.tagName === 'INPUT') return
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
        // Vết bánh xe mờ dần trên cỏ
        for (const [x, y, g, l] of vet) { const m2 = 1 - (gio - l) / 5; if (m2 <= 0) continue; c.globalAlpha = m2 * 0.3; for (const e of [-0.27, 0.27]) { const a = x - Math.sin(g) * e, b = y + Math.cos(g) * e, u = Math.cos(g) * 0.09, v = Math.sin(g) * 0.09, w = 0.07; TRANH.da(c, [P(a - u - v * w / 0.09, b - v + u * w / 0.09), P(a + u - v * w / 0.09, b + v + u * w / 0.09), P(a + u + v * w / 0.09, b + v - u * w / 0.09), P(a - u + v * w / 0.09, b - v - u * w / 0.09)], '#4a3a1e') } } c.globalAlpha = 1
        const ds = [], sau = [], den = [], gioThoi = nhe ? 0 : 1
        // Co giãn khi vừa bị chạm và nghiêng theo gió, gốc giữ nguyên tại chỗ
        const nhun = (i, px, py, gioLay, ve) => {
            const l = nayLuc.get(i), p = l === undefined ? 1 : (gio - l) / 0.55; if (p >= 1 && l !== undefined) nayLuc.delete(i)
            const k = p < 1 ? Math.sin(p * Math.PI * 2.6) * (1 - p) * 0.3 : 0, w = gioLay * gioThoi * (Math.sin(gio * 1.7 + px * 0.012 + py * 0.02) + Math.sin(gio * 3.1 + px * 0.03) * 0.4)
            if (!k && !w) return ve(); c.save(); c.translate(px, py); c.transform(1 - k * 0.6, 0, w, 1 + k, 0, 0); c.translate(-px, -py); ve(); c.restore()
        }
        const thay = (px, py, tren, duoi) => Math.abs(px - cam.x) < nr + 60 && py > cam.y - nc - duoi && py < cam.y + nc + tren
        for (let x = -5; x < N + 5; x++) for (let y = -5; y < N + 5; y++) {
            const [px, py] = P(x + 0.5, y + 0.5); if (!thay(px, py, 120, 30)) continue
            const r = ngauO(x, y)
            if (!moO(x, y)) {
                if (r > 0.42) continue
                const che = [1, 2, 3].some(j => moO(x - j, y - j) || moO(x - j + 1, y - j) || moO(x - j, y - j + 1)), l = che || r > 0.3 ? (r * 100 | 0) % 4 ? 2 : 3 : (r * 100 | 0) % 2
                ds.push([x + y + 1, () => { const qx = px + (r * 97 % 1 - 0.5) * 24; l === 3 ? TRANH.rung(c, l, m, qx, py) : nhun(-1, qx, py, l === 2 ? 0.02 : 0.012, () => TRANH.rung(c, l, m, qx, py)) }]); continue
            }
            if (laNha(x, y)) continue
            const i = y * N + x, q = t.o[i]
            if (!q) { if ((x + y) % 2) { c.save(); c.translate(px, py); TRANH.o(c, 0.5, mau[1]); c.restore() } if (r < 0.16) hoa(c, px + (r * 173 % 1 - 0.5) * 40, py, 2.6, m === 3 ? '#fff' : r < 0.06 ? '#ffe58a' : '#fff'); else if (r > 0.72) net(c, mau[2], 2, () => { const a = px + (r * 57 % 1 - 0.5) * 40; for (const g of [-4, 0, 4]) { c.moveTo(a, py); c.lineTo(a + g, py - 7) } }); continue }
            if (q.l === 'vat') {
                const d = DO[q.k]; if (d.phang) { TRANH.phang(c, q.k, px, py); continue }
                const ke = q.k === 'rao' ? [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const n = trongO(x + a, y + b) && t.o[(y + b) * N + x + a]; return n && n.k === 'rao' }) : null, xong = d.phut && chin(q)
                ds.push([x + y + 1, () => nhun(i, px, py, d.nhom === 'cay' ? 0.014 : q.k.startsWith('hoa') ? 0.05 : 0, () => TRANH.doVat(c, q.k, gio, px, py, i, xong, m, ke))]); if (xong) sau.push(() => TRANH.bongBong(c, q.k, gio, px, py - d.cao + 4)); if (q.k === 'den') den.push([px, py - 58, 150]); continue
            }
            TRANH.luongDat(c, q.w, px, py); if (q.l !== 'cay') { giaiDoan.delete(i); continue }
            const p = (nay() - q.s) / Math.max(1, q.e - q.s), g = p >= 1 ? 3 : p > 0.5 ? 2 : p > 0.12 ? 1 : 0
            if (giaiDoan.has(i) && giaiDoan.get(i) < g) { nayO(i); hu.lap(px, py, g === 3 ? 6 : 2, g === 3 ? '#fff3a8' : '#d9ffb0') } giaiDoan.set(i, g)
            ds.push([x + y + 1, () => nhun(i, px, py, g > 1 ? 0.06 : 0.02, () => TRANH.cayTrong(c, q.k, g, px, py))])
            if (g === 3) sau.push(() => sao(c, px, py - 44 - Math.abs(Math.sin(gio * 3 + i)) * 6, 8, VANG, Math.sin(gio * 2 + i) * 0.4)); else if (!q.w) sau.push(() => TRANH.giot(c, px, py - 26 + Math.sin(gio * 3 + i) * 2))
        }
        // Ô đang chờ làm
        c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.9)'
        for (const v of toi.viec) if (v.cc !== 'di') { const r = coXe(v, toi) ? 1.45 : 0.45, x = v.x + 0.5, y = v.y + 0.5; c.beginPath(); for (const [a, b] of [[-r, -r], [r, -r], [r, r], [-r, r]]) c.lineTo(...P(x + a, y + b)); c.closePath(); c.stroke() } else { const p = P(v.x, v.y); c.beginPath(); c.ellipse(p[0], p[1], 13, 6.5, 0, 0, TAU); c.stroke() }
        { const [x, y] = P(NHA.x, NHA.y); ds.push([NHA.x + NHA.y + 3, () => TRANH.nha(c, m, gio, x, y)]); den.push([x + 60, y + 80, 220]) }
        for (const a of [...ban, ...banBe.values(), toi]) { const [x, y] = P(a.x, a.y); ds.push([a.x + a.y + 0.01, () => { c.save(); c.translate(x, y); if (a === toi ? xeBat : a.xb) { const p = a.lam > 0 ? 1 - a.lam / a.dai : 0; XE.ve(c, a === toi ? t.xe : a.xe, a.loai, a.g, gio, { lan: a.lan, nay: a.lam > 0 ? Math.sin(p * Math.PI) * 15 : a.di ? Math.abs(Math.sin(gio * 17)) * 1.6 : Math.sin(gio * 34) * 0.35, vui: a.lam > 0, do: a === toi ? t : a.do }) } else TRANH.nguoi(c, a.loai, a.h, a.di, a.lam > 0 ? a.dang : '', a.lam > 0 ? 1 - a.lam / a.dai : 0, gio, a === toi ? t : a.do); c.restore() }]); if (a.ten) sau.push(() => { c.font = `700 14px ${CHU}`; const w = c.measureText(a.ten).width + 16, z = a.xb ? 92 : 74; hopTron(c, x - w / 2, y - z - 11, w, 21, 8, 'rgba(74,52,38,.86)'); c.fillStyle = '#fff'; c.fillText(a.ten, x, y - z) }) }
        if (xeBat) for (const [f, r] of [[74, 90], [122, 180]]) { const [x, y] = P(toi.x, toi.y), p = XE.diem(t.xe, toi.g, [f, 0, 10]); den.push([x + p[0], y + p[1], r]) }
        ds.sort((a, b) => a[0] - b[0]); for (const d of ds) d[1]()
        for (const f of sau) f()
        // Biển giá ở mảnh đất mua được
        const gia = `${so(giaDat())} xu`
        for (let k = 0; k < M * M; k++) if (manhKe(k)) { const [x, y] = P(k % M * L + L / 2, (k / M | 0) * L + L / 2); if (!thay(x, y, 80, 40)) continue; hopTron(c, x - 4, y - 26, 8, 34, 2, '#7a4a28'); hopTron(c, x - 54, y - 66, 108, 46, 8, '#8a5a30'); hopTron(c, x - 50, y - 62, 100, 38, 6, '#d9a566'); c.fillStyle = '#4a3426'; c.font = `700 14px ${CHU}`; c.fillText('Mua đất', x, y - 52); c.font = `700 16px ${CHU}`; c.fillText(gia, x, y - 34) }
        if (xeBat && !nhe && (khoiXa += dt) > (toi.di || toi.lam > 0 ? 0.09 : 0.3)) { khoiXa = 0; const [x, y] = P(toi.x, toi.y); for (const p of XE.ongXa(t.xe, toi.g)) hu.khoi(x + p[0], y + 1, 1 - p[1], t.xe === 'lua') }
        if (!nhe) veBuom(c, m)
        hu.ve(c, dt); hat.ve(c, dt)
        // Bóng mây trôi qua trại
        if (!nhe) { c.fillStyle = 'rgba(25,50,45,.09)'; for (let i = 0; i < 5; i++) { const w = N * R * 2 + 900, x = (i * 811 + gio * 15) % w - w / 2, y = (i * 433) % (N * C * 2); c.beginPath(); for (const [a, b, r] of [[0, 0, 150], [130, 26, 110], [-125, 20, 100]]) { c.moveTo(x + a + r, y + b); c.ellipse(x + a, y + b, r, r * 0.42, 0, 0, TAU) } c.fill() } }

        const toiTroi = doToi()
        // Hoàng hôn và bình minh ngả cam
        { const q = nay() % 300000 / 300000, h = Math.max(0, 1 - Math.abs(q - 0.64) / 0.07, 1 - Math.abs(q - 0.97) / 0.05); if (h > 0) { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = Math.min(1, h) * 0.34; c.fillStyle = '#ff8a3c'; c.globalCompositeOperation = 'soft-light'; c.fillRect(0, 0, rong, cao); c.globalAlpha *= 0.45; c.globalCompositeOperation = 'source-over'; c.fillRect(0, 0, rong, cao); c.globalAlpha = 1 } }
        if (toiTroi > 0) {
            c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = `rgba(28,24,88,${toiTroi * 0.36})`; c.fillRect(0, 0, rong, cao)
            c.setTransform(s, 0, 0, s, (rong / 2 - cam.x * zoom) * dpr, (cao / 2 - cam.y * zoom) * dpr); c.globalCompositeOperation = 'lighter'; c.globalAlpha = toiTroi * 0.75
            for (const [x, y, r] of den) c.drawImage(quang, x - r / 2, y - r / 2, r, r)
            c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'
        }
        c.setTransform(dpr, 0, 0, dpr, 0, 0)
        if (dangMua()) net(c, 'rgba(215,238,255,.65)', 1.6, () => { for (let i = 0; i < 80; i++) { const x = (i * 97.3 + gio * 90) % (rong + 40) - 20, y = (i * 61.7 + gio * (760 + i % 5 * 60)) % (cao + 40) - 20; c.moveTo(x, y); c.lineTo(x + 2.5, y + 15) } }), veVongMua(c)
        else if (m === 3) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); for (let i = 0; i < 50; i++) { const x = (i * 83.1 + Math.sin(gio + i) * 16 + rong) % rong, y = (i * 57.9 + gio * (34 + i % 4 * 12)) % (cao + 20) - 10, r = 1.6 + i % 3; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU) } c.fill() }
        if (!nhe) veTroi(c, m, toiTroi)
        // Tối bốn góc màn hình
        if (vien.width !== Math.ceil(rong / 4) || vien.height !== Math.ceil(cao / 4)) { const w = vien.width = Math.ceil(rong / 4), h = vien.height = Math.ceil(cao / 4), k = vien.getContext('2d'); k.scale(w / 2, h / 2); const g = k.createRadialGradient(1, 1, 0.75, 1, 1, 1.42); g.addColorStop(0, 'rgba(20,30,10,0)'); g.addColorStop(1, 'rgba(20,30,10,.42)'); k.fillStyle = g; k.fillRect(0, 0, 2, 2) }
        c.drawImage(vien, 0, 0, rong, cao)
        if (dangChoi) { const b = $('so-xu').getBoundingClientRect(), n = hu.veBay(c, dt, (x, y) => [(x - cam.x) * zoom + rong / 2, (y - cam.y) * zoom + cao / 2], [b.left + b.width / 2, b.top + b.height / 2], zoom); if (n && !nhe && $('so-xu').animate) $('so-xu').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)', color: '#d3266a' }, { transform: 'scale(1)' }], 220) }
    }
    const vien = document.createElement('canvas'); let khoiXa = 0
    function veVongMua(c) { if (nhe) return; for (let i = 0; i < 26; i++) { const q = (gio * 1.9 + i * 0.37) % 1, k = Math.floor(gio * 1.9 + i * 0.37), x = ngauO(k, i) * rong, y = ngauO(i, k + 7) * cao; c.beginPath(); c.ellipse(x, y, 2 + q * 11, 1 + q * 5.5, 0, 0, TAU); c.strokeStyle = `rgba(235,248,255,${0.6 * (1 - q)})`; c.lineWidth = 1.4; c.stroke() } }
    // Bướm ban ngày, đom đóm ban đêm, bay quanh chỗ đang đứng
    function veBuom(c, m) {
        const [x0, y0] = P(toi.x, toi.y), dem = doToi() > 0.6; if (m === 3 || dangMua()) return
        for (let i = 0; i < (dem ? 16 : 6); i++) {
            const x = x0 + Math.sin(gio * 0.31 + i * 2.1) * (120 + i * 22) + Math.sin(gio * 1.3 + i) * 18, y = y0 + Math.cos(gio * 0.27 + i * 1.7) * (90 + i * 16) - 26 + Math.sin(gio * 3 + i) * 7
            if (dem) { const s = 0.5 + Math.sin(gio * 2.6 + i * 1.9) * 0.5; tron(c, x, y, 7, `rgba(210,255,120,${0.22 * s})`); tron(c, x, y, 2, `rgba(240,255,170,${s})`); continue }
            const v = Math.abs(Math.sin(gio * 13 + i)) * 0.85 + 0.15, mau = ['#ff9a3d', '#ffffff', '#ffd23f', '#7fc8ff', '#ff8fc0', '#c79bff'][i]; for (const s of [-1, 1]) { bau(c, x + s * 3.6 * v, y - 1.6, 4 * v, 4.6, mau, s * 0.4); bau(c, x + s * 2.8 * v, y + 3, 2.8 * v, 3, mau, s * 0.2) } hopTron(c, x - 0.8, y - 4, 1.6, 9, 1, '#4a3426')
        }
    }
    // Cánh hoa mùa xuân, lá mùa thu, tia nắng và cầu vồng sau mưa
    function veTroi(c, m, toiTroi) {
        if (m === 0 || m === 2) for (let i = 0; i < 18; i++) { const x = (i * 137.7 + gio * (22 + i % 5 * 6) + Math.sin(gio + i) * 26) % (rong + 60) - 30, y = (i * 91.3 + gio * (28 + i % 4 * 9)) % (cao + 60) - 30, r = 4 + i % 3 * 1.4; c.save(); c.translate(x, y); c.rotate(gio * 0.9 + i); c.scale(1, 0.35 + Math.abs(Math.sin(gio * 1.6 + i)) * 0.65); c.beginPath(); c.moveTo(-r, 0); c.quadraticCurveTo(0, -r, r, 0); c.quadraticCurveTo(0, r, -r, 0); c.fillStyle = LA_MAU[m][i % (m ? 3 : 2)]; c.fill(); c.restore() }
        if (toiTroi > 0.2 || dangMua() || m === 3) return
        c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const x = rong * (i * 0.3 - 0.1) + Math.sin(gio * 0.13 + i) * 40, w = 46 + i % 2 * 50; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w * 2 + cao * 0.42, cao); c.lineTo(x + cao * 0.42, cao); c.closePath(); c.fillStyle = `rgba(255,244,190,${0.025 + Math.sin(gio * 0.5 + i * 1.7) * 0.012})`; c.fill() } c.globalCompositeOperation = 'source-over'
        if (Math.floor(nay() / 30000) % 9 === 5) { const q = nay() % 30000 / 30000, r = Math.min(rong * 0.62, 460); c.globalAlpha = Math.sin(q * Math.PI) * 0.3; ['#ff5a5a', '#ff9a3d', '#ffe14a', '#6fd86a', '#5ab8ff', '#a77bf0'].forEach((k, i) => { c.beginPath(); c.arc(rong / 2, cao * 0.12 + r, r - i * 8, Math.PI * 1.04, Math.PI * 1.96); c.strokeStyle = k; c.lineWidth = 8.5; c.stroke() }); c.globalAlpha = 1 }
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
        const the = h('div', 'the', ...[['cay', 'Cây quả'], ['vat', 'Con vật'], ['do', 'Trang trí'], ['xe', 'Xe']].map(([k, s]) => nut(s, k === theXay ? 'chon' : '', () => { theXay = k; moXay() })))
        if (theXay === 'xe') return moXe(the)
        moBang('Xây nông trại', the, h('div', 'luoi', ...Object.entries(DO).filter(([, d]) => d.nhom === theXay).map(([k, d]) => o(k, d, k === doChon && cc === 'xay', [h('small', '', `${so(d.gia)} xu`), d.phut && h('small', '', `${d.sp} ${d.ban} xu, ${thoiGian(d.phut)}`)], () => { doChon = t.doChon = k; canLuu = true; chonCu('xay'); dongBang(); tin(d.re ? 'Chạm hoặc vuốt để đặt' : `Chạm vào ô trống để đặt ${d.ten.toLowerCase()}`) }))))
    }
    // Nhà xe: chiếc đang dùng xoay vòng trên bệ, chạm thẻ để đổi hoặc mua
    function moXe(the) {
        const cv = h('canvas', 'be-xe'), c = cv.getContext('2d'); cv.width = 720; cv.height = 390
        const ve = () => { if (!cv.isConnected) return; const a = nhe ? 0.4 : gio * 0.8; c.setTransform(3, 0, 0, 3, 0, 0); c.clearRect(0, 0, 240, 130); c.translate(0, 21); bau(c, 120, 80, 66, 27, '#b98350'); bau(c, 120, 76, 66, 27, '#e0b27a'); bau(c, 120, 76, 56, 22, '#efcb98'); c.translate(120, 78); c.scale(0.92, 0.92); XE.ve(c, t.xe, t.nv, a, gio, { lan: gio * 20, vui: true, do: t }); requestAnimationFrame(ve) }
        moBang('Nhà xe', the, cv, h('div', 'luoi', ...Object.entries(XEC).map(([k, d]) => {
            const co = t.xes.includes(k), khoa = !co && d.cap > t.cap, b = h('button', `mon${khoa ? ' khoa' : ''}${k === t.xe ? ' chon' : ''}`, XE.icon(k), h('span', '', d.ten, h('small', '', khoa ? `Mở ở cấp ${d.cap}` : co ? k === t.xe ? 'Đang dùng' : 'Đã có, chạm để lái' : `${so(d.gia)} xu`), h('small', '', `Nhanh ${Math.round(d.nhanh / 6 * 100)}%, tốn ${String(d.xang).replace('.', ',')} xăng`)))
            b.onclick = () => {
                if (khoa) return tin(`${d.ten} mở ở cấp ${d.cap}`)
                if (!co) { if (t.xu < d.gia) return tin(`Còn thiếu ${so(d.gia - t.xu)} xu để mua ${d.ten}`); t.xu -= d.gia; t.xes.push(k); reo(); tin(`Đã mua ${d.ten}!`); const [x, y] = P(toi.x, toi.y); hu.mung(x, y) }
                t.xe = k; hienSo(); hienMay(); moXay()
            }
            return b
        })))
        requestAnimationFrame(ve)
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
        const g = giaDat(), b = nut(`Mua ${so(g)} xu`, 'nut-be chinh rong', () => { if (t.xu < g || datMo.has(k)) return; t.xu -= g; t.dat.push(k); datMo.add(k); themXp(20); reo(); hienSo(); dongBang(); const p = P(k % M * L + L / 2, (k / M | 0) * L + L / 2); hu.mung(...p); hu.la(...p, 40, LA_MAU[mua()], 40); for (let j = 0; j < 36; j++) if (j % 3 === 0) hu.bui(...P(k % M * L + j % 6 + 0.5, (k / M | 0) * L + (j / 6 | 0) + 0.5), 2, '#efe2c4', 14) }); b.disabled = t.xu < g
        moBang('Mở rộng đất', h('p', '', `Mảnh này có 36 ô, bạn đang có ${so(t.xu)} xu.${t.xu < g ? ` Còn thiếu ${so(g - t.xu)} xu.` : ''}`), b)
    }
    function moMenu() {
        let chac = false
        const xoa = nut('Chơi lại từ đầu', 'nut-be rong', () => { if (!chac) { chac = true; xoa.textContent = 'Xoá hết nông trại? Bấm lần nữa để chắc chắn'; return } xoaHet = true; try { localStorage.removeItem(KHOA) } catch {} location.reload() })
        const tieng = nut(`Tiếng: ${t.tieng ? 'bật' : 'tắt'}`, 'nut-be rong', () => { t.tieng = !t.tieng; if (loa) loa.gain.value = t.tieng ? 0.5 : 0; canLuu = true; tieng.textContent = `Tiếng: ${t.tieng ? 'bật' : 'tắt'}` })
        moBang('Menu', MANG.co && nut(MA ? 'Trại chung và lời mời' : 'Chơi cùng bạn bè', 'nut-be chinh rong', moChung), nut('Sửa nhân vật', 'nut-be rong', () => moNhanVat()),
            h('h3', '', 'Bạn phụ việc, tự tưới và hái'), ...CAU_HINH.giup.map((g) => {
                const co = t.giup.includes(g.thu), b = nut(co ? 'Đang làm' : g.cap > t.cap ? `Cấp ${g.cap}` : 'Thuê', `nut-be${!co && g.cap <= t.cap ? ' chinh' : ''}`, () => { if (t.xu < g.gia) return tin(`Còn thiếu ${so(g.gia - t.xu)} xu`); t.xu -= g.gia; t.giup.push(g.thu); ban.push(taoNguoi(g.thu, toi.x + 0.8, toi.y + 0.4)); reo(); hienSo(); moMenu() }); b.disabled = co || g.cap > t.cap
                return h('div', 'don', TRANH.icon(g.thu), h('div', '', h('b', '', THU[g.thu].ten), h('small', '', co ? 'Đang ở nông trại của bạn' : `${so(g.gia)} xu, trả một lần`)), b)
            }),
            h('h3', '', 'Cách chơi'), h('p', '', 'Chăm: chạm để đi, tưới, hái, vuốt ve thú. Vuốt qua nhiều ô để làm liền một mạch, kéo chỗ trống để xem quanh trại, hai ngón để phóng to. Máy cày làm một lần 9 ô, xăng tự đầy lại, đổi xe ở Xây rồi bấm Xe. Dọn đồ thì được trả nửa tiền.'), tieng, MA ? null : xoa)
    }

    /* Tạo nhân vật: chọn thú, mũ và màu quần yếm, xem trước ngay phía trên. xong: việc làm tiếp khi bấm nút cuối */
    function moNhanVat(xong) {
        const cv = h('canvas', 'be-xe'), c = cv.getContext('2d'); cv.width = 720; cv.height = 400
        const ve = () => { if (!cv.isConnected) return; c.setTransform(3, 0, 0, 3, 0, 0); c.clearRect(0, 0, 240, 134); bau(c, 120, 112, 58, 17, '#6fa53f'); bau(c, 120, 109, 58, 17, '#95d657'); c.translate(120, 110); c.scale(1.62, 1.62); TRANH.nguoi(c, t.nv, Math.sin(gio * 0.8) > 0 ? 1 : -1, false, gio % 6 < 1.2 ? 'vuot' : '', 0, gio, t); requestAnimationFrame(ve) }
        const chon = (nhom, k, dang, ten, ...con) => { const b = h('button', `mon${dang ? ' chon' : ''}`, ...con); b.setAttribute('aria-label', ten); b.setAttribute('aria-pressed', dang); b.onclick = () => { t[nhom] = k; toi.loai = t.nv; canLuu = true; nhom_(b) ; not(660, 0.08, 0, 'sine', 0.12) }; return b }
        const nhom_ = (b) => { for (const x of b.parentElement.children) { x.classList.toggle('chon', x === b); x.setAttribute('aria-pressed', x === b) } }
        const hinhMu = k => { const v = document.createElement('canvas'), d = v.getContext('2d'); v.width = v.height = 144; d.scale(3, 3); d.translate(24, 44); d.scale(0.46, 0.46); if (k === 'khong') net(d, '#a08f74', 6, () => { d.arc(0, -44, 22, 0, TAU); d.moveTo(-15, -59); d.lineTo(15, -29) }); else TRANH.MU[k][1](d, 1); return v }
        const mau = (m) => { const e = h('i', 'mau'); e.style.background = m; return e }
        const b = nut(xong ? 'Xong, vào nông trại' : 'Xong', 'nut-be chinh rong', () => { t.coNv = true; canLuu = true; dongBang(); luu(); if (xong) xong(); else { const [x, y] = P(toi.x, toi.y); hu.lap(x, y, 12) } })
        moBang(xong ? 'Tạo nhân vật' : 'Sửa nhân vật', cv, h('h3', '', 'Bạn là ai?'), h('div', 'luoi nho', ...Object.keys(THU).map(k => chon('nv', k, k === t.nv, THU[k].ten, TRANH.icon(k)))),
            h('h3', '', 'Mũ'), h('div', 'luoi nho', ...Object.entries(TRANH.MU).map(([k, [ten]]) => chon('mu', k, k === t.mu, ten, hinhMu(k)))),
            h('h3', '', 'Quần yếm'), h('div', 'luoi nho mau-yem', ...TRANH.AO.map((m, i) => chon('ao', i, i === t.ao, `Màu ${i + 1}`, mau(m)))), b)
        requestAnimationFrame(ve)
    }

    /* Tài khoản và trại chung */
    const vaoMa = (ma) => { luu(); MANG.kho.ghi('nt-phong', ma); location.replace(location.pathname + (MANG.THU ? '?mc=thu' : '')) }
    const oNhap = (nhan, thuoc) => { const i = Object.assign(h('input', 'o-nhap'), thuoc); return [h('label', 'nhan', nhan, i), i] }
    // Chạy một việc qua mạng: khoá nút, báo lỗi ngay dưới nút
    function viecMang(b, loi, dang, lam) { return async (e) => { if (e) e.preventDefault(); if (b.disabled) return; const cu = b.textContent; b.disabled = true; b.textContent = dang; loi.textContent = ''; try { await lam() } catch (x) { loi.textContent = x.message || 'Có lỗi, thử lại nhé' } finally { b.disabled = false; b.textContent = cu } } }
    const dongLoi = () => { const p = h('p', 'loi'); p.setAttribute('role', 'alert'); return p }
    let theTk = 'nhap'
    function moDangNhap() {
        const tao = theTk === 'tao', loi = dongLoi(), [n1, ten] = oNhap('Tên đăng nhập', { name: 'username', autocomplete: 'username', maxLength: 20, required: true, autocapitalize: 'off', spellcheck: false }), [n2, mk] = oNhap(tao ? 'Mật khẩu (ít nhất 6 ký tự)' : 'Mật khẩu', { name: 'password', type: 'password', autocomplete: tao ? 'new-password' : 'current-password', maxLength: 60, required: true })
        const hien = nut('Hiện mật khẩu', 'nut-chu', () => { const a = mk.type === 'password'; mk.type = a ? 'text' : 'password'; hien.textContent = a ? 'Ẩn mật khẩu' : 'Hiện mật khẩu' }), b = h('button', 'nut-be chinh rong', tao ? 'Tạo tài khoản' : 'Đăng nhập'); b.type = 'submit'
        const f = h('form', '', n1, n2, hien, b, loi, tao && h('p', 'nho-chu', 'Nhớ kỹ mật khẩu nhé: tài khoản không gắn email nên quên là không lấy lại được. Đừng dùng mật khẩu ngân hàng hay email.')); f.noValidate = true
        f.onsubmit = viecMang(b, loi, 'Đợi chút...', async () => { await (tao ? MANG.dangKy : MANG.dangNhap)(ten.value, mk.value); moChung() })
        moBang(tao ? 'Tạo tài khoản' : 'Đăng nhập', h('div', 'the', ...[['nhap', 'Đăng nhập'], ['tao', 'Tạo tài khoản']].map(([k, s]) => nut(s, k === theTk ? 'chon' : '', () => { theTk = k; moDangNhap() }))), f)
    }
    function moChung() {
        if (!MANG.tk) return moDangNhap()
        const loi = dongLoi(), [nMa, oMa] = oNhap('Mã trại của bạn bè', { maxLength: 6, autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, placeholder: 'Ví dụ K7M2QX', value: MANG.moi }), bVao = h('button', 'nut-be chinh rong', 'Vào trại này'); bVao.type = 'submit'
        const f = h('form', '', nMa, bVao); f.onsubmit = viecMang(bVao, loi, 'Đang vào...', async () => vaoMa(await MANG.vaoTrai(oMa.value)))
        const bTao = nut('Mở trại chung mới', 'nut-be rong', null); bTao.onclick = viecMang(bTao, loi, 'Đang mở...', async () => vaoMa(await MANG.taoTrai(MANG.goiTrai(t, tongXp()))))
        const ds = h('div', ''), ra = nut('Đăng xuất', 'nut-be rong', () => { MANG.thoat(); location.replace(location.pathname + (MANG.THU ? '?mc=thu' : '')) })
        const phan = []
        if (MA) {
            const link = `${location.origin}${location.pathname}?trai=${MA}${MANG.THU ? '&mc=thu' : ''}`, bMoi = nut('Gửi link mời', 'nut-be chinh rong', async () => { try { if (navigator.share) return await navigator.share({ title: CAU_HINH.ten, text: `Vào làm nông trại chung với mình, mã ${MA}`, url: link }); await navigator.clipboard.writeText(link); tin('Đã chép link mời, dán gửi cho bạn nhé') } catch (e) { if (e.name !== 'AbortError') tin(`Đọc mã ${MA} cho bạn nhập nhé`) } })
            phan.push(h('p', '', `Đang ở ${trai ? trai.ten : 'trại chung'}, tối đa ${MANG.TOI_DA} người. Mã trại:`), h('p', 'ma-trai', MA), bMoi, h('p', '', `Đang chơi: ${[MANG.tk.ten + ' (bạn)', ...[...banBe.values()].map(b => b.ten)].join(', ')}`), nut('Về trại một mình', 'nut-be rong', async () => { if (trai) await trai.gui(); vaoMa(null) }))
            moBang('Trại chung', ...phan, loi); return
        }
        moBang('Chơi cùng bạn bè', h('p', '', `Chào ${MANG.tk.ten}. Trại chung lưu trên mạng, ai cũng trồng được và thoát ra vào lại vẫn còn nguyên.`), ds, h('h3', '', 'Vào trại của bạn bè'), f, loi, h('h3', '', 'Rủ bạn về trại mình'), h('p', '', 'Trại chung mới bắt đầu bằng đúng những gì trại một mình của bạn đang có.'), bTao, ra)
        MANG.dsTrai().then(l => { if (!l.length) return; ds.append(h('h3', '', 'Trại của bạn'), ...l.map(q => { const b = nut('Vào', 'nut-be chinh', () => vaoMa(q.ma)); return h('div', 'don', h('div', '', h('b', '', q.ten), h('small', '', `Mã ${q.ma}, ${q.nguoi}/${MANG.TOI_DA} người`)), b) })) }).catch(e => { loi.textContent = e.message })
    }
    function hienPhong() { if (!trai) return; const s = trai.noi ? `Trại chung, ${banBe.size + 1} người` : 'Mất mạng, đang nối lại...'; if ($('phong').textContent !== s) $('phong').textContent = s; $('phong').classList.toggle('mat', !trai.noi) }
    $('phong').onclick = moChung

    /* Thanh dụng cụ */
    function chonCu(k) { cc = k; hienCu() }
    function hienCu() {
        $('cu').replaceChildren(...[['tay', 'Chăm', 'tay'], ['cuoc', 'Cuốc', 'cuoc'], ['gieo', 'Gieo', hatGiong], ['xay', 'Xây', cc === 'xay' ? doChon : 'xay'], ['don', 'Dọn', 'don']].map(([k, ten, hinh]) => { const b = h('button', '', TRANH.icon(hinh), ten); b.setAttribute('aria-pressed', cc === k); b.onclick = () => { if (k === 'gieo') moGieo(); else if (k === 'xay') moXay(); else chonCu(k) }; return b }))
    }
    let hinhMay = ''
    function hienMay() { if (hinhMay !== t.xe) { hinhMay = t.xe; $('may').lastElementChild.replaceChildren(XE.icon(t.xe, 58)) } $('may').setAttribute('aria-pressed', xeBat); $('may').firstElementChild.style.transform = `scaleY(${t.xang / 100})` }
    $('may').setAttribute('aria-label', 'Máy cày')
    $('may').onclick = () => { if (!xeBat && t.xang < 12) return tin('Máy cày đang đổ xăng, đợi một lát nhé'); xeBat = !xeBat; hienMay(); $('may').blur(); { const [x, y] = P(toi.x, toi.y); hu.bui(x, y, 12, '#efe2c4', 14); hu.vong(x, y, '#ffffff', 56) }; not(xeBat ? 110 : 80, 0.35, 0, 'sawtooth', 0.12); tin(xeBat ? 'Lên máy cày: mỗi lần làm 9 ô' : 'Xuống máy cày') }
    $('nut-don').onclick = moDon; $('nut-menu').onclick = moMenu

    /* Vào game */
    document.querySelectorAll('.ten').forEach((e) => { e.textContent = CAU_HINH.ten }); document.title = CAU_HINH.ten
    if (coCu) { const n = Object.values(t.o).filter(q => (q.l === 'cay' || (q.l === 'vat' && DO[q.k].phut)) && chin(q)).length; $('chao').textContent = n ? `Mừng bạn về! Có ${n} chỗ đang chờ thu hoạch.` : 'Mừng bạn về! Nông trại vẫn đang lớn từng chút.'; t.xang = Math.min(100, t.xang + Math.max(0, nay() - t.luc) / 2000) }
    $('bat-dau').onclick = () => { if (t.coNv) vaoGame(); else moNhanVat(vaoGame) }
    function vaoGame() { moTieng(); giuTrang(); $('mo-dau').hidden = true; for (const k of ['thanh', 'cu', 'may']) $(k).hidden = false; $('phong').hidden = !trai; $('bat-dau').blur(); dangChoi = true; hienCu(); hienMay(); hienSo(); reo() }

    // Máy yếu thì tự hạ độ nét để không giật
    let muc = 0, tb = 0.016, doTu = 0
    function doMay(d) { if (d > 0.2 || !dangChoi) return; tb += (d - tb) * 0.04; if ((doTu += d) > 3 && tb > 0.028 && muc < 2) { muc++; doTu = 0; tb = 0.02; coLai() } }
    /* Mở trại chung ngay khi vào trang */
    if (MANG.co) {
        const phu = $('choi-chung'), chinh = $('bat-dau'); phu.hidden = false; phu.onclick = MA ? () => vaoMa(null) : moChung; if (MA) phu.textContent = 'Chơi một mình'
        if (MANG.moi && MANG.moi !== MA) { $('chao').textContent = `Bạn được mời vào trại chung ${MANG.moi}.`; phu.hidden = true; const cu = chinh.onclick; chinh.textContent = 'Vào trại của bạn bè'; const loi = dongLoi(); chinh.after(loi); chinh.onclick = () => MANG.tk ? viecMang(chinh, loi, 'Đang vào...', async () => vaoMa(await MANG.vaoTrai(MANG.moi)))() : moDangNhap(); if (!MA) { phu.hidden = false; phu.textContent = 'Chơi một mình'; phu.onclick = () => { chinh.onclick = cu; cu() } } }
        else if (MA) {
            chinh.disabled = true; chinh.textContent = 'Đang mở trại...'; $('chao').textContent = `Chào ${MANG.tk.ten}, trại chung ${MA} vẫn còn nguyên.`
            const hen = setTimeout(() => { $('chao').textContent = 'Mạng đang chậm, vẫn đang thử mở trại chung...' }, 12000)
            MANG.chinhGio().catch(() => {}).then(() => { trai = MANG.moTrai(MA, t, {
                tong: tongXp, datTong, o: nguoiLam, mang: hienPhong,
                lon() { datMo = new Set(t.dat); if (!XEC[t.xe] || !t.xes.includes(t.xe)) t.xe = 'codien'; while (ban.length < t.giup.length) ban.push(taoNguoi(t.giup[ban.length], 13.5 + ban.length * 1.6, 16.8)); if (dangChoi) hienSo() },
                san() { clearTimeout(hen); if (dangChoi || !chinh.disabled) return; chinh.disabled = false; chinh.textContent = 'Vào trại chung'; $('chao').textContent = `Chào ${MANG.tk.ten}, ${trai ? trai.ten : 'trại chung'} vẫn còn nguyên.` },
                truot() { toi.viec = []; tin('Bạn khác vừa làm chỗ đó trước rồi') },
                mat() { MANG.kho.ghi('nt-phong', null); $('chao').textContent = 'Không mở được trại chung này. Có thể bạn đã đăng xuất hoặc trại không còn.'; if (dangChoi) tin('Trại chung đã đóng, tải lại trang nhé', 8); chinh.disabled = false; chinh.textContent = 'Chơi một mình'; chinh.onclick = () => vaoMa(null) },
            }) })
        }
    }

    function coLai() { rong = innerWidth; cao = innerHeight; dpr = Math.min(devicePixelRatio || 1, [2, 1.5, 1.15][muc]); san.width = rong * dpr; san.height = cao * dpr; TRANH.datTi(dpr * 1.25) }
    addEventListener('resize', coLai); coLai()
    zoom = kep(Math.min(rong, cao) / 430, 0.8, 1.2); [cam.x, cam.y] = P(toi.x, toi.y); cam.y += cao * 0.16 / zoom

    let truoc = performance.now(), nhip = 0, nhipVt = 0
    function vong(luc) {
        const dt = kep((luc - truoc) / 1000, 0, 0.05); doMay((luc - truoc) / 1000); truoc = luc; gio += dt
        if (dangChoi) {
            if (!phimDi(dt)) buoc(toi, dt)
            const laChu = !trai || trai.chuNha(); if (laChu) for (const a of ban) { timViec(a, dt); buoc(a, dt) }
            if (trai) { capNhatBan(dt); if ((nhipVt += dt) > 0.35) { nhipVt = 0; const l = v => Math.round(v * 100) / 100, p = { x: l(toi.x), y: l(toi.y), nv: t.nv, mu: t.mu, ao: t.ao, xe: t.xe, xb: xeBat }; if (laChu && ban.length && banBe.size) p.ban = ban.map(b => [l(b.x), l(b.y)]); trai.o_dau(p) } }
            t.xang = Math.min(100, t.xang + dt * 0.5)
            if ((nhip += dt) > 0.5) {
                nhip = 0; hienMay(); hienPhong(); const s = dangMua() ? 'Mưa' : TEN_MUA[mua()]; if ($('so-mua').textContent !== s) $('so-mua').textContent = s
                // Trời mưa thì cây khát được tưới dần
                if (dangMua() && laChu) { const kho = Object.values(t.o).filter(q => q.l === 'cay' && !q.w && !chin(q)); for (let i = 0; i < 3 && kho.length; i++) tuoiCay(kho.splice(NGAU(kho.length), 1)[0]); canLuu = true }
            }
            if (theo) { const [x, y] = P(toi.x, toi.y), k = Math.min(1, dt * 5); cam.x += (x - cam.x) * k; cam.y += (y + 10 - cam.y) * k; giuCam() }
        }
        khung(dt); requestAnimationFrame(vong)
    }
    requestAnimationFrame(vong)
    return { get t() { return t }, toi, viecGi, cham, banBe, get trai() { return trai } }
})()
