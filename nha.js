// Ngôi nhà của trại: tường hồng phấn, mái ngói cong từng viên, hiên gỗ, cửa xanh bạc hà
import { T, ng, vl, vatThat, VL, luoi, nhom, hoaTiet } from './chung.js'
import { RoundedBoxGeometry } from './three/RoundedBoxGeometry.js'
import { TEN_GAME } from './luat.js'
try { await Promise.race([document.fonts.load('700 90px "Be Vietnam Pro"', TEN_GAME), new Promise(f => setTimeout(f, 3000))]) } catch { }
const TUONG = vatThat('tuong', 1, 1, { roughness: 0.9 }, '#f3c3cb'), CHAN = vatThat('chan', 1, 1, { roughness: 0.95 }, '#f1e6d8'), SAN = vatThat('san', 1, 1, { roughness: 0.6 }, '#e6b3a8'), NGOI = ['#ffffff', '#ffe9e4', '#f0d2cc'].map(color => vatThat('ngoi', 1, 1, { roughness: 0.75, side: T.DoubleSide, color }, '#e08d84'))
/* Hộp có vân tính theo mét, to nhỏ thế nào vân cũng không bị kéo giãn */
export function hopM(w, h, d, m, x, y, z, k = 1, bo = 0.02) {
    const g = new RoundedBoxGeometry(w, h, d, 1, Math.min(bo, w / 2.1, h / 2.1, d / 2.1)), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, dung = m === VL.go && h > w && h > d
    for (let i = 0; i < p.count; i++) { const a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i)), X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); let s, t; if (b > a && b > c) [s, t] = [X, Z]; else if (a > c) [s, t] = [Z, Y]; else [s, t] = [X, Y]; if (dung) [s, t] = [t, s]; u.setXY(i, s * k + x * 0.37, t * k + z * 0.31) }
    return luoi(g, m, x, y, z)
}
export const CUA_SO = { x: 2.05, y: 1.55, z: 1.88 }
export function nhaNgoi() {
    const g = new T.Group(), W = 6.2, D = 4.4, zt = 1.8, z0 = zt - D / 2, H = 2.75, noc = 4.75, hien = zt + 1.35, CUA = vl('#8cc7b4', { roughness: 0.55 }), CUA2 = vl('#74b3a0', { roughness: 0.6 }), KINH = vl('#cfe3e6', { roughness: 0.15 }), KEM = vl('#fff6ea', { roughness: 0.7 })
    g.add(hopM(W, H, D, TUONG, 0, H / 2, z0, 0.4), hopM(W + 0.06, 0.5, D + 0.06, CHAN, 0, 0.25, z0, 0.5), hopM(W + 0.4, 0.16, 1.7, SAN, 0, 0.06, zt + 0.82, 0.5, 0.03), hopM(1.7, 0.09, 0.5, CHAN, 0, 0.04, zt + 1.86, 0.5, 0.03))
    const cua = (x, y, w, h, chinh) => {
        g.add(hopM(w + 0.2, h + 0.2, 0.1, KEM, x, y, zt + 0.03), hopM(w, h, 0.06, KINH, x, y, zt + 0.07, 1, 0))
        if (chinh) for (const k of [-1, 1]) { g.add(hopM(w / 2 - 0.03, h - 0.04, 0.05, CUA, x + k * w / 4, y, zt + 0.12)); for (let i = 0; i < 3; i++) g.add(hopM(w / 2 - 0.2, h / 3 - 0.16, 0.03, CUA2, x + k * w / 4, y - h / 3 + i * h / 3, zt + 0.15)); g.add(luoi(new T.SphereGeometry(0.035, 8, 6), vl('#f2cf86', { roughness: 0.3, metalness: 0.6 }), x + k * 0.07, y, zt + 0.18)) }
        else { g.add(hopM(w, 0.05, 0.05, KEM, x, y, zt + 0.12), hopM(0.05, h, 0.05, KEM, x, y, zt + 0.12), hopM(w + 0.34, 0.08, 0.24, KEM, x, y - h / 2 - 0.12, zt + 0.12), hopM(w + 0.1, 0.18, 0.2, VL.go, x, y - h / 2 + 0.02, zt + 0.22)); for (const k of [-1, 1]) { const c = nhom(hopM(w / 2, h, 0.05, CUA, k * w / 4, 0, 0)); for (let i = 0; i < 6; i++) c.add(hopM(w / 2 - 0.1, 0.07, 0.03, CUA2, k * w / 4, -h / 2 + 0.14 + i * (h - 0.28) / 5, 0.035)); c.position.set(x + k * (w / 2 + 0.05), y, zt + 0.08); c.rotation.y = -k * 0.35; g.add(c) }
            for (let i = 0; i < 9; i++) { const b = luoi(new T.SphereGeometry(ng(0.05, 0.075), 7, 5), vl(['#f388a2', '#ffd0da', '#fff4de', '#8aad6f', '#7a9f62'][i % 5], { roughness: 0.8 }), x - w / 2 + 0.1 + i * w / 9, y - h / 2 + 0.15 + ng(0.05), zt + 0.25 + ng(-0.05, 0.05)); g.add(b) } }
    }; cua(0, 1.2, 1.25, 2.05, true); cua(-CUA_SO.x, CUA_SO.y, 0.95, 1.05); cua(CUA_SO.x, CUA_SO.y, 0.95, 1.05)
    for (const x of [-3.05, -1.1, 1.1, 3.05]) g.add(hopM(0.15, 2.4, 0.15, VL.go, x, 1.3, hien), hopM(0.28, 0.18, 0.28, CHAN, x, 0.2, hien)); g.add(hopM(W + 0.4, 0.14, 0.14, VL.go, 0, 2.52, hien))
    /* Mái: từng viên ngói cong xếp hàng */
    const vien = new T.CylinderGeometry(0.115, 0.14, 0.46, 5, 1, true, -Math.PI / 2, Math.PI); vien.rotateX(Math.PI / 2); vien.translate(0, -0.05, 0)
    const doc = (z1, y1, h2) => { const l = Math.hypot(z1 - z0, noc - y1), a = Math.atan2(noc - y1, Math.abs(z1 - z0)), k = Math.round(l / 0.37); for (let j = 0; j <= k; j++) for (let x = -W / 2 - 0.36; x <= W / 2 + 0.37; x += 0.24) { const t = j / k, m = luoi(vien, NGOI[Math.floor(ng(3))], x + ng(-0.012, 0.012), noc + (y1 - noc) * t + ng(-0.008, 0.008), z0 + (z1 - z0) * t); m.rotation.set(a + 0.07, h2 > 0 ? 0 : Math.PI, ng(-0.03, 0.03), 'YXZ'); g.add(m) } const n = hopM(W + 0.7, 0.06, l, VL.go, 0, (noc + y1) / 2 - 0.12, (z0 + z1) / 2, 0.6); n.rotation.x = Math.atan2(noc - y1, z1 - z0) * (h2 > 0 ? 1 : 1); if (h2 < 0) n.rotation.x = -a; g.add(n) }
    const zs = zt + 1.8, zd = z0 - D / 2 - 0.4; doc(zs, 2.66, 1); doc(zd, 2.85, -1); for (let x = -W / 2 - 0.35; x < W / 2 + 0.4; x += 0.42) { const q = luoi(new T.CylinderGeometry(0.14, 0.14, 0.45, 8), NGOI[1], x + 0.1, noc + 0.04, z0); q.rotation.z = Math.PI / 2; g.add(q) }
    for (const k of [-1, 1]) { const t = new T.Shape(); t.moveTo(-D / 2, 0); t.lineTo(D / 2, 0); t.lineTo(0, noc - H - 0.2); const e = new T.ExtrudeGeometry(t, { depth: 0.08, bevelEnabled: false }), u = e.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 0.4, u.getY(i) * 0.4); const m = luoi(e, TUONG, k * (W / 2 - 0.04) - 0.04, H - 0.02, z0); m.rotation.y = Math.PI / 2; g.add(m) }
    /* Bảng tên treo ở hiên */
    const bien = luoi(new T.PlaneGeometry(2.05, 0.4), new T.MeshStandardMaterial({ roughness: 0.7, map: hoaTiet(1024, 200, (c, w, h) => { c.fillStyle = '#fff4e6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f0a3b4'; c.lineWidth = 12; c.strokeRect(14, 14, w - 28, h - 28); c.font = '700 96px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#c4536f'; c.fillText(TEN_GAME, w / 2, h / 2 + 6, 930) }) }), 0, 2.24, hien + 0.115); g.add(hopM(2.15, 0.5, 0.06, VL.go, 0, 2.24, hien + 0.08), bien)
    return g
}
