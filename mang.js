// Tài khoản và trại chơi chung, chạy trên Firebase (Authentication + Realtime Database). Địa chỉ nằm ở mayChu trong cauhinh.js
const MANG = (() => {
    const hoi = new URLSearchParams(location.search), THU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && hoi.get('mc') === 'thu'
    const C = THU ? { url: 'http://127.0.0.1:9000', ns: 'demo-nt-default-rtdb', khoa: 'thu', id: 'http://127.0.0.1:9099/identitytoolkit.googleapis.com', tk: 'http://127.0.0.1:9099/securetoken.googleapis.com' }
        : { url: CAU_HINH.mayChu.url.replace(/\/$/, ''), khoa: CAU_HINH.mayChu.khoa, id: 'https://identitytoolkit.googleapis.com', tk: 'https://securetoken.googleapis.com' }
    const KY_TU = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', GIO = { '.sv': 'timestamp' }, TOI_DA = 4
    const kho = { doc(k) { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, ghi(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch {} } }
    const ngauNhien = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), v => KY_TU[v % KY_TU.length]).join('')
    class Loi extends Error {}
    async function tai(u, o = {}, han = 12000) { const k = new AbortController(), h = setTimeout(() => k.abort(), han); try { return await fetch(u, { ...o, signal: k.signal, cache: 'no-store' }) } catch { throw new Loi('Không nối được mạng, thử lại nhé') } finally { clearTimeout(h) } }

    /* Tài khoản: chỉ giữ mã phiên trên máy, không bao giờ lưu mật khẩu */
    let tk = kho.doc('nt-tai-khoan'), the = '', hetThe = 0, dangLay = null
    const LOI = { EMAIL_EXISTS: 'Tên này có người dùng rồi, chọn tên khác nhé', EMAIL_NOT_FOUND: 'Sai tên hoặc mật khẩu', INVALID_PASSWORD: 'Sai tên hoặc mật khẩu', INVALID_LOGIN_CREDENTIALS: 'Sai tên hoặc mật khẩu', WEAK_PASSWORD: 'Mật khẩu cần ít nhất 6 ký tự', TOO_MANY_ATTEMPTS_TRY_LATER: 'Thử sai nhiều lần quá, đợi vài phút nhé', USER_DISABLED: 'Tài khoản này đã bị khoá' }
    const gonTen = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, '')
    function nhanThe(j) { the = j.idToken || j.id_token; hetThe = Date.now() + (+(j.expiresIn || j.expires_in) - 300) * 1000; tk.rt = j.refreshToken || j.refresh_token; kho.ghi('nt-tai-khoan', tk) }
    async function taiKhoan(kieu, ten, mk) {
        ten = ten.trim().replace(/\s+/g, ' '); const g = gonTen(ten)
        if (!/^[a-z0-9._-]{3,20}$/.test(g)) throw new Loi('Tên cần 3 đến 20 chữ hoặc số'); if (mk.length < 6) throw new Loi('Mật khẩu cần ít nhất 6 ký tự')
        const r = await tai(`${C.id}/v1/accounts:${kieu}?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: `${g}@nongtrai.example`, password: mk, returnSecureToken: true }) }), j = await r.json().catch(() => ({}))
        if (!r.ok) { const m = String(j.error && j.error.message || '').split(' ')[0]; throw new Loi(LOI[m] || 'Chưa làm được, thử lại sau nhé') }
        tk = { uid: j.localId, ten }; nhanThe(j)
        if (kieu === 'signUp') await goi(`nguoi/${tk.uid}/ten`, 'PUT', ten); else { const cu = await goi(`nguoi/${tk.uid}/ten`); if (cu) { tk.ten = cu; kho.ghi('nt-tai-khoan', tk) } else await goi(`nguoi/${tk.uid}/ten`, 'PUT', ten) }
    }
    async function layThe() {
        if (!tk) throw new Loi('Bạn cần đăng nhập'); if (the && Date.now() < hetThe) return the
        return dangLay ||= (async () => {
            try {
                const r = await tai(`${C.tk}/v1/token?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: tk.rt }) })
                if (r.status === 400) { thoat(); throw new Loi('Phiên đăng nhập đã hết, đăng nhập lại nhé') } if (!r.ok) throw new Loi('Không nối được mạng, thử lại nhé')
                nhanThe(await r.json()); return the
            } finally { dangLay = null }
        })()
    }
    function thoat() { tk = null; the = ''; kho.ghi('nt-tai-khoan', null); kho.ghi('nt-phong', null) }

    const duong = async p => `${C.url}/${p}.json?auth=${await layThe()}${C.ns ? `&ns=${C.ns}` : ''}`
    class TuChoi extends Loi {}
    async function goi(p, method = 'GET', than, giu = false) {
        const r = await tai(await duong(p), { method, body: than === undefined ? undefined : JSON.stringify(than), keepalive: giu })
        if (r.status === 401 || r.status === 403 || r.status === 400) throw new TuChoi('Không được phép'); if (!r.ok) throw new Loi('Máy chủ đang bận, thử lại nhé'); return r.json()
    }
    let lech = 0
    async function chinhGio() { const a = Date.now(); await goi(`nguoi/${tk.uid}/luc`, 'PUT', GIO); const b = Date.now(), v = await goi(`nguoi/${tk.uid}/luc`); if (typeof v === 'number') lech = v - (a + b) / 2 }

    /* Tạo, tìm và vào trại */
    async function dsTrai() { const d = await goi(`nguoi/${tk.uid}/trai`) || {}; return Promise.all(Object.keys(d).map(async ma => ({ ma, ten: await goi(`trai/${ma}/ten`) || 'Trại chung', nguoi: Object.keys(await goi(`trai/${ma}/cho`) || {}).length }))) }
    async function taoTrai(d) {
        for (let i = 0; i < 6; i++) {
            const ma = ngauNhien(6)
            try { await goi(`trai/${ma}/chu`, 'PUT', tk.uid) } catch (e) { if (e instanceof TuChoi) continue; throw e }
            await goi(`trai/${ma}/cho/n0`, 'PUT', tk.uid); await goi(`trai/${ma}/ten`, 'PUT', `Trại của ${tk.ten}`); await goi(`trai/${ma}/d`, 'PUT', d); await goi(`nguoi/${tk.uid}/trai/${ma}`, 'PUT', true); return ma
        }
        throw new Loi('Chưa tạo được trại, thử lại nhé')
    }
    async function vaoTrai(ma) {
        ma = ma.trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(ma)) throw new Loi('Mã trại gồm 6 chữ và số')
        const cho = await goi(`trai/${ma}/cho`); if (!cho) throw new Loi('Không có trại nào mang mã này')
        if (!Object.values(cho).includes(tk.uid)) {
            let duoc = false; for (let i = 0; i < TOI_DA && !duoc; i++) if (!cho['n' + i]) try { await goi(`trai/${ma}/cho/n${i}`, 'PUT', tk.uid); duoc = true } catch (e) { if (!(e instanceof TuChoi)) throw e }
            if (!duoc) throw new Loi(`Trại này đủ ${TOI_DA} người rồi`)
        }
        await goi(`nguoi/${tk.uid}/trai/${ma}`, 'PUT', true); return ma
    }
    async function roiTrai(ma) { const cho = await goi(`trai/${ma}/cho`) || {}; for (const k in cho) if (cho[k] === tk.uid) await goi(`trai/${ma}/cho/${k}`, 'DELETE'); await goi(`nguoi/${tk.uid}/trai/${ma}`, 'DELETE') }

    /* Đồng bộ. Mỗi ô đất có số thứ tự v, máy chủ chỉ nhận số kế tiếp nên hai người không thể hái trùng một cây.
       Xu và kinh nghiệm gửi dạng cộng thêm để không đè lên phần của người khác */
    const chep = q => { const r = { ...q }; delete r.v; return r }, ky = q => q && q.l && q.l !== 'trong' ? [q.l, q.k || '', q.s || 0, q.e || 0, q.w || 0, q.m || 0].join('|') : ''
    // Dữ liệu ban đầu của trại, lấy từ trại đang chơi một mình
    function goiTrai(t, tong) { const d = { xu: Math.round(t.xu), xp: Math.round(tong), o: {}, don: {}, dat: {}, xes: {}, giup: {} }; for (const i in t.o) d.o['c' + i] = { ...JSON.parse(JSON.stringify(t.o[i])), v: 1 }; t.don.slice(0, 3).forEach((q, i) => { d.don['d' + i] = { ...q, id: ngauNhien(6) } }); for (const k of t.dat) d.dat['m' + k] = true; for (const k of t.xes) d.xes[k] = true; for (const k of t.giup) d.giup[k] = true; return d }
    function moTrai(ma, t, khi) {
        let S = null, nen = null, bay = null, nguon = null, noi = false, dong = false, luc = Date.now(), dangMo = false, guiCho = false, choLau = 1500
        const may = kho.doc('nt-may') || ngauNhien(8), khoaMay = `${tk.uid}_${may}`; kho.ghi('nt-may', may)
        let so = Date.now()
        const D = () => S.d ||= {}, taoNen = () => ({ o: new Map(Object.keys(t.o).map(i => [i, ky(t.o[i])])), xu: t.xu, xp: khi.tong(), don: t.don.map(q => ({ id: q.id, c: q.c })) })
        function datLai() { // lấy nguyên trạng thái trên máy chủ
            const d = D(); for (const i in t.o) delete t.o[i]; for (const k in d.o || {}) if (d.o[k].l !== 'trong') t.o[k.slice(1)] = chep(d.o[k])
            t.xu = d.xu || 0; khi.datTong(d.xp || 0); t.don = [0, 1, 2].map(i => d.don && d.don['d' + i]).filter(Boolean).map(q => ({ ...q })); t.dat = Object.keys(d.dat || {}).map(k => +k.slice(1)); t.xes = Object.keys(d.xes || {}); t.giup = Object.keys(d.giup || {})
            bay = null; nen = taoNen(); khi.lon()
        }
        // Lượt đang gửi đã xong. Nếu lúc đó có người làm trùng ô thì lấy lại trạng thái đúng
        function xongBay() { const h = bay && bay.huy; bay = null; if (h) { datLai(); khi.truot() } }
        function tron(oDoi) { // trộn thay đổi của người khác vào, giữ lại việc mình vừa làm chưa kịp gửi
            let trung = false; const d = D(), duXu = t.xu - nen.xu, duXp = khi.tong() - nen.xp, truoc = nen.xp
            nen.xu = (d.xu || 0) + (bay ? bay.xu : 0); nen.xp = (d.xp || 0) + (bay ? bay.xp : 0); t.xu = nen.xu + duXu; if (nen.xp !== truoc) khi.datTong(nen.xp + duXp)
            for (const i of oDoi || new Set([...nen.o.keys(), ...Object.keys(d.o || {}).map(k => k.slice(1))])) {
                if (bay && bay.o.has(i)) continue; const q = d.o && d.o['c' + i], m = ky(q), cu = t.o[i]; if (m === (nen.o.get(i) || '')) continue; if (ky(cu) !== (nen.o.get(i) || '')) trung = true
                nen.o.set(i, m); if (ky(cu) === m) continue; if (m) t.o[i] = chep(q); else delete t.o[i]; khi.o(+i, cu, t.o[i])
            }
            if (trung) { if (bay) bay.huy = true; else { datLai(); khi.truot(); return } }
            for (let j = 0; j < 3; j++) { const q = d.don && d.don['d' + j], a = t.don[j], n = nen.don[j]; if (!q || (bay && bay.don.has(j))) continue; if (n && n.id !== q.id) { t.don[j] = { ...q }; nen.don[j] = { id: q.id, c: q.c } } else if (n && a && a.id === n.id && n.c !== q.c) { a.c = q.c + a.c - n.c; n.c = q.c } }
            for (const [ten, doi] of [['dat', k => +k.slice(1)], ['xes', k => k], ['giup', k => k]]) for (const k in d[ten] || {}) if (!t[ten].includes(doi(k))) t[ten].push(doi(k))
            khi.lon()
        }
        function gan(p, v) { const k = p.split('/').filter(Boolean); if (!k.length) { S = v || {}; return } let o = S; for (const a of k.slice(0, -1)) o = o[a] && typeof o[a] === 'object' ? o[a] : (o[a] = {}); if (v === null) delete o[k.at(-1)]; else o[k.at(-1)] = v }
        function nhan(e, patch) {
            luc = Date.now(); const { path, data } = JSON.parse(e.data), lanDau = !S || path === '/' && !patch
            const cac = patch ? Object.entries(data || {}).map(([k, v]) => [`${path === '/' ? '' : path}/${k}`, v]) : [[path, data]]
            if (!S) S = {}; for (const [p, v] of cac) gan(p, v)
            if (lanDau) { noi = true; choLau = 1500; if (!S.d) return khi.mat(); if (!nen || (bay && bay.hong && !((S.lan || {})[khoaMay] >= bay.so))) datLai(); else { if (bay && (S.lan || {})[khoaMay] >= bay.so) xongBay(); tron() } khi.mang(true); return khi.san() }
            if (bay && (S.lan || {})[khoaMay] >= bay.so) xongBay()
            if (cac.some(([p]) => p.startsWith('/d'))) { const o = new Set(); let het = false; for (const [p, v] of cac) { const k = p.split('/').filter(Boolean); if (k[0] !== 'd') continue; if (k[1] === 'o' && k[2]) o.add(k[2].slice(1)); else if (k.length === 1 || (k[1] === 'o' && !k[2])) { if (patch || !v) het = true; else het = true } } tron(het ? null : o) }
        }
        async function nghe() {
            if (dong || dangMo) return; dangMo = true; if (nguon) nguon.close()
            try { const u = await duong(`trai/${ma}`); if (dong) return; nguon = new EventSource(u); luc = Date.now() } catch (e) { mat(); return } finally { dangMo = false }
            const n = nguon; n.onerror = () => { if (n === nguon) { n.close(); mat() } }
            n.addEventListener('put', e => n === nguon && nhan(e, false)); n.addEventListener('patch', e => n === nguon && nhan(e, true)); n.addEventListener('keep-alive', () => { luc = Date.now() })
            n.addEventListener('auth_revoked', () => { hetThe = 0; if (n === nguon) nghe() }); n.addEventListener('cancel', () => { if (n === nguon) { n.close(); noi = false; khi.mat() } })
        }
        let henLai = 0
        function mat() { if (dong) return; noi = false; khi.mang(false); clearTimeout(henLai); henLai = setTimeout(nghe, choLau); choLau = Math.min(choLau * 1.6, 15000) }
        async function gui(giu = false) {
            if (!noi || bay || !nen || dong) return; const d = D(), p = {}, b = { o: new Map(), don: new Set(), xu: 0, xp: 0, so: ++so }
            for (const i of new Set([...nen.o.keys(), ...Object.keys(t.o)])) { const m = ky(t.o[i]); if (m === (nen.o.get(i) || '')) continue; const cu = d.o && d.o['c' + i]; p[`d/o/c${i}`] = { ...(m ? chep(t.o[i]) : { l: 'trong' }), v: (cu ? cu.v : 0) + 1 }; b.o.set(i, 1); nen.o.set(i, m) }
            b.xu = t.xu - nen.xu; b.xp = khi.tong() - nen.xp; if (b.xu) p['d/xu'] = { '.sv': { increment: b.xu } }; if (b.xp) p['d/xp'] = { '.sv': { increment: b.xp } }; nen.xu += b.xu; nen.xp += b.xp
            t.don.forEach((q, j) => { const n = nen.don[j]; if (!q.id) { q.id = ngauNhien(6); p[`d/don/d${j}`] = { ...q }; b.don.add(j); nen.don[j] = { id: q.id, c: q.c } } else if (n && q.c !== n.c) { p[`d/don/d${j}/c`] = { '.sv': { increment: q.c - n.c } }; b.don.add(j); n.c = q.c } })
            for (const k of t.dat) if (!(d.dat && d.dat['m' + k])) p[`d/dat/m${k}`] = true; for (const n of ['xes', 'giup']) for (const k of t[n]) if (!(d[n] && d[n][k])) p[`d/${n}/${k}`] = true
            if (!Object.keys(p).length) return; p[`lan/${khoaMay}`] = b.so; bay = b
            try {
                await goi(`trai/${ma}`, 'PATCH', p, giu)
                if (bay === b) { for (const k in p) { const v = p[k]; if (v && v['.sv']) { const c = k.split('/'); let o = S; for (const a of c.slice(0, -1)) o = o[a] ||= {}; o[c.at(-1)] = (o[c.at(-1)] || 0) + v['.sv'].increment } else gan(k, v) } xongBay() }
            } catch (e) {
                if (bay !== b) return; if (!(e instanceof TuChoi)) { b.hong = true; if (nguon) nguon.close(); return mat() }
                // Có người làm ô đó trước: bỏ việc của mình, lấy lại trạng thái đúng
                try { S.d = await goi(`trai/${ma}/d`) || {}; datLai(); khi.truot() } catch { b.hong = true; if (nguon) nguon.close(); mat() }
            }
        }
        let viTri = '', guiLuc = 0
        async function o_dau(p, ep = false) { const s = JSON.stringify(p), n = Date.now(); if (!noi || guiCho || (!ep && s === viTri && n - guiLuc < 18000)) return; guiCho = true; viTri = s; guiLuc = n; try { await goi(`trai/${ma}/ng/${tk.uid}`, 'PUT', { ...p, ten: tk.ten, luc: GIO }) } catch {} finally { guiCho = false } }
        const nguoi = () => Object.entries(S && S.ng || {}).filter(([k, v]) => k !== tk.uid && v.luc > Date.now() + lech - 45000)
        const canh = setInterval(() => { if (Date.now() - luc > 70000) { if (nguon) nguon.close(); mat() } }, 8000), nhip = setInterval(() => gui(), 160)
        const thuc = () => { if (document.visibilityState === 'visible') { clearTimeout(henLai); choLau = 1500; nghe() } }
        document.addEventListener('visibilitychange', thuc); addEventListener('online', thuc)
        addEventListener('pagehide', () => { gui(true); if (the) fetch(`${C.url}/trai/${ma}/ng/${tk.uid}/luc.json?auth=${the}${C.ns ? `&ns=${C.ns}` : ''}`, { method: 'PUT', body: '0', keepalive: true }).catch(() => {}) })
        nghe()
        return { ma, gui, o_dau, nguoi, get noi() { return noi }, get ten() { return S && S.ten || 'Trại chung' }, chuNha: () => [tk.uid, ...nguoi().map(([k]) => k)].sort()[0] === tk.uid, dong() { dong = true; if (nguon) nguon.close(); clearInterval(canh); clearInterval(nhip) } }
    }
    return { co: !!C.url, moi: (hoi.get('trai') || '').toUpperCase(), THU, TOI_DA, get tk() { return tk }, get lech() { return lech }, kho, dangKy: (a, b) => taiKhoan('signUp', a, b), dangNhap: (a, b) => taiKhoan('signInWithPassword', a, b), thoat, chinhGio, dsTrai, taoTrai, vaoTrai, roiTrai, moTrai, goiTrai }
})()
