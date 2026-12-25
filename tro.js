// Các trò nhỏ ở điểm dừng (3 trò thú cưng nằm trong thu.js). Mỗi trò: ten, cach (hướng dẫn), chay(api) trả về trạng thái để kiểm thử.
// api: thang(), thua(chữ), tien(chữ tiến độ), keu(...) phát tiếng, anh là ảnh của điểm đó
const NGAU = n => Math.floor(Math.random() * n)
const NEN_O = '#dfe6fa', CHU_DAM = '#2f3f78'

// Tạo khung vẽ w x h, tự co theo màn hình. x gồm: ve(c, dt), xuong(x, y), keo(x, y), tha(x, y), phim(mã)
let sanDangMo = null
function moSan(w, h, x) {
    dongSan()
    const cv = document.createElement('canvas'), c = cv.getContext('2d')
    cv.width = w * 2; cv.height = h * 2; cv.style.width = `min(100%, max(220px, calc((100dvh - 215px) * ${w / h})))`
    document.getElementById('san-tro').replaceChildren(cv)
    const vt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height] }
    let giu = false, chay = true, truoc = performance.now()
    cv.addEventListener('pointerdown', (e) => { giu = true; try { cv.setPointerCapture(e.pointerId) } catch {} x.xuong && x.xuong(...vt(e), e.pointerType) })
    cv.addEventListener('pointermove', (e) => { if (giu || x.luonKeo) x.keo && x.keo(...vt(e)) })
    for (const s of ['pointerup', 'pointercancel']) cv.addEventListener(s, (e) => { if (giu) { giu = false; x.tha && x.tha(...vt(e)) } })
    const phim = (e) => { if (x.phim && x.phim(e.code, true)) e.preventDefault() }, thaPhim = e => x.phim && x.phim(e.code, false)
    addEventListener('keydown', phim); addEventListener('keyup', thaPhim)
    const vong = (nay) => { if (!chay) return; const dt = Math.min(0.04, (nay - truoc) / 1000); truoc = nay; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; x.ve(c, Math.max(0, dt)); requestAnimationFrame(vong) }
    requestAnimationFrame(vong)
    sanDangMo = () => { chay = false; removeEventListener('keydown', phim); removeEventListener('keyup', thaPhim) }
}
function dongSan() { if (sanDangMo) sanDangMo(); sanDangMo = null }
// Vuốt hoặc phím mũi tên thành một hướng [dx, dy]
function vuot(khiVuot, lienTuc) {
    let g = null
    const P = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }
    return {
        xuong: (x, y) => { g = [x, y] }, tha: () => { g = null },
        keo: (x, y) => { if (!g) return; const a = x - g[0], b = y - g[1]; if (Math.hypot(a, b) < 26) return; g = lienTuc ? [x, y] : null; khiVuot(Math.abs(a) > Math.abs(b) ? [Math.sign(a), 0] : [0, Math.sign(b)]) },
        phim: (m, xuong) => { if (!P[m]) return false; if (xuong) khiVuot(P[m]); return true },
    }
}
function oMau(c, x, y, k, mau) { hopTron(c, x + 1.5, y + 1.5, k - 3, k - 3, 7, mau); hopTron(c, x + 5, y + 4, k - 10, k * 0.2, 4, 'rgba(255,255,255,.35)') }

