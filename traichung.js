// Trang trại chung: ruộng, xu, kho, đồ vật, vật nuôi, đơn hàng đều là của cả phòng, ai làm gì mọi người cũng thấy.
// Số đếm (xu, kho...) gửi phần cộng trừ nên nhiều người làm cùng lúc vẫn đúng tổng. Thứ khác gửi giá trị mới nhất, ai làm sau thì tính.
// Trên máy chủ nằm ở trai/<mã>/d/don/d0 vì luật hiện có cho phép ghi tự do ở đó
const DEM1 = ['xu', 'phan', 'soDon'], DEM2 = ['kho', 'khoDo', 'dan', 'sotay', 'tk', 'nang'], DS = ['tt', 'ao', 'bep', 'quay', 'con'], NGUYEN = ['khoO', 'danh', 'voi', 'cho'], RIENG = ['ph', 'gio', 'mua']
const laDem = p => { const a = p.split('/')[0]; return a === 'hc' || DEM1.includes(a) || DEM2.includes(a) }
const KHOA_CHUNG = [...DEM1, ...DEM2, ...DS, ...NGUYEN, 'hc', 'nuoi', 'anDan', 'dat', 'o', 'don', 'ngay', 'gio', 'qua'], maMoi = () => 'm' + Math.random().toString(36).slice(2, 10)
const docJ = (s, macDinh) => { try { return JSON.parse(s) ?? macDinh } catch { return macDinh } }
/* Trải bản lưu thành từng dòng đường dẫn → giá trị. Số đếm để dạng số, còn lại để dạng chuỗi */
export function phang(t) {
    const m = new Map(), dem = (p, v) => { if (v) m.set(p, v) }
    for (const k of DEM1) dem(k, t[k]); t.hc.forEach((v, i) => dem('hc/h' + i, v)); for (const k of DEM2) for (const j in t[k]) dem(k + '/' + j, t[k][j])
    for (const k of ['nuoi', 'anDan']) for (const j in t[k]) if (t[k][j]) m.set(k + '/' + j, JSON.stringify(t[k][j]))
    t.dat.forEach((d, i) => { if (d) m.set('o/' + d.join('_').replaceAll('.', ','), t.o[i] ? JSON.stringify(t.o[i]) : '0') })
    for (const k of DS) for (const d of t[k] ??= []) { d.id ??= maMoi(); m.set(k + '/' + d.id, JSON.stringify(d)) }
    for (const k of NGUYEN) if (t[k] !== undefined && t[k] !== null) m.set(k, JSON.stringify(t[k]))
    if (t.don) m.set('don', JSON.stringify({ ...t.don, bao: undefined, mon: t.don.mon.map(q => ({ ...q, c: 0 })) })); m.set('ngay', String(t.ngay)); return m
}
const tach = S => { const m = new Map(); for (const k in S) if (!RIENG.includes(k)) { const v = S[k]; if (v && typeof v === 'object') for (const j in v) { if (v[j] !== null && v[j] !== undefined && v[j] !== 0) m.set(k + '/' + j, v[j]) } else if (v) m.set(k, v) } return m }
const thayRuot = (o, moi) => { for (const k in o) delete o[k]; return Object.assign(o, moi) }
export function taoTraiChung({ t, may, cat, ap, tong, datTong, nay, giayNgay }) {
    let ma = null, goc = null, bay = null, seq = 0, luu0 = null, p = null, lan = -1, cho = 0, choKhop = 0, choGio = 0, gioCu = '', muaCu = '', muaGui = null
    const ph = () => { const k = bay?.may || may(); return p.S?.d?.don?.d0?.ph?.[k] || 0 }, may0 = () => p.S?.d?.don?.d0 || {}
    /* Ghi một dòng vào bản lưu đang chơi */
    function dat(q, v, co) {
        const [a, b] = q.split('/'); co[a] = 1
        if (DEM1.includes(a)) t[a] = v || 0; else if (a === 'hc') t.hc[+b.slice(1)] = v || 0; else if (DEM2.includes(a)) { if (v || a === 'dan') t[a][b] = v || 0; else delete t[a][b] }
        else if (a === 'nuoi' || a === 'anDan') { if (v === undefined) delete t[a][b]; else t[a][b] = docJ(v, 0) }
        else if (a === 'o') { const d = b.replaceAll(',', '.').split('_').map(Number); let i = t.dat.findIndex(e => e && e[0] === d[0] && e[1] === d[1]); if (v === undefined) { if (i >= 0) { t.dat[i] = null; delete t.o[i]; co.dat = 1 } } else { if (i < 0) { i = t.dat.indexOf(null); if (i < 0) i = t.dat.length; t.dat[i] = d; co.dat = 1 } const o = docJ(v, 0); if (o) t.o[i] = o; else delete t.o[i] } }
        else if (DS.includes(a)) { const i = t[a].findIndex(d => d.id === b), o = v === undefined ? null : docJ(v, null); if (!o) { if (i >= 0) t[a].splice(i, 1) } else if (i >= 0) thayRuot(t[a][i], o); else t[a].push(o) }
        else if (a === 'don') t.don = docJ(v, t.don); else if (a === 'ngay') t.ngay = +v || t.ngay; else if (NGUYEN.includes(a)) t[a] = docJ(v, a === 'voi' ? {} : a === 'cho' ? null : [])
    }
    /* So bản trên máy chủ với bản đang chơi: phần người khác làm thì nhận về, phần mình vừa làm chưa gửi thì giữ */
    function khop() {
        if (bay && ph() >= bay.seq) bay = null; const nen = tach(may0()), nayCo = phang(t), co = {}
        if (bay) for (const [q, v] of bay.ops) if (laDem(q)) { const n = (nen.get(q) || 0) + v; n ? nen.set(q, n) : nen.delete(q) } else v === null ? nen.delete(q) : nen.set(q, v)
        for (const q of new Set([...goc.keys(), ...nen.keys()])) { const g = goc.get(q), n = nen.get(q); if (g === n) continue; const c = nayCo.get(q); if (laDem(q)) dat(q, (c || 0) + (n || 0) - (g || 0), co); else if (c === g) dat(q, n, co) }
        goc = nen; if (Object.keys(co).length) ap(co)
    }
    const guiBay = () => { const b = bay, than = { ['ph/' + (b.may ||= may())]: b.seq }; for (const [q, v] of b.ops) than[q] = laDem(q) ? { '.sv': { increment: v } } : v; b.hong = false; b.luc = Date.now(); p.guiTrai(than).catch(() => { b.hong = true; b.lan = p.dau; p.noiLai() }) }
    function day() {
        if (bay) { if (bay.hong ? p.dau !== bay.lan : Date.now() - bay.luc > 9000) { if (bay.hong) guiBay(); else { bay.hong = true; bay.lan = p.dau; p.noiLai() } } return }
        const c = phang(t), ops = []; for (const q of new Set([...c.keys(), ...goc.keys()])) { const a = c.get(q), g = goc.get(q); if (a !== g) ops.push([q, laDem(q) ? (a || 0) - (g || 0) : a ?? null]) }
        if (ops.length) { seq = Math.max(seq + 1, Date.now()); bay = { seq, ops, may: may() }; goc = c; guiBay() }
    }
    const CO_HET = { dat: 1, tt: 1, dan: 1, con: 1, ngay: 1 }
    function phuc() { const r = t.rieng; if (!r) return; delete t.rieng; if (r.ban) { t.con = []; Object.assign(t, r.ban) } t.trai = r.trai; t.chao = Math.min(t.chao, t.ngay); goc = bay = luu0 = p = null; ma = null; datTong(r.tong + r.gop); ap(CO_HET) }
    /* Vào trại của cả nhà. Trại còn trống thì một người duy nhất mang nông trại đang chơi lên, đợi một lát để biết ai cũng đang vào. Trại có sẵn thì cất nông trại riêng trên máy đi rồi theo trại chung */
    function vao(q) {
        p = q; const co = may0().ngay !== undefined; if (!co && !(q.lau > 2500 && q.nguoi().every(([k]) => k > q.uid))) { p = null; return false }
        if (t.rieng) { phuc(); p = q } if (co && t.trai !== p.ma) cat()
        const cu = !co ? null : ma === p.ma && goc ? { goc, bay } : luu0?.ma === p.ma && t.trai === p.ma ? { goc: new Map(luu0.goc), bay: luu0.bay } : null, khac = t.trai !== p.ma; ma = p.ma; t.trai = ma; luu0 = null; lan = p.lan
        if (cu) { goc = cu.goc; bay = cu.bay; if (bay) { bay.hong = true; bay.lan = -1 } khop() } else if (co) { goc = phang(t); bay = null; khop() } else { goc = new Map(); bay = null }
        if (co) { nhanGio(true); if (khac) t.chao = t.ngay - 1; ap(CO_HET) } return true
    }
    function nhanGio(dau) { const s = may0().gio; if (!s || s === gioCu && !dau) return; gioCu = s; const { g, l } = docJ(s, {}); if (!(g >= 0)) return; const qua = nay() - l, m = Math.min(0.9999, g + (qua > 0 && qua < 40000 ? qua / 1000 / giayNgay : 0)); if (dau || Math.abs(m - t.gio) > 0.004) t.gio = m }
    const laTruong = () => !p?.daVao || p.nguoi().every(([k]) => k > p.uid)
    function nhip(dt, goiMua) {
        if (!p?.daVao || !p.noi || !goc) return; if ((choKhop -= dt) < 0 && p.lan !== lan) { choKhop = 0.1; lan = p.lan; khop(); if (!laTruong()) nhanGio() }
        const m = may0().mua; if (m && m !== muaCu) { muaCu = m; const { l, n, u } = docJ(m, {}); if (u !== may() && nay() - l < 15000) goiMua(Math.min(65, +n || 0)) }
        if ((cho -= dt) < 0) { cho = 0.35; day() }
        if (muaGui || laTruong() && (choGio -= dt) < 0) { choGio = 5; const b = {}; if (laTruong()) b.gio = gioCu = JSON.stringify({ g: +t.gio.toFixed(5), l: Math.round(nay()) }); if (muaGui) b.mua = muaCu = muaGui; muaGui = null; p.guiTrai(b).catch(() => { }) }
    }
    return { vao, phuc, nhip, laTruong, bo() { p = null }, baoMua(n) { if (p?.daVao) muaGui = JSON.stringify({ l: Math.round(nay()), n: Math.round(n), u: may() }) }, nap(v) { luu0 = v }, trangThai: () => goc && ma === t.trai ? { ma, goc: [...goc], bay: bay && { seq: bay.seq, ops: bay.ops, may: bay.may } } : luu0, thay(b) { t.con = []; for (const k of KHOA_CHUNG) if (b[k] !== undefined) t[k] = structuredClone(b[k]); t.chao = Math.min(t.chao, t.ngay); ap(CO_HET) }, get yen() { return !!goc && !bay } }
}
