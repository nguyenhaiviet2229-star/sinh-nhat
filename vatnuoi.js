// Vật nuôi: bò sữa, máng ăn, món nhặt được
import { T, vl, VL, luoi, cau, tru, hop, nang, ong, nhom, tien, thanh, gopKhoi } from './chung.js'
export function boSua() {
    const tr = vl('#fbf6ec', { roughness: 0.7 }), d = vl('#4a3a36', { roughness: 0.7 }), h = vl('#f2a7a5', { roughness: 0.6 }), sung = vl('#e8d3a0'), g = nhom(cau(0.5, tr, 0, 0.88, -0.05, 0.86, 0.82, 1.35), cau(0.27, tr, 0, 1.18, 0.78, 0.95, 1.05, 1), cau(0.2, h, 0, 1.06, 1.0, 1.15, 0.8, 0.75), cau(0.17, h, 0, 0.52, -0.32, 1, 0.7, 1.1))
    for (const [x, y, z, r] of [[0.3, 1.08, 0.12, 0.2], [-0.33, 0.96, -0.3, 0.23], [0.3, 0.86, -0.45, 0.17], [-0.24, 1.14, 0.3, 0.15]]) g.add(cau(r, d, x, y, z, 0.6, 0.9, 1.1, 14))
    for (const s of [-1, 1]) { g.add(cau(0.04, '#1c1216', s * 0.17, 1.26, 0.99, 0.8, 1.25, 0.6, 10), cau(0.025, '#a85a5c', s * 0.08, 1.08, 1.145, 1, 1.2, 0.5, 8), cau(0.12, s > 0 ? d : tr, s * 0.32, 1.27, 0.7, 1.35, 0.6, 0.45, 12), thanh([s * 0.13, 1.4, 0.72], [s * 0.2, 1.56, 0.74], 0.035, sung)); for (const z of [-0.42, 0.36]) g.add(tru(0.1, 0.085, 0.5, tr, s * 0.24, 0.32, z, 12), tru(0.09, 0.095, 0.1, d, s * 0.24, 0.05, z, 12)) }
    g.add(ong([[0, 1.1, -0.7], [0.03, 0.95, -0.82], [0, 0.6, -0.84]], 0.025, tr, 12), cau(0.06, d, 0, 0.56, -0.84, 1, 1.5, 1, 10)); return g
}
const qTrung = (x, y, z, s = 1) => cau(0.085 * s, vl('#fbe3c4', { roughness: 0.4 }), x, y, z, 0.85, 1.12, 0.85, 14)
const qNam = (x, y, z, s = 1) => nhom(tru(0.035 * s, 0.045 * s, 0.13 * s, vl('#fff1d6'), x, y + 0.05 * s, z, 12), cau(0.1 * s, vl('#a8653a', { roughness: 0.5 }), x, y + 0.12 * s, z, 1, 0.62, 1, 14))
const qSua = (x, y, z, s = 1) => { const m = vl('#ffffff', { roughness: 0.25 }), g = nhom(tru(0.075 * s, 0.075 * s, 0.2 * s, m, 0, 0.1 * s, 0, 16), tru(0.035 * s, 0.07 * s, 0.07 * s, m, 0, 0.235 * s, 0, 16), tru(0.042 * s, 0.042 * s, 0.035 * s, vl('#3f8fd0'), 0, 0.285 * s, 0, 14), tru(0.077 * s, 0.077 * s, 0.07 * s, vl('#8ecbf0'), 0, 0.1 * s, 0, 16)); g.position.set(x, y, z); return g }
const MON = { trung: qTrung, namcuc: qNam, sua: qSua }
export const hinhMon = k => k === 'sua' ? qSua(0, 0, 0, 2.3) : k === 'trung' ? nhom(qTrung(-0.14, 0.24, 0, 2.3), qTrung(0.17, 0.22, 0.12, 2.1)) : qNam(0, 0.08, 0, 2.9)
// Một chỗ cho ăn: máng gỗ, thức ăn lúc đang ăn, món lúc nhặt được
export function mang(k, sp) {
    const v = nhom(hop(1.5, 0.08, 0.5, VL.go, 0, 0.16, 0), ...[-1, 1].flatMap(s => [hop(1.5, 0.22, 0.07, VL.go, 0, 0.27, s * 0.26), hop(0.08, 0.36, 0.6, VL.goDam, s * 0.75, 0.19, 0)]))
    const an = nhom(cau(0.3, vl({ ga: '#f0c64a', heo: '#d98a4a', bo: '#86b83f' }[k], { roughness: 1 }), 0, 0.24, 0, 2.1, 0.38, 0.7)), ra = nhom(hop(1.36, 0.1, 0.42, vl('#e6b83f', { roughness: 1 }), 0, 0.25, 0))
    for (let i = 0; i < 4; i++) ra.add(MON[sp](-0.48 + i * 0.32, k === 'ga' ? 0.38 : 0.29, i % 2 ? 0.05 : -0.05, 1.25))
    for (const o of [v, an, ra]) gopKhoi(o); an.visible = ra.visible = false; return { goc: nhom(v, an, ra), an, ra }
}
// Chó con, mèo con đi theo người chơi. Đầu hướng +z
export function thuCung(k) {
    const meo = k === 'meo', m = vl(meo ? '#f0a24a' : '#c98a4e', { roughness: 0.8 }), tr = vl('#fff4e2', { roughness: 0.8 }), g = nhom(cau(0.2, m, 0, 0.3, -0.05, 0.85, 0.85, 1.35), cau(0.18, m, 0, 0.5, 0.24, 1.05, 0.95, 0.95), cau(0.09, tr, 0, 0.455, 0.38, 1.1, 0.8, 0.8), cau(0.03, '#2a1a18', 0, 0.49, 0.455, 1.1, 0.8, 0.7, 10), cau(0.12, tr, 0, 0.27, 0.13, 1, 1, 0.8))
    for (const s of [-1, 1]) { g.add(cau(0.026, '#1c1216', s * 0.075, 0.55, 0.39, 0.8, 1.2, 0.6, 10)); if (meo) { const t = luoi(new T.ConeGeometry(0.065, 0.14, 5), m, s * 0.11, 0.69, 0.22); g.add(t) } else g.add(cau(0.075, '#8a5426', s * 0.18, 0.5, 0.22, 0.5, 1.35, 0.8, 12)); for (const z of [-0.2, 0.12]) g.add(tru(0.05, 0.045, 0.2, z > 0 ? tr : m, s * 0.1, 0.1, z, 10)) }
    g.add(ong(meo ? [[0, 0.36, -0.28], [0.05, 0.5, -0.42], [0, 0.7, -0.4]] : [[0, 0.38, -0.28], [0, 0.5, -0.38], [0.02, 0.6, -0.36]], meo ? 0.03 : 0.04, m, 10)); return g
}
// Quầy bán đồ ăn, mặt trước hướng +z
export function quayHang() {
    const g = nhom(hop(2.6, 0.85, 0.75, VL.go, 0, 0.43, 0), hop(2.8, 0.09, 0.95, VL.goDam, 0, 0.9, 0), hop(1.7, 0.42, 0.06, '#fff0c4', 0, 0.48, 0.4)), do_ = vl('#e2452a', { roughness: 0.7 }), tr = vl('#fff6e6', { roughness: 0.7 })
    for (const x of [-1.3, 1.3]) for (const z of [-0.36, 0.36]) g.add(tru(0.05, 0.055, 2.3, VL.goDam, x, 1.15, z, 10))
    for (let i = 0; i < 8; i++) { const m = hop(0.38, 0.07, 1.5, i % 2 ? tr : do_, -1.33 + i * 0.38, 2.36, 0.08, 0.03), r = hop(0.38, 0.26, 0.05, i % 2 ? tr : do_, -1.33 + i * 0.38, 2.12, 0.8, 0.03); m.rotation.x = 0.16; g.add(m, r) }
    for (const [x, m, sy] of [[-0.95, '#d98f3e', 0.65], [-0.62, '#e0a04e', 0.65], [0.1, '#ff9a2e', 1], [0.38, '#e2452a', 1]]) g.add(cau(0.15, m, x, 1.03, 0.1, 1.15, sy, 0.95)); const s = qSua(0.85, 0.94, 0.1, 1.3), b = nhom(tru(0.26, 0.26, 0.04, tr, -0.3, 0.97, 0.05), tru(0.2, 0.2, 0.17, '#ffd9e2', -0.3, 1.06, 0.05), cau(0.05, '#e2452a', -0.3, 1.18, 0.05)); g.add(s, b); return g
}
