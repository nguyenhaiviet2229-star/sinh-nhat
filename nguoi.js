// Nhân vật hình người: đầu to, mắt to, tóc từng lọn dày. Gốc ở bàn chân, cao khoảng 1.6, mặt nhìn về +z
import { T, NET, gopKhoi, vl, luoi, cau, hop, tru, nang, ong, tien, nhom, vaiBo, vaiCaro, hoaTiet, chatVai } from './chung.js'
export const DA = ['#ffc79e', '#f2ac7c', '#c98552', '#8a5230', '#5f3820']
export const TOC = { ngan: 'Ngắn rối', nhon: 'Vuốt dựng', dai: 'Dài xoã', bim: 'Hai bím', duoi: 'Đuôi ngựa', xoan: 'Xoăn bồng', bui: 'Búi cao' }
export const MAU_TOC = ['#2a2026', '#6b3518', '#c9401c', '#f0b52e', '#3f49c9', '#b26ae0', '#ff6fa3', '#efe9e0']
export const DO = { yem: 'Yếm bò', aothun: 'Áo thun', khoac: 'Áo khoác', vay: 'Váy hoa', somi: 'Sơ mi', caoboi: 'Cao bồi', dam: 'Váy nơ', len: 'Áo len' }
export const MU = { khong: 'Không', rom: 'Mũ rơm', caoboi: 'Cao bồi', luoi: 'Lưỡi trai', len: 'Mũ len', hoa: 'Vòng hoa', nonla: 'Nón lá', bandana: 'Khăn turban', tho: 'Tai thỏ', dauheo: 'Mũ heo', vuong: 'Vương miện' }
// Hoạ tiết tóc (sợi chạy dọc lọn), mặt (má hồng, tàn nhang), mắt (tròng chuyển màu)
const kho = new Map(), nhoLai = (k, f) => { if (!kho.has(k)) kho.set(k, f()); return kho.get(k) }
const vaiToc = mau => nhoLai('t' + mau, () => new T.MeshStandardMaterial({ color: mau, roughness: 0.4, map: nhoLai('toc', () => hoaTiet(256, 128, (c, w, h) => { c.fillStyle = '#c4c4c4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 64; i++) { const x = i * 4; c.fillStyle = `rgba(${i % 5 < 2 ? '255,255,255' : '40,30,40'},${0.12 + (i * 7 % 5) * 0.07})`; c.fillRect(x, 0, 2 + i % 3 * 1.4, h) } const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(30,20,30,.35)'); g.addColorStop(0.35, 'rgba(255,255,255,.34)'); g.addColorStop(0.62, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(30,20,30,.4)'); c.fillStyle = g; c.fillRect(0, 0, w, h) })) }))
const daMat = (mau, tan) => nhoLai('d' + mau + tan, () => new T.MeshStandardMaterial({ color: mau, roughness: 0.62, emissive: mau, emissiveIntensity: 0.2, map: nhoLai('mat' + tan, () => hoaTiet(512, 512, (c, w, h) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const X = x => 256 + x / 0.32 * 256, Y = y => 256 - y / 0.32 * 256, r = (x, y, b, m) => { const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), b); g.addColorStop(0, m); g.addColorStop(1, m.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(X(x) - b, Y(y) - b, b * 2, b * 2) }
    for (const k of [-1, 1]) { r(k * 0.18, -0.12, 58, 'rgba(255,110,110,.42)') } r(0, -0.23, 40, 'rgba(255,255,255,.3)')
    if (tan) for (const k of [-1, 1]) for (const [x, y] of [[0.1, -0.085], [0.135, -0.07], [0.125, -0.105], [0.165, -0.085], [0.15, -0.12], [0.08, -0.11], [0.19, -0.105]]) { c.fillStyle = 'rgba(165,80,40,.6)'; c.beginPath(); c.arc(X(k * x), Y(y), 5, 0, 7); c.fill() }
})) }))
const trong = (mat, k) => nhoLai('m' + mat + k, () => new T.MeshStandardMaterial({ color: '#fff', roughness: 0.3, map: hoaTiet(256, 256, (c, w, h) => {
    c.fillStyle = '#fffdf8'; c.fillRect(0, 0, w, h); const x = 128 - k * 7, y = 132, R = 82, C = new T.Color(mat), s = v => '#' + C.clone().multiplyScalar(v).getHexString(); const g = c.createLinearGradient(0, y - R, 0, y + R); g.addColorStop(0, s(0.3)); g.addColorStop(0.45, s(0.95)); g.addColorStop(1, '#' + C.clone().lerp(new T.Color('#fff'), 0.45).getHexString()); c.fillStyle = s(0.22); c.beginPath(); c.arc(x, y, R + 4, 0, 7); c.fill(); c.fillStyle = g; c.beginPath(); c.arc(x, y, R - 6, 0, 7); c.fill()
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 3; for (let i = 0; i < 26; i++) { const a = i * 0.2417; c.beginPath(); c.moveTo(x + Math.cos(a) * 42, y + Math.sin(a) * 42); c.lineTo(x + Math.cos(a) * 70, y + Math.sin(a) * 70); c.stroke() } c.fillStyle = '#0d090c'; c.beginPath(); c.arc(x, y, 39, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + 27, y - 33, 19, 23, 0.4, 0, 7); c.fill(); c.globalAlpha = 0.75; c.beginPath(); c.arc(x - 28, y + 34, 10, 0, 7); c.fill(); c.globalAlpha = 1
    const t = c.createLinearGradient(0, 40, 0, 120); t.addColorStop(0, 'rgba(60,30,40,.6)'); t.addColorStop(1, 'rgba(60,30,40,0)'); c.fillStyle = t; c.fillRect(0, 0, w, 120)
}) }))
const uvPhang = (g, r) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) p.getZ(i) > -0.02 ? u.setXY(i, p.getX(i) / r / 2 + 0.5, p.getY(i) / r / 2 + 0.5) : u.setXY(i, 0.02, 0.98); return g }
const V = (x, y, z) => new T.Vector3(x, y, z), R = 0.3
// Một lọn tóc: gốc to, đuôi nhọn và cong
function lon(dai, rong, cong = 0, day = 0.55) {
    const g = new T.SphereGeometry(1, ...(NET.game ? [10, 11] : [14, 16])), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const s = (p.getY(i) + 1) / 2, r = Math.hypot(p.getX(i), p.getZ(i)) || 1, k = Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(s, 0.62))), 0.75) * (1 - s * 0.35); p.setXYZ(i, p.getX(i) / r * k * rong, s * dai, p.getZ(i) / r * k * rong * day + cong * s * s) }
    g.computeVertexNormals(); return g
}
// Đặt lọn tóc trên da đầu: phi vòng quanh (0 là mặt), y độ cao, huong là hướng rủ
function gan(g, mat, phi, y, huong, dai, rong, cong = -0.05, r = 0.285, day) {
    const k = Math.sqrt(Math.max(0, 1 - y * y)), n = V(Math.sin(phi) * k, y, Math.cos(phi) * k), d = V(...huong); d.addScaledVector(n, -d.dot(n) * 0.85).normalize()
    const z = n.clone().addScaledVector(d, -n.dot(d)).normalize(), m = luoi(lon(dai, rong, cong, day), mat); m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(d.clone().cross(z), d, z)); m.position.copy(n.multiplyScalar(r)); g.add(m); return m
}
function chup(mat, thap = 0) { // phần tóc ôm sọ, chừa mặt
    const g = new T.SphereGeometry(0.322, ...([40, 28])), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), f = Math.abs(Math.atan2(v.x, v.z)), y0 = (f < 1.15 ? 0.14 : f < 1.65 ? 0.14 - (f - 1.15) * 0.42 : -0.07 - (f - 1.65) * 0.1) + thap * (f > 1.5 ? 1 : 0); if (v.y < y0) v.multiplyScalar(0.8); p.setXYZ(i, v.x * 0.98, v.y * 1.02, v.z * 0.98 - 0.012) }
    g.computeVertexNormals(); return luoi(g, mat)
}
function toc(kieu, mau, coMu) {
    const g = new T.Group(), m = vaiToc(mau), m2 = vaiToc('#' + new T.Color(mau).multiplyScalar(0.84).getHexString())
    if (kieu === 'xoan') { for (let i = 0; i < 95; i++) { const y = 1 - i / 95 * 1.45, a = i * 2.4, k = Math.sqrt(Math.max(0, 1 - y * y)), z = Math.cos(a) * k; if (y < 0.42 && z > 0.38 || y < -0.1 && z > -0.1) continue; g.add(cau(0.085 + (i % 3) * 0.01, i % 2 ? m : m2, Math.sin(a) * k * 0.32, y * 0.33 + 0.02, z * 0.31 - 0.02, 1, 1, 1, 10)) } return g }
    g.add(chup(m, kieu === 'dai' ? -0.12 : 0))
    const lech = kieu === 'nhon' ? 0 : 0.5
    if (kieu === 'nhon' && !coMu) for (let h = 0; h < 4; h++) for (let i = -2; i <= 2; i++) gan(g, (i + h) % 2 ? m : m2, i * 0.36 + (h % 2) * 0.16, 0.5 + h * 0.15, [i * 0.18, 1, 0.75 - h * 0.45], 0.27 - Math.abs(i) * 0.02, 0.085, -0.07, 0.27, 0.7)
    else for (let i = -3; i <= 3; i++) gan(g, i % 2 ? m2 : m, i * 0.3 + 0.1, 0.72 - Math.abs(i) * 0.03, [i * 0.2 + lech, -1, 0.42], 0.235 + (i % 2 ? 0.035 : 0) + Math.abs(i) * 0.022, 0.105, -0.055, 0.305, 0.62)
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) gan(g, i % 2 ? m2 : m, s * (1.2 + i * 0.27), 0.45, [s * 0.1, -1, -0.12 * i], kieu === 'dai' ? 0.56 : 0.25 + i * 0.03, 0.085, kieu === 'dai' ? 0.01 : -0.035, 0.305)
    if (!coMu) for (let i = 0; i < 9; i++) gan(g, i % 2 ? m2 : m, i * 0.698, 0.93, [Math.sin(i * 0.698 + 0.3), -0.15, Math.cos(i * 0.698 + 0.3)], 0.3, 0.125, -0.1, 0.305, 0.5)
    for (let i = -3; i <= 3; i++) gan(g, i % 2 ? m2 : m, Math.PI + i * 0.33, 0.35, [0, -1, 0], kieu === 'dai' ? 0.62 : 0.3, 0.115, kieu === 'dai' ? 0.05 : -0.03, 0.3)
    if (kieu === 'bim') for (const s of [-1, 1]) { g.add(cau(0.05, '#e52f33', s * 0.27, 0.2, -0.06), cau(0.05, '#e52f33', s * 0.29, 0.13, -0.02)); for (let i = 0; i < 6; i++) { const q = luoi(lon(0.44, 0.075, 0.08), i % 2 ? m : m2); q.position.set(s * 0.28, 0.18, -0.06); q.rotation.set(-0.35 + i * 0.15, i * 1.05, s * (-2.15 - (i % 3) * 0.17), 'ZXY'); g.add(q) } }
    if (kieu === 'duoi') { g.add(cau(0.06, '#ffcf3a', 0, 0.2, -0.3)); for (let i = 0; i < 6; i++) { const q = luoi(lon(0.5, 0.08, 0.1), i % 2 ? m : m2); q.position.set(0, 0.2, -0.31); q.rotation.set(-2.35 - (i % 3) * 0.16, 0, (i - 2.5) * 0.11); g.add(q) } }
    if (kieu === 'bui' && !coMu) { const b = nhom(); for (let i = 0; i < 9; i++) { const q = luoi(lon(0.26, 0.085, -0.13), i % 2 ? m : m2); q.rotation.set(0.9, i * 0.7, 0, 'YXZ'); b.add(q) } b.add(cau(0.115, m, 0, 0.07, 0)); b.position.set(0, 0.33, -0.06); g.add(b) }
    return g
}
function mu(kieu, mau = '#d23a22') {
    const g = new T.Group()
    if (kieu === 'rom') { const r = vl('#efc65b', { roughness: 0.9 }); g.add(tien([[0, 0.27], [0.17, 0.26], [0.25, 0.2], [0.29, 0.06], [0.31, 0.03], [0.5, 0.0], [0.56, 0.03]], vl('#efc65b', { roughness: 0.9, side: T.DoubleSide }))); g.add(tien([[0.298, 0.05], [0.291, 0.11]], vl('#c93a2a', { side: T.DoubleSide }))); for (let i = 1; i < 7; i++) { const t = luoi(new T.TorusGeometry(0.31 + i * 0.036, 0.007, 6, 40), '#d7a63d', 0, 0.035 - i * 0.002, 0); t.rotation.x = Math.PI / 2; g.add(t) } g.position.y = 0.11 }
    if (kieu === 'caoboi') {
        const m = vl(mau, { roughness: 0.6, side: T.DoubleSide }), v = new T.RingGeometry(0.26, 0.55, 48, 6); v.rotateX(-Math.PI / 2); const p = v.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = (Math.hypot(x, z) - 0.26) / 0.29, c = Math.abs(x) / Math.hypot(x, z); p.setXYZ(i, x * (1 - 0.12 * r * c), 0.2 * r * r * c * c - 0.05 * r * (1 - c), z * 1.03) } v.computeVertexNormals(); g.add(luoi(v, m))
        const d = new T.SphereGeometry(0.3, 32, 20, 0, 7, 0, Math.PI / 2), q = d.attributes.position; for (let i = 0; i < q.count; i++) { let x = q.getX(i), y = q.getY(i), z = q.getZ(i); y = Math.pow(y / 0.3, 0.6) * 0.29; if (y > 0.2) y -= 0.09 * Math.exp(-x * x * 90) * (y - 0.2) / 0.09; if (y > 0.15 && z > 0) x *= 1 - (y - 0.15) * 2.2; q.setXYZ(i, x, y, z) } d.computeVertexNormals(); g.add(luoi(d, m))
        g.add(tien([[0.306, 0], [0.305, 0.055]], vl('#4c2412', { side: T.DoubleSide }))); g.add(cau(0.03, '#f7c93c', 0, 0.03, 0.305, 1, 1, 0.4)); g.position.y = 0.13; g.rotation.x = -0.07
    }
    if (kieu === 'luoi') { const m = vl(mau), d = luoi(new T.SphereGeometry(0.338, 32, 16, 0, 7, 0, Math.PI / 2), vl(mau, { side: T.DoubleSide })); d.scale.y = 0.86; g.add(d); const t = luoi(new T.SphereGeometry(0.341, 24, 16, Math.PI * 0.22, Math.PI * 0.56, 0.12, Math.PI / 2 - 0.16), '#fff3dc'); t.scale.y = 0.86; g.add(t); const v = cau(0.27, m, 0, 0.0, 0.29, 0.98, 0.09, 0.9); g.add(v, cau(0.03, m, 0, 0.29, 0)); g.position.y = 0.09; g.rotation.x = -0.08 }
    if (kieu === 'len') { const m = vl(mau, { roughness: 1 }); g.add(luoi(new T.SphereGeometry(0.345, 32, 16, 0, 7, 0, Math.PI / 2), m)); const v = luoi(new T.TorusGeometry(0.325, 0.045, 10, 40), vl('#fff3dc', { roughness: 1 })); v.rotation.x = Math.PI / 2; v.scale.z = 1.5; g.add(v, cau(0.085, vl('#fff3dc', { roughness: 1 }), 0, 0.37, 0)); g.position.y = 0.09; g.rotation.x = -0.12 }
    if (kieu === 'hoa') { const v = luoi(new T.TorusGeometry(0.325, 0.022, 8, 40), '#3f8a2a'); v.rotation.x = Math.PI / 2; g.add(v); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, h = nhom(), mm = ['#ff7fae', '#fff', '#ffd23f'][i % 3]; for (let j = 0; j < 5; j++) h.add(cau(0.026, mm, Math.cos(j * 1.257) * 0.032, Math.sin(j * 1.257) * 0.032, 0, 1, 1, 0.5, 10)); h.add(cau(0.019, i % 3 === 2 ? '#c9661c' : '#ffb01f', 0, 0, 0.012, 1, 1, 0.7, 10)); h.position.set(Math.sin(a) * 0.345, 0, Math.cos(a) * 0.345); h.rotation.y = a; g.add(h) } g.position.y = 0.14; g.rotation.x = -0.1 }
    if (kieu === 'nonla') { const m = vl('#ecd9a0', { roughness: 0.9, side: T.DoubleSide }); g.add(tien([[0, 0.44], [0.03, 0.42], [0.3, 0.19], [0.58, -0.05]], m)); for (let i = 1; i < 9; i++) { const v = luoi(new T.TorusGeometry(0.062 * i + 0.03, 0.006, 5, 36), '#c9ab62', 0, 0.418 - i * 0.0495, 0); v.rotation.x = Math.PI / 2; g.add(v) } for (const k of [-1, 1]) g.add(ong([[k * 0.31, 0.12, 0.03], [k * 0.29, -0.16, 0.06], [k * 0.12, -0.36, 0.16], [0, -0.385, 0.18]], 0.012, '#e2447c')); g.position.y = 0.05; g.rotation.x = -0.05 }
    if (kieu === 'bandana') { const m = vl(mau, { side: T.DoubleSide, roughness: 0.85 }); const k = luoi(new T.SphereGeometry(0.343, 30, 14, 0, 7, 0, 1.45), m); k.scale.y = 0.92; g.add(k); const v = luoi(new T.TorusGeometry(0.333, 0.028, 8, 36), m); v.rotation.x = Math.PI / 2; v.scale.z = 1.8; g.add(v); for (const [r, z] of [[0.5, 0.24], [-0.5, 0.2]]) { const n = cau(0.09, m, r * 0.16, -0.05, -0.36, 0.7, 1.5, 0.35); n.rotation.z = r; g.add(n) } for (let i = 0; i < 14; i++) { const a = i * 2.4, y = 0.1 + (i % 4) * 0.055, q = Math.sqrt(1 - (y / 0.32) ** 2) * 0.345; g.add(cau(0.018, '#fff', Math.sin(a) * q, y, Math.cos(a) * q, 1, 1, 1, 8)) } g.position.y = 0.07; g.rotation.x = -0.18 }
    if (kieu === 'tho') { const v = luoi(new T.TorusGeometry(0.335, 0.018, 8, 40, Math.PI), '#fff3f6'); g.add(v); for (const k of [-1, 1]) { const t = nhom(cau(0.1, vl('#fff8f4', { roughness: 0.95 }), 0, 0.2, 0, 0.72, 2.1, 0.42), cau(0.075, '#ff9dbb', 0, 0.19, 0.022, 0.6, 2, 0.34)); t.position.set(k * 0.13, 0.27, 0); t.rotation.z = -k * 0.2; g.add(t) } }
    if (kieu === 'dauheo') { const m = vl('#ff9db4', { roughness: 0.8 }), c = luoi(new T.SphereGeometry(0.35, 30, 16, 0, 7, 0, 1.6), vl('#ff9db4', { roughness: 0.8, side: T.DoubleSide })); c.scale.y = 0.95; g.add(c, cau(0.075, '#f4708f', 0, 0.13, 0.33, 1.25, 0.9, 0.55), cau(0.014, '#6b1f35', -0.03, 0.13, 0.372, 1, 1.5, 0.5, 8), cau(0.014, '#6b1f35', 0.03, 0.13, 0.372, 1, 1.5, 0.5, 8)); for (const k of [-1, 1]) g.add(cau(0.026, '#21131a', k * 0.13, 0.2, 0.275, 1, 1.2, 0.6, 10), cau(0.085, m, k * 0.2, 0.33, 0.02, 0.9, 1.1, 0.45), cau(0.055, '#f4708f', k * 0.2, 0.325, 0.045, 0.85, 1.1, 0.4)); g.position.y = 0.075; g.rotation.x = -0.1 }
    if (kieu === 'vuong') { const v = vl('#ffc93a', { roughness: 0.25, metalness: 0.55, side: T.DoubleSide }); g.add(tien([[0.235, 0], [0.245, 0.09]], v), tien([[0.242, 0], [0.252, 0.012], [0.242, 0.028]], v)); for (let i = 0; i < 8; i++) { const a = i * 0.7854, n = luoi(new T.ConeGeometry(0.075, 0.15, 4), v, Math.sin(a) * 0.238, 0.15, Math.cos(a) * 0.238); n.rotation.y = a + Math.PI / 4; n.scale.z = 1; g.add(n, cau(0.024, i % 2 ? '#e8332a' : '#3aa0ff', Math.sin(a) * 0.25, 0.05, Math.cos(a) * 0.25, 1, 1, 1, 10), cau(0.02, v, Math.sin(a) * 0.238, 0.235, Math.cos(a) * 0.238, 1, 1, 1, 8)) } g.position.y = 0.23; g.rotation.x = -0.1 }
    return g
}
// Người chỉ có một nên dựng nét hơn cây cối
const doVai = new Map(), macVai = g => { g.traverse(q => { const m = q.material; if (!q.isMesh || !m.isMeshStandardMaterial || m.emissiveIntensity > 0.1 && m.emissive.getHex() && m.roughness > 0.55 && m.roughness < 0.7) return; if (!doVai.has(m)) { const v = chatVai(m.clone()); doVai.set(m, v); doVai.set(v, v) } q.material = doVai.get(m) }); return g } // da mặt, tay chân giữ mịn
const DOI_MAU = { '#6b3518': '#3f2415', '#3565b8': '#2a529b' }, mauMoi = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, DOI_MAU[v] || v])) // tóc nâu và vải bò đậm theo bản thiết kế, nhân vật đã lưu cũng được đổi theo
export function nguoi(o) { o = mauMoi(o); if (NET.gon) return dungNguoi(o); const c = { ...NET }; NET.cau = Math.max(NET.cau, 0.8); NET.hop = Math.max(NET.hop, 2); try { return macVai(dungNguoi(o)) } finally { NET.cau = c.cau; NET.hop = c.hop } }
function dungNguoi(o = {}) {
    const { da = 0, kieuToc = 'ngan', mauToc = MAU_TOC[1], mat = '#3f8f52', doMac = 'yem', mauDo = '#3565b8', mauAo = '#e8553a', kieuMu = 'khong', mauMu, kinh, rau, tan, gang, balo } = o
    const D = vl(DA[da], { roughness: 0.62, emissive: DA[da], emissiveIntensity: 0.2 }), D2 = vl('#' + new T.Color(DA[da]).multiply(new T.Color('#f0a08a')).getHexString(), { roughness: 0.6, emissive: DA[da], emissiveIntensity: 0.12 }), goc = new T.Group(), than = new T.Group(); goc.add(than)
    // Đầu
    const g = new T.SphereGeometry(R, 44, 32), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = Math.max(0, -y / R); x *= 1 - 0.2 * k * k + 0.035 * Math.exp(-((y + 0.12) ** 2) * 160); z *= 0.95 - 0.07 * k * k; if (z > 0) z += 0.02 * Math.exp(-((y + 0.2) ** 2) * 90 - x * x * 60); p.setXYZ(i, x, y * 1.03, z) } g.computeVertexNormals()
    uvPhang(g, 0.32); const dau = nhom(luoi(g, daMat(DA[da], !!tan))); dau.position.y = 1.075; dau.scale.setScalar(0.96)
    for (const s of [-1, 1]) {
        const e = new T.Group(), q = luoi(uvPhang(new T.SphereGeometry(0.072, 26, 18), 0.072), trong(mat, s)); q.scale.set(0.98, 0.96, 0.46); e.add(q)
        // Mí trên, hàng mi và mí dưới tạo dáng mắt hạnh nhân
        const nap = luoi(new T.SphereGeometry(0.0765, 28, 10, 0, 7, 0, 1.06), D); nap.scale.set(1.0, 0.98, 0.52); nap.rotation.z = -s * 0.1; const nap2 = luoi(new T.SphereGeometry(0.075, 28, 8, 0, 7, 2.42, 0.74), D); nap2.scale.set(1.0, 0.97, 0.5); nap2.rotation.z = s * 0.06; e.add(nap)
        const mi = ong([[-0.069, -0.004], [-0.05, 0.031], [-0.02, 0.045], [0.018, 0.047], [0.05, 0.036], [0.074, 0.013], [0.09, 0.02]].map(([x, y], n) => [s * x, y, 0.041 - Math.abs(x + 0.004) ** 2 * 5.4 + (n > 5 ? 0.012 : 0)]), 0.0088, '#2a1614', 28); e.add(mi)
        e.position.set(s * 0.112, -0.03, 0.247); e.rotation.y = s * 0.34; e.scale.set(1.12, 1.24, 1.05); dau.add(e)
        const lm = nhom(...[0, 1, 2, 3, 4].map(n => { const m = cau(0.017, vl(new T.Color(mauToc).getHSL({}).l > 0.75 ? '#a89a8a' : '#' + new T.Color(mauToc).multiplyScalar(0.72).getHexString()), s * (-0.05 + n * 0.026), [0, 0.012, 0.017, 0.013, -0.002][n], -((n - 1) ** 2) * 0.0022, 1.35, [0.95, 0.95, 0.85, 0.68, 0.45][n], 0.6, 12); m.rotation.z = s * (0.35 - n * 0.2); return m })); lm.position.set(s * 0.112, 0.082, 0.277); lm.rotation.y = s * 0.36; dau.add(lm)
        dau.add(cau(0.058, D, s * 0.288, -0.03, -0.005, 0.5, 1.15, 0.85), cau(0.035, D2, s * 0.303, -0.032, 0.006, 0.5, 1.1, 0.8))
    }
    // Mũi, miệng
    const moi = vl('#' + new T.Color(DA[da]).lerp(new T.Color('#c8404a'), 0.42).getHexString(), { roughness: 0.42 }); dau.add(cau(0.021, D, 0, -0.1, 0.292, 1.1, 0.8, 0.8))
    dau.add(ong([[-0.062, -0.145, 0.262], [-0.034, -0.164, 0.274], [0, -0.171, 0.28], [0.034, -0.164, 0.274], [0.062, -0.145, 0.262]], 0.0062, '#7a2f2a', 16)); dau.add(cau(0.026, moi, 0, -0.18, 0.268, 1.1, 0.3, 0.5, 12))
    const coMu = !['khong', 'hoa'].includes(kieuMu); dau.add(toc(kieuToc, mauToc, coMu)); if (kieuMu !== 'khong') dau.add(mu(kieuMu, mauMu))
    if (rau) { const m = vaiToc(mauToc); for (let i = -4; i <= 4; i++) { const q = luoi(lon(0.19 - Math.abs(i) * 0.012, 0.055, 0.02), m); q.position.set(Math.sin(i * 0.33) * 0.215, -0.14 + Math.abs(i) * 0.016, Math.cos(i * 0.33) * 0.225 - 0.0); q.rotation.set(Math.PI - 0.1, 0, -i * 0.07); dau.add(q) } for (const s of [-1, 1]) { const q = luoi(lon(0.09, 0.028, 0.0), m); q.position.set(0, -0.115, 0.292); q.rotation.z = -s * 1.85; q.rotation.y = s * 0.3; dau.add(q) } }
    if (kinh) { const m = vl('#1d1a22', { roughness: 0.3 }); for (const s of [-1, 1]) { const v = luoi(new T.TorusGeometry(0.083, 0.011, 8, 28), m, s * 0.108, -0.01, 0.298); v.rotation.y = s * 0.3; dau.add(v); dau.add(thanh2([s * 0.185, 0, 0.27], [s * 0.295, 0.01, 0.02], 0.009, m)) } dau.add(thanh2([-0.03, 0, 0.315], [0.03, 0, 0.315], 0.01, m)) }
    than.add(dau, tru(0.068, 0.078, 0.14, D, 0, 1.0, -0.005))
    // Thân áo
    const bo = vaiBo(mauDo), ao = doMac === 'yem' ? vaiCaro(o.caroXanh) : doMac === 'somi' ? vaiCaro(true) : doMac === 'len' ? nhoLai('len' + mauAo, () => new T.MeshStandardMaterial({ color: '#fff', roughness: 0.95, map: hoaTiet(64, 256, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 4 < 2 ? mauAo : '#fff3dc'; c.fillRect(0, i * 16, w, 16); c.fillStyle = 'rgba(0,0,0,.13)'; for (let x = 0; x < 8; x++) c.fillRect(x * 8 + (i % 2) * 4, i * 16, 2, 16) } }, 4, 1) })) : doMac === 'dam' ? vl('#fff6ee', { roughness: 0.8 }) : vl(mauAo, { roughness: 0.82 }), nga = [[0, 0.46], [0.145, 0.47], [0.152, 0.52], [0.14, 0.62], [0.15, 0.74], [0.172, 0.86], [0.155, 0.93], [0.1, 0.975], [0.07, 0.985]]
    than.add(tien(nga, ao, 0.76)); than.add(tien([[0.074, 0.975], [0.1, 0.99], [0.092, 1.015], [0.074, 1.0]], ao, 0.9))
    const quanMau = doMac === 'yem' ? bo : vaiBo(o.mauQuan || ({ caoboi: '#3a5f9c', len: '#5b4a3a' }[doMac] || '#a9743f')), coVay = doMac === 'vay' || doMac === 'dam', dui = !['yem', 'caoboi', 'len'].includes(doMac) && !o.quanDai
    if (doMac === 'yem') {
        than.add(tien([[0, 0.45], [0.152, 0.46], [0.162, 0.53], [0.152, 0.63], [0.15, 0.665]], bo, 0.79)); const b = hop(0.2, 0.19, 0.035, bo, 0, 0.745, 0.115, 0.018); b.rotation.x = 0.07; than.add(b, hop(0.11, 0.075, 0.014, vaiBo('#' + new T.Color(mauDo).multiplyScalar(1.25).getHexString()), 0, 0.735, 0.138, 0.007))
        for (const s of [-1, 1]) { than.add(ong([[s * 0.082, 0.82, 0.136], [s * 0.092, 0.93, 0.108], [s * 0.092, 0.985, 0.01], [s * 0.075, 0.92, -0.11], [s * 0.03, 0.66, -0.128]], 0.0185, bo), cau(0.017, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), s * 0.082, 0.815, 0.152, 1, 1, 0.6, 10)) }
    } else if (doMac === 'dam') {
        const m = vl(mauDo, { side: T.DoubleSide, roughness: 0.6 }), v = vl('#ffcf45', { side: T.DoubleSide, roughness: 0.4 }), xep = new T.LatheGeometry([[0.15, 0.62], [0.2, 0.52], [0.27, 0.4], [0.3, 0.34]].map(q => new T.Vector2(...q)).reverse(), 48), p = xep.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + Math.cos(a * 12) * 0.055 * Math.min(1, (0.62 - p.getY(i)) * 5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.9) } xep.computeVertexNormals(); than.add(luoi(xep, m), tien([[0.298, 0.35], [0.312, 0.335], [0.298, 0.33]], v, 0.9), tien([[0.156, 0.6], [0.16, 0.66], [0.158, 0.76], [0.17, 0.835]], m, 0.79), tien([[0.16, 0.6], [0.168, 0.615], [0.16, 0.63]], v, 0.8), tien([[0.17, 0.825], [0.178, 0.838], [0.168, 0.85]], v, 0.79))
        for (let i = 0; i < 4; i++) for (const s of [-1, 1]) than.add(thanh2([s * -0.032, 0.655 + i * 0.043, 0.131], [s * 0.032, 0.685 + i * 0.043, 0.134], 0.0065, vl('#fff'))); for (const s of [-1, 1]) { const n = cau(0.05, v, s * 0.055, 0.61, -0.15, 1.2, 0.8, 0.45); n.rotation.z = s * 0.5; than.add(n) }
    } else if (doMac === 'vay') { than.add(tien([[0.142, 0.63], [0.2, 0.5], [0.27, 0.37], [0.262, 0.36], [0.19, 0.48]], vl(mauDo, { side: T.DoubleSide }), 0.9), tien([[0.268, 0.39], [0.282, 0.352], [0.27, 0.35]], vl('#fff', { side: T.DoubleSide }), 0.9), tien([[0.146, 0.61], [0.152, 0.63], [0.145, 0.66]], vl('#ffd23f', { side: T.DoubleSide }), 0.8)); for (let i = 0; i < 12; i++) than.add(cau(0.014, '#fff', Math.sin(i * 0.524) * 0.235, 0.435 + (i % 2) * 0.05, Math.cos(i * 0.524) * 0.212 - (i % 2) * Math.cos(i * 0.524) * 0.03, 1, 1, 1, 8)) }
    else {
        than.add(tien([[0, 0.44], [0.153, 0.45], [0.158, 0.52], [0.148, 0.585]], quanMau, 0.79), tien([[0.15, 0.575], [0.158, 0.59], [0.15, 0.608]], vl('#4a2a18', { side: T.DoubleSide }), 0.79), hop(0.05, 0.036, 0.016, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), 0, 0.591, 0.126, 0.006))
        if (doMac === 'khoac') { for (const s of [-1, 1]) { const v = luoi(new T.LatheGeometry(nga.slice(2, 8).map(q => new T.Vector2(q[0] + 0.02, q[1])), 16, s > 0 ? 0.32 : Math.PI * 2 - 0.32 - 2.75, 2.75), vl(mauDo, { side: T.DoubleSide })); v.scale.z = 0.8; than.add(v) } than.add(ong([[-0.1, 0.985, 0.05], [0, 0.965, 0.1], [0.1, 0.985, 0.05], [0.07, 1.0, -0.07], [-0.07, 1.0, -0.07]], 0.028, vl(mauDo), 24, true)) }
        if (doMac === 'caoboi') { const m = vl('#8a4b22', { side: T.DoubleSide, roughness: 0.65 }); for (const s of [-1, 1]) { const v = luoi(new T.LatheGeometry(nga.slice(2, 8).map(q => new T.Vector2(q[0] + 0.018, q[1])), 20, s > 0 ? 0.45 : Math.PI * 2 - 0.45 - 2.65, 2.65), m); v.scale.z = 0.8; than.add(v, ong([[s * 0.075, 0.55, 0.128], [s * 0.078, 0.7, 0.128], [s * 0.085, 0.86, 0.125]], 0.007, '#e8b86a', 8), cau(0.012, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), s * 0.095, 0.72, 0.133, 1, 1, 0.6, 8)) } than.add(cau(0.018, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), 0, 0.591, 0.137, 1.6, 1.1, 0.5, 12)) }
        if (doMac === 'len') than.add(tien([[0.066, 0.975], [0.088, 0.98], [0.088, 1.035], [0.066, 1.045]], vl(mauAo, { roughness: 0.95 }), 0.95))
        if (doMac === 'somi') for (let i = 0; i < 4; i++) than.add(cau(0.011, '#fff', 0, 0.66 + i * 0.08, 0.112 + i * 0.006, 1, 1, 0.6, 8))
        if (doMac === 'aothun') { than.add(hop(0.13, 0.09, 0.02, vl('#fff3dc'), 0, 0.79, 0.118, 0.01)); than.add(cau(0.026, '#ff7f2a', 0, 0.785, 0.13, 0.7, 1.3, 0.4, 10), cau(0.013, '#3f9a3a', 0, 0.822, 0.13, 1.6, 0.8, 0.4, 10)) }
    }
    if (o.khan ?? doMac === 'caoboi') { const m = vl('#d8332a', { roughness: 0.85 }), k = luoi(new T.TorusGeometry(0.085, 0.033, 10, 24), m, 0, 0.985, 0.005); k.rotation.x = Math.PI / 2 + 0.16; k.scale.z = 0.8; const t = luoi(new T.ConeGeometry(0.085, 0.15, 14), m, 0, 0.905, 0.118); t.rotation.set(Math.PI + 0.1, 0, 0); t.scale.z = 0.35; than.add(k, t) }
    // Chân
    const chan = [], tay = []
    for (const s of [-1, 1]) {
        const c = new T.Group(), gk = new T.Group(); c.position.set(s * 0.078, 0.48, 0); gk.position.y = -0.2; c.add(gk)
        const dai = !dui && !coVay
        if (!coVay) c.add(tien([[0.0, -0.22], [0.075, -0.215], [0.08, -0.1], [0.078, 0.03], [0, 0.05]], quanMau)); if (!dai) c.add(tru(0.055, 0.05, 0.22, D, 0, -0.11, 0))
        if (dai) gk.add(tien([[0, 0.06], [0.07, 0.03], [0.076, -0.04], [0.074, -0.18], [0.08, -0.205], [0.07, -0.21], [0, -0.2]], quanMau), tien([[0.081, -0.21], [0.085, -0.19], [0.079, -0.17]], vaiBo('#9db9e6'))); else { if (dui && !coVay) c.add(tien([[0.078, -0.2], [0.084, -0.215], [0.084, -0.185], [0.077, -0.18]], quanMau)); gk.add(cau(0.053, D, 0, 0, 0.002), tru(0.05, 0.042, 0.2, D, 0, -0.09, 0), tru(0.047, 0.047, 0.06, o.mauVo || '#fff', 0, -0.185, 0)) }
        const mg = o.mauGiay || '#a5522a'; gk.add(cau(0.07, mg, 0, -0.225, 0.045, 0.92, 0.72, 1.5), cau(0.055, mg, 0, -0.2, -0.01, 1.05, 1, 1.1), hop(0.13, 0.03, 0.225, '#f3e6cc', 0, -0.263, 0.042, 0.014)); for (let i = 0; i < 2; i++) gk.add(thanh2([-0.028, -0.182 - i * 0.012, 0.055 + i * 0.03], [0.028, -0.182 - i * 0.012, 0.055 + i * 0.03], 0.0065, vl('#fff')))
        than.add(c); chan.push({ goc: c, gk }); c.userData.chan = 1
        // Tay
        const t = new T.Group(), kh = new T.Group(); t.position.set(s * 0.165, 0.915, 0); kh.position.y = -0.2; t.add(kh); const tayDai = ['yem', 'somi', 'khoac', 'caoboi', 'len'].includes(doMac), mA = doMac === 'khoac' ? vl(o.mauTay || mauAo) : ao, G = gang ? vl('#e07b28') : D
        t.add(tien([[0, 0.055], [0.045, 0.045], [0.063, 0], [0.06, -0.09], [0.063, tayDai ? -0.19 : -0.115], [0.045, tayDai ? -0.21 : -0.112]], mA, 1)); t.add(tru(0.042, 0.038, 0.18, D, 0, -0.11, 0), cau(0.04, tayDai ? mA : D, 0, -0.2, 0, 1.15, 1, 1.15)); kh.add(tru(0.039, 0.033, 0.18, D, 0, -0.09, 0)); if (tayDai) kh.add(tien([[0.047, 0.0], [0.052, -0.07], [0.056, -0.085], [0.044, -0.09]], mA))
        const b = new T.Group(); b.position.y = -0.2; b.add(cau(0.05, G, 0, -0.025, 0, 0.62, 1.05, 0.95)); for (let i = 0; i < 4; i++) { const n = nang(0.0145, 0.045 - Math.abs(i - 1.4) * 0.007, G, 0, -0.08, -0.033 + i * 0.022); n.rotation.z = s * -0.16; b.add(n) } const ca = nang(0.0155, 0.035, G, -s * 0.012, -0.03, 0.055); ca.rotation.x = -0.65; b.add(ca); if (gang) b.add(tru(0.05, 0.042, 0.05, G, 0, 0.03, 0)); b.scale.setScalar(1.35); kh.add(b)
        than.add(t); tay.push({ goc: t, kh, ban: b }); t.rotation.z = s * 0.2; kh.rotation.x = -0.18
    }
    if (balo) { const b = hop(0.27, 0.32, 0.15, vl('#8a5a2c'), 0, 0.76, -0.19, 0.05); than.add(b, hop(0.2, 0.13, 0.07, vl('#a8743f'), 0, 0.69, -0.275, 0.03), hop(0.28, 0.1, 0.17, vl('#6d431f'), 0, 0.89, -0.19, 0.04)); const c = nang(0.05, 0.3, vl('#4f8a5a'), 0, 0.975, -0.19); c.rotation.z = Math.PI / 2; than.add(c) }
    // Dáng chibi: thân thu nhỏ, đầu giữ to
    const minh = new T.Group(); for (const m of [...than.children]) if (m !== dau) minh.add(m); minh.scale.set(0.84, 0.78, 0.84); than.add(minh); than.scale.setScalar(1.1)
    goc.userData = { than, minh, dau, trai: { tay: tay[0], chan: chan[0] }, phai: { tay: tay[1], chan: chan[1] }, chan, tay }
    if (NET.game) { for (const j of [than, dau, minh, ...chan.flatMap(q => [q.goc, q.gk]), ...tay.flatMap(q => [q.goc, q.kh, q.ban])]) j.userData.khop = true; gopKhoi(goc) }
    goc.traverse(o => { o.userData.goc0 = [o.position.clone(), o.rotation.clone()] })
    return goc
}
function thanh2(a, b, r, mat) { return ong([a, a.map((v, i) => (v + b[i]) / 2), b], r, mat, 6) }
// Tư thế dựng sẵn
export function tuThe(n, k, p = 0) {
    const { than, dau, tay: [t0, t1], chan: [c0, c1] } = n.userData
    if (k === 'di') { const s = Math.sin(p); c0.goc.rotation.x = s * 0.7; c1.goc.rotation.x = -s * 0.7; c0.gk.rotation.x = Math.max(0, -s) * 0.9 + 0.1; c1.gk.rotation.x = Math.max(0, s) * 0.9 + 0.1; t0.goc.rotation.x = -s * 0.7; t1.goc.rotation.x = s * 0.7; t0.kh.rotation.x = t1.kh.rotation.x = -0.6; than.rotation.x = 0.06 }
    if (k === 'chongnanh') for (const [t, s] of [[t0, -1], [t1, 1]]) { t.goc.rotation.set(0.25, 0, s * 0.75); t.kh.rotation.set(-0.3, 0, -s * 1.75) }
    if (k === 'vay') { t1.goc.rotation.set(0, 0, 2.55); t1.kh.rotation.set(0, 0, 0.35); dau.rotation.z = -0.08; t0.goc.rotation.set(0.1, 0, -0.3) }
    if (k === 'vuive') { t0.goc.rotation.set(-0.35, 0, -2.4); t1.goc.rotation.set(-0.35, 0, 2.4); t0.kh.rotation.set(-0.5, 0, 0.3); t1.kh.rotation.set(-0.5, 0, -0.3); than.position.y = 0.13; c0.goc.rotation.x = -0.5; c0.gk.rotation.x = 0.9; c1.gk.rotation.x = 0.6; dau.rotation.x = -0.12 }
    if (k === 'cuoc') { than.rotation.x = 0.42; dau.rotation.x = -0.1; t0.goc.rotation.set(-1.15, 0, 0.28); t1.goc.rotation.set(-0.95, 0, -0.32); t0.kh.rotation.x = -0.35; t1.kh.rotation.x = -0.65; c0.goc.rotation.x = -0.85; c0.gk.rotation.x = 0.55; c1.goc.rotation.x = 0.05; c1.gk.rotation.x = 0.35 }
    if (k === 'lai') { c0.goc.rotation.x = c1.goc.rotation.x = -1.45; c0.gk.rotation.x = c1.gk.rotation.x = 1.1; t0.goc.rotation.set(-1.05, 0, 0.12); t1.goc.rotation.set(-1.05, 0, -0.12); t0.kh.rotation.x = t1.kh.rotation.x = -0.45 }
    if (k === 'om') { t0.goc.rotation.set(-0.55, 0, 0.1); t1.goc.rotation.set(-0.55, 0, -0.1); t0.kh.rotation.set(-1.05, 0, 0.35); t1.kh.rotation.set(-1.05, 0, -0.35) }
    return n
}
