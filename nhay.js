// Tự nhảy qua vật cản: đo chiều cao thật của từng món rồi tìm chỗ nhún và chỗ đáp. Không đụng tới màn hình nên thử được bằng Node
import { T } from './chung.js'
export const O_CAO = 0.1
/* Bản chiều cao của một món: lưới ô 10 cm, mỗi ô ghi điểm cao nhất của hình. tran: bỏ qua phần treo cao hơn mức này */
export function banCao(goc, { tran = 1e9, o = O_CAO } = {}) {
    goc.updateMatrixWorld(true); const hop = new T.Box3().setFromObject(goc); if (hop.isEmpty()) return null
    const x0 = hop.min.x - o, z0 = hop.min.z - o, n = Math.ceil((hop.max.x - x0) / o) + 2, m = Math.ceil((hop.max.z - z0) / o) + 2, c = new Float32Array(n * m); let cao = 0
    const ghi = (x, y, z) => { if (y > tran) return; const i = Math.floor((z - z0) / o) * n + Math.floor((x - x0) / o); if (y > c[i]) c[i] = y; if (y > cao) cao = y }, A = [0, 1, 2].map(() => new T.Vector3())
    goc.traverse(q => {
        if (!q.isMesh) return; const p = q.geometry.attributes.position, chi = q.geometry.index, sl = chi ? chi.count : p.count
        for (let i = 0; i + 2 < sl; i += 3) {
            for (let j = 0; j < 3; j++) A[j].fromBufferAttribute(p, chi ? chi.getX(i + j) : i + j).applyMatrix4(q.matrixWorld)
            const [a, b, d] = A, dai = Math.max(Math.hypot(a.x - b.x, a.z - b.z), Math.hypot(b.x - d.x, b.z - d.z), Math.hypot(d.x - a.x, d.z - a.z)), k = Math.max(1, Math.ceil(dai / (o * 0.9)))
            for (let u = 0; u <= k; u++) for (let v = 0; u + v <= k; v++) { const s = u / k, t = v / k, w = 1 - s - t; ghi(a.x * w + b.x * s + d.x * t, a.y * w + b.y * s + d.y * t, a.z * w + b.z * s + d.z * t) }
        }
    })
    return { x0, z0, n, m, c, cao, tai(x, z) { const i = Math.floor((x - x0) / o), j = Math.floor((z - z0) / o); return i < 0 || j < 0 || i >= n || j >= m ? 0 : c[j * n + i] }, xa: Math.max(Math.hypot(hop.min.x, hop.min.z), Math.hypot(hop.max.x, hop.max.z), Math.hypot(hop.min.x, hop.max.z), Math.hypot(hop.max.x, hop.min.z)) }
}
const B = 0.1, LUI = 18, NGANG = [-0.28, -0.14, 0, 0.14, 0.28], VUOT = 0.15
/* Đi theo hướng g từ (x, z) thì có vật chặn không, và nhảy thế nào.
   chan(p): đẩy p ra khỏi vật cản. cao(x, z): chiều cao hình ở điểm đó.
   Trả về null (đường trống), { luot } (chỉ lướt sát), { tac } (không có chỗ nhảy), { cho } (chưa tới chỗ nhún), hoặc { lui, dai, cao, xa } */
export function tinhNhay({ x, z, g, chan, cao, nhin = 3, caoMax = 5, daiMax = 6.5 }) {
    const dx = Math.sin(g), dz = Math.cos(g), q = { x: 0, z: 0 }, day = s => { q.x = x + dx * s; q.z = z + dz * s; const a = q.x, b = q.z; chan(q); return Math.hypot(q.x - a, q.z - b) }
    let cham = -1; for (let s = 0.06; s <= nhin; s += 0.06) { const d = day(s); if (d > 0.015) { const vuong = -((q.x - x - dx * s) * dx + (q.z - z - dz * s) * dz) / d; if (vuong < 0.55) return { luot: true, cham: s }; cham = s; break } } if (cham < 0) return null
    const N = Math.ceil((cham + daiMax) / B), tho = new Float32Array(N + LUI + 7), h = new Float32Array(N + LUI + 1), trong = []; for (let i = 0; i < tho.length; i++) { const s = (i - LUI - 3) * B; let m = 0; for (const k of NGANG) m = Math.max(m, cao(x + dx * s + dz * k, z + dz * s - dx * k)); tho[i] = m > 0.12 ? m + VUOT : 0 }
    for (let i = 0; i < h.length; i++) h[i] = Math.max(tho[i], tho[i + 1], tho[i + 2], tho[i + 3], tho[i + 4], tho[i + 5], tho[i + 6]) // người dày chừng 40 cm, chừa thêm 10 cm mỗi đầu
    const dap = i => trong[i + LUI] ??= day(i * B) < 0.0041 ? 1 : 2; let tot = null
    for (let a = Math.floor(cham / B); a >= -LUI; a--) {
        if (a < 0 && dap(a) === 2) break; const phat = a < 0 ? 0.8 - a * B * 0.6 : 0
        for (let b = Math.max(a + 9, Math.ceil(cham / B) + 3); b < N && (b - a) * B <= daiMax; b++) {
            const L = b - a; if (tot && 0.75 + L * B * 0.3 + phat >= tot.gia) break; if (dap(b) === 2) continue
            let H = 0.75; for (let i = a; i <= b; i++) { const v = h[i + LUI]; if (!v) continue; const u = (i - a) / L, k = 4 * u * (1 - u); if (k < 0.02) { H = 99; break } H = Math.max(H, v / k); if (H > caoMax) break }
            if (H > caoMax) continue; const gia = H + L * B * 0.3 + phat; if (!tot || gia < tot.gia) tot = { gia, a, dai: L * B, cao: H }
        }
    }
    if (!tot) return { tac: true, cham }; const { a } = tot; if (a > 1) return { cho: true, cham, con: a * B }; if (a < -1 || !a) return { lui: -a * B, dai: tot.dai, cao: tot.cao, cham }
    const b = a + Math.round(tot.dai / B); let H = 0.75; for (let i = 0; i <= b; i++) { const v = h[i + LUI]; if (v) H = Math.max(H, v / Math.max(1e-6, 4 * (i / b) * (1 - i / b))) } // nhún lệch chỗ tính 10 cm thì tính lại độ cao cho đúng chỗ đang đứng
    if (H <= Math.min(caoMax, tot.cao + 0.7)) return { lui: 0, dai: b * B, cao: H, cham }; return a > 0 ? { cho: true, cham, con: a * B } : { lui: B, dai: tot.dai, cao: tot.cao, cham }
}
/* Độ cao lúc bay tới phần u của quãng nhảy, và thời gian bay */
export const doCao = (u, H) => 4 * H * u * (1 - u), giayBay = (H, L) => Math.max(L / 7.5, 2 * Math.sqrt(2 * H / 24), 0.5)
