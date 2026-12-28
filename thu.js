// Vẽ các con thú và 3 trò thú cưng: võ đài, đua xe, câu cá
const NAU = '#4a3560'
const THU = {
    meo: { ten: 'Mèo Cam', mau: '#ffb45e', dam: '#ee9238', bung: '#fff3df', chieu: 'Ném cá', mon: 'ca' },
    cun: { ten: 'Cún Nâu', mau: '#e9bd8f', dam: '#a86f42', bung: '#fff3e3', chieu: 'Ném xương', mon: 'xuong' },
    tho: { ten: 'Thỏ Trắng', mau: '#ffffff', dam: '#ffc4d8', bung: '#fdf6e6', chieu: 'Ném cà rốt', mon: 'carot' },
    gau: { ten: 'Gấu Mật', mau: '#c58d5f', dam: '#9b673f', bung: '#f6dfc3', chieu: 'Ném hũ mật', mon: 'mat' },
    truc: { ten: 'Gấu Trúc', mau: '#ffffff', dam: '#56628f', bung: '#ffffff' },
    ech: { ten: 'Ếch Xanh', mau: '#8bd66a', dam: '#5fb343', bung: '#ecfbd9' },
    heo: { ten: 'Heo Hồng', mau: '#ffb3c9', dam: '#f688a9', bung: '#ffdbe6' },
    ga: { ten: 'Gà Con', mau: '#ffe066', dam: '#ff9d3b', bung: '#fff3b8' },
    bo: { ten: 'Bò Sữa', mau: '#ffffff', dam: '#8a5a6c', bung: '#ffd3df' },
    cuu: { ten: 'Cừu Bông', mau: '#ffe4d2', dam: '#e8b9a2', bung: '#fff7f0' },
}
const CHON = ['meo', 'cun', 'tho', 'gau']
let thuCung = 'meo'

function net(c, mau, day, ve) { c.beginPath(); ve(); c.strokeStyle = mau; c.lineWidth = day; c.lineCap = c.lineJoin = 'round'; c.stroke() }
function traiTim(c, x, y, r, mau = HONG) { c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.7, y - r * 0.2, x - r * 0.8, y - r * 1.3, x, y - r * 0.4); c.bezierCurveTo(x + r * 0.8, y - r * 1.3, x + r * 1.7, y - r * 0.2, x, y + r); c.fillStyle = mau; c.fill() }

