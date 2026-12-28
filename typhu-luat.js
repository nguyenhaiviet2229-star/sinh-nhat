// Luật cờ tỷ phú nông trại. Mọi máy cùng chạy đúng bộ luật này trên trạng thái chung, không phụ thuộc giao diện
const LUAT = (() => {
    const dat = (ten, n, gia, hinh) => ({ l: 'dat', ten, n, gia, hinh }), ao = ten => ({ l: 'ao', ten, gia: 200 }), the = { l: 'the', ten: 'Thẻ may rủi' }
    const O = [
        { l: 'dau', ten: 'Cổng trại' }, dat('Cà Rốt', 0, 60, 'q2'), the, dat('Bắp Cải', 0, 80, 'q4'), ao('Ao Sen'), dat('Cà Tím', 1, 100, 'q3'),
        { l: 'tu', ten: 'Chuồng nhốt' }, dat('Cà Chua', 1, 120, 'chua'), dat('Ruộng Ngô', 2, 140, 'q1'), the, dat('Ruộng Lúa', 2, 160, 'lua'), ao('Ao Vịt'), dat('Vườn Cam', 3, 180, 'cam'), dat('Vườn Táo', 3, 190, 'q0'), the, dat('Vườn Đào', 3, 200, 'dao'),
        { l: 'hoi', ten: 'Lễ hội' }, dat('Chuồng Gà', 4, 220, 'ga'), dat('Chuồng Thỏ', 4, 230, 'tho'), ao('Hồ Cá'), dat('Chuồng Heo', 4, 240, 'heo'), the,
        { l: 'xe', ten: 'Bến xe' }, dat('Đồi Chè', 5, 260, 'che'), dat('Đồi Hoa', 5, 280, 'hoa'), the, dat('Trại Cừu', 6, 300, 'cuu'), ao('Suối Mát'), dat('Trại Bò', 6, 320, 'bo'), { l: 'thue', ten: 'Thuế' }, dat('Cối Xay', 7, 360, 'coi'), dat('Nhà Kính', 7, 400, 'kinh'),
    ]
    const NHA = ['Đất trống', 'Lều rơm', 'Nhà gỗ', 'Nhà kho', 'Biệt thự']
    const HE = [0.2, 0.6, 1.2, 2, 3.2], AO = [50, 100, 200, 400], LUONG = 200, PHAT = 100, TOI_DA = 4
    const THE = [
        { chu: 'Được mùa ngô! Nhận 150 xu.', xu: 150 }, { chu: 'Gà đẻ trứng vàng. Nhận 100 xu.', xu: 100 }, { chu: 'Bán sữa ở chợ phiên. Nhận 200 xu.', xu: 200 },
        { chu: 'Gà phá vườn nhà bên. Đền 100 xu.', xu: -100 }, { chu: 'Máy cày hỏng giữa đường. Sửa hết 150 xu.', xu: -150 },
        { chu: 'Sinh nhật bạn! Mỗi người mừng 50 xu.', mung: 50 }, { chu: 'Mái nhà dột. Trả 40 xu cho mỗi cấp nhà đang có.', nha: 40 },
        { chu: 'Về Cổng trại nhận lương.', toi: 0 }, { chu: 'Đi dự Lễ hội.', toi: 16 }, { chu: 'Lên xe ra Bến xe.', toi: 22 },
        { chu: 'Bị chó đuổi, chạy lùi 3 ô.', di: -3 }, { chu: 'Thuận gió, tiến 2 ô.', di: 2 }, { chu: 'Trộm dưa bị bắt! Vào Chuồng nhốt.', tu: 1 },
        { chu: 'Nhặt được chìa khoá. Dùng để ra Chuồng nhốt một lần.', ve: 1 }, { chu: 'Cả làng giúp bạn xây nhà: một ô lên 1 cấp miễn phí.', xay: 1 }, { chu: 'Bão về! Nhà to nhất của đối thủ giàu nhất bị hạ 1 cấp.', bao: 1 },
    ]
    const tron10 = n => Math.round(n / 10) * 10
    const giaXay = o => tron10(O[o].gia * 0.6)
    const von = (o, l) => O[o].gia + (l || 0) * giaXay(o)
    const giaBan = (o, l) => tron10(von(o, l) * 0.6)
    const giaMuaLai = (o, l) => tron10(von(o, l) * 1.6)
    const cua = (s, id) => Object.keys(s.dat).filter(o => s.dat[o].c === id).map(Number)
    const nhom = n => O.flatMap((x, i) => x.l === 'dat' && x.n === n ? [i] : [])
    const duNhom = (s, id, n) => nhom(n).every(o => s.dat[o] && s.dat[o].c === id)
    const soNhom = (s, id) => [0, 1, 2, 3, 4, 5, 6, 7].filter(n => duNhom(s, id, n)).length
    const soAo = (s, id) => cua(s, id).filter(o => O[o].l === 'ao').length
    function thue(s, o, id = s.dat[o] && s.dat[o].c, l = s.dat[o] ? s.dat[o].l : 0) {
        let n = O[o].l === 'ao' ? AO[Math.max(1, soAo(s, id)) - 1] : tron10(O[o].gia * HE[l]) * (duNhom(s, id, O[o].n) ? 2 : 1)
        if (s.le && s.le.o === o) n *= s.le.x
        return n
    }
    const taiSan = (s, p) => p.xu + cua(s, p.id).reduce((a, o) => a + von(o, s.dat[o].l), 0)
    const capToiDa = p => p.qua ? 3 : 1

    const phongMoi = () => ({ v: 0, gd: 'cho', ng: [], opt: { xu: 2000, vong: 20 }, sk: [], seq: 0, rnd: 1, rc: [] })
    const DS_THU = ['meo', 'cun', 'tho', 'gau', 'truc', 'ech', 'heo', 'ga', 'bo', 'cuu']

    // Trả về trạng thái mới, hoặc null nếu hành động không hợp lệ (đã cũ, không phải lượt mình...)
    function lam(s0, a) {
        const s = JSON.parse(JSON.stringify(s0)), song = () => s.ng.filter(p => !p.chet), nguoi = id => s.ng.find(p => p.id === id)
        s.rnd = (Math.imul(s.rnd ^ (a.r || 0), 1597334677) + 12345) >>> 0
        const ng = () => { s.rnd = (s.rnd + 0x6D2B79F5) >>> 0; let t = s.rnd; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 }
        const chon = ds => ds[ng() * ds.length | 0], sk = (t, o) => s.sk.push({ t, i: ++s.seq, ...o })
        const xong = () => { s.v++; s.sk = s.sk.slice(-70); s.rc = [...s.rc, a.r].slice(-8); return s }

        /* Phòng chờ */
        if (a.k === 've') { const p = nguoi(a.p); if (!p || !p.treo) return null; p.treo = false; p.roi = false; return xong() }
        if (a.k === 'ra') {
            const p = nguoi(a.p); if (!p) return null
            if (s.gd === 'choi') { if (p.roi) return null; p.treo = p.roi = true } else s.ng = s.ng.filter(q => q !== p)
            return xong()
        }
        if (a.k === 'vao') {
            const p = nguoi(a.p)
            if (p) { if (s.gd !== 'cho') { if (!p.treo) return null; p.treo = p.roi = false; return xong() } } else if (s.gd !== 'cho' || s.ng.length >= TOI_DA) return null
            const q = p || { id: a.p }, ban = s.ng.filter(x => x !== q)
            q.ten = String(a.ten || 'Bạn').slice(0, 16); q.thu = DS_THU.includes(a.thu) && !ban.some(x => x.thu === a.thu) ? a.thu : DS_THU.find(t => !ban.some(x => x.thu === t))
            if (!p) { q.mau = [0, 1, 2, 3].find(m => !ban.some(x => x.mau === m)); s.ng.push(q) }
            return xong()
        }
        if (s.gd === 'cho') {
            if (a.k === 'may') { if (s.ng.length >= TOI_DA) return null; const thu = DS_THU.filter(t => !s.ng.some(x => x.thu === t)), t = chon(thu); s.ng.push({ id: 'may' + (s.v + 1), ten: 'Máy ' + (s.ng.filter(p => p.bot).length + 1), thu: t, bot: true, mau: [0, 1, 2, 3].find(m => !s.ng.some(x => x.mau === m)) }); return xong() }
            if (a.k === 'boMay') { const p = nguoi(a.id); if (!p || !p.bot) return null; s.ng = s.ng.filter(q => q !== p); return xong() }
            if (a.k === 'opt') { if ([1500, 2000, 3000].includes(a.xu)) s.opt.xu = a.xu; if ([12, 20, 30, 0].includes(a.vong)) s.opt.vong = a.vong; return xong() }
            if (a.k !== 'batDau' || s.ng.length < 2) return null
            for (let i = s.ng.length - 1; i > 0; i--) { const j = ng() * (i + 1) | 0;[s.ng[i], s.ng[j]] = [s.ng[j], s.ng[i]] }
            s.ng.forEach(p => Object.assign(p, { xu: s.opt.xu, o: 0, tu: 0, ve: 0, bay: false, chet: false, qua: false, treo: false, roi: false }))
            Object.assign(s, { gd: 'choi', dat: {}, le: null, luot: 0, vong: 1, doi: 0, diLai: false, no: null, kq: null, sk: [] })
            sk('dau', {}); vaoLuot(); return xong()
        }
        if (s.gd === 'het') { if (a.k !== 'choiLai') return null; Object.assign(s, { gd: 'cho', ng: s.ng.filter(p => !p.roi), sk: [], dat: {}, kq: null }); return xong() }

        /* Trong ván */
        const p = s.ng[s.luot]
        if (a.k === 'auto') { if (a.v !== s0.v) return null; if (a.treo && !p.bot) p.treo = true; a = { ...a, ...mayNghi(s) } } else { if (a.p !== p.id) return null; p.treo = p.roi = false }

        function vaoLuot() { const q = s.ng[s.luot]; s.pha = q.bay && !q.tu ? 'bay' : 'do'; sk('luot', { p: q.id }) }
        function hetLuot() {
            if (s.gd !== 'choi') return
            s.doi = 0; s.diLai = false; s.no = null
            const cu = s.luot; do s.luot = (s.luot + 1) % s.ng.length; while (s.ng[s.luot].chet)
            if (s.luot <= cu) { s.vong++; if (s.opt.vong && s.vong > s.opt.vong) return ketThuc('vong') }
            vaoLuot()
        }
        function hetBuoc() { if (s.gd !== 'choi') return; if (s.diLai && !p.tu && !p.chet) { s.diLai = false; vaoLuot() } else hetLuot() }
        function ketThuc(ly, id) {
            s.gd = 'het'; s.pha = null
            const ds = s.ng.map(q => ({ id: q.id, ts: q.chet ? 0 : taiSan(s, q), chet: q.chet || 0 })).sort((x, y) => (y.id === id) - (x.id === id) || (x.chet ? 1 : 0) - (y.chet ? 1 : 0) || y.ts - x.ts || y.chet - x.chet)
            s.kq = { ly, ds }; sk('ket', { p: ds[0].id })
        }
        function vaoTu() { p.o = 6; p.tu = 3; s.diLai = false; sk('tu', { p: p.id }); hetLuot() }
        function nhan(q, n, ly) { q.xu += n; sk('tien', { p: q.id, n, ly }) }
        function di(k) { const cu = p.o; p.o = (cu + k + 32) % 32; sk('di', { p: p.id, k }); if (k > 0 && cu + k >= 32) { p.qua = true; nhan(p, LUONG, 'luong') } dung() }
        function toi(o) { const vong = o <= p.o; p.o = o; sk('bay', { p: p.id, o }); if (vong) { p.qua = true; nhan(p, LUONG, 'luong') } dung() }
        function tra(n, id, sau) {
            if (n <= 0) return tiep(sau)
            if (p.xu >= n) { p.xu -= n; if (id) { nguoi(id).xu += n; sk('tra', { p: p.id, d: id, n }) } else sk('tien', { p: p.id, n: -n }); return tiep(sau) }
            if (p.xu + cua(s, p.id).reduce((t, o) => t + giaBan(o, s.dat[o].l), 0) >= n) { s.pha = 'no'; s.no = { n, d: id || null, sau }; return }
            // Phá sản: chủ nợ nhận phần còn vét được, đất về lại làng
            const con = p.xu + cua(s, p.id).reduce((t, o) => t + giaBan(o, s.dat[o].l), 0)
            p.xu = 0; for (const o of cua(s, p.id)) { delete s.dat[o]; if (s.le && s.le.o === o) s.le = null }
            p.chet = s.ng.filter(q => q.chet).length + 1; s.no = null; sk('chet', { p: p.id }); if (id && con) nhan(nguoi(id), con)
            const c = song(); if (c.length === 1) ketThuc('phasan', c[0].id); else if (!c.some(q => !q.bot)) ketThuc('hetNguoi'); else hetLuot()
        }
        function tiep(sau) {
            s.no = null
            if (sau === 'mualai' && O[p.o].l === 'dat' && s.dat[p.o] && s.dat[p.o].l < 4 && p.xu >= giaMuaLai(p.o, s.dat[p.o].l)) { s.pha = 'mualai'; return }
            hetBuoc()
        }
        function ganDat(o, l) {
            s.dat[o] = { c: p.id, l }; sk('dat', { o, c: p.id, l })
            if (soNhom(s, p.id) >= 3) ketThuc('nhom', p.id); else if (soAo(s, p.id) === 4) ketThuc('ao', p.id)
        }
        function rutThe() {
            const i = ng() * THE.length | 0, t = THE[i]; sk('the', { p: p.id, c: i })
            if (t.xu > 0) { nhan(p, t.xu); return hetBuoc() }
            if (t.xu) return tra(-t.xu, null, 'het')
            if (t.mung) { for (const q of song()) if (q !== p) { const n = Math.min(q.xu, t.mung); if (n) { q.xu -= n; p.xu += n; sk('tra', { p: q.id, d: p.id, n }) } } return hetBuoc() }
            if (t.nha) return tra(cua(s, p.id).reduce((x, o) => x + s.dat[o].l, 0) * t.nha, null, 'het')
            if (t.toi !== undefined) return toi(t.toi)
            if (t.di) return di(t.di)
            if (t.tu) return vaoTu()
            if (t.ve) p.ve++
            if (t.xay) { const ds = cua(s, p.id).filter(o => O[o].l === 'dat' && s.dat[o].l < 3); if (ds.length) { const o = chon(ds); s.dat[o].l++; sk('dat', { o, c: p.id, l: s.dat[o].l }) } }
            if (t.bao) { const q = song().filter(x => x !== p && cua(s, x.id).some(o => s.dat[o].l)).sort((x, y) => taiSan(s, y) - taiSan(s, x))[0]; if (q) { const o = cua(s, q.id).sort((x, y) => s.dat[y].l - s.dat[x].l || O[y].gia - O[x].gia)[0]; s.dat[o].l--; sk('dat', { o, c: q.id, l: s.dat[o].l, bao: 1 }) } }
            hetBuoc()
        }
        function dung() {
            const o = p.o, x = O[o], d = s.dat[o]
            if (x.l === 'tu') return vaoTu()
            if (x.l === 'hoi') { if (cua(s, p.id).length) { s.pha = 'le'; return } return hetBuoc() }
            if (x.l === 'xe') { p.bay = true; sk('xe', { p: p.id }); return hetBuoc() }
            if (x.l === 'the') return rutThe()
            if (x.l === 'thue') return tra(tron10(Math.min(taiSan(s, p) * 0.1, p.xu * 0.2)), null, 'het')
            if (x.l === 'dau') return hetBuoc()
            if (!d) { if (p.xu >= x.gia) { s.pha = 'mua'; return } sk('thieu', { p: p.id }); return hetBuoc() }
            if (d.c === p.id) { if (x.l === 'dat' && d.l < 4 && (d.l === 3 || d.l < capToiDa(p)) && p.xu >= giaXay(o)) { s.pha = 'nang'; return } return hetBuoc() }
            tra(thue(s, o), d.c, 'mualai')
        }

        const o = p.o
        if (a.k === 'do') {
            if (s.pha === 'bay') p.bay = false; else if (s.pha !== 'do') return null
            const x = 1 + (ng() * 6 | 0), y = 1 + (ng() * 6 | 0); sk('do', { p: p.id, x, y })
            if (p.tu) { if (x === y || --p.tu === 0) { p.tu = 0; sk('raTu', { p: p.id }); di(x + y) } else hetLuot(); return xong() }
            if (x === y) { if (++s.doi === 3) { vaoTu(); return xong() } s.diLai = true }
            di(x + y)
        } else if (a.k === 'phat') { if (s.pha !== 'do' || !p.tu || p.xu < PHAT) return null; p.xu -= PHAT; p.tu = 0; sk('tien', { p: p.id, n: -PHAT }); sk('raTu', { p: p.id }) }
        else if (a.k === 'dungVe') { if (s.pha !== 'do' || !p.tu || !p.ve) return null; p.ve--; p.tu = 0; sk('raTu', { p: p.id }) }
        else if (a.k === 'bay') { if (s.pha !== 'bay' || !(a.o >= 0 && a.o < 32) || a.o === o) return null; p.bay = false; toi(a.o) }
        else if (a.k === 'mua') {
            const l = O[o].l === 'ao' ? 0 : a.l | 0; if (s.pha !== 'mua' || l < 0 || l > capToiDa(p) || p.xu < von(o, l)) return null
            p.xu -= von(o, l); sk('tien', { p: p.id, n: -von(o, l) }); ganDat(o, l); hetBuoc()
        } else if (a.k === 'nang') {
            const d = s.dat[o], n = (a.l - (d ? d.l : 0)) * giaXay(o); if (s.pha !== 'nang' || !(a.l > d.l) || !(d.l === 3 ? a.l === 4 : a.l <= capToiDa(p)) || p.xu < n) return null
            p.xu -= n; sk('tien', { p: p.id, n: -n }); ganDat(o, a.l); hetBuoc()
        } else if (a.k === 'mualai') {
            if (s.pha !== 'mualai') return null
            const d = s.dat[o], n = giaMuaLai(o, d.l); if (p.xu < n) return null
            p.xu -= n; nguoi(d.c).xu += n; sk('tra', { p: p.id, d: d.c, n, mua: 1 }); if (s.le && s.le.o === o) s.le = null; ganDat(o, d.l); hetBuoc()
        } else if (a.k === 'bo') { if (!['mua', 'nang', 'mualai'].includes(s.pha)) return null; hetBuoc() }
        else if (a.k === 'le') { if (s.pha !== 'le' || !s.dat[a.o] || s.dat[a.o].c !== p.id) return null; s.le = { o: a.o, x: s.le && s.le.o === a.o ? Math.min(4, s.le.x + 1) : 2 }; sk('le', { ...s.le }); hetBuoc() }
        else if (a.k === 'ban') {
            const d = s.dat[a.o]; if (s.pha !== 'no' || !d || d.c !== p.id) return null
            const n = giaBan(a.o, d.l); delete s.dat[a.o]; if (s.le && s.le.o === a.o) s.le = null; sk('dat', { o: a.o, c: null, l: 0 }); nhan(p, n)
            if (p.xu >= s.no.n) tra(s.no.n, s.no.d, s.no.sau)
        } else return null
        return xong()
    }

    // Máy chọn nước đi, cũng dùng để đánh hộ người vắng mặt
    function mayNghi(s) {
        const p = s.ng[s.luot], o = p.o, giu = 200, sapDu = q => O[q].l === 'dat' ? nhom(O[q].n).every(x => x === q || (s.dat[x] && s.dat[x].c === p.id)) : soAo(s, p.id) >= 2
        if (s.pha === 'do') return p.tu && p.ve ? { k: 'dungVe' } : p.tu && p.xu > 700 && s.vong < 14 ? { k: 'phat' } : { k: 'do' }
        if (s.pha === 'bay') { const ds = O.map((_, i) => i).filter(i => i !== o && O[i].gia && !s.dat[i] && p.xu >= O[i].gia + giu).sort((x, y) => sapDu(y) - sapDu(x) || O[y].gia - O[x].gia); return ds.length ? { k: 'bay', o: ds[0] } : { k: 'do' } }
        if (s.pha === 'mua') { if (p.xu < O[o].gia + (sapDu(o) ? 0 : 80)) return { k: 'bo' }; let l = 0; while (O[o].l === 'dat' && l < capToiDa(p) && p.xu - von(o, l + 1) >= giu) l++; return { k: 'mua', l } }
        if (s.pha === 'nang') { const c = s.dat[o].l; if (p.xu - giaXay(o) < giu) return { k: 'bo' }; let l = c + 1; while (c < 3 && l < capToiDa(p) && p.xu - (l + 1 - c) * giaXay(o) >= giu) l++; return { k: 'nang', l } }
        if (s.pha === 'mualai') { const n = giaMuaLai(o, s.dat[o].l); return p.xu - n >= giu && (sapDu(o) || duNhom(s, s.dat[o].c, O[o].n) || p.xu > n * 3.5) ? { k: 'mualai' } : { k: 'bo' } }
        if (s.pha === 'le') return { k: 'le', o: cua(s, p.id).sort((x, y) => thue(s, y) - thue(s, x))[0] }
        const thieu = s.no.n - p.xu, ds = cua(s, p.id).map(x => ({ x, n: giaBan(x, s.dat[x].l) })).sort((x, y) => x.n - y.n)
        return { k: 'ban', o: (ds.find(d => d.n >= thieu) || ds[ds.length - 1]).x }
    }
    return { O, NHA, THE, DS_THU, TOI_DA, PHAT, LUONG, lam, phongMoi, thue, von, giaXay, giaBan, giaMuaLai, taiSan, cua, capToiDa, duNhom, soNhom, soAo, nhom, AO }
})()
if (typeof module !== 'undefined') module.exports = LUAT
