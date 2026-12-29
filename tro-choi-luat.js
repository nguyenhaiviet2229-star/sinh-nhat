// Luật 4 trò trong Casino Thị Cà. Chỉ tính toán, không đụng màn hình hay mạng.
// Mỗi trò: moi(số người, tuỳ chọn) tạo ván; di(ván, ghế, nước) trả ván mới, null nếu đi sai luật; may(ván) là nước của máy; v.xong là danh sách ghế thắng
const saoChep = v => structuredClone(v), ngau = n => Math.floor(Math.random() * n), chonNgau = ds => ds[ngau(ds.length)]

/* ===== Ô ăn quan. Vòng 12 ô: 0 và 6 là ô quan, 1..5 của ghế 0, 7..11 của ghế 1 ===== */
export const QUAN = 10, laQuan = i => i % 6 === 0, oCua = g => [1, 2, 3, 4, 5].map(i => i + g * 6)
const trong = o => !o.d && !o.q, gia = o => o.d + o.q * QUAN
/* Rải quân, trả từng bước để màn hình chiếu lại đúng thứ tự */
export function raiQuan(v, { o: tu, h }) {
    const o = v.o.map(x => ({ ...x })), buoc = [], ghi = (vi, tay, an = 0) => buoc.push({ o: o.map(x => ({ ...x })), vi, tay, an }); let i = tu, tay = o[i].d, an = 0; o[i].d = 0; ghi(i, tay)
    for (let lan = 0; lan < 400; lan++) {
        while (tay) { i = (i + h + 12) % 12; o[i].d++; tay--; ghi(i, tay) }
        let k = (i + h + 12) % 12
        if (!trong(o[k])) { if (laQuan(k)) break; tay = o[k].d; o[k].d = 0; i = k; ghi(i, tay); continue }
        // ô kế trống: ăn ô sau nó, còn ăn tiếp được thì ăn liên hoàn
        while (trong(o[k])) { const a = (k + h + 12) % 12; if (trong(o[a])) break; const g = gia(o[a]); an += g; o[a] = { d: 0, q: 0 }; ghi(a, 0, g); i = a; k = (a + h + 12) % 12 }
        break
    }
    return { o, an, buoc }
}
/* Đến lượt mà 5 ô nhà đều trống thì lấy 5 quân đã ăn rải ra, thiếu thì vay (điểm âm) */
function chuanBi(v) { const nha = oCua(v.luot); if (nha.every(i => !v.o[i].d)) { for (const i of nha) v.o[i].d = 1; v.diem[v.luot] -= 5; v.rai = v.luot } else v.rai = null }
const quan = {
    ten: 'Ô ăn quan', bt: '🪨', ta: 'Rải quân, ăn quan', min: 2, max: 2,
    moi: () => ({ o: Array.from({ length: 12 }, (_, i) => laQuan(i) ? { d: 0, q: 1 } : { d: 5, q: 0 }), diem: [0, 0], luot: ngau(2), lan: 0, rai: null, cuoi: null }),
    di(v, g, n) {
        if (v.xong || g !== v.luot || !oCua(g).includes(n?.o) || !v.o[n.o].d || Math.abs(n.h) !== 1) return null
        const r = saoChep(v), kq = raiQuan(v, n); r.o = kq.o; r.diem[g] += kq.an; r.cuoi = { g, o: n.o, h: n.h, an: kq.an }; r.lan++
        if (trong(r.o[0]) && trong(r.o[6]) || r.lan >= 200) { for (const k of [0, 1]) for (const i of oCua(k)) { r.diem[k] += r.o[i].d; r.o[i].d = 0 } const m = Math.max(...r.diem); r.xong = [0, 1].filter(k => r.diem[k] === m); return r }
        r.luot = 1 - g; chuanBi(r); return r
    },
    cacNuoc: v => oCua(v.luot).filter(i => v.o[i].d).flatMap(o => [{ o, h: 1 }, { o, h: -1 }]),
    may(v) {
        const g = v.luot, hon = r => r.diem[g] - r.diem[1 - g]; let nhat = -1e9, ds = []
        for (const n of quan.cacNuoc(v)) { const r = quan.di(v, g, n); let d = hon(r); if (!r.xong) d = Math.min(...quan.cacNuoc(r).map(m => hon(quan.di(r, 1 - g, m)))); if (d > nhat) { nhat = d; ds = [] } if (d === nhat) ds.push(n) }
        return chonNgau(ds)
    },
}