const TRO = {
    khoi: {
        ten: 'Xếp khối', cach: 'Kéo khối vào bảng. Lấp đầy một hàng hoặc một cột thì hàng đó nổ.',
        chay(api) {
            const N = 8, K = 46, L = 16, DICH = 5
            const HINH = ['1', '11', '1/1', '111', '1/1/1', '1111', '1/1/1/1', '11/11', '10/11', '01/11', '11/10', '11/01', '111/010', '010/111', '100/111', '111/001', '110/011', '111/111', '11/11/11'].map(s => s.split('/').flatMap((d, y) => [...d].flatMap((o, x) => +o ? [[x, y]] : [])))
            const o = Array.from({ length: N }, () => Array(N).fill(null)), t = { o, khay: [], hang: 0 }
            let no = [], keo = null
            // Cho sẵn vài hàng gần đầy để nổ được sớm
            for (const y of [6, 7]) { const trong = NGAU(6); for (let x = 0; x < N; x++) if (x < trong || x > trong + 2) o[y][x] = MAU[NGAU(6)] }
            const vua = t.vua = (h, x, y) => h.every(([a, b]) => o[y + b] && o[y + b][x + a] === null)
            const coCho = h => o.some((_, y) => o.some((_, x) => vua(h, x, y)))
            const phat = () => { t.khay = [0, 1, 2].map(() => { const ds = HINH.filter(coCho); return { h: ds.length ? ds[NGAU(ds.length)] : HINH[0], mau: MAU[NGAU(6)] } }) }
            const co = h => [Math.max(...h.map(p => p[0])) + 1, Math.max(...h.map(p => p[1])) + 1]
            const oDat = () => { const [w, h] = co(keo.k.h); return [Math.round((keo.x - w * K / 2 - L) / K), Math.round((keo.y - keo.nang - h * K / 2 - L) / K)] }
            phat(); api.tien(`Hàng: 0/${DICH}`)
            moSan(400, 540, {
                xuong(x, y, loai) { const i = kep(Math.floor(x / 133.4), 0, 2); if (y > 395 && t.khay[i]) keo = { i, k: t.khay[i], x, y, nang: loai === 'mouse' ? 0 : 75 } },
                keo(x, y) { if (keo) { keo.x = x; keo.y = y } },
                tha() {
                    if (!keo) return
                    const [x, y] = oDat(), { k, i } = keo; keo = null
                    if (!vua(k.h, x, y)) return
                    k.h.forEach(([a, b]) => { o[y + b][x + a] = k.mau }); t.khay[i] = null; api.keu(220, 0.1, 0, 'triangle', 0.4)
                    const hang = o.map((_, j) => j).filter(j => o[j].every(Boolean)), cot = o.map((_, j) => j).filter(j => o.every(d => d[j]))
                    const xoa = new Set([...hang.flatMap(j => o.map((_, q) => `${q},${j}`)), ...cot.flatMap(j => o.map((_, q) => `${j},${q}`))])
                    for (const s of xoa) { const [a, b] = s.split(',').map(Number); no.push({ x: a, y: b, m: o[b][a], s: 1 }); o[b][a] = null }
                    if (hang.length + cot.length) { t.hang += hang.length + cot.length; api.tien(`Hàng: ${Math.min(t.hang, DICH)}/${DICH}`); [0, 1, 2].forEach(q => api.keu(520 + q * 130, 0.15, q * 0.06, 'square', 0.08)) }
                    if (t.hang >= DICH) return api.thang()
                    if (t.khay.every(q => !q)) phat()
                    if (!t.khay.some(q => q && coCho(q.h))) api.thua('Hết chỗ đặt rồi')
                },
                ve(c, dt) {
                    hopTron(c, L - 6, L - 6, N * K + 12, N * K + 12, 12, '#c6d1f3')
                    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) o[y][x] ? oMau(c, L + x * K, L + y * K, K, o[y][x]) : hopTron(c, L + x * K + 1.5, L + y * K + 1.5, K - 3, K - 3, 7, '#eef2fd')
                    for (const q of no) { q.s -= dt * 3.5; if (q.s > 0) { const k = K * q.s; oMau(c, L + q.x * K + (K - k) / 2, L + q.y * K + (K - k) / 2, k, q.m) } } no = no.filter(q => q.s > 0)
                    t.khay.forEach((k, i) => { if (!k || (keo && keo.i === i)) return; const [w, h] = co(k.h), q = Math.min(28, 112 / w, 112 / h), x0 = 66.7 + i * 133.3 - w * q / 2, y0 = 468 - h * q / 2; k.h.forEach(([a, b]) => oMau(c, x0 + a * q, y0 + b * q, q, k.mau)) })
                    if (keo) {
                        const [x, y] = oDat(), [w, h] = co(keo.k.h)
                        if (vua(keo.k.h, x, y)) { c.globalAlpha = 0.4; keo.k.h.forEach(([a, b]) => oMau(c, L + (x + a) * K, L + (y + b) * K, K, keo.k.mau)); c.globalAlpha = 1 }
                        keo.k.h.forEach(([a, b]) => oMau(c, keo.x - w * K / 2 + a * K, keo.y - keo.nang - h * K / 2 + b * K, K, keo.k.mau))
                    }
                },
            })
            return t
        },
    },

    ran: {
        ten: 'Rắn săn sao', cach: 'Vuốt hoặc dùng phím mũi tên để rẽ. Đừng cắn vào đuôi mình.',
        chay(api) {
            const N = 12, K = 33, DICH = 8, t = { ran: [[5, 7], [4, 7], [3, 7]], huong: [1, 0], sao: [8, 4], an: 0, chet: false, chay: false, hang: [] }
            let dem = 0
            api.tien(`Sao: 0/${DICH}`)
            const re = t.re = (h) => { const c = t.hang.at(-1) || t.huong; if (!t.chay) { t.chay = true; if (h[0] === -1) return } if (h[0] !== -c[0] || h[1] !== -c[1]) { if (t.hang.length < 2) t.hang.push(h) } }
            moSan(396, 396, {
                ...vuot(re, true),
                ve(c, dt) {
                    if (t.chay && !t.chet && (dem += dt) > 0.17) {
                        dem = 0; if (t.hang.length) t.huong = t.hang.shift()
                        const d = [(t.ran[0][0] + t.huong[0] + N) % N, (t.ran[0][1] + t.huong[1] + N) % N], an = d[0] === t.sao[0] && d[1] === t.sao[1]
                        if (!an) t.ran.pop()
                        if (t.ran.some(q => q[0] === d[0] && q[1] === d[1])) { t.chet = true; api.thua('Cắn phải đuôi rồi') } else {
                            t.ran.unshift(d)
                            if (an) { t.an++; api.tien(`Sao: ${t.an}/${DICH}`); api.keu(660 + t.an * 50, 0.15, 0, 'square', 0.08); do t.sao = [NGAU(N), NGAU(N)]; while (t.ran.some(q => q[0] === t.sao[0] && q[1] === t.sao[1])); if (t.an >= DICH) { t.chet = true; api.thang() } }
                        }
                    }
                    for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) { c.fillStyle = (x + y) % 2 ? '#d3f3e1' : '#c3ebd5'; c.fillRect(x * K, y * K, K, K) }
                    sao(c, t.sao[0] * K + K / 2, t.sao[1] * K + K / 2 + 1, 15, '#f0a400', 0.1); sao(c, t.sao[0] * K + K / 2, t.sao[1] * K + K / 2, 12, VANG, 0.1)
                    t.ran.forEach(([x, y], i) => hopTron(c, x * K + 2, y * K + 2, K - 4, K - 4, 9, i ? (i % 2 ? '#ff7dac' : HONG) : '#d3266a'))
                    const [x, y] = t.ran[0], [a, b] = t.huong; for (const s of [-1, 1]) { const mx = x * K + K / 2 + a * 6 - b * s * 7, my = y * K + K / 2 + b * 6 + a * s * 7; tron(c, mx, my, 4.5, '#fff'); tron(c, mx + a * 1.5, my + b * 1.5, 2.3, CHU_DAM) }
                    if (!t.chay) { c.fillStyle = CHU_DAM; c.font = `700 20px ${CHU}`; c.fillText('Vuốt hoặc bấm phím để bắt đầu', 198, 330) }
                },
            })
            return t
        },
    },

    kim: {
        ten: 'Kim cương', cach: 'Kéo một viên sang ô bên cạnh để xếp 3 viên giống nhau thẳng hàng.',
        chay(api) {
            const N = 7, K = 56, L = 4, DICH = 40, t = { o: [], luot: 18, an: 0, ban: true }
            const o = t.o = Array.from({ length: N }, () => Array(N)), moi = (m, dy = 0) => ({ m, dx: 0, dy, s: 1 })
            let chon = null, tra = null, pha = 'cho', dem = 0
            const xepDay = () => { do for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let m; do m = NGAU(5); while ((x > 1 && o[y][x - 1].m === m && o[y][x - 2].m === m) || (y > 1 && o[y - 1][x].m === m && o[y - 2][x].m === m)); o[y][x] = moi(m, -40 - y * 6) } while (!t.goiY()) }
            const tim = () => { const s = new Set(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (const [a, b] of [[1, 0], [0, 1]]) { const m = o[y][x].m, q = [[x, y]]; let i = 1; while (o[y + b * i] && o[y + b * i][x + a * i] && o[y + b * i][x + a * i].m === m) { q.push([x + a * i, y + b * i]); i++ } if (q.length > 2) q.forEach(([p, r]) => s.add(r * N + p)) } return [...s].map(i => [i % N, i / N | 0]) }
            const doi = (x, y, a, b) => { [o[y][x], o[b][a]] = [o[b][a], o[y][x]] }
            t.goiY = () => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (const [a, b] of [[1, 0], [0, 1]]) if (x + a < N && y + b < N) { doi(x, y, x + a, y + b); const co = tim().length; doi(x, y, x + a, y + b); if (co) return [x, y, x + a, y + b] } return null }
            const truot = (x, y, a, b) => { doi(x, y, a, b); o[y][x].dx = (a - x) * K; o[y][x].dy = (b - y) * K; o[b][a].dx = (x - a) * K; o[b][a].dy = (y - b) * K }
            const thuDoi = (x, y, a, b) => { if (!o[b] || !o[b][a]) return; truot(x, y, a, b); tra = tim().length ? null : [x, y, a, b]; if (!tra) { t.luot--; bao() } pha = 'truot'; t.ban = true; api.keu(360, 0.08) }
            const bao = () => api.tien(`Viên: ${Math.min(t.an, DICH)}/${DICH}. Còn ${t.luot} lượt`)
            const hinh = (c, m, x, y, r) => { if (m === 0) { tron(c, x, y, r * 0.86, HONG) } else if (m === 1) { sao(c, x, y + 1, r * 1.12, '#ffc21a') } else if (m === 2) hopTron(c, x - r * 0.76, y - r * 0.76, r * 1.52, r * 1.52, 6, XANH); else { const n = m === 3 ? 4 : 3, g = m === 3 ? 0 : 0; c.beginPath(); for (let i = 0; i < n; i++) { const a = g - Math.PI / 2 + i * TAU / n; c.lineTo(x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 1.05 + (m === 4 ? r * 0.2 : 0)) } c.closePath(); c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = c.fillStyle = m === 3 ? '#1fb5ae' : '#7ac23c'; c.fill(); c.stroke() } if (m !== 1) bau(c, x - r * 0.22, y - r * 0.26, r * 0.24, r * 0.13, 'rgba(255,255,255,.6)', -0.6) }
            xepDay(); pha = 'truot'; bao()
            moSan(400, 400, {
                xuong(px, py) { if (t.ban) return; const x = Math.floor((px - L) / K), y = Math.floor((py - L) / K); if (!o[y] || !o[y][x]) return; if (chon && Math.abs(chon[0] - x) + Math.abs(chon[1] - y) === 1) { const q = chon; chon = null; thuDoi(...q, x, y) } else chon = [x, y, px, py] },
                keo(px, py) { if (t.ban || !chon) return; const a = px - chon[2], b = py - chon[3]; if (Math.hypot(a, b) < 24) return; const [x, y] = chon; chon = null; Math.abs(a) > Math.abs(b) ? thuDoi(x, y, x + Math.sign(a), y) : thuDoi(x, y, x, y + Math.sign(b)) },
                ve(c, dt) {
                    let dong = false
                    for (const h of o) for (const q of h) for (const k of ['dx', 'dy']) if (q[k]) { const b = 420 * dt; q[k] = Math.abs(q[k]) <= b ? 0 : q[k] - Math.sign(q[k]) * b; dong = true }
                    if (pha === 'truot' && !dong) {
                        if (tra) { const q = tra; tra = null; truot(...q) } else {
                            const an = tim()
                            if (an.length) { an.forEach(([x, y]) => { o[y][x].no = true }); t.an += an.length; bao(); pha = 'no'; dem = 0.2; api.keu(560 + Math.min(an.length, 8) * 50, 0.18) } else if (t.an >= DICH) { pha = 'het'; api.thang() } else if (t.luot <= 0) { pha = 'het'; api.thua('Hết lượt rồi') } else if (!t.goiY()) xepDay(); else { pha = 'cho'; t.ban = false }
                        }
                    } else if (pha === 'no' && (dem -= dt) <= 0) {
                        for (let x = 0; x < N; x++) { const con = []; for (let y = N - 1; y >= 0; y--) if (!o[y][x].no) con.push([o[y][x], y]); const thieu = N - con.length; for (let y = N - 1, i = 0; y >= 0; y--, i++) { if (i < con.length) { o[y][x] = con[i][0]; o[y][x].dy = (con[i][1] - y) * K } else o[y][x] = moi(NGAU(5), -thieu * K) } }
                        pha = 'truot'
                    }
                    hopTron(c, 0, 0, 400, 400, 12, '#c6d1f3'); c.save(); c.beginPath(); c.roundRect(0, 0, 400, 400, 12); c.clip()
                    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) hopTron(c, L + x * K + 2, L + y * K + 2, K - 4, K - 4, 8, chon && chon[0] === x && chon[1] === y ? '#fff' : '#e8edfc')
                    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = o[y][x], r = 20 * (q.no ? Math.max(0, dem / 0.2) : 1); if (r > 0.5) hinh(c, q.m, L + x * K + K / 2 + q.dx, L + y * K + K / 2 + q.dy, r) }
                    c.restore()
                },
            })
            return t
        },
    },

    gach: {
        ten: 'Phá gạch', cach: 'Kéo thanh hồng để đỡ bóng. Có 3 mạng.',
        chay(api) {
            const DICH = 20, gach = [], t = { gach, thanh: 200, bong: { x: 200, y: 420, vx: 0, vy: 0 }, mang: 3, vo: 0, bay: false, het: false }, phim = {}
            for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) gach.push({ x: 8 + x * 65, y: 40 + y * 30, m: MAU[(x + y) % 6], con: true })
            const bao = () => api.tien(`Gạch: ${t.vo}/${DICH}. Mạng: ${t.mang}`)
            const phong = () => { if (t.bay || t.het) return; t.bay = true; t.bong.vx = (Math.random() < 0.5 ? -1 : 1) * 150; t.bong.vy = -330 }
            bao()
            moSan(400, 470, {
                luonKeo: true, xuong(x) { t.thanh = kep(x, 50, 350); phong() }, keo(x) { t.thanh = kep(x, 50, 350) },
                phim(m, xuong) { if (!['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD', 'Space'].includes(m)) return false; phim[m] = xuong; if (xuong) phong(); return true },
                ve(c, dt) {
                    const b = t.bong
                    if (phim.ArrowLeft || phim.KeyA) t.thanh = kep(t.thanh - 430 * dt, 50, 350)
                    if (phim.ArrowRight || phim.KeyD) t.thanh = kep(t.thanh + 430 * dt, 50, 350)
                    if (!t.bay) { b.x = t.thanh; b.y = 424 } else if (!t.het) for (let i = 0; i < 2; i++) {
                        b.x += b.vx * dt / 2; b.y += b.vy * dt / 2
                        if (b.x < 9 || b.x > 391) { b.vx = Math.abs(b.vx) * (b.x < 9 ? 1 : -1); b.x = kep(b.x, 9, 391) }
                        if (b.y < 9) { b.vy = Math.abs(b.vy); b.y = 9 }
                        if (b.vy > 0 && b.y > 425 && b.y < 445 && Math.abs(b.x - t.thanh) < 57) { const g = (b.x - t.thanh) / 57 * 1.05, v = Math.min(470, Math.hypot(b.vx, b.vy) * 1.02); b.vx = Math.sin(g) * v; b.vy = -Math.cos(g) * v; b.y = 425; api.keu(300, 0.08) }
                        const g = gach.find(q => q.con && b.x > q.x - 9 && b.x < q.x + 68 && b.y > q.y - 9 && b.y < q.y + 33)
                        if (g) { g.con = false; const ngang = Math.min(b.x - g.x + 9, g.x + 68 - b.x), doc = Math.min(b.y - g.y + 9, g.y + 33 - b.y); if (ngang < doc) b.vx = Math.abs(b.vx) * (b.x < g.x + 30 ? -1 : 1); else b.vy = Math.abs(b.vy) * (b.y < g.y + 12 ? -1 : 1); t.vo++; bao(); api.keu(500 + t.vo * 18, 0.1, 0, 'square', 0.08); if (t.vo >= DICH) { t.het = true; api.thang(); break } }
                        if (b.y > 485) { t.bay = false; t.mang--; bao(); api.keu(140, 0.3); if (t.mang <= 0) { t.het = true; api.thua('Hết mạng rồi') } break }
                    }
                    hopTron(c, 0, 0, 400, 470, 12, '#e3e9fc'); for (const q of gach) if (q.con) { hopTron(c, q.x, q.y, 59, 24, 5, q.m); hopTron(c, q.x + 4, q.y + 3, 51, 5, 3, 'rgba(255,255,255,.35)') }
                    hopTron(c, t.thanh - 48, 434, 96, 15, 7, '#d3266a'); tron(c, b.x, b.y, 9, CHU_DAM); tron(c, b.x - 3, b.y - 3, 2.6, '#fff')
                    if (!t.bay && !t.het) { c.fillStyle = CHU_DAM; c.font = `700 20px ${CHU}`; c.fillText('Chạm để phóng bóng', 200, 300) }
                },
            })
            return t
        },
    },

    tranh: {
        ten: 'Ghép tranh', cach: 'Chạm vào mảnh cạnh ô trống để đẩy. Xếp số từ 1 đến 8 là hiện ảnh.',
        chay(api) {
            const N = 3, K = 132, o = [...Array(9).keys()], t = { o, buoc: 0, xong: false }, vt = o.map(i => ({ x: i % N, y: i / N | 0 }))
            const ke = i => { const x = i % N, y = i / N | 0; return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N).map(([a, b]) => b * N + a) }
            const dung = () => o.every((m, i) => m === i)
            let cu = -1; do for (let q = 0; q < 24; q++) { const tr = o.indexOf(8), ds = ke(tr).filter(i => i !== cu), i = ds[NGAU(ds.length)];[o[tr], o[i]] = [o[i], o[tr]]; cu = tr } while (dung())
            const day = t.day = (i) => { const tr = o.indexOf(8); if (t.xong || !ke(tr).includes(i)) return;[o[tr], o[i]] = [o[i], o[tr]]; t.buoc++; api.tien(`Bước: ${t.buoc}`); api.keu(330, 0.08); if (dung()) { t.xong = true; api.thang() } }
            const v = vuot(([a, b]) => { const tr = o.indexOf(8), x = tr % N - a, y = (tr / N | 0) - b; if (x >= 0 && y >= 0 && x < N && y < N) day(y * N + x) })
            api.tien('Bước: 0')
            moSan(400, 400, {
                phim: v.phim, xuong(x, y) { const a = Math.floor((x - 2) / K), b = Math.floor((y - 2) / K); if (a >= 0 && b >= 0 && a < N && b < N) day(b * N + a) },
                ve(c, dt) {
                    hopTron(c, 0, 0, 400, 400, 10, '#c6d1f3')
                    const im = api.anh, m = Math.min(im.naturalWidth, im.naturalHeight), sx = (im.naturalWidth - m) / 2, sy = (im.naturalHeight - m) / 2
                    o.forEach((mm, i) => {
                        const p = vt[mm], k = Math.min(1, dt * 16); p.x += (i % N - p.x) * k; p.y += ((i / N | 0) - p.y) * k
                        if (mm === 8 && !t.xong) return
                        const x = 2 + p.x * K, y = 2 + p.y * K, kh = t.xong ? 0 : 2
                        if (m) c.drawImage(im, sx + (mm % N) * m / N, sy + (mm / N | 0) * m / N, m / N, m / N, x + kh, y + kh, K - kh * 2, K - kh * 2); else hopTron(c, x + 2, y + 2, K - 4, K - 4, 4, MAU[mm % 6])
                        if (!t.xong) { tron(c, x + 20, y + 20, 14, '#fff'); c.fillStyle = CHU_DAM; c.font = `700 17px ${CHU}`; c.fillText(mm + 1, x + 20, y + 21) }
                    })
                },
            })
            return t
        },
    },

    so: {
        ten: '2048', cach: 'Vuốt để dồn ô. Hai số giống nhau gộp lại thành số gấp đôi.',
        chay(api) {
            const N = 4, K = 98, DICH = 128, t = { o: Array.from({ length: N }, () => Array(N).fill(null)), het: false }, o = t.o
            const M = { 2: '#e8edfc', 4: '#cfe0ff', 8: '#8fdcd8', 16: '#48c9c3', 32: '#ffd23f', 64: '#ff8a3d', 128: '#ff4f8f' }
            let tan = []
            const them = () => { const tr = []; o.forEach((h, y) => h.forEach((q, x) => { if (!q) tr.push([x, y]) })); if (!tr.length) return; const [x, y] = tr[NGAU(tr.length)]; o[y][x] = { v: Math.random() < 0.8 ? 2 : 4, x, y, s: 0 } }
            const bao = () => api.tien(`Lớn nhất: ${Math.max(...o.flat().map(q => q ? q.v : 0))}. Đích: ${DICH}`)
            const don = t.don = ([a, b]) => {
                if (t.het) return
                let doi = false, gop = 0
                for (let i = 0; i < N; i++) {
                    const cho = [...Array(N).keys()].map(j => { const k = (a + b > 0) ? N - 1 - j : j; return a ? [k, i] : [i, k] }), ds = cho.map(([x, y]) => o[y][x]).filter(Boolean), ra = []
                    for (const q of ds) { const c = ra.at(-1); if (c && c.v === q.v && !c.gop) { c.v *= 2; c.gop = true; c.s = 1.18; gop = Math.max(gop, c.v); tan.push({ q, den: c }) } else ra.push(q) }
                    cho.forEach(([x, y], j) => { const q = ra[j] || null; if (o[y][x] !== q) doi = true; o[y][x] = q })
                    ra.forEach((q) => { delete q.gop })
                }
                if (!doi) return
                api.keu(gop ? 300 + Math.log2(gop) * 70 : 240, 0.1); them(); bao()
                if (gop >= DICH) { t.het = true; return api.thang() }
                if (o.every((h, y) => h.every((q, x) => q && !(o[y][x + 1] && o[y][x + 1].v === q.v) && !(o[y + 1] && o[y + 1][x] && o[y + 1][x].v === q.v)))) { t.het = true; api.thua('Hết nước đi rồi') }
            }
            them(); them(); them(); bao()
            moSan(400, 400, {
                ...vuot(don, false),
                ve(c, dt) {
                    hopTron(c, 0, 0, 400, 400, 12, '#c6d1f3'); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) hopTron(c, 8 + x * K, 8 + y * K, K - 8, K - 8, 9, '#b4c1ea')
                    const k = Math.min(1, dt * 20), o1 = (q) => { const r = (K - 8) / 2, s = q.s; c.save(); c.translate(8 + q.x * K + r, 8 + q.y * K + r); c.scale(s, s); hopTron(c, -r, -r, r * 2, r * 2, 9, M[q.v] || '#d3266a'); c.fillStyle = q.v >= 128 ? '#fff' : CHU_DAM; c.font = `${q.v > 99 ? 32 : 38}px ${CHU_TO}`; c.fillText(q.v, 0, 2); c.restore() }
                    tan = tan.filter(({ q, den }) => { q.x += (den.x - q.x) * k; q.y += (den.y - q.y) * k; if (Math.hypot(den.x - q.x, den.y - q.y) < 0.06) return false; o1(q); return true })
                    o.forEach((h, y) => h.forEach((q, x) => { if (!q) return; q.x += (x - q.x) * k; q.y += (y - q.y) * k; q.s += (1 - q.s) * Math.min(1, dt * 14); o1(q) }))
                },
            })
            return t
        },
    },
}
const THU_TU_TRO = ['khoi', 'dau', 'dua', 'cau', 'ran', 'kim', 'gach', 'tranh', 'so']
const troCua = i => TRO[CAU_HINH.diem[i].tro] || TRO[THU_TU_TRO[i % THU_TU_TRO.length]]