// Đầu thú, tâm ở (0, 0), rộng khoảng 90. mat: thuong, vui, dau, ngat, gian, so. nhin: lệch mặt sang trái/phải
function dauThu(c, loai, mat = 'thuong', nhin = 0, t = 0) {
    const L = THU[loai], v = loai === 'tho' || loai === 'truc' || loai === 'bo' ? '#e6cfda' : L.dam, ve = 2.5
    const khoi = (x, y, a, b, mau, g = 0) => { bau(c, x, y, a, b, mau, g); c.strokeStyle = v; c.lineWidth = ve; c.stroke() }
    const ve2 = (f) => { f(-1); f(1) }
    if (loai === 'meo') ve2((s) => { for (const [k, m] of [[1, L.mau], [0.55, '#ff9fb8']]) { c.beginPath(); c.moveTo(s * (27 - 14 * k), -28 - 2 * k); c.lineTo(s * (27 + 10 * k), -34 - 26 * k); c.lineTo(s * (29 + 13 * k), -20 - 2 * k); c.closePath(); c.fillStyle = m; c.fill(); if (k === 1) { c.strokeStyle = v; c.lineWidth = ve; c.lineJoin = 'round'; c.stroke() } } })
    if (loai === 'tho') ve2((s) => { const g = s * (0.16 + Math.sin(t * 3) * 0.05); khoi(s * 19, -62, 12, 34, L.mau, g); bau(c, s * 19, -60, 6, 24, '#ffb3cb', g) })
    if (loai === 'gau' || loai === 'truc') ve2((s) => { khoi(s * 31, -31, 15, 15, loai === 'truc' ? L.dam : L.mau); if (loai === 'gau') bau(c, s * 31, -31, 8, 8, '#f0c19a') })
    if (loai === 'heo') ve2((s) => khoi(s * 28, -33, 11, 15, L.dam, s * 0.6))
    if (loai === 'ech') ve2(s => khoi(s * 22, -32, 16, 16, L.mau))
    if (loai === 'ga') net(c, L.dam, 5, () => { for (const g of [-0.5, 0, 0.5]) { c.moveTo(0, -36); c.lineTo(Math.sin(g) * 16, -36 - Math.cos(g) * 15) } })
    if (loai === 'bo') ve2((s) => { khoi(s * 47, -15, 17, 9, L.dam, s * -0.35); bau(c, s * 48, -14, 10, 4.5, '#ffb3cb', s * -0.35); net(c, '#f3dcae', 8, () => { c.moveTo(s * 20, -33); c.quadraticCurveTo(s * 27, -42, s * 22, -51) }) })
    if (loai === 'cuu') { ve2(s => khoi(s * 47, -2, 15, 8, L.mau, s * 0.4)); for (const [r, m] of [[19, '#ecd3dc'], [17, '#fffdfb']]) for (let i = 0; i < 9; i++) { const g = Math.PI * (0.92 + i * 0.145); tron(c, Math.cos(g) * 38, Math.sin(g) * 33, r, m) } }
    khoi(0, 0, 46, 39, L.mau)
    if (loai === 'cuu') for (const [x, y, r] of [[-17, -31, 14], [0, -35, 16], [17, -31, 14]]) tron(c, x, y, r, '#fffdfb')
    if (loai === 'bo') { bau(c, 21, -10, 15, 18, L.dam, 0.3); bau(c, -30, -19, 8, 10, L.dam, 0.6); bau(c, 0, 19, 27, 16, L.bung); ve2(s => bau(c, s * 10, 15, 3, 4, '#c9768f')) }
    if (loai === 'cun') ve2(s => khoi(s * 42, -6, 13, 27, L.dam, s * -0.25))
    if (loai === 'meo') net(c, L.dam, 4, () => { for (const x of [-9, 0, 9]) { c.moveTo(x, -35); c.lineTo(x * 0.8, -25) } })
    c.save(); c.translate(nhin * 7, 0)
    if (loai === 'cun') bau(c, 19, -6, 14, 16, '#fff3e3')
    if (loai === 'truc') ve2(s => bau(c, s * 18, -2, 12, 14, L.dam, s * 0.5))
    if (['cun', 'gau', 'meo'].includes(loai)) bau(c, 0, 14, 17, 12, L.bung)
    ve2(s => bau(c, s * 31, 12, 8, 5.5, 'rgba(255,110,150,.45)'))
    // Mắt
    const my = loai === 'ech' ? -31 : -4, mx = loai === 'ech' ? 20 : 18, den = loai === 'truc' ? '#fff' : NAU
    ve2((s) => {
        const x = s * mx
        if (mat === 'vui') net(c, den, 4, () => c.arc(x, my + 3, 6.5, Math.PI * 1.1, Math.PI * 1.9))
        else if (mat === 'dau') net(c, den, 4, () => { c.moveTo(x + s * 6, my - 6); c.lineTo(x - s * 5, my); c.lineTo(x + s * 6, my + 6) })
        else if (mat === 'ngat') net(c, den, 2.6, () => { for (let i = 0; i < 26; i++) { const g = i * 0.5 + t * 9 * s; c.lineTo(x + Math.cos(g) * i * 0.35, my + Math.sin(g) * i * 0.35) } })
        else {
            if (mat === 'so') { tron(c, x, my, 10, '#fff'); vienTron(c, x, my, 10, NAU, 2); tron(c, x, my, 4, NAU) } else {
                const nhay = (t + s * 0) % 3.4 < 0.12 ? 0.15 : 1; bau(c, x, my, 6.5, 8 * nhay, loai === 'truc' ? '#fff' : NAU); if (nhay === 1) { if (loai === 'truc') bau(c, x, my + 0.5, 4, 5.5, NAU); tron(c, x + 2, my - 3, 2.4, '#fff') }
            }
            if (mat === 'gian') net(c, NAU, 4, () => { c.moveTo(x - s * 7, my - 9); c.lineTo(x + s * 7, my - 14) })
        }
    })
    // Mũi, miệng
    if (loai === 'heo') { bau(c, 0, 10, 14, 10, L.dam); ve2(s => bau(c, s * 5, 10, 2.5, 4, '#c94f77')) } else if (loai === 'ga') { c.beginPath(); c.moveTo(-9, 6); c.quadraticCurveTo(0, 1, 9, 6); c.lineTo(0, mat === 'vui' || mat === 'so' ? 20 : 15); c.closePath(); c.fillStyle = L.dam; c.fill() } else if (loai !== 'ech' && loai !== 'bo') bau(c, 0, 7, 5, 3.6, loai === 'tho' || loai === 'meo' ? '#ff7da0' : NAU)
    if (loai !== 'ga') {
        const y = loai === 'heo' || loai === 'bo' ? 23 : loai === 'ech' ? 4 : 13
        if (mat === 'vui' || mat === 'so') { c.beginPath(); c.arc(0, y, loai === 'ech' ? 12 : 8, 0, Math.PI); c.closePath(); c.fillStyle = '#b83a62'; c.fill(); bau(c, 0, y + 5, 4, 2.6, '#ff93ae') } else if (mat === 'dau' || mat === 'ngat') net(c, NAU, 3, () => { c.moveTo(-9, y + 5); c.quadraticCurveTo(-5, y, 0, y + 5); c.quadraticCurveTo(5, y + 9, 9, y + 4) }); else net(c, NAU, 3, () => { const r = loai === 'ech' ? 7 : 4.5; c.arc(-r, y, r, 0.1, Math.PI * 0.9); c.moveTo(r * 2, y); c.arc(r, y, r, 0.1, Math.PI * 0.9) })
    }
    if (loai === 'meo') net(c, 'rgba(74,53,96,.45)', 2, () => ve2((s) => { c.moveTo(s * 32, 6); c.lineTo(s * 50, 2); c.moveTo(s * 32, 13); c.lineTo(s * 50, 15) }))
    if (mat === 'dau') ve2(s => bau(c, s * 31, 0, 3.5, 6, '#7cc8ff', s * 0.4))
    c.restore()
}
// Cả con, chân chạm y = 0. o: mat, nhin, dam (0..1 vươn tay đấm), gang (đeo găng), dep (nén người)
function veThu(c, loai, o = {}, t = 0) {
    const L = THU[loai], n = o.nhin || 0, v = loai === 'tho' || loai === 'truc' || loai === 'bo' ? '#e6cfda' : L.dam, dep = 1 - (o.dep || 0), tay = loai === 'truc' ? L.dam : L.mau
    c.save(); c.scale(2 - dep, dep)
    const khoi = (x, y, a, b, mau, g = 0) => { bau(c, x, y, a, b, mau, g); c.strokeStyle = v; c.lineWidth = 2.5; c.stroke() }
    if (loai === 'meo' || loai === 'cun') net(c, L.dam, 9, () => { c.moveTo(-n * 22 || 22, -20); c.quadraticCurveTo((-n || 1) * 46, -22, (-n || 1) * 44, -46 + Math.sin(t * 7) * 6) })
    if (loai === 'tho') tron(c, (-n || 1) * 28, -20, 10, '#fff')
    khoi(-15, -6, 14, 8, tay); khoi(15, -6, 14, 8, tay)
    khoi(0, -32, 28, 30, L.mau); bau(c, n * 4, -28, 18, 21, L.bung)
    c.save(); c.translate(n * (o.dam || 0) * 8, -84 + Math.sin(t * 5) * 1.5); dauThu(c, loai, o.mat, n, t); c.restore()
    const d = o.dam || 0
    for (const s of [-1, 1]) {
        const truoc = s === (n || 1), x = s * 27 + (truoc ? n * d * 56 : 0), y = -40 - (truoc ? d * 14 : 0) + (o.mat === 'vui' ? -20 - Math.abs(Math.sin(t * 9)) * 9 : Math.sin(t * 5 + s) * 2)
        net(c, tay, 11, () => { c.moveTo(s * 20, -42); c.lineTo(x, y) })
        if (o.gang) { tron(c, x, y, 14, o.gang); c.strokeStyle = 'rgba(74,53,96,.3)'; c.lineWidth = 2; c.stroke(); bau(c, x - 4, y - 5, 5, 3, 'rgba(255,255,255,.6)', -0.5) } else khoi(x, y, 8, 8, tay)
    }
    c.restore()
}
function veMon(c, mon, r) {
    if (mon === 'ca') veCa(c, { mau: '#6cb8ff', r: r * 0.8, h: 1 }, 0)
    if (mon === 'xuong') { net(c, '#fff', r * 0.55, () => { c.moveTo(-r * 0.6, 0); c.lineTo(r * 0.6, 0) }); for (const x of [-1, 1]) for (const y of [-1, 1]) tron(c, x * r * 0.75, y * r * 0.28, r * 0.34, '#fff') }
    if (mon === 'carot') { net(c, '#55b85a', r * 0.2, () => { for (const g of [-0.5, 0, 0.5]) { c.moveTo(0, -r * 0.7); c.lineTo(Math.sin(g) * r * 0.8, -r * 1.4) } }); c.beginPath(); c.moveTo(-r * 0.45, -r * 0.65); c.quadraticCurveTo(0, -r, r * 0.45, -r * 0.65); c.lineTo(0, r * 1.1); c.closePath(); c.fillStyle = CAM; c.fill(); net(c, '#e06f22', 2, () => { c.moveTo(-r * 0.3, -r * 0.2); c.lineTo(0, -r * 0.15); c.moveTo(r * 0.2, r * 0.2); c.lineTo(0, r * 0.22) }) }
    if (mon === 'mat') { hopTron(c, -r * 0.7, -r * 0.6, r * 1.4, r * 1.4, r * 0.4, '#ffb52e'); hopTron(c, -r * 0.8, -r * 0.85, r * 1.6, r * 0.4, 4, '#fff3df'); traiTim(c, 0, r * 0.15, r * 0.3, '#fff3df') }
}
function veCa(c, q, t) {
    const r = q.r; c.save(); c.scale(q.h, 1)
    if (q.loai === 'ung') { c.restore(); hopTron(c, -14, -20, 20, 32, 5, '#8c6f5a'); hopTron(c, -14, 2, 34, 14, 6, '#8c6f5a'); hopTron(c, -16, -22, 24, 7, 3, '#6d5443'); return }
    const v = Math.sin(t * 9 + r) * 0.25
    c.save(); c.translate(-r * 0.95, 0); c.rotate(v); c.beginPath(); c.moveTo(0, 0); c.lineTo(-r * 0.7, -r * 0.6); c.quadraticCurveTo(-r * 0.4, 0, -r * 0.7, r * 0.6); c.closePath(); c.fillStyle = q.mau; c.fill(); c.restore()
    if (q.loai === 'noc') net(c, '#d18a1f', 3, () => { for (let i = 0; i < 12; i++) { const g = i * TAU / 12; c.moveTo(Math.cos(g) * r * 0.9, Math.sin(g) * r * 0.9); c.lineTo(Math.cos(g) * r * 1.25, Math.sin(g) * r * 1.25) } })
    bau(c, 0, 0, r * 1.05, r * (q.loai === 'noc' ? 1 : 0.72), q.mau); bau(c, r * 0.05, r * 0.25, r * 0.7, r * 0.38, 'rgba(255,255,255,.45)')
    bau(c, -r * 0.1, -r * 0.62, r * 0.35, r * 0.2, q.mau, -0.3)
    if (q.mac) net(c, NAU, 3, () => { c.moveTo(r * 0.36, -r * 0.35); c.lineTo(r * 0.58, -r * 0.15); c.lineTo(r * 0.36, r * 0.02) }); else { tron(c, r * 0.48, -r * 0.16, r * 0.2, '#fff'); tron(c, r * 0.52, -r * 0.16, r * 0.12, NAU) }
    bau(c, r * 0.4, r * 0.16, r * 0.14, r * 0.09, 'rgba(255,100,140,.6)'); net(c, NAU, 2, () => c.arc(r * 0.78, r * 0.1, r * 0.13, 0.4, 2.4)); c.restore()
    if (q.loai === 'vang') sao(c, -r * 0.1 * q.h, 0, 7, '#fff', t)
}

