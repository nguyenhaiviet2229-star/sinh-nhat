// Ba trò thêm: đá bóng, đánh bài màu với hai bạn thú, pha nước ép
function chuVien(c, s, x, y, co, mau = '#d3266a') { c.font = `${co}px ${CHU_TO}`; c.lineWidth = co / 4; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(s, x, y); c.fillStyle = mau; c.fillText(s, x, y) }

TRO.bong = {
    ten: 'Đá bóng', cach: 'Vuốt từ quả bóng về phía khung thành để sút. Ghi 3 bàn trong 6 lượt.',
    chay(api) {
        const DICH = 3, LUOT = 6, t = { pha: 'cho', ban: 0, luot: 0, bong: { x: 200, y: 425, r: 21, k: 0 }, thu: 200, rom: null }, hat = taoHat()
        let gio = 0, g = null, dem = 0, nham = null, chu = ''
        const bao = () => api.tien(`Bàn: ${t.ban}/${DICH}. Còn ${LUOT - t.luot} lượt`)
        const datBong = () => { t.pha = 'cho'; t.bong = { x: 200, y: 425, r: 21, k: 0 }; t.rom = t.luot >= 2 ? { x: 200, v: 75 + t.luot * 12 } : null }
        // Sút tới điểm x ở vạch khung thành
        t.sut = (x) => { if (t.pha !== 'cho') return; t.pha = 'bay'; t.dich = kep(x, 20, 380); t.luot++; api.keu(150, 0.18, 0, 'square', 0.14); bao() }
        const xong = (vao, s) => { chu = s; t.pha = 'nghi'; dem = 1.2; if (vao) { t.ban++; hat.them('tim', t.bong.x, 150, 8); [523, 659, 784].forEach((n, i) => api.keu(n, 0.2, i * 0.08, 'square', 0.08)) } else api.keu(190, 0.35); bao() }
        bao()
        moSan(400, 480, {
            xuong(x, y) { if (t.pha === 'cho' && Math.hypot(x - 200, y - 425) < 75) g = nham = [x, y] },
            keo(x, y) { if (g) nham = [x, y] },
            tha(x, y) { if (!g) return; const a = x - g[0], b = y - g[1]; g = nham = null; if (b < -25) t.sut(200 + a / -b * 265) },
            phim(m, xuong) { const x = { ArrowLeft: 85, ArrowUp: 200, ArrowRight: 315 }[m]; if (!x) return false; if (xuong) t.sut(x); return true },
            ve(c, dt) {
                gio += dt; const b = t.bong
                if (t.pha === 'cho' || t.pha === 'nghi') { if (t.pha === 'cho') t.thu = 200 + Math.sin(gio * (1.3 + t.luot * 0.12)) * 82 } else t.thu += kep(t.dich - t.thu, -125 * dt, 125 * dt)
                if (t.rom) { t.rom.x += t.rom.v * dt; if (t.rom.x < 80 || t.rom.x > 320) { t.rom.v = Math.abs(t.rom.v) * (t.rom.x < 80 ? 1 : -1) } }
                if (t.pha === 'bay') {
                    const cu = b.y; b.k += dt / 0.62; b.x = 200 + (t.dich - 200) * b.k; b.y = 425 - 265 * b.k; b.r = 21 - 7 * b.k
                    if (t.rom && cu > 290 && b.y <= 290 && Math.abs(b.x - t.rom.x) < 44) { b.y = 296; hat.them('sao', b.x, 290, 5); xong(false, 'Trúng rơm!') }
                    else if (b.k >= 1) { const l = Math.abs(b.x - t.thu); if (b.x < 62 || b.x > 338) xong(false, 'Ra ngoài!'); else if (l < 42) { b.y = 178; xong(false, 'Bắt được!') } else { b.y = 138; xong(true, 'VÀO!') } }
                } else if (t.pha === 'nghi' && (dem -= dt) <= 0) { if (t.ban >= DICH) { t.pha = 'het'; api.thang() } else if (t.ban + LUOT - t.luot < DICH) { t.pha = 'het'; api.thua('Chưa đủ 3 bàn') } else datBong() }
                // Sân
                hopTron(c, 0, 0, 400, 480, 12, '#bfe6f7'); c.save(); c.beginPath(); c.roundRect(0, 0, 400, 480, 12); c.clip()
                const vui = t.pha === 'nghi' && chu === 'VÀO!'
                ;['heo', 'bo', 'ga', 'cuu', 'tho', 'ech', 'meo'].forEach((l, i) => { c.save(); c.translate(28 + i * 57, 62 - Math.abs(Math.sin(gio * (vui ? 9 : 3) + i)) * (vui ? 16 : 4)); c.scale(0.42, 0.42); dauThu(c, l, vui ? 'vui' : 'thuong', 0, gio + i); c.restore() })
                for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#b6e39b' : '#c6ebad'; c.fillRect(0, 84 + i * 66, 400, 66) }
                net(c, 'rgba(255,255,255,.9)', 4, () => { c.moveTo(20, 172); c.lineTo(380, 172); c.moveTo(90, 172); c.lineTo(70, 240); c.lineTo(330, 240); c.lineTo(310, 172) }); vienTron(c, 200, 425, 46, 'rgba(255,255,255,.7)', 4)
                hopTron(c, 58, 84, 284, 88, 4, 'rgba(255,255,255,.35)'); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.5; c.beginPath(); for (let x = 74; x < 342; x += 18) { c.moveTo(x, 88); c.lineTo(x, 172) } for (let y = 100; y < 172; y += 16) { c.moveTo(60, y); c.lineTo(340, y) } c.stroke(); net(c, HONG, 9, () => { c.moveTo(58, 174); c.lineTo(58, 84); c.lineTo(342, 84); c.lineTo(342, 174) })
                const veBong2 = () => { bau(c, b.x, b.y + b.r, b.r, b.r * 0.3, 'rgba(70,110,50,.3)'); veBongDa(c, b.x, b.y - (t.pha === 'bay' ? Math.sin(b.k * Math.PI) * 26 : 0), b.r, gio * (t.pha === 'bay' ? 14 : 0)) }
                if (vui) veBong2()
                bau(c, t.thu, 184, 36, 8, 'rgba(70,110,50,.3)'); c.save(); c.translate(t.thu, 184); const lech = t.pha === 'bay' ? kep((t.dich - t.thu) / 70, -1, 1) : 0; c.rotate(lech * 0.45); c.scale(0.86, 0.86); veThu(c, 'gau', { mat: t.pha === 'nghi' ? (vui ? 'dau' : 'vui') : 'thuong', nhin: Math.sign(lech), gang: VANG }, gio); c.restore()
                if (t.rom) { const x = t.rom.x; bau(c, x, 312, 42, 9, 'rgba(70,110,50,.3)'); hopTron(c, x - 38, 268, 76, 44, 8, '#f4c542'); c.fillStyle = '#e2a92f'; for (let i = 0; i < 3; i++) c.fillRect(x - 32, 279 + i * 11, 64, 3); c.fillStyle = HONG; for (const q of [-20, 14]) c.fillRect(x + q, 268, 7, 44) }
                if (nham && g) { const a = nham[0] - g[0], e = nham[1] - g[1]; if (e < -25) { const x = kep(200 + a / -e * 265, 20, 380); c.setLineDash([2, 13]); net(c, '#d3266a', 6, () => { c.moveTo(200, 400); c.lineTo(200 + (x - 200) * 0.6, 425 - 265 * 0.6) }); c.setLineDash([]) } }
                if (!vui) veBong2()
                hat.ve(c, dt); if (t.pha === 'nghi') chuVien(c, chu, 200, 235, 38)
                c.restore()
            },
        })
        return t
    },
}
function veBongDa(c, x, y, r, g) { c.save(); c.translate(x, y); c.rotate(g); tron(c, 0, 0, r, '#fff'); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.save(); c.clip(); for (let i = 0; i < 6; i++) { const a = i * TAU / 5, k = i ? r * 0.92 : 0; c.beginPath(); for (let j = 0; j < 5; j++) c.lineTo(Math.cos(a) * k + Math.cos(j * TAU / 5) * r * 0.34, Math.sin(a) * k + Math.sin(j * TAU / 5) * r * 0.34); c.fillStyle = '#4a3426'; c.fill() } c.restore(); vienTron(c, 0, 0, r, '#4a3426', 1.5); c.restore() }

