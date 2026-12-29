// Chơi chung: tài khoản, phòng tối đa 4 người, thấy nhau đi lại. Firebase Authentication + Realtime Database
import { MAY_CHU } from './maychu.js'
import { taoTraiChung, phang } from './traichung.js'
export const TOI_DA = 4
export function taoMang() {
    const hoi = new URLSearchParams(location.search), THU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && hoi.get('mc') === 'thu', GIO = { '.sv': 'timestamp' }
    const C = THU ? { url: 'http://127.0.0.1:9000', ns: '&ns=demo-nt-default-rtdb', khoa: 'thu', id: 'http://127.0.0.1:9099/identitytoolkit.googleapis.com', tk: 'http://127.0.0.1:9099/securetoken.googleapis.com' } : { url: MAY_CHU.url.replace(/\/$/, ''), ns: '', khoa: MAY_CHU.khoa, id: 'https://identitytoolkit.googleapis.com', tk: 'https://securetoken.googleapis.com' }
    const doc = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, ghi = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch { } }
    class Loi extends Error { } class TuChoi extends Loi { }
    async function tai(u, o = {}) { const k = new AbortController(), h = setTimeout(() => k.abort(), 12000); try { return await fetch(u, { ...o, signal: k.signal, cache: 'no-store' }) } catch { throw new Loi('Không nối được mạng, thử lại nhé') } finally { clearTimeout(h) } }
    /* Tài khoản: chỉ giữ mã phiên trên máy, không lưu mật khẩu */
    let tk = doc('nt-tai-khoan'), the = '', hetThe = 0, dangLay = null, lech = 0
    const LOI = { EMAIL_EXISTS: 'Tên này có người dùng rồi, chọn tên khác nhé', EMAIL_NOT_FOUND: 'Sai tên hoặc mật khẩu', INVALID_PASSWORD: 'Sai tên hoặc mật khẩu', INVALID_LOGIN_CREDENTIALS: 'Sai tên hoặc mật khẩu', WEAK_PASSWORD: 'Mật khẩu cần ít nhất 6 ký tự', TOO_MANY_ATTEMPTS_TRY_LATER: 'Thử sai nhiều lần quá, đợi vài phút nhé' }
    const gonTen = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ''), nhanThe = j => { the = j.idToken || j.id_token; hetThe = Date.now() + (+(j.expiresIn || j.expires_in) - 300) * 1000; tk.rt = j.refreshToken || j.refresh_token; ghi('nt-tai-khoan', tk) }
    async function taiKhoan(kieu, ten, mk) {
        ten = ten.trim().replace(/\s+/g, ' '); const g = gonTen(ten); if (!/^[a-z0-9._-]{3,20}$/.test(g)) throw new Loi('Tên cần 3 đến 20 chữ hoặc số'); if (mk.length < 6) throw new Loi('Mật khẩu cần ít nhất 6 ký tự')
        const r = await tai(`${C.id}/v1/accounts:${kieu}?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: `${g}@nongtrai.example`, password: mk, returnSecureToken: true }) }), j = await r.json().catch(() => ({}))
        if (!r.ok) throw new Loi(LOI[String(j.error?.message || '').split(' ')[0]] || 'Chưa làm được, thử lại sau nhé')
        tk = { uid: j.localId, ten }; nhanThe(j); const cu = kieu === 'signUp' ? null : await goi(`nguoi/${tk.uid}/ten`); if (cu) { tk.ten = cu; ghi('nt-tai-khoan', tk) } else await goi(`nguoi/${tk.uid}/ten`, 'PUT', ten)
    }
    async function layThe() {
        if (!tk) throw new Loi('Bạn cần đăng nhập'); if (the && Date.now() < hetThe) return the
        return dangLay ||= (async () => { try { const r = await tai(`${C.tk}/v1/token?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: tk.rt }) }); if (r.status === 400) { thoat(); throw new Loi('Phiên đăng nhập đã hết, đăng nhập lại nhé') } if (!r.ok) throw new Loi('Không nối được mạng, thử lại nhé'); nhanThe(await r.json()); return the } finally { dangLay = null } })()
    }
    function thoat() { dongPhong(); tk = null; the = ''; ghi('nt-tai-khoan', null); ghi('nt3d-phong', null) }
    const duong = async (p, them = '') => `${C.url}/${p}.json?auth=${await layThe()}${C.ns}${them}`
    async function goi(p, method = 'GET', than) { const r = await tai(await duong(p, method === 'GET' ? '' : '&print=silent'), { method, body: than === undefined ? undefined : JSON.stringify(than) }); if ([400, 401, 403].includes(r.status)) throw new TuChoi('Không được phép'); if (!r.ok) throw new Loi('Máy chủ đang bận, thử lại nhé'); return r.status === 204 ? null : r.json() }
    /* Bản lưu của tài khoản: để trong một phòng riêng mã bắt đầu bằng số 0 (phòng chơi không bao giờ có), chủ giữ cả 4 chỗ nên không ai vào được */
    const maLuu = (uid, i) => { let a = 2166136261, b = 5381 + i; for (const c of uid + '/' + i) { a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0; b = (Math.imul(b, 33) + c.charCodeAt(0)) >>> 0 } return '0' + (a.toString(36) + b.toString(36)).toUpperCase().padEnd(5, '0').slice(0, 5) }
    async function taiBan() {
        const uid = tk.uid; for (let i = 0; i < 5; i++) { const ma = maLuu(uid, i); let v
            try { v = await goi(`trai/${ma}/ng/${uid}`) } catch (e) { if (!(e instanceof TuChoi)) throw e; try { await goi(`trai/${ma}/chu`, 'PUT', uid) } catch (e2) { if (!(e2 instanceof TuChoi)) throw e2; const cho = await goi(`trai/${ma}/cho`); if (cho) continue } await Promise.all([0, 1, 2, 3].map(n => goi(`trai/${ma}/cho/n${n}`, 'PUT', uid).catch(e3 => { if (!(e3 instanceof TuChoi)) throw e3 }))); v = await goi(`trai/${ma}/ng/${uid}`) }
            tk.luu = ma; ghi('nt-tai-khoan', tk); try { return v?.luu ? { luc: v.luc, ban: JSON.parse(v.luu) } : null } catch { return null } } throw new Loi('Chưa mở được chỗ lưu trên mạng')
    }
    async function dayBan(luu, luc, nhanh) { // nhanh: lúc đang thoát trang thì gửi kiểu không cần chờ trả lời
        const than = { ten: tk.ten, luc, luu }, s = JSON.stringify(than); if (nhanh && the && s.length < 6e4) { const r = await fetch(`${C.url}/trai/${tk.luu}/ng/${tk.uid}.json?auth=${the}${C.ns}&print=silent`, { method: 'PUT', body: s, keepalive: true }); if (!r.ok) throw new Loi('Chưa lưu được'); return } await goi(`trai/${tk.luu}/ng/${tk.uid}`, 'PUT', than)
    }
    /* Phòng */
    async function taoPhong() { const K = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; for (let i = 0; i < 6; i++) { const ma = Array.from(crypto.getRandomValues(new Uint8Array(6)), v => K[v % 32]).join(''); try { await goi(`trai/${ma}/chu`, 'PUT', tk.uid) } catch (e) { if (e instanceof TuChoi) continue; throw e } await goi(`trai/${ma}/cho/n0`, 'PUT', tk.uid); await goi(`trai/${ma}/ten`, 'PUT', `Trại của ${tk.ten}`); await goi(`nguoi/${tk.uid}/trai/${ma}`, 'PUT', true); return ma } throw new Loi('Chưa tạo được phòng, thử lại nhé') }
    async function xinVao(ma) {
        ma = ma.trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(ma)) throw new Loi('Mã phòng gồm 6 chữ và số'); const cho = await goi(`trai/${ma}/cho`); if (!cho) throw new Loi('Không có phòng nào mang mã này')
        if (!Object.values(cho).includes(tk.uid)) { let duoc = false; for (let i = 0; i < TOI_DA && !duoc; i++) if (!cho['n' + i]) try { await goi(`trai/${ma}/cho/n${i}`, 'PUT', tk.uid); duoc = true } catch (e) { if (!(e instanceof TuChoi)) throw e } if (!duoc) throw new Loi(`Phòng này đủ ${TOI_DA} người rồi`) }
        await goi(`nguoi/${tk.uid}/trai/${ma}`, 'PUT', true); return ma
    }
    let phong = null; function dongPhong() { phong?.dong(); phong = null }
    async function vao(ma) { // có mã thì vào phòng đó, không thì vào lại phòng cũ, chưa có thì mở phòng mới
        const cu = doc('nt3d-phong'); if (ma) ma = await xinVao(ma); else if (cu) try { ma = await xinVao(cu) } catch (e) { if (/mạng|bận/.test(e.message)) throw e } if (!ma) for (const m of Object.keys(await goi(`nguoi/${tk.uid}/trai`) || {})) try { if (await goi(`trai/${m}/chu`) === tk.uid) { ma = await xinVao(m); break } } catch (e) { if (/mạng|bận/.test(e.message)) throw e } ma ||= await taoPhong()
        const a = Date.now(); await goi(`nguoi/${tk.uid}/luc`, 'PUT', GIO); const b = Date.now(), v = await goi(`nguoi/${tk.uid}/luc`); if (typeof v === 'number') lech = v - (a + b) / 2
        dongPhong(); ghi('nt3d-phong', ma); phong = moPhong(ma); return ma
    }
    async function roi() { const ma = phong?.ma, chu = phong?.laChu; if (!ma) return; dongPhong(); if (chu) return ghi('nt3d-phong', null) // trại của mình thì giữ chỗ
        ghi('nt3d-phong', null); const cho = await goi(`trai/${ma}/cho`) || {}; for (const k in cho) if (cho[k] === tk.uid) await goi(`trai/${ma}/cho/${k}`, 'DELETE'); await goi(`nguoi/${tk.uid}/trai/${ma}`, 'DELETE') }
    function moPhong(ma) {
        const uid = tk.uid; let lan = 0, dau = 0, S = {}, no = 0, dangCong = false, nguon = null, dong = false, noi = false, luc = Date.now(), choLau = 1500, hen = 0, dangGui = false, cuoi = '', guiLuc = 0, nvCu = '', dangMo = false
        function nhan(e, patch) { luc = Date.now(); const { path, data } = JSON.parse(e.data), k = path.split('/').filter(Boolean); if (!k.length && !patch) S = data || {}; else { let o = S; for (const a of patch ? k : k.slice(0, -1)) o = o[a] && typeof o[a] === 'object' ? o[a] : (o[a] = {}); if (patch) for (const [q, v] of Object.entries(data)) { let c = o; const ds = q.split('/').filter(Boolean); for (const a of ds.slice(0, -1)) c = c[a] && typeof c[a] === 'object' ? c[a] : (c[a] = {}); if (v === null) delete c[ds.at(-1)]; else c[ds.at(-1)] = v } else if (data === null) delete o[k.at(-1)]; else o[k.at(-1)] = data } if (!k.length) dau++; lan++; noi = true; choLau = 1500 }
        async function nghe() { if (dong || dangMo) return; dangMo = true; nguon?.close(); let n; try { const u = await duong(`trai/${ma}`); if (dong) return; n = nguon = new EventSource(u); luc = Date.now() } catch { return mat() } finally { dangMo = false } n.addEventListener('put', e => n === nguon && nhan(e, false)); n.addEventListener('patch', e => n === nguon && nhan(e, true)); n.addEventListener('keep-alive', () => { luc = Date.now() }); n.addEventListener('auth_revoked', () => { hetThe = 0; if (n === nguon) nghe() }); n.addEventListener('cancel', () => { if (n === nguon) mat() }); n.onerror = () => { if (n === nguon) mat() } }
        function mat() { nguon?.close(); noi = false; if (dong) return; clearTimeout(hen); hen = setTimeout(nghe, choLau); choLau = Math.min(choLau * 1.6, 15000) }
        async function gui(p, nv) { const s = JSON.stringify(p), n = Date.now(); if (dong || !noi || dangGui || n - guiLuc < 200 || s === cuoi && nv === nvCu && n - guiLuc < 15000) return; dangGui = true; guiLuc = n; cuoi = s; try { await goi(`trai/${ma}/ng/${uid}`, 'PATCH', { ...p, ten: tk.ten, luc: GIO, ...(nv !== nvCu ? { nv } : {}) }); nvCu = nv } catch { cuoi = '' } finally { dangGui = false } }
        const nhip = setInterval(async () => { if (!no || dangCong || !noi) return; const n = no; no = 0; dangCong = true; try { await goi(`trai/${ma}/d`, 'PATCH', { xp: { '.sv': { increment: n } } }) } catch { no += n } finally { dangCong = false } }, 1000), bao0 = () => { if (the) fetch(`${C.url}/trai/${ma}/ng/${uid}/luc.json?auth=${the}${C.ns}`, { method: 'PUT', body: '0', keepalive: true }).catch(() => { }) }, thuc = () => { if (!document.hidden) { clearTimeout(hen); choLau = 1500; cuoi = ''; nghe() } }, canh = setInterval(() => { if (Date.now() - luc > 70000) mat() }, 8000)
        document.addEventListener('visibilitychange', thuc); addEventListener('online', thuc); addEventListener('pagehide', bao0); nghe()
        return { ma, uid, gui, daVao: false, get S() { return S }, get lan() { return lan }, get dau() { return dau }, get laChu() { return S.chu === uid }, guiTrai: b => goi(`trai/${ma}/d/don/d0`, 'PATCH', b), noiLai: mat, cong(n) { no += n }, datXp: n => goi(`trai/${ma}/d`, 'PATCH', { xp: n }).catch(() => { }), get xp() { return S.d?.xp }, get noi() { return noi }, nguoi: () => Object.entries(S.ng || {}).filter(([k, v]) => k !== uid && v?.luc > Date.now() + lech - 40000), dong() { dong = true; nguon?.close(); clearInterval(canh); clearInterval(nhip); clearTimeout(hen); document.removeEventListener('visibilitychange', thuc); removeEventListener('online', thuc); removeEventListener('pagehide', bao0); bao0() } }
    }
    return { co: !!C.url, THU, moi: (hoi.get('trai') || '').toUpperCase(), get tk() { return tk }, get phong() { return phong }, get lech() { return lech }, dangKy: (a, b) => taiKhoan('signUp', a, b), dangNhap: (a, b) => taiKhoan('signInWithPassword', a, b), thoat, vao, roi, taiBan, dayBan }
}
export function taoChoiChung(X) {
    let MAY = ''; try { MAY = localStorage.getItem('nt3d-may') || ''; if (!MAY) localStorage.setItem('nt3d-may', MAY = Math.random().toString(36).slice(2, 8)) } catch { MAY ||= Math.random().toString(36).slice(2, 8) }
    const { t, s, T, N, NV0, toi, cam, tin, h, nut, moBang, reo, mayCay, hienSo } = X, M = X.M || taoMang(), ban = new Map(), MAU_XE = ['#3f8fd0', '#4fa53a', '#b05ad0'], trai = taoTraiChung({ t, may: () => M.tk?.uid + '_' + MAY, ap: X.apChung, tong: X.tong, datTong: X.datTong, nay: X.nay, giayNgay: X.giayNgay }), so = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0
    // Dữ liệu của người khác gửi tới: chỉ nhận đúng kiểu đã biết
    function sachNv(c) { let v = {}; try { v = JSON.parse(c) || {} } catch { } const r = { ...NV0 }, chon = (k, ds) => { if (ds.includes(v[k])) r[k] = v[k] }; chon('kieuToc', Object.keys(N.TOC)); chon('kieuMu', Object.keys(N.MU)); chon('doMac', Object.keys(N.DO)); chon('da', N.DA.map((_, i) => i)); for (const k of ['mauToc', 'mat', 'mauDo', 'mauAo', 'mauMu']) if (/^#[0-9a-f]{6}$/i.test(v[k])) r[k] = v[k]; for (const k of ['gang', 'tan', 'kinh', 'rau', 'balo']) r[k] = !!v[k]; return r }
    const boBong = o => o.traverse(m => { if (m.isMesh && (m.geometry.boundingSphere || m.geometry.computeBoundingSphere(), m.geometry.boundingSphere.radius < 0.45)) m.castShadow = false }), bo = o => { o.removeFromParent(); o.traverse(m => m.isMesh && m.geometry.dispose()) }, veGoc = n => n.traverse(o => { const g = o.userData.goc0; if (g && o !== n) { o.position.copy(g[0]); o.rotation.copy(g[1]) } }), vt = new T.Vector3()
    function xoa(k) { const b = ban.get(k); if (!b) return; bo(b.goc); if (b.xe) bo(b.xe); b.nhan.remove(); ban.delete(k) }
    let choMoi = !!M.moi, loi = '', dsNguoi = null, tenCu = '', dangVao = false
    async function ketNoi(ma) { if (dangVao || !M.tk) return; dangVao = true; try { await M.vao(ma); loi = ''; choMoi = false } finally { dangVao = false } }
    function chay(dt, g) {
        if (choMoi && X.san()) { choMoi = false; if (!M.tk) { moChung(); tin('Bạn được mời chơi chung, đăng nhập để vào nhé', 3) } }
        const p = M.phong, ds = p ? p.nguoi() : [], co = new Set(ds.map(([k]) => k)); for (const k of [...ban.keys()]) if (!co.has(k)) { tin(`${ban.get(k).ten} đã rời trại`); xoa(k) }
        // Cấp là của cả trang trại: điểm cộng dồn trên máy chủ, chỉ tăng. Cấp chơi một mình cất ở t.rieng
        if (!p) trai.bo(); if (!p && t.rieng) { trai.phuc(); hienSo() }
        if (p?.noi && X.san()) { if (!p.daVao) { if (trai.vao(p)) { p.daVao = true; if (p.xp === undefined) p.datXp(X.tong()); else if (p.laChu && X.tong() > p.xp) p.cong(X.tong() - p.xp); else X.datTong(p.xp); hienSo(); if (!p.laChu) tin(`Bạn đang ở ${p.S.ten || 'trại của bạn bè'}, mọi thứ là của chung`, 4) } else if (!p.nhac) { p.nhac = 1; tin('Chủ trại cần vào game một lần trước đã nhé', 5) } } else if (p.xp > X.tong()) { X.themXp(p.xp - X.tong(), true); hienSo() } }
        if (p && X.san()) p.gui({ x: +toi.x.toFixed(2), z: +toi.z.toFixed(2), g: +Math.atan2(Math.sin(toi.g), Math.cos(toi.g)).toFixed(2), a: X.viec(), xe: X.xeBat() ? 1 : 0 }, JSON.stringify(t.nv))
        trai.nhip(dt, X.muaChung)
        for (const [k, v] of ds) {
            const x = so(v.x, -70, 70), z = so(v.z, -70, 70); let b = ban.get(k)
            if (!b || b.nv !== v.nv) { const cu = b; if (cu) xoa(k); b = { nv: v.nv, ten: String(v.ten || 'Bạn').slice(0, 30), so: cu?.so ?? [0, 1, 2].find(i => ![...ban.values()].some(q => q.so === i)) ?? 0, goc: X.dungGon(() => N.nguoi(sachNv(v.nv))), x: cu?.x ?? x, z: cu?.z ?? z, g: cu?.g ?? so(v.g, -7, 7), pha: 0, v: 0, xe: null, nhan: h('span', 'ten-ban') }; b.nhan.textContent = b.ten; document.getElementById('bay').append(b.nhan); boBong(b.goc); s.add(b.goc); ban.set(k, b); if (!cu) { tin(`${b.ten} vừa vào trại`); reo() } }
            const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz), m = Math.min(1, dt * 6), toc = d > 0.04 ? d * m / Math.max(dt, 0.001) : 0; if (d > 9) { b.x = x; b.z = z } else { b.x += dx * m; b.z += dz * m } b.v += (toc - b.v) * Math.min(1, dt * 8); let e = so(v.g, -7, 7) - b.g; b.g += Math.atan2(Math.sin(e), Math.cos(e)) * Math.min(1, dt * 9)
            if (v.xe && !b.xe) { b.xe = mayCay(MAU_XE[b.so]); boBong(b.xe); s.add(b.xe); b.xe.add(b.goc) } else if (!v.xe && b.xe) { s.add(b.goc); bo(b.xe); b.xe = null }
            veGoc(b.goc); const { than, tay: [t0, t1] } = b.goc.userData; if (b.xe) { b.xe.position.set(b.x, 0.06, b.z); b.xe.rotation.set(0, b.g, 0); for (const [w, r] of b.xe.userData.banh) w.rotation.x += b.v * dt / r; b.goc.position.set(0, 0.6, -0.5); b.goc.rotation.set(0, 0, 0); N.tuThe(b.goc, 'lai') }
            else { b.goc.position.set(b.x, 0, b.z); b.goc.rotation.set(0, b.g, 0); if (b.v > 0.25) { b.pha += dt * (4 + b.v * 2.1); N.tuThe(b.goc, 'di', b.pha); than.position.y += Math.abs(Math.cos(b.pha)) * 0.05 } else if (v.a) { const q = Math.sin(g * 9) * 0.5; than.rotation.x = 0.12; t0.goc.rotation.set(-1.15 + q, 0, 0.25); t1.goc.rotation.set(-1.15 + q, 0, -0.25) } }
            vt.set(b.x, b.xe ? 2.9 : 2.15, b.z).project(cam); b.nhan.hidden = vt.z > 1 || Math.abs(vt.x) > 1.1 || Math.abs(vt.y) > 1.1 || !X.san(); if (!b.nhan.hidden) { b.nhan.style.left = (vt.x + 1) * 50 + '%'; b.nhan.style.top = (1 - vt.y) * 50 + '%' }
        }
        const c = [...ban.values()].map(b => b.ten).join(', '); if (dsNguoi?.isConnected && c !== tenCu) hienNguoi(c); tenCu = c
    }
    const hienNguoi = c => { dsNguoi.textContent = c ? `Đang chơi cùng: ${c}` : 'Chưa có ai vào cùng. Gửi link mời cho bạn nhé.' }
    const o = (ten, them) => { const i = h('input'); Object.assign(i, { placeholder: ten, autocomplete: 'off', spellcheck: false, ...them }); i.setAttribute('aria-label', ten); return i }
    const lam = (b, f) => async () => { if (b.disabled) return; const cu = b.textContent; b.disabled = true; b.textContent = 'Đợi chút…'; loi = ''; try { await f() } catch (e) { loi = e.message } b.disabled = false; b.textContent = cu; if (!document.getElementById('bang').hidden) moChung() }
    let nhoTen = ''
    function moChung() {
        const bao = loi ? [h('p', 'loi-mang', loi)] : []
        if (!M.tk) { const a = o('Tên của bạn', { maxLength: 24, autocapitalize: 'off', value: nhoTen }), b = o('Mật khẩu, từ 6 ký tự', { type: 'password', maxLength: 40 }), vao = nut('Đăng nhập', 'muc xanh'), tao = nut('Tạo tài khoản mới', 'muc'), di = f => async () => { nhoTen = a.value; await f(a.value, b.value); if (await X.dongBo()) return tin('Đang mở nông trại của bạn', 5); await ketNoi(M.moi || undefined) }; vao.onclick = lam(vao, di(M.dangNhap)); tao.onclick = lam(tao, di(M.dangKy)); return moBang('Chơi chung', h('p', '', M.moi ? `Bạn được mời vào phòng ${M.moi}. Đăng nhập để vào nhé.` : 'Đăng nhập để nông trại được lưu trên mạng, mở ở máy nào cũng chơi tiếp được, và chơi cùng bạn bè. Không cần email.'), ...bao, a, b, vao, tao, h('p', 'nho-chu', 'Đừng dùng mật khẩu của tài khoản khác. Quên mật khẩu thì phải tạo tên mới.')) }
        const p = M.phong, con = [h('p', '', `Chào ${M.tk.ten}! ${X.lucLuu()}`), ...bao]
        if (p) { dsNguoi = h('p', ''); hienNguoi([...ban.values()].map(b => b.ten).join(', ')); const link = `${location.origin}${location.pathname}?trai=${p.ma}`, moi = nut('Gửi link mời', 'muc xanh'); moi.onclick = async () => { try { if (navigator.share) return await navigator.share({ title: document.title, url: link }) } catch (e) { if (e.name === 'AbortError') return } try { await navigator.clipboard.writeText(link); tin('Đã chép link, gửi cho bạn nhé') } catch { tin(link, 8) } }; con.push(h('p', '', `Mã phòng, tối đa ${TOI_DA} người:`), h('p', 'ma-phong', p.ma), h('p', '', `Trang trại chung đang ở cấp ${t.cap}. Ruộng, xu, kho, đồ vật và vật nuôi là của chung cả phòng.`), dsNguoi, moi); if (!p.laChu) { const roi = nut('Về nông trại của tôi', 'muc'); roi.onclick = lam(roi, async () => { await M.roi(); trai.phuc(); await ketNoi() }); con.push(roi) } } else { const mo = nut('Vào phòng của tôi', 'muc xanh'); mo.onclick = lam(mo, () => ketNoi()); con.push(mo) }
        const m = o('Mã phòng của bạn bè', { maxLength: 6, autocapitalize: 'characters' }), v = nut('Vào phòng bạn bè', 'muc'); v.onclick = lam(v, () => ketNoi(m.value)); con.push(m, v, nut('Đăng xuất', 'muc do', async () => { await X.dongBo(); M.thoat(); loi = ''; moChung() })); moBang('Chơi chung', ...con)
    }
    const congXp = n => { if (M.phong?.daVao) { if (t.rieng) t.rieng.gop += n; M.phong.cong(n) } }
    return { M, ban, trai, phang, congXp, chay, moChung, ketNoi, batDau() { if (M.tk) ketNoi(M.moi || undefined).catch(e => tin(e.message, 3)) } }
}