// Hạt bay: tim, sao và chữ nổi
function taoHat() {
    let ds = []
    return {
        them(loai, x, y, n = 1, chu) { for (let i = 0; i < n; i++) ds.push({ loai, chu, x, y, vx: chu ? 0 : (Math.random() - 0.5) * 190, vy: chu ? -45 : -60 - Math.random() * 130, s: 1, r: 6 + Math.random() * 6 }) },
        ve(c, dt) {
            for (const h of ds) {
                h.s -= dt * (h.chu ? 1.1 : 1.3); h.x += h.vx * dt; h.y += h.vy * dt; if (!h.chu) h.vy += 170 * dt
                c.globalAlpha = kep(h.s * 2, 0, 1)
                if (h.chu) { c.font = `23px ${CHU_TO}`; c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(h.chu, h.x, h.y); c.fillStyle = '#d3266a'; c.fillText(h.chu, h.x, h.y) } else h.loai === 'tim' ? traiTim(c, h.x, h.y, h.r) : h.loai === 'nuoc' ? tron(c, h.x, h.y, h.r * 0.5, '#d8f3ff') : sao(c, h.x, h.y, h.r * 1.2, VANG, h.s * 5)
            }
            c.globalAlpha = 1; ds = ds.filter(h => h.s > 0)
        },
    }
}
// Màn chọn thú, dùng chung cho võ đài và đua xe
const oThu = i => [105 + (i % 2) * 190, 150 + (i / 2 | 0) * 195]
const chamThu = (x, y) => CHON.findIndex((_, i) => { const [a, b] = oThu(i); return Math.abs(x - a) < 88 && Math.abs(y - b) < 90 })
function veChonThu(c, h, t) {
    hopTron(c, 0, 0, 400, h, 12, '#fdf6e6'); c.fillStyle = CHU_DAM; c.font = `700 20px ${CHU}`; c.fillText('Chọn một bạn nhé', 200, 34)
    CHON.forEach((l, i) => { const [x, y] = oThu(i); hopTron(c, x - 88, y - 90, 176, 180, 16, l === thuCung ? '#ffd3e2' : '#fff'); c.save(); c.translate(x, y + 54 - Math.abs(Math.sin(t * 4 + i)) * 6); c.scale(l === 'tho' ? 0.76 : 0.86, l === 'tho' ? 0.76 : 0.86); veThu(c, l, { mat: l === thuCung ? 'vui' : 'thuong' }, t + i); c.restore(); c.fillStyle = CHU_DAM; c.font = `700 17px ${CHU}`; c.fillText(THU[l].ten, x, y + 74) })
}