TRO.bai = {
    ten: 'Đánh bài', cach: 'Đánh lá cùng màu hoặc cùng số với lá ở giữa. Không có thì rút. Hết bài trước là thắng.',
    chay(api) {
        const M = ['#f0457f', '#f2a900', '#4da63c', '#3f8fe0'], TEN = ['Heo Hồng', 'Gấu Trúc'], LOAI = ['heo', 'truc']
        const t = { tay: [[], [], []], giua: null, mau: 0, luot: 0, pha: 'choi', rut: false }, hat = taoHat()
        let bo = [], gio = 0, cho = 0, loi = ['', ''], nho = 0, bay = null, rung = 0, chonLa = null
        // so: 1..7, 'nghi' mất lượt, '+2' rút hai, 'mau' đổi màu
        const taoBo = () => { const b = []; for (let m = 0; m < 4; m++) { for (let s = 1; s < 8; s++) b.push({ m, s }, { m, s }); b.push({ m, s: 'nghi' }, { m, s: '+2' }) } for (let i = 0; i < 4; i++) b.push({ m: -1, s: 'mau' }); for (let i = b.length - 1; i > 0; i--) { const j = NGAU(i + 1);[b[i], b[j]] = [b[j], b[i]] } return b }
        const rutLa = (ai, n = 1) => { for (let i = 0; i < n; i++) { if (!bo.length) bo = taoBo(); t.tay[ai].push(bo.pop()) } if (!ai) t.tay[0].sort((a, b) => a.m - b.m || String(a.s).localeCompare(String(b.s))) }
        t.hop = l => l.s === 'mau' || l.m === t.mau || (l.s === t.giua.s)
        const bao = () => api.tien(t.pha === 'mau' ? 'Chọn màu' : t.luot ? `${TEN[t.luot - 1]} đang nghĩ` : 'Tới lượt bạn')
        const sang = (n = 1) => { t.luot = (t.luot + n) % 3; t.rut = false; cho = 0.95 + Math.random() * 0.5; bao() }
        const ketLa = (ai, l) => {
            if (!t.tay[ai].length) { t.pha = 'het'; if (ai) { loi[ai - 1] = 'Hết bài!'; nho = 9; api.thua(`${TEN[ai - 1]} hết bài trước`) } else { hat.them('tim', 200, 250, 14); api.thang() } return }
            if (ai && t.tay[ai].length === 1) { loi[ai - 1] = 'Còn 1 lá!'; nho = 1.6 }
            const ke = (ai + 1) % 3
            if (l.s === '+2') { rutLa(ke, 2); if (!ke) rung = 0.4; hat.them('chu', [200, 90, 310][ke], [400, 120, 120][ke], 1, '+2'); sang(2) } else if (l.s === 'nghi') { hat.them('chu', [200, 90, 310][ke], [400, 120, 120][ke], 1, 'Mất lượt'); sang(2) } else sang()
        }
        t.danh = (ai, i, mau) => {
            const l = t.tay[ai][i]; if (!l || !t.hop(l)) return false
            t.tay[ai].splice(i, 1); t.giua = l; bay = { k: 0, tu: [[200, 420], [90, 80], [310, 80]][ai] }; api.keu(420 + ai * 60, 0.1)
            if (l.s === 'mau') { if (!ai && mau === undefined && t.tay[0].length) { t.pha = 'mau'; t.mau = -1; bao(); return true } t.mau = mau === undefined ? 0 : mau } else t.mau = l.m
            ketLa(ai, l); return true
        }
        t.chonMau = (m) => { if (t.pha !== 'mau') return; t.pha = 'choi'; t.mau = m; api.keu(660, 0.15); ketLa(0, t.giua) }
        t.rutBai = () => { if (t.pha !== 'choi' || t.luot || t.rut) return; rutLa(0); t.rut = true; api.keu(260, 0.1); if (!t.tay[0].some(t.hop)) cho = 0.7 }
        bo = taoBo(); rutLa(0, 5); rutLa(1, 7); rutLa(2, 7); do t.giua = bo.pop(); while (typeof t.giua.s !== 'number'); t.mau = t.giua.m; bao()
        const W0 = 56, H0 = 80
        const viTri = () => { const n = t.tay[0].length, hang = n > 7 ? 2 : 1, moi = Math.ceil(n / hang); return t.tay[0].map((l, i) => { const h = i / moi | 0, q = h === hang - 1 ? n - moi * h : moi, buoc = Math.min(W0 + 4, 380 / q); return { x: 200 + (i % moi - (q - 1) / 2) * buoc, y: (hang === 2 ? 352 : 410) + h * 88 } }) }
        const veLa = (c, l, x, y, s = 1, mo = false, up = false) => {
            c.save(); c.translate(x, y); c.scale(s, s); hopTron(c, -W0 / 2 + 2, -H0 / 2 + 4, W0, H0, 9, 'rgba(120,40,80,.22)'); hopTron(c, -W0 / 2, -H0 / 2, W0, H0, 9, '#fff')
            if (up) { hopTron(c, -W0 / 2 + 4, -H0 / 2 + 4, W0 - 8, H0 - 8, 6, HONG); traiTim(c, 0, 2, 12, '#fff'); c.restore(); return }
            const m = l.m < 0 ? (l === t.giua && t.mau >= 0 ? M[t.mau] : '#4a3426') : M[l.m]; hopTron(c, -W0 / 2 + 4, -H0 / 2 + 4, W0 - 8, H0 - 8, 6, m); c.save(); c.rotate(-0.35); bau(c, 0, 0, 19, 29, '#fff'); c.restore()
            if (l.s === 'mau') M.forEach((q, i) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 15, i * TAU / 4, (i + 1) * TAU / 4); c.fillStyle = q; c.fill() }); else if (l.s === 'nghi') { vienTron(c, 0, 0, 12, m, 5); net(c, m, 5, () => { c.moveTo(-8, 8); c.lineTo(8, -8) }) } else { c.fillStyle = m; c.font = `${l.s === '+2' ? 24 : 32}px ${CHU_TO}`; c.fillText(l.s, 0, 2) }
            if (mo) hopTron(c, -W0 / 2, -H0 / 2, W0, H0, 9, 'rgba(255,235,243,.62)'); c.restore()
        }
        moSan(400, 500, {
            xuong(x, y) {
                if (t.pha === 'mau') { const i = [0, 1, 2, 3].find(k => Math.hypot(x - (86 + k * 76), y - 300) < 36); if (i !== undefined) t.chonMau(i); return }
                if (t.pha !== 'choi' || t.luot) return
                if (Math.abs(x - 140) < 42 && Math.abs(y - 232) < 52) return t.rutBai()
                const v = viTri(); for (let i = v.length - 1; i >= 0; i--) if (Math.abs(x - v[i].x) < W0 / 2 && Math.abs(y - v[i].y) < H0 / 2) { if (!t.danh(0, i)) { chonLa = t.tay[0][i]; rung = 0.3; api.keu(150, 0.12, 0, 'square', 0.08) } return }
            },
            ve(c, dt) {
                gio += dt; nho -= dt; rung = Math.max(0, rung - dt); if (nho <= 0) loi = ['', '']; if (bay && (bay.k += dt * 4.5) >= 1) bay = null
                if (t.pha === 'choi') {
                    if (!t.luot && t.rut && !t.tay[0].some(t.hop) && (cho -= dt) <= 0) { hat.them('chu', 200, 330, 1, 'Qua lượt'); sang() }
                    else if (t.luot && (cho -= dt) <= 0) {
                        const ai = t.luot, ds = t.tay[ai].map((l, i) => [l, i]).filter(([l]) => t.hop(l))
                        if (ds.length && (t.rut || Math.random() > 0.15)) { const thuong = ds.filter(([l]) => l.s !== 'mau'), [, i] = (thuong.length ? thuong : ds)[NGAU((thuong.length ? thuong : ds).length)], dem = [0, 0, 0, 0]; t.tay[ai].forEach(l => { if (l.m >= 0) dem[l.m]++ }); t.danh(ai, i, dem.indexOf(Math.max(...dem))) }
                        else if (!t.rut) { rutLa(ai); t.rut = true; cho = 0.6; api.keu(230, 0.08) } else sang()
                    }
                }
                hopTron(c, 0, 0, 400, 500, 12, '#c98a55'); hopTron(c, 9, 9, 382, 482, 10, '#a9d183'); bau(c, 200, 232, 165, 82, '#bfe09c')
                LOAI.forEach((l, k) => { const x = k ? 310 : 90, luot = t.luot === k + 1 && t.pha === 'choi'; if (luot) tron(c, x, 72, 52 + Math.sin(gio * 6) * 2, '#fff'); c.save(); c.translate(x, 74 - (luot ? Math.abs(Math.sin(gio * 5)) * 5 : 0)); c.scale(0.8, 0.8); dauThu(c, l, t.tay[k + 1].length < 2 ? 'vui' : luot ? 'gian' : 'thuong', k ? -0.6 : 0.6, gio + k); c.restore()
                    for (let i = 0; i < Math.min(8, t.tay[k + 1].length); i++) veLa(c, null, x - (Math.min(8, t.tay[k + 1].length) - 1) * 6 + i * 12, 136, 0.42, false, true); c.fillStyle = CHU_DAM; c.font = `700 15px ${CHU}`; c.fillText(`${t.tay[k + 1].length} lá`, x + (k ? -68 : 68), 136); if (loi[k]) chuVien(c, loi[k], x, 24, 19) })
                const canRut = !t.luot && t.pha === 'choi' && !t.rut && !t.tay[0].some(t.hop); for (const k of [2, 1, 0]) veLa(c, null, 140 - k * 3, 232 - k * 3 - (canRut ? Math.abs(Math.sin(gio * 5)) * 7 : 0), 1.12, false, true); c.fillStyle = CHU_DAM; c.font = `700 15px ${CHU}`; c.fillText('Rút bài', 140, 292)
                if (t.mau >= 0) hopTron(c, 217, 178, 86, 112, 16, M[t.mau]); const p = bay ? bay.k : 1; veLa(c, t.giua, bay ? bay.tu[0] + (260 - bay.tu[0]) * p : 260, bay ? bay.tu[1] + (234 - bay.tu[1]) * p : 234, 1.12)
                const v = viTri(); t.tay[0].forEach((l, i) => { const duoc = !t.luot && t.pha === 'choi' && t.hop(l); veLa(c, l, v[i].x + (l === chonLa && rung ? Math.sin(rung * 50) * 5 : 0), v[i].y - (duoc ? 9 : 0), 1, !duoc) })
                if (t.pha === 'mau') { hopTron(c, 34, 246, 332, 108, 16, '#fff'); M.forEach((m, k) => tron(c, 86 + k * 76, 300, 31, m)) }
                hat.ve(c, dt)
            },
        })
        return t
    },
}