/* ===== Cá ngựa. Vòng 56 ô, mỗi màu xuất phát cách nhau 14 ô. Vị trí: -1 trong chuồng, 0..55 trên đường, 56..61 lên chuồng đích ===== */
export const DUONG = 56, DICH = 61, MAU_NGUA = ['#d8405a', '#3f8fd0', '#e0a21c', '#4f9a45'], TEN_MAU = ['Đỏ', 'Xanh dương', 'Vàng', 'Xanh lá']
export const oThat = (mau, p) => (mau * 14 + p) % DUONG
const ngua = {
    ten: 'Cá ngựa', bt: '🐴', ta: 'Gieo xí ngầu, đá ngựa', min: 2, max: 4, chon: [['Ván nhanh', 2], ['Ván dài', 4]],
    moi: (n, m = 2) => ({ m, mau: n === 2 ? [0, 2] : [0, 1, 2, 3].slice(0, n), ng: Array.from({ length: n }, () => Array(m).fill(-1)), luot: ngau(n), x: null, cuoi: null, lan: 0 }),
    /* Ngựa số i đi được không: trả chỗ tới và con bị đá */
    thu(v, g, i, x) {
        const p = v.ng[g][i], den = p < 0 ? (x === 1 || x === 6 ? 0 : -1) : p + x; if (den < 0 || den > DICH) return null
        const mau = v.mau[g], cho = new Map(); v.ng.forEach((ds, k) => ds.forEach((q, j) => { if (q >= 0 && q < DUONG && !(k === g && j === i)) cho.set(oThat(v.mau[k], q), [k, j]) })); const nha = v.ng[g].filter((q, j) => j !== i && q >= DUONG)
        for (let q = p < 0 ? 0 : p + 1; q <= den; q++) { const c = q < DUONG ? cho.get(oThat(mau, q)) : nha.includes(q) ? [g] : null; if (!c) continue; if (q === den && q < DUONG && c[0] !== g) return { den, da: c }; return null } return { den, da: null }
    },
    cacNuoc: v => v.x === null ? [{ gieo: 1 }] : v.ng[v.luot].flatMap((_, i) => ngua.thu(v, v.luot, i, v.x) ? [{ i }] : []),
    di(v, g, n) {
        if (v.xong || g !== v.luot || !n) return null; const r = saoChep(v), qua = () => { if (r.x !== 1 && r.x !== 6) r.luot = (g + 1) % r.ng.length; r.x = null }
        if (n.gieo) { if (v.x !== null) return null; r.x = 1 + ngau(6); r.lan++; r.cuoi = { g, x: r.x }; if (!ngua.cacNuoc(r).length) { r.cuoi.het = 1; qua() } return r }
        if (v.x === null) return null; const k = ngua.thu(v, g, n.i, v.x); if (!k) return null; r.cuoi = { g, x: v.x, i: n.i, tu: v.ng[g][n.i], den: k.den, da: k.da }; r.ng[g][n.i] = k.den; if (k.da) r.ng[k.da[0]][k.da[1]] = -1
        if (r.ng[g].every(p => p >= DUONG)) { r.xong = [g]; return r } qua(); return r
    },
    may(v) {
        if (v.x === null) return { gieo: 1 }; const g = v.luot, diem = ({ i }) => { const k = ngua.thu(v, g, i, v.x), p = v.ng[g][i]; let d = k.den / 10; if (k.da) d += 60 + v.ng[k.da[0]][k.da[1]]; if (k.den >= DUONG && p < DUONG) d += 45; if (p < 0) d += 40
            if (k.den < DUONG) v.ng.forEach((ds, a) => { if (a !== g) for (const q of ds) if (q >= 0 && q < DUONG) { const c = (oThat(v.mau[g], k.den) - oThat(v.mau[a], q) + DUONG) % DUONG; if (c > 0 && c <= 6) d -= 12 } }); return d }
        return ngua.cacNuoc(v).sort((a, b) => diem(b) - diem(a))[0]
    },
}