TRO.dau = {
    ten: 'Võ đài thú cưng', cach: 'Thấy dấu ! thì bấm Né, đối thủ sẽ choáng và ăn đòn đau hơn. Thắng 2 trận nhé.',
    chay(api) {
        const DICH = [{ loai: 'ech', mau: 85, bao: 0.75, dam: 15, nghi: 1.7 }, { loai: 'truc', mau: 120, bao: 0.6, dam: 19, nghi: 1.35 }]
        const dau = (loai, mau, x, nhin) => ({ loai, mau, max: mau, hien: mau, x, nhin, dam: 0, ne: 0, dau: 0, choang: 0, nghi: 0, neNghi: 0 })
        const t = { pha: 'chon', tran: 0, toi: null, dich: null, nang: 0, bao: 0, cho: 1.6 }, hat = taoHat(), phim = {}
        let dem = 0, gio = 0, bay = null, bam = {}
        const bao = () => api.tien(t.pha === 'chon' ? '' : `Trận ${t.tran + 1}/2`)
        const vaoTran = () => { const d = DICH[t.tran]; t.dich = dau(d.loai, d.mau, 285, -1); t.cho = 1.8; t.bao = 0; t.pha = 'san'; dem = 1.1; bay = null; bao() }
        t.chon = (l) => { thuCung = l; t.toi = dau(l, 100, 122, 1); api.keu(660, 0.2); vaoTran() }
        const trung = (q, n, x) => { q.mau = Math.max(0, q.mau - n); q.dau = 0.28; hat.them('sao', x, 200, 4); hat.them('chu', x, 130, 1, `-${n}`) }
        const xet = () => {
            if (t.pha !== 'dau') return
            if (t.dich.mau <= 0) { t.pha = 'lam_lanh'; dem = 1.9; api.keu(523, 0.2); api.keu(784, 0.3, 0.15) } else if (t.toi.mau <= 0) { t.pha = 'het'; api.thua(`${THU[t.toi.loai].ten} mệt rồi`) }
        }
        t.dam = () => { const a = t.toi, d = t.dich; if (t.pha !== 'dau' || a.nghi > 0 || a.dau > 0.12 || a.ne > 0) return; a.nghi = 0.36; a.dam = 1; bam.dam = 1; trung(d, d.choang > 0 ? 10 : 5, d.x); t.nang = Math.min(1, t.nang + 0.09); api.keu(210 + Math.random() * 60, 0.09, 0, 'square', 0.1); xet() }
        t.ne = () => { const a = t.toi; if (t.pha !== 'dau' || a.neNghi > 0) return; a.ne = 0.5; a.neNghi = 0.72; bam.ne = 1; api.keu(500, 0.1, 0, 'sine', 0.2) }
        t.chieu = () => { if (t.pha !== 'dau' || t.nang < 1) return; t.nang = 0; bam.chieu = 1; bay = { k: 0 }; api.keu(400, 0.4, 0, 'triangle', 0.3) }
        const NUT = [['dam', 'Đấm', HONG], ['ne', 'Né', XANH], ['chieu', '', CAM]]
        bao()
        moSan(400, 480, {
            xuong(x, y) {
                if (t.pha === 'chon') { const i = chamThu(x, y); if (i >= 0) t.chon(CHON[i]); return }
                if (y > 385) t[NUT[kep(Math.floor(x / 133.4), 0, 2)][0]](); else if (t.toi && Math.hypot(x - t.toi.x, y - 240) < 70) { hat.them('tim', t.toi.x, 160, 3); api.keu(900, 0.12, 0, 'sine', 0.2) }
            },
            phim(m, xuong) { const k = { Space: 'dam', ArrowLeft: 'ne', ArrowDown: 'ne', ArrowUp: 'chieu', ArrowRight: 'dam' }[m]; if (!k || t.pha === 'chon') return false; if (xuong && !phim[m]) t[k](); phim[m] = xuong; return true },
            ve(c, dt) {
                gio += dt; if (t.pha === 'chon') return veChonThu(c, 480, gio)
                const a = t.toi, d = t.dich, D = DICH[t.tran]
                for (const q of [a, d]) { for (const k of ['ne', 'dau', 'choang', 'nghi', 'neNghi']) q[k] = Math.max(0, q[k] - dt); q.dam = Math.max(0, q.dam - dt * 6); q.hien += (q.mau - q.hien) * Math.min(1, dt * 8) }
                for (const k in bam) bam[k] = Math.max(0, bam[k] - dt * 6)
                if (t.pha === 'san' && (dem -= dt) <= 0) t.pha = 'dau'
                if (t.pha === 'dau' && d.choang <= 0 && !bay) {
                    if (t.bao > 0) { if ((t.bao -= dt) <= 0) { d.dam = 1; t.bao = 0; t.cho = D.nghi * (0.75 + Math.random() * 0.6); if (a.ne > 0) { d.choang = 1.5; hat.them('chu', a.x + 20, 120, 1, 'Né đẹp!'); api.keu(740, 0.2) } else { trung(a, D.dam, a.x); api.keu(130, 0.2, 0, 'square', 0.14); xet() } } } else if ((t.cho -= dt) <= 0) { t.bao = D.bao; api.keu(950, 0.08, 0, 'square', 0.06) }
                }
                if (bay && (bay.k += dt * 2) >= 1) { bay = null; trung(d, 26, d.x); d.choang = 1.7; t.bao = 0; hat.them('tim', d.x, 180, 7); api.keu(880, 0.3); xet() }
                if (t.pha === 'lam_lanh') { if (Math.random() < dt * 9) hat.them('tim', 200 + (Math.random() - 0.5) * 80, 170); if ((dem -= dt) <= 0) { if (++t.tran < DICH.length) { a.mau = Math.min(100, a.mau + 40); vaoTran() } else { t.pha = 'het'; api.thang() } } }
                // Cảnh nền và khán giả
                hopTron(c, 0, 0, 400, 480, 12, '#c9ecff'); for (const [x, y] of [[70, 92], [310, 82]]) { tron(c, x, y, 16, '#fff'); tron(c, x + 18, y - 6, 20, '#fff'); tron(c, x + 38, y, 15, '#fff') }
                hopTron(c, 0, 205, 400, 275, 0, '#a8e3a4')
                ;['heo', 'ga', 'tho', 'meo', 'ga', 'cun', 'heo'].forEach((l, i) => { c.save(); c.translate(28 + i * 57, 190 - Math.abs(Math.sin(gio * 4 + i * 1.3)) * (t.pha === 'lam_lanh' ? 14 : 5)); c.scale(0.42, 0.42); dauThu(c, l, a.dau > 0 ? 'so' : 'vui', 0, gio); c.restore() })
                hopTron(c, 0, 208, 400, 15, 0, '#fff'); hopTron(c, 0, 212, 400, 6, 0, HONG)
                bau(c, 200, 345, 190, 42, '#ffe9b8'); vienTron(c, 200, 345, 0.1, '#fff', 1)
                const lan = t.pha === 'lam_lanh' ? Math.min(1, (1.9 - dem) * 2.2) : 0, veDau = (q, laToi) => {
                    const thua = t.pha === 'het' && a.mau <= 0, mat = lan ? 'vui' : q.mau <= 0 ? 'ngat' : q.dau > 0 ? 'dau' : q.choang > 0 ? 'ngat' : thua ? 'vui' : (!laToi && t.bao > 0) || q.dam > 0.1 ? 'gian' : 'thuong'
                    const x = q.x + q.nhin * (lan * 36 + q.dam * 22) - (q.ne > 0 ? q.nhin * Math.sin(q.ne / 0.5 * Math.PI) * 34 : 0) - (q.dau > 0 ? q.nhin * q.dau * 36 : 0) - (!laToi && t.bao > 0 ? q.nhin * 16 : 0)
                    bau(c, x, 344, 42, 10, 'rgba(120,90,40,.2)'); c.save(); c.translate(x, 342); c.rotate(q.ne > 0 ? -q.nhin * Math.sin(q.ne / 0.5 * Math.PI) * 0.4 : q.choang > 0 ? Math.sin(gio * 7) * 0.1 : 0); c.scale(1.12, 1.12)
                    veThu(c, q.loai, { mat, nhin: q.nhin, dam: q.dam, gang: laToi ? HONG : XANH, dep: q.dau > 0 ? q.dau * 0.5 : 0 }, gio); c.restore()
                    if (q.choang > 0 && !lan) for (let i = 0; i < 3; i++) { const g = gio * 5 + i * TAU / 3; sao(c, x + Math.cos(g) * 44, 190 + Math.sin(g) * 11, 9, VANG, g) }
                    if (!laToi && t.bao > 0) { c.font = `46px ${CHU_TO}`; c.lineWidth = 9; c.strokeStyle = '#fff'; c.strokeText('!', x, 160); c.fillStyle = '#e5262b'; c.fillText('!', x, 160) }
                }
                veDau(d, false); veDau(a, true)
                if (bay) { c.save(); c.translate(a.x + (d.x - a.x) * bay.k, 250 - Math.sin(bay.k * Math.PI) * 90); c.rotate(bay.k * 9); veMon(c, THU[a.loai].mon, 24); c.restore() }
                // Thanh máu
                for (const [q, x] of [[a, 12], [d, 212]]) { hopTron(c, x, 12, 176, 42, 10, '#fff'); c.fillStyle = CHU_DAM; c.font = `700 14px ${CHU}`; c.textAlign = 'left'; c.fillText(THU[q.loai].ten, x + 10, 25); c.textAlign = 'center'; hopTron(c, x + 10, 36, 156, 10, 5, '#f1e6cd'); if (q.hien > 1) hopTron(c, x + 10, 36, 156 * q.hien / q.max, 10, 5, q.hien / q.max > 0.35 ? '#4fc08d' : '#ff6b5e') }
                if (t.pha === 'san') { c.font = `38px ${CHU_TO}`; c.lineWidth = 9; c.strokeStyle = '#fff'; const s = `Trận ${t.tran + 1}`; c.strokeText(s, 200, 105); c.fillStyle = '#d3266a'; c.fillText(s, 200, 105) }
                if (lan) { c.font = `27px ${CHU_TO}`; c.lineWidth = 8; c.strokeStyle = '#fff'; c.strokeText('Làm bạn nhé!', 200, 105); c.fillStyle = '#d3266a'; c.fillText('Làm bạn nhé!', 200, 105) }
                hat.ve(c, dt)
                NUT.forEach(([k, ten, mau], i) => {
                    const x = 8 + i * 130, s = (bam[k] || 0) * 4, san = k !== 'chieu' || t.nang >= 1; hopTron(c, x, 398 + s, 124, 70, 14, san ? mau : '#f1e6cd')
                    if (k === 'chieu' && !san) { c.save(); c.beginPath(); c.roundRect(x, 398 + s, 124, 70, 14); c.clip(); c.fillStyle = '#ffd2ae'; c.fillRect(x, 398 + s, 124 * t.nang, 70); c.restore() }
                    c.fillStyle = san ? '#fff' : CHU_DAM; if (san) { c.shadowColor = 'rgba(60,30,60,.45)'; c.shadowBlur = 4 } c.font = `700 ${k === 'chieu' ? 17 : 23}px ${CHU}`; c.fillText(ten || THU[a.loai].chieu, x + 62, 434 + s, 116); c.shadowColor = 'transparent'; c.shadowBlur = 0
                })
            },
        })
        return t
    },
}