TRO.pha = {
    ten: 'Pha nước ép', cach: 'Chạm quả để thả vào cốc, pha cho giống màu khách gọi rồi bấm Mời khách.',
    chay(api) {
        const QUA = [{ ten: 'Dâu', mau: [240, 60, 110] }, { ten: 'Chuối', mau: [255, 222, 45] }, { ten: 'Việt quất', mau: [55, 160, 238] }, { ten: 'Sữa', mau: [255, 250, 246] }]
        const DON = [[1, 0, 0, 1], [1, 1, 0, 0], [0, 1, 1, 0], [1, 0, 1, 0], [0, 0, 1, 1], [2, 1, 0, 0], [0, 1, 2, 0], [0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 0, 1]]
        const KHACH = ['heo', 'bo', 'tho', 'cuu', 'ga', 'gau'], DICH = 5
        const tron2 = (d) => { const n = d.reduce((a, b) => a + b, 0); if (!n) return null; return [0, 1, 2].map(k => Math.round(Math.exp(d.reduce((a, q, i) => a + q * Math.log(QUA[i].mau[k]), 0) / n))) }
        const rgb = (m, a = 1) => `rgba(${m.join()},${a})`
        const de = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 3), kho = [5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 2)
        const t = { don: [...de, ...kho].map(i => DON[i]), i: 0, coc: [0, 0, 0, 0], sai: 0, pha: 'vao' }, hat = taoHat()
        let gio = 0, dem = 0.5, day = 0, mauHien = [255, 255, 255], roi = [], mat = 'thuong', goiY = false, bam = [0, 0, 0, 0, 0, 0]
        const tong = () => t.coc.reduce((a, b) => a + b, 0), bao = () => api.tien(`Khách: ${Math.min(t.i, DICH)}/${DICH}. Nhầm ${t.sai}/3`)
        t.tha = (k) => { if (t.pha !== 'pha' || tong() >= 4) { if (t.pha === 'pha') api.keu(150, 0.12, 0, 'square', 0.08); return } bam[k] = 1; t.coc[k]++; roi.push({ k, y: 0 }); api.keu(480 + k * 90, 0.12, 0, 'sine', 0.3) }
        t.do = () => { if (t.pha !== 'pha') return; bam[4] = 1; t.coc = [0, 0, 0, 0]; roi = []; api.keu(240, 0.2, 0, 'sine', 0.3) }
        t.moi = () => {
            if (t.pha !== 'pha' || !tong()) return
            bam[5] = 1; const d = t.don[t.i], n = tong(), nd = d.reduce((a, b) => a + b, 0)
            if (t.coc.every((q, k) => q * nd === d[k] * n)) { mat = 'vui'; t.pha = 'uong'; dem = 1.3; hat.them('tim', 105, 90, 9); [659, 784, 988].forEach((q, i) => api.keu(q, 0.2, i * 0.08, 'square', 0.07)); t.i++; bao() }
            else { t.sai++; mat = 'dau'; goiY = true; bao(); api.keu(180, 0.35); if (t.sai >= 3) { t.pha = 'het'; api.thua('Pha nhầm 3 lần rồi') } else { t.pha = 'nham'; dem = 1.2 } }
        }
        bao()
        const coc = (c, x, y, s, mau, muc) => {
            c.save(); c.translate(x, y); c.scale(s, s); const hinh = () => { c.beginPath(); c.moveTo(-40, -62); c.lineTo(-30, 54); c.quadraticCurveTo(-29, 62, -20, 62); c.lineTo(20, 62); c.quadraticCurveTo(29, 62, 30, 54); c.lineTo(40, -62); c.closePath() }
            hinh(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); if (mau && muc > 0.01) { c.save(); c.clip(); c.fillStyle = mau; const h = 62 - 108 * muc; c.beginPath(); c.moveTo(-45, h); for (let q = -45; q <= 45; q += 9) c.lineTo(q, h + Math.sin(q / 9 + gio * 4) * 1.8); c.lineTo(45, 70); c.lineTo(-45, 70); c.fill(); c.restore() }
            hinh(); c.strokeStyle = '#d99ab3'; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke(); hopTron(c, -24, -44, 6, 74, 3, 'rgba(255,255,255,.6)'); c.restore()
        }
        const veNguyenLieu = (c, k, x, y, r) => {
            c.save(); c.translate(x, y); c.scale(r / 20, r / 20)
            if (k === 0) { c.beginPath(); c.moveTo(0, 20); c.bezierCurveTo(-26, 2, -18, -14, 0, -10); c.bezierCurveTo(18, -14, 26, 2, 0, 20); c.fillStyle = rgb(QUA[0].mau); c.fill(); for (const [a, b] of [[-8, -1], [0, 3], [8, -1], [-4, 9], [4, 9]]) bau(c, a, b, 1.3, 2, '#ffe08a'); for (const g of [-0.9, 0, 0.9]) bau(c, Math.sin(g) * 8, -12, 3.5, 7, '#4fa53a', g) }
            if (k === 1) { net(c, '#e0a91c', 14, () => c.arc(0, -12, 20, 0.35, Math.PI - 0.35)); net(c, '#ffde2d', 11, () => c.arc(0, -12, 20, 0.35, Math.PI - 0.35)); tron(c, -19, -5, 3.5, '#8a5a2b') }
            if (k === 2) for (const [a, b] of [[-9, 5], [9, 5], [0, -8]]) { tron(c, a, b, 11, '#3f7fd6'); tron(c, a - 3, b - 3, 3, 'rgba(255,255,255,.6)'); sao(c, a, b, 4, '#2c5ba3') }
            if (k === 3) { hopTron(c, -11, -10, 22, 30, 5, '#fff'); hopTron(c, -7, -20, 14, 12, 3, '#ffb0cb'); c.strokeStyle = '#d99ab3'; c.lineWidth = 2; c.beginPath(); c.roundRect(-11, -10, 22, 30, 5); c.stroke(); hopTron(c, -11, 0, 22, 9, 0, HONG) } c.restore()
        }
        moSan(400, 500, {
            xuong(x, y) { if (y > 318 && y < 414) t.tha(kep(Math.floor((x - 8) / 96), 0, 3)); else if (y > 424) x < 150 ? t.do() : t.moi() },
            phim(m, xuong) { const k = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(m); if (k < 0 && m !== 'Enter' && m !== 'Backspace') return false; if (xuong) k >= 0 ? t.tha(k) : m === 'Enter' ? t.moi() : t.do(); return true },
            ve(c, dt) {
                gio += dt; bam = bam.map(q => Math.max(0, q - dt * 6))
                if (t.pha !== 'pha' && t.pha !== 'het' && (dem -= dt) <= 0) { if (t.pha === 'uong') { t.coc = [0, 0, 0, 0]; roi = []; if (t.i >= DICH) { t.pha = 'het'; api.thang() } else { t.pha = 'vao'; dem = 0.5; goiY = false } } else { t.pha = 'pha'; mat = 'thuong' } if (t.pha === 'vao') mat = 'thuong' }
                const m = tron2(t.coc); if (m) mauHien = tong() === 1 && day < 0.03 ? m : mauHien.map((q, k) => q + (m[k] - q) * Math.min(1, dt * 7)); day += ((t.pha === 'uong' && dem < 0.8 ? 0 : tong() / 4) - day) * Math.min(1, dt * 7)
                hopTron(c, 0, 0, 400, 500, 12, '#fdf6e6'); c.save(); c.beginPath(); c.roundRect(0, 0, 400, 500, 12); c.clip()
                for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#fff' : HONG; c.beginPath(); c.roundRect(i * 40, -12, 40, 48, 12); c.fill() }
                const d = t.don[Math.min(t.i - (t.pha === 'uong' || (t.pha === 'het' && t.i >= DICH) ? 1 : 0), DICH - 1)], x = 105 - (t.pha === 'vao' ? dem * 500 : 0), kh = KHACH[t.don.indexOf(d) % KHACH.length]
                c.save(); c.translate(x, 214 - Math.abs(Math.sin(gio * (mat === 'vui' ? 9 : 2.5))) * (mat === 'vui' ? 12 : 3)); c.scale(kh === 'tho' ? 1 : 1.18, kh === 'tho' ? 1 : 1.18); veThu(c, kh, { mat, nhin: 0.5 }, gio); c.restore()
                hopTron(c, 0, 204, 400, 100, 0, '#c98a55'); hopTron(c, 0, 204, 400, 14, 0, '#e0a872')
                // Bóng nói: màu khách gọi
                if (t.pha !== 'vao') { hopTron(c, 178, 52, 132, 138, 18, '#fff'); c.beginPath(); c.moveTo(182, 108); c.lineTo(160, 122); c.lineTo(182, 132); c.fillStyle = '#fff'; c.fill(); coc(c, 244, goiY ? 110 : 121, goiY ? 0.68 : 0.86, rgb(tron2(d)), 0.8); if (goiY) { const n = d.reduce((a, b) => a + b, 0); let i = 0; d.forEach((q, k) => { for (let j = 0; j < q; j++) veNguyenLieu(c, k, 244 + (i++ - (n - 1) / 2) * 34, 169, 12) }) } }
                coc(c, 350, 232, 1.02, rgb(mauHien), day); for (const r of roi) { r.y += dt * 420; if (r.y < 120) veNguyenLieu(c, r.k, 350, 90 + r.y, 14) } roi = roi.filter(r => r.y < 120)
                for (let i = 0; i < 4; i++) tron(c, 326 + i * 16, 312, 5, i < tong() ? HONG : '#ffd3e2')
                QUA.forEach((q, k) => { const a = 8 + k * 97, s = bam[k] * 4; hopTron(c, a, 324 + s, 92, 88, 14, '#fff'); veNguyenLieu(c, k, a + 46, 357 + s, 21); c.fillStyle = CHU_DAM; c.font = `700 15px ${CHU}`; c.fillText(q.ten, a + 46, 397 + s) })
                hopTron(c, 8, 428 + bam[4] * 4, 134, 60, 14, '#ffd3e2'); c.fillStyle = CHU_DAM; c.font = `700 19px ${CHU}`; c.fillText('Đổ đi', 75, 459 + bam[4] * 4); const duoc = tong() > 0 && t.pha === 'pha'; hopTron(c, 152, 428 + bam[5] * 4, 240, 60, 14, duoc ? '#d3266a' : '#f3b6cb'); c.fillStyle = '#fff'; c.fillText('Mời khách', 272, 459 + bam[5] * 4)
                hat.ve(c, dt); c.restore()
            },
        })
        return t
    },
}

const THU_TU_TRO = ['cau', 'dua', 'dau', 'bong', 'bai', 'pha', 'ran', 'kim', 'so']
const troCua = i => TRO[CAU_HINH.diem[i].tro] || TRO[THU_TU_TRO[i % THU_TU_TRO.length]]
