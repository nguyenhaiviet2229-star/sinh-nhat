// Chơi chung: tài khoản, phòng tối đa 4 người, thấy nhau đi lại. Firebase Authentication + Realtime Database
import { MAY_CHU } from './maychu.js'
import { taoTraiChung, phang } from './traichung.js'
import { sachCo } from './luat.js'
export const TOI_DA = 4
export function taoMang() {
    const hoi = new URLSearchParams(location.search), THU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && hoi.get('mc') === 'thu', GIO = { '.sv': 'timestamp' }
    const C = THU ? { url: 'http://127.0.0.1:9000', ns: '&ns=demo-nt-default-rtdb', khoa: 'thu', id: 'http://127.0.0.1:9099/identitytoolkit.googleapis.com', tk: 'http://127.0.0.1:9099/securetoken.googleapis.com' } : { url: MAY_CHU.url.replace(/\/$/, ''), ns: '', khoa: MAY_CHU.khoa, id: 'https://identitytoolkit.googleapis.com', tk: 'https://securetoken.googleapis.com' }
    const doc = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, ghi = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch { } }
    class Loi extends Error { } class TuChoi extends Loi { }
    async function tai(u, o = {}) { const k = new AbortController(), h = setTimeout(() => k.abort(), 12000); try { return await fetch(u, { ...o, signal: k.signal, cache: 'no-store' }) } catch { throw new Loi('Không nối được mạng, thử lại nhé') } finally { clearTimeout(h) } }
    /* Tài khoản: chỉ giữ mã phiên trên máy, không lưu mật khẩu */
    let tk = doc('nt-tai-khoan'), the = '', hetThe = 0, dangLay = null, lech = 0, daLech = false
    const nhanThe = j => { the = j.idToken || j.id_token; hetThe = Date.now() + (+(j.expiresIn || j.expires_in) - 300) * 1000; tk.rt = j.refreshToken || j.refresh_token; ghi('nt-tai-khoan', tk) }
    /* Cả nhà chung một trại: mỗi nhân vật là một tài khoản dựng sẵn, chọn là vào. Chạy thử trên máy mà không có máy chủ giả thì tắt, để không đụng vào trại thật */
    const traiThu = hoi.get('trai') === 'thu', NHA = { ...MAY_CHU.nha, ma: traiThu ? MAY_CHU.nha.maThu : MAY_CHU.nha.ma }, ngau = () => Math.random().toString(36).slice(2, 10), nha = !!C.url && (THU || !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)); let may = doc('nt3d-may') || ''; if (!may) ghi('nt3d-may', may = 'm' + Math.random().toString(36).slice(2, 8))
    // Mã phiên bắt đầu bằng mã máy, để biết người trùng tên là máy khác hay chính máy này vừa tải lại trang
    const mayNay = may, phien = mayNay + '_' + ngau()
    async function vaoTk(so) {
        if (tk?.so === so) return; let j = null; for (const kieu of ['signInWithPassword', 'signUp', 'signInWithPassword']) { const r = await tai(`${C.id}/v1/accounts:${kieu}?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: `${NHA.tk}${so}@nongtrai.example`, password: NHA.mk, returnSecureToken: true }) }), q = await r.json().catch(() => ({})); if (r.ok) { j = q; break } if (!/^(EMAIL_NOT_FOUND|INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_EXISTS)/.test(q.error?.message || '')) break }
        if (!j) throw new Loi('Máy chủ đang bận, thử lại nhé'); if (tk && !tk.so) ghi('nt-tai-khoan-cu', tk); tk = { uid: j.localId, ten: tk?.ten || '', so }; nhanThe(j)
    }
    async function layThe() {
        if (!tk) throw new Loi('Bạn cần đăng nhập'); if (the && Date.now() < hetThe) return the
        return dangLay ||= (async () => { try { const r = await tai(`${C.tk}/v1/token?key=${C.khoa}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: tk.rt }) }); if (r.status === 400) { thoat(); throw new Loi('Phiên đăng nhập đã hết, đăng nhập lại nhé') } if (!r.ok) throw new Loi('Không nối được mạng, thử lại nhé'); nhanThe(await r.json()); return the } finally { dangLay = null } })()
    }
    function thoat() { dongPhong(); tk = null; the = ''; ghi('nt-tai-khoan', null) }
    const duong = async (p, them = '') => `${C.url}/${p}.json?auth=${await layThe()}${C.ns}${them}`
    async function goi(p, method = 'GET', than) { const r = await tai(await duong(p, method === 'GET' ? '' : '&print=silent'), { method, body: than === undefined ? undefined : JSON.stringify(than) }); if ([400, 401, 403].includes(r.status)) throw new TuChoi('Không được phép'); if (!r.ok) throw new Loi('Máy chủ đang bận, thử lại nhé'); return r.status === 204 ? null : r.json() }
    /* Bản lưu của tài khoản: để trong một phòng riêng mã bắt đầu bằng số 0 (phòng chơi không bao giờ có), chủ giữ cả 4 chỗ nên không ai vào được */
    const maLuu = (uid, i) => { let a = 2166136261, b = 5381 + i; for (const c of uid + '/' + i) { a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0; b = (Math.imul(b, 33) + c.charCodeAt(0)) >>> 0 } return '0' + (a.toString(36) + b.toString(36)).toUpperCase().padEnd(5, '0').slice(0, 5) }
    async function taiBan() {
        const uid = tk.uid; for (let i = 0; i < 5; i++) { const ma = maLuu(uid, i); let v
            try { v = await goi(`trai/${ma}/ng/${uid}`) } catch (e) { if (!(e instanceof TuChoi)) throw e; try { await goi(`trai/${ma}/chu`, 'PUT', uid) } catch (e2) { if (!(e2 instanceof TuChoi)) throw e2; const cho = await goi(`trai/${ma}/cho`); if (cho) continue } await Promise.all([0, 1, 2, 3].map(n => goi(`trai/${ma}/cho/n${n}`, 'PUT', uid).catch(e3 => { if (!(e3 instanceof TuChoi)) throw e3 }))); v = await goi(`trai/${ma}/ng/${uid}`) }
            tk.luu = ma; ghi('nt-tai-khoan', tk); try { return v?.luu ? { luc: v.luc, ban: JSON.parse(v.luu) } : null } catch { return null } } throw new Loi('Chưa mở được chỗ lưu trên mạng')
    }
    /* Trại của cả nhà. Nhân vật nhớ theo tên ở d/don/d1/nv, viết hoa hay thiếu dấu vẫn nhận ra. Chỗ ngồi thì lấy chỗ nào đang trống, tối đa 4 người cùng lúc */
    const khoaTen = s => [...s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, '')].map(k => /[a-z0-9]/.test(k) ? k : '_' + k.codePointAt(0).toString(16)).join(''), gonTen = s => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 20)
    /* Tên đang có máy khác dùng thì không cho vào, để hai người không chung một nhân vật */
    const dangDung = (ng, k, uid) => Object.entries(ng || {}).find(([u, v]) => u !== uid && v?.luc > Date.now() + lech - 40000 && v.ten && khoaTen(gonTen(v.ten)) === k && !String(v.m || '').startsWith(mayNay + '_'))?.[1], loiTrung = ten => Object.assign(new Loi(`Tên ${gonTen(ten)} đang có người dùng, bạn đặt tên khác nhé`), { ban: true, trung: true })
    async function vaoTen(s) {
        const ten = gonTen(s), k = khoaTen(ten), g = `trai/${NHA.ma}`; if (!ten) throw Object.assign(new Loi('Bạn nhập tên đã nhé'), { ban: true })
        const giuCho = async cho => { const n = 'n' + (tk.so - 1); if (cho?.[n] === tk.uid) return cho; if (!cho) try { await goi(g + '/chu', 'PUT', tk.uid) } catch (e) { if (!(e instanceof TuChoi)) throw e } await goi(`${g}/cho/${n}`, 'PUT', tk.uid); return { ...cho, [n]: tk.uid } }
        if (!tk?.so) await vaoTk(1); let cho = await giuCho(await goi(g + '/cho')); if (!daLech) { const a = Date.now(); await goi(`nguoi/${tk.uid}/luc`, 'PUT', GIO); const b = Date.now(), v = await goi(`nguoi/${tk.uid}/luc`); if (typeof v === 'number') { lech = v - (a + b) / 2; daLech = true } }
        const ng = await goi(g + '/ng') || {}, trung = dangDung(ng, k); if (trung) throw loiTrung(trung.ten); const ban = i => { const v = ng[cho['n' + i]]; return v?.luc > Date.now() + lech - 40000 && v.m !== phien }, i = [tk.so - 1, 0, 1, 2, 3].find(i => !ban(i)); if (i === undefined) throw Object.assign(new Loi(`Trại đang đủ ${TOI_DA} người rồi, đợi một bạn thoát ra nhé`), { ban: true })
        await vaoTk(i + 1); await giuCho(cho); const v = await goi(`${g}/d/don/d1/nv/${k}`) || Object.values(ng).find(v => v?.nv && khoaTen(gonTen(v.ten)) === k); tk.ten = v?.ten ? gonTen(v.ten) : ten; tk.k = k; ghi('nt-tai-khoan', tk); dongPhong(); phong = moPhong(NHA.ma); return v?.nv ? { ten: tk.ten, nv: v.nv } : null
    }
    const luuNv = nv => goi(`trai/${NHA.ma}/d/don/d1/nv/${tk.k}`, 'PUT', { ten: tk.ten, nv })
    let phong = null; function dongPhong(im) { phong?.dong(im); phong = null }
    function moPhong(ma) {
        const uid = tk.uid; let lan = 0, dau = 0, S = {}, no = 0, dangCong = false, nguon = null, dong = false, noi = false, luc = Date.now(), choLau = 1500, hen = 0, dangGui = false, cuoi = '', guiLuc = 0, nvCu = '', dangMo = false, noiLuc = 0, vuaVe = false
        function nhan(e, patch) { luc = Date.now(); const { path, data } = JSON.parse(e.data), k = path.split('/').filter(Boolean); if (!k.length && !patch) S = data || {}; else { let o = S; for (const a of patch ? k : k.slice(0, -1)) o = o[a] && typeof o[a] === 'object' ? o[a] : (o[a] = {}); if (patch) for (const [q, v] of Object.entries(data)) { let c = o; const ds = q.split('/').filter(Boolean); for (const a of ds.slice(0, -1)) c = c[a] && typeof c[a] === 'object' ? c[a] : (c[a] = {}); if (v === null) delete c[ds.at(-1)]; else c[ds.at(-1)] = v } else if (data === null) delete o[k.at(-1)]; else o[k.at(-1)] = data } if (!k.length) dau++; lan++; noi = true; noiLuc ||= Date.now(); choLau = 1500 }
        async function nghe() { if (dong || dangMo) return; dangMo = true; nguon?.close(); let n; try { const u = await duong(`trai/${ma}`); if (dong) return; n = nguon = new EventSource(u); luc = Date.now() } catch { return mat() } finally { dangMo = false } n.addEventListener('put', e => n === nguon && nhan(e, false)); n.addEventListener('patch', e => n === nguon && nhan(e, true)); n.addEventListener('keep-alive', () => { luc = Date.now() }); n.addEventListener('auth_revoked', () => { hetThe = 0; if (n === nguon) nghe() }); n.addEventListener('cancel', () => { if (n === nguon) mat() }); n.onerror = () => { if (n === nguon) mat() } }
        function mat() { nguon?.close(); noi = false; if (dong) return; clearTimeout(hen); hen = setTimeout(nghe, choLau); choLau = Math.min(choLau * 1.6, 15000) }
        async function gui(p, nv) { const s = JSON.stringify(p) + tk?.ten, n = Date.now(); if (dong || !noi || dangGui || document.hidden || n - guiLuc < 200 || s === cuoi && nv === nvCu && n - guiLuc < 15000) return; dangGui = true; guiLuc = n; cuoi = s; try { await goi(`trai/${ma}/ng/${uid}`, 'PATCH', { ...p, ten: tk.ten, m: phien, luc: GIO, ...(nv !== nvCu ? { nv } : {}) }); nvCu = nv } catch { cuoi = '' } finally { dangGui = false; if (document.hidden && !dong) bao0() } }
        const nhip = setInterval(async () => { if (!no || dangCong || !noi) return; const n = no; no = 0; dangCong = true; try { await goi(`trai/${ma}/d`, 'PATCH', { xp: { '.sv': { increment: n } } }) } catch { no += n } finally { dangCong = false } }, 1000), bao0 = () => { if (the) fetch(`${C.url}/trai/${ma}/ng/${uid}/luc.json?auth=${the}${C.ns}`, { method: 'PUT', body: '0', keepalive: true }).catch(() => { }) }, thuc = () => { if (document.hidden) bao0(); else { vuaVe = true; noi = false; clearTimeout(hen); choLau = 1500; cuoi = ''; nghe() } }, canh = setInterval(() => { if (Date.now() - luc > 70000) mat() }, 8000)
        document.addEventListener('visibilitychange', thuc); addEventListener('online', thuc); addEventListener('pagehide', bao0); nghe()
        return { ma, uid, gui, daVao: false, /* Tắt màn hình rồi mở lại: trong lúc đó có thể người khác đã lấy tên này */ trungTen() { if (!vuaVe || !noi) return null; vuaVe = false; const v = dangDung(S.ng, khoaTen(gonTen(tk?.ten)), uid); return v ? loiTrung(v.ten) : null }, get lau() { return noiLuc ? Date.now() - noiLuc : 0 }, get S() { return S }, get lan() { return lan }, get dau() { return dau }, get laChu() { return S.chu === uid }, guiTrai: b => goi(`trai/${ma}/d/don/d0`, 'PATCH', b), ghiGop: (q, b) => goi(`trai/${ma}/${q}`, 'PATCH', b), async taoMoi(q, b) { const r = await tai(await duong(`trai/${ma}/${q}`), { method: 'PUT', headers: { 'if-match': 'null_etag' }, body: JSON.stringify(b) }); if (r.status === 412) return false; if (!r.ok) throw new Loi('Máy chủ đang bận, thử lại nhé'); return true }, noiLai: mat, cong(n) { no += n }, datXp: n => goi(`trai/${ma}/d`, 'PATCH', { xp: n }).catch(() => { }), get xp() { return S.d?.xp }, get noi() { return noi }, nguoi: () => Object.entries(S.ng || {}).filter(([k, v]) => k !== uid && v?.luc > Date.now() + lech - 40000), dong(im) { dong = true; nguon?.close(); clearInterval(canh); clearInterval(nhip); clearTimeout(hen); document.removeEventListener('visibilitychange', thuc); removeEventListener('online', thuc); removeEventListener('pagehide', bao0); if (!im) bao0() } }
    }
    return { nha, NHA, THU, traiThu, phien, khoaTen, get may() { return may }, set may(v) { may = v }, get tk() { return tk }, get phong() { return phong }, get lech() { return lech }, vaoTen, luuNv, dongPhong, taiBan }
}
export function taoChoiChung(X) {
    const { t, s, T, N, NV0, toi, cam, tin, h, nut, moBang, reo, mayCay, hienSo } = X, M = X.M || taoMang(), ban = new Map(), MAU_XE = ['#8fbfe0', '#a3c98a', '#c3a6dc'], trai = taoTraiChung({ t, may: () => M.tk?.uid + '_' + M.may, cat: X.catCu, ap: X.apChung, tong: X.tong, datTong: X.datTong, nay: X.nay, giayNgay: X.giayNgay }), so = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0
    // Dữ liệu của người khác gửi tới: chỉ nhận đúng kiểu đã biết
    function sachNv(c) { let v = {}; try { v = JSON.parse(c) || {} } catch { } const r = { ...NV0 }, chon = (k, ds) => { if (ds.includes(v[k])) r[k] = v[k] }; chon('kieuToc', Object.keys(N.TOC)); chon('kieuMu', Object.keys(N.MU)); chon('doMac', Object.keys(N.DO)); chon('da', N.DA.map((_, i) => i)); chon('kieuGiay', Object.keys(N.GIAY)); for (const k of ['mauToc', 'mat', 'mauDo', 'mauAo', 'mauMu', 'mauQuan', 'mauGiay']) if (/^#[0-9a-f]{6}$/i.test(v[k])) r[k] = v[k]; for (const k of ['gang', 'tan', 'kinh', 'rau', 'balo', 'mi']) if (k in v) r[k] = !!v[k]; else if (k !== 'mi') r[k] = false; r.co = sachCo(v.co); r.pet = r.co.includes('pet:' + v.pet) ? v.pet : ''; return r }
    const boBong = o => o.traverse(m => { if (m.isMesh && (m.geometry.boundingSphere || m.geometry.computeBoundingSphere(), m.geometry.boundingSphere.radius < 0.45)) m.castShadow = false }), bo = o => { o.removeFromParent(); o.traverse(m => m.isMesh && m.geometry.dispose()) }, veGoc = n => n.traverse(o => { const g = o.userData.goc0; if (g && o !== n) { o.position.copy(g[0]); o.rotation.copy(g[1]) } }), vt = new T.Vector3()
    function xoa(k) { const b = ban.get(k); if (!b) return; bo(b.goc); if (b.xe) bo(b.xe); if (b.thu) bo(b.thu); b.nhan.remove(); ban.delete(k) }
    let dsNguoi = null, tenCu = '', dangVao = false, tenVao = '', nvLuu = '', thuLai = 8, xpThay = -1
    // Hai máy lỡ lấy cùng một chỗ ngồi thì máy tới trước nhường, đợi một chút rồi tự tìm chỗ khác, người chơi không phải làm gì
    let daTrung = false; const biTrung = e => { if (daTrung) return; daTrung = true; tin(e.message, 5); setTimeout(X.veChon, 3000) }
    const vaoLai = () => { dangVao = true; M.vaoTen(tenVao).catch(e => { if (e.trung) biTrung(e) }).finally(() => { dangVao = false }) }, biThay = () => { thuLai = 0.5 + Math.random() * 2.5; M.dongPhong(true) }
    function chay(dt, g) {
        const p = M.phong, ds = p ? p.nguoi() : [], co = new Set(ds.map(([k]) => k)); for (const k of [...ban.keys()]) if (!co.has(k)) { tin(`${ban.get(k).ten} đã rời trại`); xoa(k) }
        // Cấp là của cả trang trại: điểm cộng dồn trên máy chủ. t.xpMang là số điểm trên máy chủ lần cuối thấy, phần hơn ra là điểm kiếm lúc mất mạng
        if (!p) { trai.bo(); if (tenVao && !dangVao && (thuLai -= dt) < 0) { thuLai = 8; vaoLai() } }
        if (p?.noi) { const q = p.S.ng?.[p.uid]; if (q?.m && q.m !== M.phien && q.luc > Date.now() + M.lech - 40000) return biThay(); const e = p.trungTen(); if (e) biTrung(e) }
        if (daTrung) return
        if (p?.noi && X.san()) {
            if (!p.daVao) { const quen = t.trai === p.ma; if (trai.vao(p)) { p.daVao = true; if (p.xp === undefined) { p.datXp(X.tong()); t.xpMang = X.tong() } else { const du = quen && p.xp >= t.xpMang ? Math.max(0, X.tong() - t.xpMang) : 0; X.datTong(p.xp + du); if (du) p.cong(du); t.xpMang = p.xp } hienSo() } }
            else if (p.xp !== undefined) { if (p.xp < t.xpMang) { X.datTong(p.xp); hienSo() } else if (p.xp > X.tong() && p.xp !== xpThay) { xpThay = p.xp; X.themXp(p.xp - X.tong(), true); hienSo() } t.xpMang = p.xp }
            if (p.daVao && t.coNv) { const c = JSON.stringify(t.nv); if (c !== nvLuu) { nvLuu = c; M.luuNv(c).catch(() => { nvLuu = '' }) } }
        }
        if (p && X.choi()) p.gui({ x: +toi.x.toFixed(2), z: +toi.z.toFixed(2), g: +Math.atan2(Math.sin(toi.g), Math.cos(toi.g)).toFixed(2), a: X.viec(), xe: X.xeBat() ? 1 : 0, o: X.oCho() ? 1 : 0 }, JSON.stringify(t.nv))
        trai.nhip(dt, X.muaChung)
        for (const [k, v] of ds) {
            const x = so(v.x, -70, 70), z = so(v.z, -70, 70), o = v.o ? 1 : 0; let b = ban.get(k)
            if (!b || b.nv !== v.nv) { const cu = b; if (cu) xoa(k); const sach = sachNv(v.nv); b = { nv: v.nv, o: -1, thu: sach.pet ? X.dungGon(() => X.thuCung(sach.pet)) : null, pp: X.choThu(cu?.x ?? x, cu?.z ?? z), ten: String(v.ten || 'Bạn').slice(0, 30), so: cu?.so ?? [0, 1, 2].find(i => ![...ban.values()].some(q => q.so === i)) ?? 0, goc: X.dungGon(() => N.nguoi(sach)), x: cu?.x ?? x, z: cu?.z ?? z, g: cu?.g ?? so(v.g, -7, 7), pha: 0, v: 0, xe: null, nhan: h('span', 'ten-ban') }; b.nhan.textContent = b.ten; document.getElementById('bay').append(b.nhan); boBong(b.goc); if (b.thu) boBong(b.thu); s.add(b.goc); ban.set(k, b); if (!cu) { tin(`${b.ten} vừa vào trại`); reo() } }
            // Bạn ở chợ thì nằm trong cảnh chợ, ở trại thì nằm trong cảnh trại, không bao giờ lẫn vào nhau
            const c0 = X.canhCua(o); if (c0 && b.canh !== c0) { b.canh = c0; b.x = x; b.z = z; b.pp = X.choThu(x, z); c0.add(b.goc); if (b.xe) { bo(b.xe); b.xe = null } if (b.thu) c0.add(b.thu) } const thay = !!c0; b.o = o; b.goc.visible = thay; if (b.thu) b.thu.visible = thay
            const nen = o ? X.NEN : 0, dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz), m = Math.min(1, dt * 6), toc = d > 0.04 ? d * m / Math.max(dt, 0.001) : 0; if (d > 9) { b.x = x; b.z = z } else { b.x += dx * m; b.z += dz * m } b.v += (toc - b.v) * Math.min(1, dt * 8); let e = so(v.g, -7, 7) - b.g; b.g += Math.atan2(Math.sin(e), Math.cos(e)) * Math.min(1, dt * 9)
            if (v.xe && !o && !b.xe) { b.xe = mayCay(MAU_XE[b.so]); boBong(b.xe); s.add(b.xe); b.xe.add(b.goc) } else if (!v.xe && b.xe) { s.add(b.goc); bo(b.xe); b.xe = null }
            veGoc(b.goc); const { than, tay: [t0, t1] } = b.goc.userData; if (b.xe) { b.xe.position.set(b.x, 0.06, b.z); b.xe.rotation.set(0, b.g, 0); for (const [w, r] of b.xe.userData.banh) w.rotation.x += b.v * dt / r; b.goc.position.set(0, 0.6, -0.5); b.goc.rotation.set(0, 0, 0); N.tuThe(b.goc, 'lai') }
            else { b.goc.position.set(b.x, nen, b.z); b.goc.rotation.set(0, b.g, 0); if (b.v > 0.25) { b.pha += dt * (4 + b.v * 2.1); N.tuThe(b.goc, 'di', b.pha); than.position.y += Math.abs(Math.cos(b.pha)) * 0.05 } else if (v.a) { const q = Math.sin(g * 9) * 0.5; than.rotation.x = 0.12; t0.goc.rotation.set(-1.15 + q, 0, 0.25); t1.goc.rotation.set(-1.15 + q, 0, -0.25) } }
            if (b.thu) b.ben = b.xe ? 2 : 0, X.theoChu(b.thu, b.pp, b, dt, g, nen)
            vt.set(b.x, b.xe ? 2.9 : 2.15, b.z).project(cam); b.nhan.hidden = o !== (X.oCho() ? 1 : 0) || vt.z > 1 || Math.abs(vt.x) > 1.1 || Math.abs(vt.y) > 1.1 || !X.san(); if (!b.nhan.hidden) { b.nhan.style.left = (vt.x + 1) * 50 + '%'; b.nhan.style.top = (1 - vt.y) * 50 + '%' }
        }
        const c = [...ban.values()].map(b => b.ten).join(', '); if (dsNguoi?.isConnected && c !== tenCu) hienNguoi(c); tenCu = c
    }
    const hienNguoi = c => { dsNguoi.textContent = c ? `Đang chơi cùng: ${c}` : 'Chưa có ai vào cùng. Mở game này ở máy khác, nhập tên là gặp nhau.' }
    function moChung() {
        if (!M.nha) return moBang('Đổi người chơi', h('p', '', 'Bản chạy thử trên máy này không nối mạng.')); const p = M.phong, luuRoi = p?.daVao && p.noi && trai.yen; dsNguoi = h('p', ''); hienNguoi([...ban.values()].map(b => b.ten).join(', '))
        const moi = nut('Gửi link game', 'muc xanh', async () => { const link = location.origin + location.pathname; try { if (navigator.share) return await navigator.share({ title: document.title, url: link }) } catch (e) { if (e.name === 'AbortError') return } try { await navigator.clipboard.writeText(link); tin('Đã chép link') } catch { tin(link, 8) } })
        moBang('Đổi người chơi', h('p', '', `Bạn đang là ${M.tk?.ten || tenVao || 'khách'}. Cả nhà chung một nông trại: ruộng, xu, kho, đồ vật và vật nuôi là của mọi người.`), dsNguoi, h('p', 'da-luu', luuRoi ? 'Mọi thứ đã được lưu lên mạng.' : p?.noi ? 'Đang lưu lên mạng…' : 'Chưa nối được mạng. Bạn vẫn chơi được, có mạng sẽ tự lưu lên.'), moi, nut('Đổi người chơi', 'muc', () => X.veChon()), ...(X.dsCu().length ? [nut('Nông trại cũ trên máy này', 'muc', X.moCu)] : []))
    }
    const congXp = n => { if (M.phong?.daVao) M.phong.cong(n) }
    return { M, ban, boBong, trai, phang, sachNv, congXp, chay, moChung, vaoVai(ten, nv) { tenVao = ten; nvLuu = nv || '' } }
}