/* ===== Cờ caro 10 x 10, 5 quân liền nhau thì thắng ===== */
export const CANH = 10
const HUONG = [[1, 0], [0, 1], [1, 1], [1, -1]], lay = (o, x, y) => x < 0 || y < 0 || x >= CANH || y >= CANH ? '#' : o[y * CANH + x]
export function hang5(o, i) { const x = i % CANH, y = Math.floor(i / CANH), q = o[i]; for (const [a, b] of HUONG) { const ds = [i]; for (const s of [1, -1]) for (let k = 1; lay(o, x + a * k * s, y + b * k * s) === q; k++) ds.push((y + b * k * s) * CANH + x + a * k * s); if (ds.length >= 5) return ds } return null }
const caro = {
    ten: 'Cờ caro', bt: '⭕', ta: '5 quân liền là thắng', min: 2, max: 2,
    moi: () => ({ o: '.'.repeat(CANH * CANH), luot: ngau(2), cuoi: null, day: null }),
    di(v, g, n) { if (v.xong || g !== v.luot || !Number.isInteger(n?.i) || v.o[n.i] !== '.') return null; const r = saoChep(v); r.o = v.o.slice(0, n.i) + g + v.o.slice(n.i + 1); r.cuoi = n.i; r.day = hang5(r.o, n.i); if (r.day) r.xong = [g]; else if (!r.o.includes('.')) r.xong = [0, 1]; else r.luot = 1 - g; return r },
    /* de: tỉ lệ máy cố tình đi hiền cho trẻ con còn thắng được */
    may(v, de = 0) {
        if (!/[01]/.test(v.o)) return { i: 44 }; const DIEM = [0, 1, 8, 60, 420, 9000], hien = Math.random() < de; let nhat = -1, ds = []
        for (let i = 0; i < v.o.length; i++) { if (v.o[i] !== '.') continue; const x = i % CANH, y = Math.floor(i / CANH); let d = 0, gan = false
            for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (/[01]/.test(lay(v.o, x + a, y + b))) gan = true; if (!gan) continue
            for (const q of ['0', '1']) for (const [a, b] of HUONG) for (let k = -4; k <= 0; k++) { let n = 0, ok = true; for (let j = 0; j < 5; j++) { const c = lay(v.o, x + a * (k + j), y + b * (k + j)); if (c === q) n++; else if (c !== '.') { ok = false; break } } if (ok) d += DIEM[n + 1] * (q === String(v.luot) ? 1.15 : hien ? 0.1 : 1) }
            if (d > nhat) { nhat = d; ds = [] } if (d === nhat) ds.push(i) }
        return { i: ds.length ? chonNgau(ds) : v.o.indexOf('.') }
    },
}

/* ===== Lật hình: 20 thẻ, 10 cặp. Trúng cặp thì được lật tiếp ===== */
export const HINH_THE = ['🥕', '🍓', '🌽', '🍉', '🐔', '🐷', '🐮', '🐰', '🐟', '🌷']
const lat = {
    ten: 'Lật hình', bt: '🃏', ta: 'Nhớ chỗ, tìm cặp giống nhau', min: 2, max: 4,
    moi(n) { const t = HINH_THE.flatMap((_, i) => [i, i]); for (let i = t.length - 1; i > 0; i--) { const j = ngau(i + 1); [t[i], t[j]] = [t[j], t[i]] } return { t, cua: Array(20).fill(-1), lat: [], sai: false, thay: [], diem: Array(n).fill(0), luot: ngau(n), cuoi: null } },
    di(v, g, n) {
        const i = n?.i; if (v.xong || g !== v.luot || !(i >= 0 && i < 20) || v.cua[i] >= 0 || !v.sai && v.lat.includes(i)) return null; const r = saoChep(v); if (r.sai) { r.lat = []; r.sai = false } r.lat.push(i); if (!r.thay.includes(i)) r.thay.push(i); r.cuoi = i
        if (r.lat.length === 2) { const [a, b] = r.lat; if (r.t[a] === r.t[b]) { r.cua[a] = r.cua[b] = g; r.diem[g]++; r.lat = []; if (r.cua.every(c => c >= 0)) { const m = Math.max(...r.diem); r.xong = r.diem.flatMap((d, k) => d === m ? [k] : []) } } else { r.sai = true; r.luot = (g + 1) % r.diem.length } } return r
    },
    may(v) {
        const con = v.t.flatMap((_, i) => v.cua[i] < 0 ? [i] : []), nho = v.thay.filter(i => v.cua[i] < 0 && Math.random() < 0.6), mot = v.sai || !v.lat.length ? null : v.lat[0]
        if (mot !== null) return { i: nho.find(i => i !== mot && v.t[i] === v.t[mot]) ?? chonNgau(con.filter(i => i !== mot)) }
        const cap = nho.find(i => nho.some(j => j !== i && v.t[i] === v.t[j])); return { i: cap ?? chonNgau(con) }
    },
}
export const TRO = { quan, ngua, caro, lat }
/* Điểm hiện cạnh tên mỗi ghế */
export const diemGhe = (tc, v, g) => tc === 'quan' ? v.diem[g] : tc === 'lat' ? v.diem[g] : tc === 'ngua' ? v.ng[g].filter(p => p >= DUONG).length + '/' + v.m : ''