TRO.dua = {
    ten: 'Đua xe thú', cach: 'Kéo sang hai bên để lái. Ăn cà rốt để tăng tốc, tránh vũng nước, về nhất là thắng.',
    chay(api) {
        const DAI = 6800, t = { pha: 'chon', xe: [], vat: [], toi: null }, hat = taoHat(), phim = {}
        let gio = 0, dem = 0, dichX = 200
        const COT = [85, 162, 238, 315]
        for (let d = 700, i = 0; d < DAI - 300; d += 235, i++) { const cho = [...COT].sort(() => Math.random() - 0.5); if (i % 2 === 0) t.vat.push({ loai: 'carot', x: cho[0], d: d + 60 }); t.vat.push({ loai: 'nuoc', x: cho[1], d }); if (i % 3 === 2) t.vat.push({ loai: 'nuoc', x: cho[2], d: d + 20 }) }
        const hang = () => 1 + t.xe.filter(q => q !== t.toi && q.d > t.toi.d).length
        const bao = () => api.tien(t.pha === 'chon' ? '' : `Hạng ${hang()}/4`)
        t.chon = (l) => {
            thuCung = l; const kia = ['ech', 'heo', 'truc']
            t.xe = COT.map((x, i) => ({ loai: i === 1 ? l : kia.splice(0, 1)[0], x, x0: x, d: i === 1 ? 0 : 20, v: 0, goc: [312, 0, 324, 318][i], mau: MAU[[2, 0, 1, 4][i]], nhanh: 0, xoay: 0, gian: 0 })); t.toi = t.xe[1]; dichX = t.toi.x; t.pha = 'dem'; dem = 2.4; api.keu(660, 0.2); bao()
        }
        const lai = (x) => { dichX = kep(x, 66, 334) }
        t.lai = lai
        moSan(400, 500, {
            luonKeo: false,
            xuong(x, y) { if (t.pha === 'chon') { const i = chamThu(x, y); if (i >= 0) t.chon(CHON[i]) } else lai(x) }, keo: x => t.pha !== 'chon' && lai(x),
            phim(m, xuong) { if (!['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(m)) return false; phim[m] = xuong; return true },
            ve(c, dt) {
                gio += dt; if (t.pha === 'chon') return veChonThu(c, 500, gio)
                const a = t.toi
                if (t.pha === 'dem') { const cu = Math.ceil(dem / 0.8); dem -= dt; if (Math.ceil(dem / 0.8) !== cu) api.keu(dem <= 0 ? 880 : 440, 0.2, 0, 'square', 0.08); if (dem <= 0) t.pha = 'chay' }
                if (t.pha === 'chay') {
                    if (phim.ArrowLeft || phim.KeyA) lai(a.x - 45); else if (phim.ArrowRight || phim.KeyD) lai(a.x + 45)
                    for (const q of t.xe) {
                        for (const k of ['nhanh', 'xoay', 'gian']) q[k] = Math.max(0, q[k] - dt)
                        const lech = q.d - a.d, goc = q === a ? 292 : q.goc * (lech > 420 ? 0.95 : lech < -260 ? 1.05 : 1), dich = q.xoay > 0 ? 95 : q.nhanh > 0 ? 455 : goc
                        q.v += (dich - q.v) * Math.min(1, dt * 3.5); q.d += q.v * dt
                        const x = q === a ? dichX : q.x0 + Math.sin(gio * 0.9 + q.x0) * 24; q.x += kep(x - q.x, -330 * dt, 330 * dt)
                    }
                    for (const q of t.xe) if (q !== a && Math.abs(q.x - a.x) < 44 && Math.abs(q.d - a.d) < 58) { const s = Math.sign(a.x - q.x) || 1; a.x = kep(a.x + s * 7, 66, 334); q.x -= s * 5; if (!q.gian) { q.gian = 1.1; hat.them('chu', q.x, 380 - (q.d - a.d) - 60, 1, { ech: 'Ộp!', heo: 'Ụt ịt!', truc: 'Này!' }[q.loai]); hat.them('sao', (a.x + q.x) / 2, 370, 4); api.keu(240, 0.12, 0, 'square', 0.1) } }
                    for (const v of t.vat) if (!v.an && Math.abs(v.d - a.d) < 34 && Math.abs(v.x - a.x) < 38) {
                        if (v.loai === 'carot') { v.an = true; a.nhanh = 1.3; a.xoay = 0; hat.them('tim', a.x, 340, 4); api.keu(700, 0.12); api.keu(1050, 0.2, 0.08) } else if (!a.nhanh && !a.xoay) { v.an = true; a.xoay = 0.75; hat.them('nuoc', a.x, 370, 12); api.keu(170, 0.3) }
                    }
                    bao()
                    if (a.d >= DAI) { t.pha = 'dich'; t.hang = hang(); dem = 1.3; if (t.hang === 1) api.keu(784, 0.4) }
                }
                if (t.pha === 'dich') { for (const q of t.xe) { q.v *= Math.exp(-dt * 2.2); q.d += q.v * dt } if (t.hang === 1 && Math.random() < dt * 14) hat.them('tim', a.x, 330); if ((dem -= dt) <= 0) { t.pha = 'het'; t.hang === 1 ? api.thang() : api.thua(`Về thứ ${t.hang} rồi`) } }
                const Y = d => 380 - (d - a.d)
                hopTron(c, 0, 0, 400, 500, 12, '#a8e3a4'); c.save(); c.beginPath(); c.roundRect(0, 0, 400, 500, 12); c.clip()
                for (let i = -1; i < 9; i++) { const y = ((a.d % 80) + 80) % 80 + i * 80; c.fillStyle = i % 2 ? HONG : '#fff'; for (const x of [34, 356]) { c.fillStyle = HONG; c.fillRect(x, y - 40, 10, 40); c.fillStyle = '#fff'; c.fillRect(x, y, 10, 40) } sao(c, 16, y + 20, 8, '#fff', i); tron(c, 16, y + 20, 3, VANG); tron(c, 383, y - 10, 6, '#ff9cc0'); tron(c, 383, y - 10, 2.5, VANG) }
                c.fillStyle = '#e3b39c'; c.fillRect(44, 0, 312, 500); c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = -1; i < 9; i++) for (const x of [122, 200, 278]) c.fillRect(x - 2.5, ((a.d % 80) + 80) % 80 + i * 80, 5, 40)
                for (const d of [0, DAI]) { const y = Y(d) - 34; if (y > -40 && y < 540) for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#5a4030'; c.fillRect(44 + i * 13, y + j * 13, 13, 13) } }
                for (const v of t.vat) { const y = Y(v.d); if (y < -40 || y > 540 || (v.an && v.loai === 'carot')) continue; if (v.loai === 'nuoc') { bau(c, v.x, y, 33, 20, '#5fb8f2'); bau(c, v.x - 8, y - 5, 14, 6, 'rgba(255,255,255,.55)') } else { tron(c, v.x, y, 25 + Math.sin(gio * 6) * 2, 'rgba(255,255,255,.7)'); c.save(); c.translate(v.x, y + 2); c.rotate(0.4); veMon(c, 'carot', 16); c.restore() } }
                for (const q of [...t.xe].sort((x, y) => y.d - x.d)) {
                    const y = Y(q.d); if (y < -70 || y > 590) continue
                    c.save(); c.translate(q.x, y); c.rotate(q.xoay > 0 ? q.xoay / 0.75 * TAU : kep((q === a ? dichX - q.x : 0) / 160, -0.3, 0.3))
                    if (q.nhanh > 0) for (const x of [-12, 12]) { c.beginPath(); c.moveTo(x - 7, 34); c.lineTo(x, 60 + Math.sin(gio * 60) * 8); c.lineTo(x + 7, 34); c.fillStyle = CAM; c.fill() }
                    hopTron(c, -24, -32, 48, 74, 12, 'rgba(60,60,20,.25)'); for (const x of [-29, 19]) for (const z of [-28, 14]) hopTron(c, x, z, 10, 20, 4, '#5a4030')
                    hopTron(c, -23, -38, 46, 74, 14, q.mau); hopTron(c, -14, -34, 28, 10, 5, 'rgba(255,255,255,.55)'); hopTron(c, -20, 28, 40, 8, 3, '#fff')
                    c.translate(0, 0); c.scale(0.5, 0.5); dauThu(c, q.loai, t.pha === 'dich' ? (q === a ? t.hang === 1 ? 'vui' : 'dau' : t.hang === 1 ? 'so' : 'vui') : q.xoay > 0 ? 'ngat' : q.gian > 0 ? 'gian' : q.nhanh > 0 ? 'vui' : 'thuong', 0, gio + q.x0); c.restore()
                }
                hat.ve(c, dt); c.restore()
                hopTron(c, 60, 10, 280, 12, 6, 'rgba(255,255,255,.85)'); for (const q of t.xe) { c.save(); c.translate(66 + 268 * kep(q.d / DAI, 0, 1), 16); c.scale(q === a ? 0.3 : 0.22, q === a ? 0.3 : 0.22); dauThu(c, q.loai, 'thuong', 0, 1); c.restore() }
                if (t.pha === 'dem') { const s = String(Math.max(1, Math.ceil(dem / 0.8))); c.font = `90px ${CHU_TO}`; c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(s, 200, 200); c.fillStyle = '#d3266a'; c.fillText(s, 200, 200) }
            },
        })
        return t
    },
}

TRO.cau = {
    ten: 'Mèo câu cá', cach: 'Chạm vào chỗ muốn thả câu. Cá vàng tính 2 con, né cá nóc và chiếc ủng.',
    chay(api) {
        const DICH = 12, t = { ca: [], duoc: 0, gio: 50, moc: null, x: 110, h: 1, pha: 'cho', dich: null }, hat = taoHat(), phim = {}
        let gio = 0, mat = 'thuong', nho = 0, het = false
        const LOAI = [{ loai: 'ca', mau: '#ff9a6b', r: 19 }, { loai: 'ca', mau: '#ff7dac', r: 21 }, { loai: 'ca', mau: '#8f8cf5', r: 18 }, { loai: 'ca', mau: '#4fd0b8', r: 20 }, { loai: 'vang', mau: '#ffc928', r: 17 }, { loai: 'noc', mau: '#f3c05a', r: 20 }, { loai: 'ung', mau: '#8c6f5a', r: 18 }]
        const moi = (i, xa) => { const h = Math.random() < 0.5 ? 1 : -1, l = LOAI[i % 7]; return { ...l, i, h, x: xa ? (h > 0 ? -40 : 440) : 30 + Math.random() * 340, y: 195 + (i * 97 % 250), v: l.loai === 'ung' ? 18 : (l.loai === 'vang' ? 85 : 38 + Math.random() * 34), mac: false } }
        for (let i = 0; i < 10; i++) t.ca.push(moi(i > 6 ? i - 7 : i, false)); t.ca.forEach((q, i) => { q.y = 192 + i * 27 })
        const bao = () => api.tien(`Cá: ${Math.min(t.duoc, DICH)}/${DICH}. Còn ${Math.ceil(t.gio)} giây`), camXuc = (m, s = 1) => { mat = m; nho = s }
        const can = () => [t.x + 50 * t.h, 66]
        t.tha = (x) => { if (het || t.pha === 'tha' || t.pha === 'keo') return; t.bat = true; x = kep(x, 22, 378); t.h = x < 200 ? -1 : 1; t.dich = x - 50 * t.h; t.pha = 'di' }
        bao()
        moSan(400, 480, {
            xuong(x, y) { if (y < 125 && Math.hypot(x - t.x, y - 80) < 55) { hat.them('tim', t.x, 40, 4); camXuc('vui'); api.keu(900, 0.12, 0, 'sine', 0.25); api.keu(700, 0.2, 0.1, 'sine', 0.2) } else t.tha(x) },
            phim(m, xuong) { if (!['ArrowLeft', 'ArrowRight', 'Space', 'ArrowDown'].includes(m)) return false; if ((m === 'Space' || m === 'ArrowDown') && xuong && !phim[m]) { if (t.pha === 'cho') { t.bat = true; t.dich = t.x; t.pha = 'di' } } phim[m] = xuong; return true },
            ve(c, dt) {
                gio += dt; if ((nho -= dt) <= 0) mat = 'thuong'
                if (!het && t.bat) { t.gio -= dt; bao(); if (t.gio <= 0) { t.gio = 0; het = true; bao(); camXuc('dau', 9); api.thua('Hết giờ mất rồi') } }
                if (t.pha === 'cho') { const d = (phim.ArrowRight ? 1 : 0) - (phim.ArrowLeft ? 1 : 0); if (d) { t.h = d; t.x = kep(t.x + d * 210 * dt, 72, 328) } }
                if (t.pha === 'di') { const d = t.dich - t.x; if (Math.abs(d) < 5) { t.x = t.dich; t.pha = 'tha'; t.moc = { y: 66, ca: null }; api.keu(520, 0.15, 0, 'sine', 0.25) } else t.x += kep(d, -420 * dt, 420 * dt) }
                const [cx, cy] = can()
                if (t.pha === 'tha') {
                    const cu = t.moc.y; t.moc.y += 340 * dt; if (cu < 140 && t.moc.y >= 140) hat.them('nuoc', cx, 138, 6)
                    const q = t.ca.find(o => !o.mac && Math.abs(o.x - cx) < o.r + 9 && Math.abs(o.y - t.moc.y) < o.r * 0.8 + 7)
                    if (q) {
                        t.pha = 'keo'
                        if (q.loai === 'noc') { camXuc('so', 1.4); hat.them('chu', q.x, q.y - 30, 1, 'Phồng!'); q.r = 30; q.phong = 1.4; if (!het) t.gio = Math.max(1, t.gio - 3); api.keu(140, 0.4, 0, 'square', 0.12) } else { q.mac = true; t.moc.ca = q; camXuc(q.loai === 'ung' ? 'so' : 'vui', 2); api.keu(640, 0.12) }
                    } else if (t.moc.y > 458) t.pha = 'keo'
                } else if (t.pha === 'keo') {
                    t.moc.y -= 400 * dt; const q = t.moc.ca; if (q) { q.x = cx; q.y = t.moc.y + 12 }
                    if (t.moc.y <= cy + 14) {
                        if (q) { const n = q.loai === 'vang' ? 2 : q.loai === 'ung' ? 0 : 1; t.duoc += n; if (n) { hat.them('tim', t.x, 50, 5); hat.them('chu', cx, 40, 1, `+${n}`); camXuc('vui', 1.2); api.keu(880, 0.18) } else { hat.them('chu', t.x, 30, 1, 'Ơ...'); camXuc('dau', 1.2); api.keu(200, 0.3) } t.ca[t.ca.indexOf(q)] = Object.assign(moi(q.i, true), { y: 192 + NGAU(10) * 27 }); bao() }
                        t.moc = null; t.pha = 'cho'; if (t.duoc >= DICH && !het) { het = true; camXuc('vui', 9); hat.them('tim', t.x, 60, 14); api.thang() }
                    }
                }
                for (const q of t.ca) { if (q.mac) continue; if (q.phong > 0 && (q.phong -= dt) <= 0) q.r = 20; q.x += q.h * q.v * dt; if (q.x > 440) q.h = -1; if (q.x < -40) q.h = 1 }
                // Trời, nước
                hopTron(c, 0, 0, 400, 480, 12, '#ffe9c9'); c.save(); c.beginPath(); c.roundRect(0, 0, 400, 480, 12); c.clip(); tron(c, 335, 48, 24, '#ffc95c')
                c.fillStyle = '#7fd0ef'; c.fillRect(0, 138, 400, 342); c.fillStyle = '#6cc0e6'; c.fillRect(0, 300, 400, 180); c.beginPath(); c.moveTo(0, 150); for (let x = 0; x <= 400; x += 20) c.lineTo(x, 137 + Math.sin(x / 26 + gio * 2) * 4); c.lineTo(400, 150); c.fillStyle = '#7fd0ef'; c.fill()
                bau(c, 80, 482, 130, 26, '#f7dfae'); bau(c, 300, 484, 150, 30, '#f7dfae'); for (const [x, m] of [[40, '#5fc08a'], [66, '#7ad19f'], [352, '#5fc08a']]) net(c, m, 8, () => { c.moveTo(x, 468); c.quadraticCurveTo(x + Math.sin(gio * 2 + x) * 14, 440, x + Math.sin(gio * 2 + x) * 6, 412) })
                for (let i = 0; i < 6; i++) { const y = 470 - ((gio * 40 + i * 67) % 320); vienTron(c, 30 + i * 68 + Math.sin(gio + i) * 5, y, 3 + i % 3, 'rgba(255,255,255,.6)', 1.5) }
                for (const q of t.ca) { c.save(); c.translate(q.x, q.y + (q.mac ? q.r : Math.sin(gio * 2 + q.i) * 3)); if (q.mac && q.loai !== 'ung') c.rotate(-Math.PI / 2 * q.h + Math.sin(gio * 22) * 0.15); veCa(c, q, gio); c.restore() }
                const lac = Math.sin(gio * 1.8) * 2.5
                if (t.moc) { net(c, '#fff', 2, () => { c.moveTo(cx, cy); c.lineTo(cx, t.moc.y) }); net(c, '#5b6bb0', 3, () => c.arc(cx - 5, t.moc.y + 3, 5, 0, Math.PI)) } else net(c, '#fff', 2, () => { c.moveTo(cx, cy); c.lineTo(cx, cy + 16 + lac) })
                c.save(); c.translate(t.x, 128 + lac)
                c.save(); c.translate(-26 * t.h, -4 - Math.abs(Math.sin(gio * (mat === 'vui' ? 11 : 3))) * (mat === 'vui' ? 12 : 3)); c.scale(0.36, 0.36); veThu(c, 'ga', { mat: mat === 'dau' ? 'so' : mat, nhin: t.h }, gio); c.restore()
                c.save(); c.translate(8 * t.h, 2); c.scale(0.6, 0.6); veThu(c, 'meo', { mat, nhin: t.h }, gio); c.restore()
                net(c, '#a8683a', 5, () => { c.moveTo(20 * t.h, -26); c.quadraticCurveTo(34 * t.h, -50, 50 * t.h, -62 - lac) })
                c.beginPath(); c.moveTo(-52, -10); c.lineTo(52, -10); c.quadraticCurveTo(44, 24, 22, 24); c.lineTo(-22, 24); c.quadraticCurveTo(-44, 24, -52, -10); c.fillStyle = HONG; c.fill(); hopTron(c, -56, -14, 112, 9, 4, '#fff'); traiTim(c, 0, 8, 6, '#fff'); c.restore()
                hat.ve(c, dt); c.restore()
                if (!t.bat) { c.fillStyle = '#fff'; c.font = `700 20px ${CHU}`; c.shadowColor = 'rgba(40,80,130,.6)'; c.shadowBlur = 5; c.fillText('Chạm xuống nước để thả câu', 200, 168); c.shadowBlur = 0; c.shadowColor = 'transparent' }
            },
        })
        return t
    },
}
