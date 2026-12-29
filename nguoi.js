// Nhân vật hình người: đầu to, mắt to, tóc từng lọn dày. Gốc ở bàn chân, cao khoảng 1.6, mặt nhìn về +z
import { T, NET, gopKhoi, vl, luoi, cau, hop, tru, nang, ong, tien, nhom, vaiBo, hoaTiet, chatVai } from './chung.js'
export const DA = ['#ffcfae', '#f7b98c', '#d99762', '#9c6440', '#6b442b']
export const TOC = { ngan: 'Ngắn rối', nhon: 'Vuốt dựng', dai: 'Dài xoã', bim: 'Hai bím', duoi: 'Đuôi ngựa', xoan: 'Xoăn bồng', bui: 'Búi cao', bob: 'Bob ôm', re: 'Rẽ ngôi', haibui: 'Hai búi' }
export const MAU_TOC = ['#2a2026', '#6b3518', '#c9401c', '#f0b52e', '#3f49c9', '#b26ae0', '#ff6fa3', '#efe9e0', '#8c5f45', '#e3b98a']
export const DO = { yem: 'Yếm bò', aothun: 'Áo thun', khoac: 'Áo khoác', vay: 'Váy hoa', somi: 'Sơ mi', caoboi: 'Cao bồi', dam: 'Váy nơ', len: 'Áo len', hoodie: 'Hoodie', hocsinh: 'Học sinh' }
export const MU = { khong: 'Không', rom: 'Mũ rơm', caoboi: 'Cao bồi', luoi: 'Lưỡi trai', len: 'Mũ len', hoa: 'Vòng hoa', nonla: 'Nón lá', bandana: 'Khăn turban', tho: 'Tai thỏ', dauheo: 'Mũ heo', vuong: 'Vương miện' }
export const GIAY = { thethao: 'Thể thao', ung: 'Ủng', bupbe: 'Búp bê', sandal: 'Xăng đan' }
// Mũ nào cũng đổi màu được; đây là màu mặc định của từng mũ
export const MAU_MU = { rom: '#c93a2a', caoboi: '#a5642f', luoi: '#4f8fd0', len: '#e8806a', hoa: '#ff7fae', nonla: '#e2447c', bandana: '#4fa37a', tho: '#ff9dbb', dauheo: '#ff9db4', vuong: '#e8332a' }
// Hoạ tiết tóc (sợi chạy dọc lọn), mặt (má hồng, tàn nhang), mắt (tròng chuyển màu)
const MIN = new Set(), min = t => (MIN.add(t), t), trang = () => nhoLai('trang', () => min(hoaTiet(4, 4, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 4, 4) })))
const kho = new Map(), nhoLai = (k, f) => { if (!kho.has(k)) kho.set(k, f()); return kho.get(k) }
const vaiToc = mau => nhoLai('t' + mau, () => new T.MeshStandardMaterial({ color: mau, roughness: 0.58, map: nhoLai('toc', () => min(hoaTiet(256, 128, (c, w, h) => { c.fillStyle = '#dadada'; c.fillRect(0, 0, w, h); for (let i = 0; i < 0; i++) { const x = i * 4; c.fillStyle = `rgba(${i % 5 < 2 ? '255,255,255' : '40,30,40'},${0.12 + (i * 7 % 5) * 0.07})`; c.fillRect(x, 0, 2 + i % 3 * 1.4, h) } const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.36, 'rgba(255,255,255,.05)'); g.addColorStop(0.47, 'rgba(255,255,255,.75)'); g.addColorStop(0.6, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(60,30,45,.22)'); c.fillStyle = g; c.fillRect(0, 0, w, h) }))) }))
// Mặt vẽ phẳng kiểu chibi lên thẳng da đầu: mắt bầu dục to, má hồng, miệng nhỏ
const FR = 0.37, hex = c => '#' + c.getHexString(), tron = (a, b, k) => hex(new T.Color(a).lerp(new T.Color(b), k)), nhan = (a, k) => hex(new T.Color(a).multiplyScalar(k))
const matChibi = (da, mat, mauToc, tan, mi, cuoi) => nhoLai(['c', da, mat, mauToc, tan, mi, cuoi, NET.gon].join(), () => {
    const S = NET.gon ? 512 : 1024, map = hoaTiet(S, S, (c, w) => {
        const u = w / 2 / FR; c.fillStyle = da; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.scale(u, -u); c.lineCap = c.lineJoin = 'round' // từ đây dùng số đo của đầu
        const bau = (x, y, a, b, m, g = 0) => { c.fillStyle = m; c.beginPath(); c.ellipse(x, y, a, b, g, 0, 7); c.fill() }, net = (d, r, m) => { c.strokeStyle = m; c.lineWidth = r; c.beginPath(); c.moveTo(d[0], d[1]); c.bezierCurveTo(...d.slice(2)); c.stroke() }
        const mem = (x, y, a, b, rgb, k) => { c.save(); c.translate(x, y); c.scale(a, b); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${rgb},${k})`); g.addColorStop(0.45, `rgba(${rgb},${k * 0.75})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore() }
        const sang = new T.Color(mauToc).getHSL({}).l > 0.75, may = sang ? '#b09a88' : tron(nhan(mauToc, 0.62), '#4a2a22', 0.35), vien = '#3a1c1c'
        for (const k of [-1, 1]) {
            mem(k * 0.2, -0.13, 0.062, 0.04, '255,110,125', 0.5)
            const x = k * 0.127, y = -0.045, a = 0.055, b = 0.079
            bau(x, y, a + 0.004, b + 0.004, '#fffaf6')
            c.save(); c.beginPath(); c.ellipse(x, y, a + 0.006, b + 0.005, 0, 0, 7); c.clip()
            const X = x - k * 0.004, g = c.createLinearGradient(0, y + b, 0, y - b); g.addColorStop(0, nhan(mat, 0.16)); g.addColorStop(0.42, nhan(mat, 0.6)); g.addColorStop(0.75, mat); g.addColorStop(1, tron(mat, '#ffffff', 0.55))
            bau(X, y - 0.004, a * 0.93, b * 0.96, nhan(mat, 0.2)); bau(X, y - 0.004, a * 0.86, b * 0.91, g); bau(X, y + 0.004, a * 0.42, b * 0.46, nhan(mat, 0.07))
            mem(X, y - b * 0.62, a * 0.75, b * 0.34, '255,255,255', 0.5)
            c.fillStyle = 'rgba(50,20,40,.3)'; c.fillRect(x - 0.1, y + b * 0.72, 0.2, 0.05); c.restore()
            bau(X - 0.019, y + 0.034, 0.0205, 0.025, '#fff', 0.3); bau(X + 0.022, y - 0.036, 0.0095, 0.012, 'rgba(255,255,255,.92)'); bau(X + 0.026, y + 0.012, 0.005, 0.006, 'rgba(255,255,255,.8)')
            // mi trên dày dần ra đuôi mắt
            c.fillStyle = vien; c.beginPath(); c.moveTo(x - k * 0.063, y + 0.028); c.bezierCurveTo(x - k * 0.052, y + 0.092, x + k * 0.04, y + 0.112, x + k * 0.07, y + 0.036); c.bezierCurveTo(x + k * 0.05, y + 0.082, x - k * 0.036, y + 0.08, x - k * 0.063, y + 0.028); c.fill()
            if (mi) { net([x + k * 0.056, y + 0.062, x + k * 0.066, y + 0.066, x + k * 0.078, y + 0.07, x + k * 0.086, y + 0.082], 0.0095, vien); net([x + k * 0.064, y + 0.04, x + k * 0.076, y + 0.04, x + k * 0.086, y + 0.043, x + k * 0.094, y + 0.052], 0.0085, vien) }
            net([x - k * 0.03, 0.068, x - k * 0.01, 0.08, x + k * 0.02, 0.08, x + k * 0.042, 0.066], 0.0135, may)
            if (tan) for (const [p, q] of [[0.15, -0.142], [0.17, -0.158], [0.132, -0.16]]) bau(k * p, q, 0.0048, 0.0048, 'rgba(165,85,50,.6)')
        }
        mem(0, -0.108, 0.014, 0.009, '215,105,90', 0.7)
        if (cuoi) { c.fillStyle = '#94333c'; c.beginPath(); c.moveTo(-0.027, -0.15); c.quadraticCurveTo(0, -0.158, 0.027, -0.15); c.bezierCurveTo(0.024, -0.189, -0.024, -0.189, -0.027, -0.15); c.fill(); c.save(); c.clip(); bau(0, -0.185, 0.018, 0.013, '#ff8f98'); c.restore() }
        else net([-0.032, -0.153, -0.017, -0.175, 0.017, -0.175, 0.032, -0.153], 0.0082, '#8a3a3a')
    })
    min(map); map.wrapS = map.wrapT = T.ClampToEdgeWrapping; return new T.MeshStandardMaterial({ color: '#fff', roughness: 0.66, map, emissive: '#fff', emissiveMap: map, emissiveIntensity: 0.2 })
})
const uvPhang = (g, r) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) p.getZ(i) > 0.02 ? u.setXY(i, p.getX(i) / r / 2 + 0.5, p.getY(i) / r / 2 + 0.5) : u.setXY(i, 0.02, 0.98); return g }
const caro = mau => nhoLai('caro' + mau, () => new T.MeshStandardMaterial({ roughness: 0.8, map: hoaTiet(128, 128, c => { const sang = new T.Color(mau).getHSL({}).l > 0.85, m = new T.Color(sang ? '#cdb89a' : mau); c.fillStyle = '#fffaf2'; c.fillRect(0, 0, 128, 128); c.fillStyle = m.getStyle().replace('rgb(', 'rgba(').replace(')', ',.58)'); for (let i = 0; i < 4; i++) { c.fillRect(i * 32, 0, 16, 128); c.fillRect(0, i * 32, 128, 16) } }, 6, 3) }))
const V = (x, y, z) => new T.Vector3(x, y, z), R = 0.3
// Một lọn tóc: gốc to, đuôi nhọn và cong
function lon(dai, rong, cong = 0, day = 0.55) {
    const g = new T.SphereGeometry(1, ...(NET.game ? [10, 11] : [14, 16])), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const s = (p.getY(i) + 1) / 2, r = Math.hypot(p.getX(i), p.getZ(i)) || 1, k = Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(s, 0.74))), 0.6) * (1 - s * 0.22); p.setXYZ(i, p.getX(i) / r * k * rong, s * dai, p.getZ(i) / r * k * rong * day + cong * s * s) }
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
const muot = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }
// Vỏ tóc một khối trơn: vien(phi) là độ cao mép tóc quanh đầu (phi = 0 ở trước mặt), mép cuộn tròn vào trong
function vo(mat, vien, { phong = 0.036, om = 0.16, ranh = 0.034, n = 5, day = 0.022, them } = {}) {
    const P = NET.gon ? 44 : 88, Q = NET.gon ? 11 : 20, K = 5, H = Q + K + 2, p = [], uv = [], ix = [], Rh = R + phong, yk = -0.05, rk = Math.sqrt(Rh * Rh - yk * yk)
    for (let j = 0; j < H; j++) for (let i = 0; i < P; i++) {
        const phi = i / P * 2 * Math.PI - Math.PI, h = vien(phi), a1 = Rh * Math.acos(Math.max(h, yk) / Rh), tong = a1 + Math.max(0, yk - h), k = Math.min(1, j / Q), d = j === H - 1 ? tong - 0.07 : tong * k
        let r, y, nr, ny; if (d <= a1) { const g = d / Rh; nr = Math.sin(g); ny = Math.cos(g); r = Rh * nr; y = Rh * ny } else { const e = (d - a1) / 0.5; r = rk * (1 - om * e * e); y = yk - (d - a1); nr = 1; ny = 0 }
        const lom = ranh * Math.pow(1 - Math.abs(Math.cos(n * phi)), 2) * muot(0.2, 0.9, k), g = j <= Q ? 0 : Math.min(1, (j - Q) / K) * Math.PI, vao = day * (1 - Math.cos(g)) + lom, xuong = day * 0.9 * Math.sin(g), no = them ? them(phi, d / Rh) * (j > Q ? 0.6 : 1) : 0
        r += (no - vao) * nr + ny * xuong; y += (no - vao) * ny - nr * xuong; r = Math.max(0, r); p.push(Math.sin(phi) * r, y, Math.cos(phi) * r); uv.push(i / P, 1 - k)
    }
    for (let j = 0; j < H - 1; j++) for (let i = 0; i < P; i++) { const a = j * P + i, b = j * P + (i + 1) % P; ix.push(a, a + P, b, b, a + P, b + P) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); for (let i = 0; i < P; i++) g.attributes.normal.setXYZ(i, 0, 1, 0)
    const q = luoi(g, mat); q.userData.voToc = 1; return q
}
const khe = (phi, n, cao) => cao * Math.pow(1 - Math.abs(Math.cos(n * phi)), 3) // khe nhỏ giữa hai mảng tóc
const no = (g, x, y, z, mau, r = 1) => { for (const s of [-1, 1]) { const q = cau(0.05 * r, mau, x + s * 0.052 * r, y, z, 1.15, 0.8, 0.5); q.rotation.z = s * 0.4; g.add(q) } g.add(cau(0.026 * r, mau, x, y, z + 0.012, 1, 1, 0.8)) }
// Bảng khoảng cách từ tâm đầu tới vỏ mũ theo từng hướng, tính một lần cho mỗi loại mũ
const BA = 48, BC = 44, DAY0 = -0.6, TAM_Y = 0.03, banMu = new Map()
function bangMu(kieu, m, dau) {
    const khoa = kieu + NET.gon + NET.cau; if (banMu.has(khoa)) return banMu.get(khoa); const T3 = [], ng = dau.matrixWorld.clone().invert(), v = new T.Vector3(), day = ['len', 'bandana'].includes(kieu) ? 0.1 : 0.02 // hai mũ này có vành cuộn dày
    m.traverse(o => { if (!o.userData.vo) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, p = g.attributes.position, M = ng.clone().multiply(o.matrixWorld); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); T3.push(v.x, v.y - TAM_Y, v.z) } })
    const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), O = new T.Vector3(), tia = new T.Ray(O, new T.Vector3()), kq = new Float32Array(BA * BC).fill(9), H = []
    for (let k = 0; k < T3.length; k += 9) { a.fromArray(T3, k).normalize(); b.fromArray(T3, k + 3).normalize(); c.fromArray(T3, k + 6).normalize(); v.copy(a).add(b).add(c); const l = v.length(); if (l < 1) { H.push(0, 1, 0, -1); continue } v.divideScalar(l); H.push(v.x, v.y, v.z, Math.min(v.dot(a), v.dot(b), v.dot(c)) - 0.002) } // nón bao mỗi mặt, bỏ nhanh mặt không trúng tia
    for (let i = 0; i < BA; i++) for (let j = 0; j < BC; j++) { const g = i / BA * Math.PI * 2, e = DAY0 + j / (BC - 1) * (Math.PI / 2 - DAY0 - 0.001); tia.direction.set(Math.sin(g) * Math.cos(e), Math.sin(e), Math.cos(g) * Math.cos(e)); const xa = [], q = tia.direction; for (let k = 0, h = 0; k < T3.length; k += 9, h += 4) if (q.x * H[h] + q.y * H[h + 1] + q.z * H[h + 2] >= H[h + 3] && tia.intersectTriangle(a.fromArray(T3, k), b.fromArray(T3, k + 3), c.fromArray(T3, k + 6), false, v)) xa.push(v.length()); if (!xa.length) continue; xa.sort((x, y) => x - y); let r = xa[0]; for (const x of xa) if (x - r < day) r = x; kq[i * BC + j] = r - 0.022 }
    const goc = kq.slice(); for (let i = 0; i < BA; i++) for (let j = BC - 2; j >= 0; j--) kq[i * BC + j] = Math.min(kq[i * BC + j], kq[i * BC + j + 1] + (j + 2 < BC && goc[i * BC + j] > 8 && goc[i * BC + j + 2] < 8 ? 0 : 0.055)) // ngay dưới vành tóc phồng ra từ từ
    banMu.set(khoa, [kq, goc]); return banMu.get(khoa)
}
// Mảng tóc chính phồng ra dần dưới vành; đuôi, bím, búi chỉ bị ép đúng chỗ mũ che
function epToc(tocDau, [bangVo, bangLe], dau) {
    const ng = dau.matrixWorld.clone().invert(), v = new T.Vector3(); tocDau.traverse(o => { if (!o.isMesh) return; const M = ng.clone().multiply(o.matrixWorld), N = M.clone().invert(), g = o.geometry = o.geometry.clone(), p = g.attributes.position, bang = o.userData.voToc ? bangVo : bangLe; let sua = false
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); v.y -= TAM_Y; const l = v.length(), e = Math.asin(v.y / l); if (e < DAY0) continue; const x = (Math.atan2(v.x, v.z) / Math.PI / 2 + 1) % 1 * BA, y = Math.min(BC - 1, (e - DAY0) / (Math.PI / 2 - DAY0 - 0.001) * (BC - 1)), i0 = Math.floor(x) % BA, i1 = (i0 + 1) % BA, j0 = Math.floor(y), j1 = Math.min(BC - 1, j0 + 1), r = Math.min(bang[i0 * BC + j0], bang[i1 * BC + j0], bang[i0 * BC + j1], bang[i1 * BC + j1]) - (o.userData.voToc === 2 ? 0.006 : 0); if (l <= r) continue; const da = (v.x / 0.318) ** 2 + ((v.y + TAM_Y) / 0.306) ** 2 + (v.z / 0.3) ** 2 > 1.04; v.multiplyScalar(r / l); if (da) for (let k = 1; k < 5 && (v.x / 0.318) ** 2 + ((v.y + TAM_Y) / 0.306) ** 2 + (v.z / 0.3) ** 2 < 1.04; k++) v.setLength(Math.min(l, r + k * 0.0045)) // đừng ép lún vào da đầu
            v.y += TAM_Y; v.applyMatrix4(N); p.setXYZ(i, v.x, v.y, v.z); sua = true }
        if (sua) { p.needsUpdate = true; g.computeBoundingSphere() } })
}
// Vương miện hở chóp: tóc từ chân vương miện trở lên nằm lọt trong vòng
function tocTrongVuong(tocDau, dau) {
    const ng = dau.matrixWorld.clone().invert(), v = new T.Vector3(); tocDau.traverse(o => { if (!o.isMesh) return; const M = ng.clone().multiply(o.matrixWorld), N = M.clone().invert(), g = o.geometry = o.geometry.clone(), p = g.attributes.position
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); const chan = 0.225 - v.z * 0.1; if (v.y < chan - 0.06) continue; const r = Math.hypot(v.x, v.z), k = v.y < chan ? 0.235 + (chan - v.y) * 1.2 : 0.235; if (r > k) { v.x *= k / r; v.z *= k / r } v.y = Math.min(v.y, 0.375); v.applyMatrix4(N); p.setXYZ(i, v.x, v.y, v.z) } p.needsUpdate = true; g.computeBoundingSphere() })
}
function toc(kieu, mau, coMu) {
    const g = new T.Group(), m = vaiToc(mau), m2 = vaiToc('#' + new T.Color(mau).multiplyScalar(0.88).getHexString()), ph = 0.036, buoc = '#ff7f9f'
    if (kieu === 'xoan') { g.add(vo(m, a => 0.17 - 0.3 * muot(0.9, 1.5, Math.abs(a)), { phong: 0.02 })); for (let i = 0; i < 62; i++) { const y = 1 - i / 62 * 1.42, a = i * 2.4, k = Math.sqrt(Math.max(0, 1 - y * y)), z = Math.cos(a) * k; if (y < 0.5 && z > 0.36 || y < -0.1 && z > -0.1) continue; const q = cau(coMu && y > 0.35 ? 0.075 : 0.108, m, Math.sin(a) * k * 0.3, y * 0.31 + 0.02, z * 0.29 - 0.02, 1, 1, 1, 16); q.userData.voToc = 2; g.add(q) } return g }
    // Mái và mép tóc từng kiểu
    const V = {
        ngan: [a => { const f = Math.abs(a); return 0.175 - 0.085 * muot(0, 0.75, Math.abs(a + 0.5)) - 0.2 * muot(0.95, 1.35, f) - 0.07 * muot(1.7, 2.5, f) + khe(a + 0.5, 3.5, 0.055) * (f < 1 ? 1 : 0.5) }, { n: 3.5 }],
        nhon: [a => { const f = Math.abs(a); return 0.175 - 0.19 * muot(0.8, 1.35, f) - 0.14 * muot(1.6, 2.5, f) }, { n: 5, ranh: 0.026, them: coMu ? 0 : (a, d) => 0.105 * Math.exp(-((d - 0.72) ** 2) * 6) * Math.exp(-a * a * 1.1) * (1 - 0.16 * Math.pow(1 - Math.abs(Math.cos(3 * a)), 2)) }],
        dai: [a => { const f = Math.abs(a); return 0.1 + 0.05 * muot(0.5, 0, f) * 0 - 0.5 * muot(0.98, 1.22, f) + khe(a, 4, 0.05) - 0.1 * muot(1.6, 2.8, f) }, { n: 4, om: 0.42 }],
        bim: [a => { const f = Math.abs(a); return 0.2 - 0.12 * muot(0, 0.7, f) - 0.17 * muot(0.95, 1.35, f) - 0.05 * muot(1.8, 2.6, f) }, { n: 3 }],
        duoi: [a => { const f = Math.abs(a); return 0.1 - 0.2 * muot(0.92, 1.14, f) + 0.14 * muot(1.3, 1.7, f) - 0.2 * muot(1.9, 2.7, f) + khe(a + 0.2, 4, 0.055) * (f < 1 ? 1 : 0) }, { n: 4, ranh: 0.026 }],
        bob: [a => { const f = Math.abs(a); return 0.098 - 0.3 * muot(0.95, 1.18, f) + khe(a, 4, 0.045) * (f < 1 ? 1 : 0) }, { n: 4, ranh: 0.024, om: 0.5, phong: ph + 0.014 }],
        re: [a => { const f = Math.abs(a); return 0.225 - 0.15 * Math.pow(muot(0, 1.0, f), 0.7) - 0.14 * muot(1, 1.4, f) - 0.08 * muot(1.7, 2.5, f) }, { n: 3, ranh: 0.036 }]
    }; V.bui = V.duoi; V.haibui = V.bim
    const [vien, tc] = V[kieu] || V.ngan; g.add(vo(m, vien, { phong: ph, ...tc }))
    if (kieu === 'bim') for (const s of [-1, 1]) { const b = nhom(); for (let i = 0; i < 4; i++) b.add(cau(0.066 - i * 0.006, i % 2 ? m2 : m, 0, -i * 0.072, 0, 1.12, 0.82, 1, 18)); const v = luoi(new T.TorusGeometry(0.034, 0.016, 8, 18), buoc, 0, -0.262, 0); v.rotation.x = Math.PI / 2; const d = luoi(lon(0.1, 0.045, 0, 0.9), m, 0, -0.262, 0); d.rotation.x = Math.PI; b.add(v, d); b.position.set(s * 0.315, -0.09, 0.03); b.rotation.z = s * 0.2; g.add(b) }
    if (kieu === 'duoi') { const d = luoi(lon(0.46, 0.1, 0.1, 1), m); d.position.set(0, coMu ? -0.12 : 0.18, coMu ? -0.33 : -0.31); d.rotation.set(-2.62, 0, 0); g.add(d); const v = luoi(new T.TorusGeometry(0.052, 0.024, 8, 20), buoc, 0, coMu ? -0.135 : 0.165, coMu ? -0.338 : -0.318); v.rotation.x = 0.75; g.add(v) }
    if (kieu === 'bui' && !coMu) { const v = luoi(new T.TorusGeometry(0.088, 0.024, 8, 24), buoc, 0, 0.335, -0.07); v.rotation.x = Math.PI / 2 - 0.2; g.add(cau(0.128, m, 0, 0.425, -0.09, 1.08, 0.94, 1.08, 26), v) }
    if (kieu === 'haibui') for (const s of [-1, 1]) { const x = s * (coMu ? 0.3 : 0.225), y = coMu ? -0.15 : 0.27; g.add(cau(0.1, m, x * 1.13, y + 0.055, -0.05, 1, 0.98, 1, 24)); const v = luoi(new T.TorusGeometry(0.066, 0.02, 8, 22), buoc, x, y, -0.045); v.rotation.set(Math.PI / 2, s * 0.6, 0); g.add(v) }
    return g
}
// Vỏ mũ: phần che tóc. Đồ gắn thêm (quai, tai, lưỡi trai) không tính
const voMu = m => { m.userData.vo = 1; return m }
function mu(kieu, mau) {
    const g = new T.Group(); if (!mau || mau === '#d23a22') mau = MAU_MU[kieu]; const nhat = tron(mau, '#ffffff', 0.35), dam = nhan(mau, 0.8)
    if (kieu === 'rom') { const r = vl('#efc65b', { roughness: 0.9 }); g.add(voMu(tien([[0, 0.27], [0.17, 0.26], [0.25, 0.2], [0.29, 0.06], [0.31, 0.03], [0.5, 0.0], [0.56, 0.03]], vl('#efc65b', { roughness: 0.9, side: T.DoubleSide })))); g.add(tien([[0.298, 0.05], [0.291, 0.11]], vl(mau, { side: T.DoubleSide }))); for (let i = 1; i < 7; i++) { const t = luoi(new T.TorusGeometry(0.31 + i * 0.036, 0.007, 6, 40), '#d7a63d', 0, 0.035 - i * 0.002, 0); t.rotation.x = Math.PI / 2; g.add(t) } g.position.y = 0.11 }
    if (kieu === 'caoboi') {
        const m = vl(mau, { roughness: 0.6, side: T.DoubleSide }), v = new T.RingGeometry(0.297, 0.55, 48, 6); v.rotateX(-Math.PI / 2); const p = v.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = (Math.hypot(x, z) - 0.26) / 0.29, c = Math.abs(x) / Math.hypot(x, z); p.setXYZ(i, x * (1 - 0.12 * r * c), 0.2 * r * r * c * c - 0.05 * r * (1 - c), z * 1.03) } v.computeVertexNormals(); g.add(voMu(luoi(v, m)))
        const d = new T.SphereGeometry(0.3, 32, 20, 0, 7, 0, Math.PI / 2), q = d.attributes.position; for (let i = 0; i < q.count; i++) { let x = q.getX(i), y = q.getY(i), z = q.getZ(i); y = Math.pow(y / 0.3, 0.6) * 0.29; if (y > 0.2) y -= 0.09 * Math.exp(-x * x * 90) * (y - 0.2) / 0.09; if (y > 0.15 && z > 0) x *= 1 - (y - 0.15) * 2.2; q.setXYZ(i, x, y, z) } d.computeVertexNormals(); g.add(voMu(luoi(d, m)))
        g.add(voMu(tien([[0.306, -0.012], [0.305, 0.055]], vl('#4c2412', { side: T.DoubleSide })))); g.add(cau(0.03, '#f7c93c', 0, 0.03, 0.305, 1, 1, 0.4)); g.position.y = 0.13; g.rotation.x = -0.07
    }
    if (kieu === 'luoi') { const m = vl(mau), d = luoi(new T.SphereGeometry(0.338, 32, 16, 0, 7, 0, Math.PI / 2), vl(mau, { side: T.DoubleSide })); d.scale.y = 0.86; g.add(voMu(d)); const t = luoi(new T.SphereGeometry(0.341, 24, 16, Math.PI * 0.22, Math.PI * 0.56, 0.12, Math.PI / 2 - 0.16), '#fff3dc'); t.scale.y = 0.86; g.add(t); const v = cau(0.27, m, 0, 0.0, 0.29, 0.98, 0.09, 0.9); g.add(v, cau(0.03, m, 0, 0.29, 0)); g.position.y = 0.09; g.rotation.x = -0.08 }
    if (kieu === 'len') { const m = vl(mau, { roughness: 1 }); g.add(voMu(luoi(new T.SphereGeometry(0.345, 32, 16, 0, 7, 0, Math.PI / 2), m))); const v = luoi(new T.TorusGeometry(0.325, 0.045, 10, 40), vl('#fff3dc', { roughness: 1 })); v.rotation.x = Math.PI / 2; v.scale.z = 1.5; g.add(voMu(v), cau(0.085, vl('#fff3dc', { roughness: 1 }), 0, 0.37, 0)); g.position.y = 0.09; g.rotation.x = -0.12 }
    if (kieu === 'hoa') { const v = luoi(new T.TorusGeometry(0.325, 0.022, 8, 40), '#3f8a2a'); v.rotation.x = Math.PI / 2; g.add(v); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, h = nhom(), mm = [mau, '#fff', '#ffd23f'][i % 3]; for (let j = 0; j < 5; j++) h.add(cau(0.026, mm, Math.cos(j * 1.257) * 0.032, Math.sin(j * 1.257) * 0.032, 0, 1, 1, 0.5, 10)); h.add(cau(0.019, i % 3 === 2 ? '#c9661c' : '#ffb01f', 0, 0, 0.012, 1, 1, 0.7, 10)); h.position.set(Math.sin(a) * 0.345, 0, Math.cos(a) * 0.345); h.rotation.y = a; g.add(h) } g.position.y = 0.14; g.rotation.x = -0.1 }
    if (kieu === 'nonla') { const m = vl('#ecd9a0', { roughness: 0.9, side: T.DoubleSide }); g.add(voMu(tien([[0, 0.44], [0.03, 0.42], [0.3, 0.19], [0.58, -0.05]], m))); for (let i = 1; i < 9; i++) { const v = luoi(new T.TorusGeometry(0.062 * i + 0.03, 0.006, 5, 36), '#c9ab62', 0, 0.418 - i * 0.0495, 0); v.rotation.x = Math.PI / 2; g.add(v) } for (const k of [-1, 1]) g.add(ong([[k * 0.31, 0.12, 0.03], [k * 0.29, -0.16, 0.06], [k * 0.12, -0.36, 0.16], [0, -0.385, 0.18]], 0.012, mau)); g.position.y = 0.05; g.rotation.x = -0.05 }
    if (kieu === 'bandana') { const m = vl(mau, { side: T.DoubleSide, roughness: 0.85 }); const k = luoi(new T.SphereGeometry(0.343, 30, 14, 0, 7, 0, 1.45), m); k.scale.y = 0.92; g.add(voMu(k)); const v = luoi(new T.TorusGeometry(0.333, 0.028, 8, 36), m); v.rotation.x = Math.PI / 2; v.scale.z = 1.8; g.add(voMu(v)); for (const [r, z] of [[0.5, 0.24], [-0.5, 0.2]]) { const n = cau(0.09, m, r * 0.16, -0.05, -0.36, 0.7, 1.5, 0.35); n.rotation.z = r; g.add(n) } for (let i = 0; i < 14; i++) { const a = i * 2.4, y = 0.1 + (i % 4) * 0.055, q = Math.sqrt(1 - (y / 0.32) ** 2) * 0.345; g.add(cau(0.018, '#fff', Math.sin(a) * q, y, Math.cos(a) * q, 1, 1, 1, 8)) } g.position.y = 0.07; g.rotation.x = -0.18 }
    if (kieu === 'tho') { const v = luoi(new T.TorusGeometry(0.335, 0.018, 8, 40, Math.PI), '#fff3f6'); g.add(v); for (const k of [-1, 1]) { const t = nhom(cau(0.1, vl('#fff8f4', { roughness: 0.95 }), 0, 0.2, 0, 0.72, 2.1, 0.42), cau(0.075, mau, 0, 0.19, 0.022, 0.6, 2, 0.34)); t.position.set(k * 0.13, 0.27, 0); t.rotation.z = -k * 0.2; g.add(t) } }
    if (kieu === 'dauheo') { const m = vl(mau, { roughness: 0.8 }), c = luoi(new T.SphereGeometry(0.35, 30, 16, 0, 7, 0, 1.6), vl(mau, { roughness: 0.8, side: T.DoubleSide })); c.scale.y = 0.95; g.add(voMu(c), cau(0.075, dam, 0, 0.13, 0.33, 1.25, 0.9, 0.55), cau(0.014, '#6b1f35', -0.03, 0.13, 0.372, 1, 1.5, 0.5, 8), cau(0.014, '#6b1f35', 0.03, 0.13, 0.372, 1, 1.5, 0.5, 8)); for (const k of [-1, 1]) g.add(cau(0.026, '#21131a', k * 0.13, 0.2, 0.275, 1, 1.2, 0.6, 10), cau(0.085, m, k * 0.2, 0.33, 0.02, 0.9, 1.1, 0.45), cau(0.055, dam, k * 0.2, 0.325, 0.045, 0.85, 1.1, 0.4)); g.position.y = 0.075; g.rotation.x = -0.1 }
    if (kieu === 'vuong') { const v = vl('#ffc93a', { roughness: 0.25, metalness: 0.55, side: T.DoubleSide }); g.add(tien([[0.235, 0], [0.245, 0.09]], v), tien([[0.242, 0], [0.252, 0.012], [0.242, 0.028]], v)); for (let i = 0; i < 8; i++) { const a = i * 0.7854, n = luoi(new T.ConeGeometry(0.075, 0.15, 4), v, Math.sin(a) * 0.238, 0.15, Math.cos(a) * 0.238); n.rotation.y = a + Math.PI / 4; n.scale.z = 1; g.add(n, cau(0.024, i % 2 ? mau : nhat, Math.sin(a) * 0.25, 0.05, Math.cos(a) * 0.25, 1, 1, 1, 10), cau(0.02, v, Math.sin(a) * 0.238, 0.235, Math.cos(a) * 0.238, 1, 1, 1, 8)) } g.position.y = 0.23; g.rotation.x = -0.1 }
    return g
}
// Người chỉ có một nên dựng nét hơn cây cối
const doVai = new Map(), macVai = g => { g.traverse(q => { const m = q.material; if (!q.isMesh || !m.isMeshStandardMaterial || MIN.has(m.map) || m.emissiveIntensity > 0.1 && m.emissive.getHex() && m.roughness > 0.55 && m.roughness < 0.7) return; if (!doVai.has(m)) { const v = chatVai(m.clone()); doVai.set(m, v); doVai.set(v, v) } q.material = doVai.get(m) }); return g } // da mặt, tay chân giữ mịn
const DOI_MAU = { '#6b3518': '#3f2415', '#3565b8': '#2a529b' }, mauMoi = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, DOI_MAU[v] || v])) // tóc nâu và vải bò đậm theo bản thiết kế, nhân vật đã lưu cũng được đổi theo
export const coMi = ({ mi, kieuToc, doMac }) => mi ?? (['dai', 'bim', 'duoi', 'bui'].includes(kieuToc) || doMac === 'vay' || doMac === 'dam')
export function nguoi(o) { o = mauMoi(o); if (NET.gon) return dungNguoi(o); const c = { ...NET }; NET.cau = Math.max(NET.cau, 0.8); NET.hop = Math.max(NET.hop, 2); try { return macVai(dungNguoi(o)) } finally { NET.cau = c.cau; NET.hop = c.hop } }
function dungNguoi(o = {}) {
    const { da = 0, kieuToc = 'ngan', mauToc = MAU_TOC[1], mat = '#3f8f52', doMac = 'yem', mauDo = '#3565b8', mauAo = '#e8553a', kieuMu = 'khong', mauMu, kinh, rau, tan, gang, balo } = o
    const D = nhoLai('da' + da + !!NET.gon, () => new T.MeshStandardMaterial({ color: DA[da], map: NET.gon ? null : trang(), roughness: 0.62, emissive: DA[da], emissiveIntensity: 0.2 })), D2 = vl('#' + new T.Color(DA[da]).multiply(new T.Color('#ffc9bb')).getHexString(), { roughness: 0.6, emissive: DA[da], emissiveIntensity: 0.12 }), goc = new T.Group(), than = new T.Group(); goc.add(than)
    // Đầu
    const g = new T.SphereGeometry(R, ...(NET.gon ? [24, 18] : [44, 32])), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = Math.max(0, -y / R), ma = Math.exp(-((y + 0.115) ** 2) * 95); x *= 1.06 + 0.065 * ma - 0.03 * k ** 4; z *= 1 + (z > 0 ? 0.035 * ma : 0) - 0.05 * k ** 4; y *= y < 0 ? 0.95 : 1.02; p.setXYZ(i, x, y, z) } g.computeVertexNormals()
    const nu = coMi({ ...o, kieuToc, doMac })
    uvPhang(g, FR); const dau = nhom(luoi(g, matChibi(DA[da], mat, mauToc, !!tan, nu, o.cuoi ?? !rau))); dau.position.y = 0.965; dau.scale.setScalar(1.15)
    if (!['ngan', 'dai', 'bob', 'xoan'].includes(kieuToc)) for (const s of [-1, 1]) dau.add(cau(0.056, D, s * 0.32, -0.055, -0.01, 0.55, 1.05, 0.85), cau(0.034, D2, s * 0.338, -0.056, 0.004, 0.5, 1, 0.8))
    const coMu = !['khong', 'hoa', 'tho'].includes(kieuMu), tocDau = toc(kieuToc, mauToc, coMu); tocDau.scale.set(1.075, 1.02, 1.045); tocDau.userData.loai = 'toc'; dau.add(tocDau); if (kieuMu !== 'khong') { const m = nhom(mu(kieuMu, mauMu)); m.userData.loai = 'mu'; m.scale.set(1.13, 1.06, 1.08); m.position.y = 0.012; dau.add(m); if (coMu) { dau.updateMatrixWorld(true); kieuMu === 'vuong' ? tocTrongVuong(tocDau, dau) : epToc(tocDau, bangMu(kieuMu, m, dau), dau) } }
    if (rau) { const m = vaiToc(mauToc); for (let i = -4; i <= 4; i++) { const q = luoi(lon(0.19 - Math.abs(i) * 0.012, 0.085, 0.02), m); q.position.set(Math.sin(i * 0.33) * 0.26, -0.165 + Math.abs(i) * 0.018, Math.cos(i * 0.33) * 0.235); q.rotation.set(Math.PI - 0.1, 0, -i * 0.07); dau.add(q) } for (const s of [-1, 1]) { const q = luoi(lon(0.09, 0.028, 0.0), m); q.position.set(0, -0.13, 0.3); q.rotation.z = -s * 1.85; q.rotation.y = s * 0.3; dau.add(q) } }
    if (kinh) { const m = vl('#1d1a22', { roughness: 0.3 }); for (const s of [-1, 1]) { const v = luoi(new T.TorusGeometry(0.092, 0.0095, 8, 30), m, s * 0.125, -0.042, 0.302); v.rotation.y = s * 0.36; dau.add(v); dau.add(thanh2([s * 0.212, -0.035, 0.265], [s * 0.335, -0.03, 0.02], 0.008, m)) } dau.add(thanh2([-0.036, -0.038, 0.33], [0.036, -0.038, 0.33], 0.009, m)) }
    than.add(dau, tru(0.068, 0.078, 0.14, D, 0, 1.0, -0.005))
    // Thân áo
    const bo = vaiBo(mauDo), ao = ['yem', 'somi'].includes(doMac) ? caro(o.caroXanh ? '#3a6fc0' : mauAo) : doMac === 'len' ? nhoLai('len' + mauAo, () => new T.MeshStandardMaterial({ color: '#fff', roughness: 0.95, map: hoaTiet(64, 256, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 4 < 2 ? mauAo : '#fff3dc'; c.fillRect(0, i * 16, w, 16); c.fillStyle = 'rgba(0,0,0,.13)'; for (let x = 0; x < 8; x++) c.fillRect(x * 8 + (i % 2) * 4, i * 16, 2, 16) } }, 4, 1) })) : doMac === 'dam' || doMac === 'hocsinh' ? vl('#fff6ee', { roughness: 0.8 }) : vl(mauAo, { roughness: 0.82 }), nga = [[0, 0.51], [0.14, 0.512], [0.15, 0.54], [0.14, 0.62], [0.15, 0.74], [0.172, 0.86], [0.155, 0.93], [0.1, 0.975], [0.07, 0.985]]
    than.add(tien(nga, ao, 0.76)); than.add(tien([[0.074, 0.975], [0.1, 0.99], [0.092, 1.015], [0.074, 1.0]], ao, 0.9))
    const quanMau = doMac === 'yem' ? bo : vaiBo(o.mauQuan || ({ caoboi: '#3a5f9c', len: '#5b4a3a', hoodie: '#6d7486' }[doMac] || '#a9743f')), coVay = ['vay', 'dam', 'hocsinh'].includes(doMac), dui = !['yem', 'caoboi', 'len', 'hoodie'].includes(doMac) && !o.quanDai
    if (doMac === 'yem') {
        than.add(tien([[0, 0.44], [0.07, 0.442], [0.128, 0.468], [0.16, 0.54], [0.152, 0.63], [0.15, 0.665]], bo, 0.79)); const b = hop(0.2, 0.19, 0.035, bo, 0, 0.745, 0.115, 0.018); b.rotation.x = 0.07; than.add(b, hop(0.11, 0.075, 0.014, vaiBo('#' + new T.Color(mauDo).multiplyScalar(1.25).getHexString()), 0, 0.735, 0.138, 0.007))
        for (const s of [-1, 1]) { than.add(ong([[s * 0.082, 0.82, 0.136], [s * 0.092, 0.93, 0.108], [s * 0.092, 0.985, 0.01], [s * 0.075, 0.92, -0.11], [s * 0.03, 0.66, -0.128]], 0.0185, bo), cau(0.017, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), s * 0.082, 0.815, 0.152, 1, 1, 0.6, 10)) }
    } else if (doMac === 'dam') {
        const m = vl(mauDo, { side: T.DoubleSide, roughness: 0.6 }), v = vl('#ffcf45', { side: T.DoubleSide, roughness: 0.4 }), xep = new T.LatheGeometry([[0.15, 0.62], [0.2, 0.52], [0.27, 0.4], [0.3, 0.34]].map(q => new T.Vector2(...q)).reverse(), 48), p = xep.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + Math.cos(a * 12) * 0.055 * Math.min(1, (0.62 - p.getY(i)) * 5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.9) } xep.computeVertexNormals(); than.add(luoi(xep, m), tien([[0.298, 0.35], [0.312, 0.335], [0.298, 0.33]], v, 0.9), tien([[0.156, 0.6], [0.16, 0.66], [0.158, 0.76], [0.17, 0.835]], m, 0.79), tien([[0.16, 0.6], [0.168, 0.615], [0.16, 0.63]], v, 0.8), tien([[0.17, 0.825], [0.178, 0.838], [0.168, 0.85]], v, 0.79))
        for (let i = 0; i < 4; i++) for (const s of [-1, 1]) than.add(thanh2([s * -0.032, 0.655 + i * 0.043, 0.131], [s * 0.032, 0.685 + i * 0.043, 0.134], 0.0065, vl('#fff'))); for (const s of [-1, 1]) { const n = cau(0.05, v, s * 0.055, 0.61, -0.15, 1.2, 0.8, 0.45); n.rotation.z = s * 0.5; than.add(n) }
    } else if (doMac === 'hocsinh') {
        const m = vl(mauDo, { side: T.DoubleSide, roughness: 0.75 }), x = new T.LatheGeometry([[0.29, 0.36], [0.27, 0.4], [0.2, 0.52], [0.148, 0.62]].map(q => new T.Vector2(...q)), 72), p = x.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + Math.abs((a * 18 / Math.PI / 2 % 1 + 1) % 1 - 0.5) * 0.16 * Math.min(1, (0.62 - p.getY(i)) * 5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.9) } x.computeVertexNormals()
        than.add(luoi(x, m), tien([[0.15, 0.6], [0.158, 0.625], [0.15, 0.655]], m, 0.8)); for (const s of [-1, 1]) { const c = hop(0.085, 0.022, 0.06, m, s * 0.055, 0.955, 0.09, 0.01); c.rotation.set(0.75, 0, -s * 0.5); than.add(c) } no(than, 0, 0.885, 0.142, mauAo, 0.85)
    } else if (doMac === 'vay') { than.add(tien([[0.142, 0.63], [0.2, 0.5], [0.27, 0.37], [0.262, 0.36], [0.19, 0.48]], vl(mauDo, { side: T.DoubleSide }), 0.9), tien([[0.268, 0.39], [0.282, 0.352], [0.27, 0.35]], vl('#fff', { side: T.DoubleSide }), 0.9), tien([[0.146, 0.61], [0.152, 0.63], [0.145, 0.66]], vl('#ffd23f', { side: T.DoubleSide }), 0.8)); for (let i = 0; i < 12; i++) than.add(cau(0.014, '#fff', Math.sin(i * 0.524) * 0.235, 0.435 + (i % 2) * 0.05, Math.cos(i * 0.524) * 0.212 - (i % 2) * Math.cos(i * 0.524) * 0.03, 1, 1, 1, 8)) }
    else {
        than.add(tien([[0, 0.44], [0.07, 0.442], [0.125, 0.468], [0.155, 0.53], [0.148, 0.585]], quanMau, 0.79), tien([[0.15, 0.575], [0.158, 0.59], [0.15, 0.608]], vl('#4a2a18', { side: T.DoubleSide }), 0.79), hop(0.05, 0.036, 0.016, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), 0, 0.591, 0.126, 0.006))
        if (doMac === 'khoac') { for (const s of [-1, 1]) { const v = luoi(new T.LatheGeometry(nga.slice(2, 8).map(q => new T.Vector2(q[0] + 0.02, q[1])), 16, s > 0 ? 0.32 : Math.PI * 2 - 0.32 - 2.75, 2.75), vl(mauDo, { side: T.DoubleSide })); v.scale.z = 0.8; than.add(v) } than.add(ong([[-0.1, 0.985, 0.05], [0, 0.965, 0.1], [0.1, 0.985, 0.05], [0.07, 1.0, -0.07], [-0.07, 1.0, -0.07]], 0.028, vl(mauDo), 24, true)) }
        if (doMac === 'caoboi') { const m = vl('#8a4b22', { side: T.DoubleSide, roughness: 0.65 }); for (const s of [-1, 1]) { const v = luoi(new T.LatheGeometry(nga.slice(2, 8).map(q => new T.Vector2(q[0] + 0.018, q[1])), 20, s > 0 ? 0.45 : Math.PI * 2 - 0.45 - 2.65, 2.65), m); v.scale.z = 0.8; than.add(v, ong([[s * 0.075, 0.55, 0.128], [s * 0.078, 0.7, 0.128], [s * 0.085, 0.86, 0.125]], 0.007, '#e8b86a', 8), cau(0.012, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), s * 0.095, 0.72, 0.133, 1, 1, 0.6, 8)) } than.add(cau(0.018, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), 0, 0.591, 0.137, 1.6, 1.1, 0.5, 12)) }
        if (doMac === 'len') than.add(tien([[0.066, 0.975], [0.088, 0.98], [0.088, 1.035], [0.066, 1.045]], vl(mauAo, { roughness: 0.95 }), 0.95))
        if (doMac === 'hoodie') {
            const m = vl(mauAo, { roughness: 0.9 }), d = vl('#' + new T.Color(mauAo).multiplyScalar(0.86).getHexString(), { roughness: 0.9 }); than.add(tien([[0.15, 0.545], [0.176, 0.56], [0.182, 0.64], [0.182, 0.76], [0.184, 0.86], [0.155, 0.945], [0.09, 0.985]], m, 0.82), tien([[0.15, 0.53], [0.172, 0.537], [0.177, 0.555], [0.172, 0.573]], d, 0.82), hop(0.19, 0.085, 0.03, d, 0, 0.635, 0.142, 0.014))
            const mt = luoi(new T.TorusGeometry(0.098, 0.04, 10, 28), m, 0, 0.965, -0.012); mt.rotation.x = Math.PI / 2 - 0.3; mt.scale.set(1.12, 1, 1); than.add(mt, cau(0.1, m, 0, 0.93, -0.115, 1.1, 0.95, 0.6)); for (const s of [-1, 1]) than.add(ong([[s * 0.04, 0.945, 0.105], [s * 0.044, 0.89, 0.142], [s * 0.042, 0.82, 0.156]], 0.007, '#fff', 8), cau(0.011, '#fff', s * 0.042, 0.815, 0.157))
        }
        if (doMac === 'somi') for (let i = 0; i < 4; i++) than.add(cau(0.011, '#fff', 0, 0.66 + i * 0.08, 0.112 + i * 0.006, 1, 1, 0.6, 8))
        if (doMac === 'aothun') { than.add(hop(0.13, 0.09, 0.02, vl('#fff3dc'), 0, 0.79, 0.118, 0.01)); than.add(cau(0.026, '#ff7f2a', 0, 0.785, 0.13, 0.7, 1.3, 0.4, 10), cau(0.013, '#3f9a3a', 0, 0.822, 0.13, 1.6, 0.8, 0.4, 10)) }
    }
    if (o.khan ?? doMac === 'caoboi') { const m = vl('#d8332a', { roughness: 0.85 }), k = luoi(new T.TorusGeometry(0.085, 0.033, 10, 24), m, 0, 0.985, 0.005); k.rotation.x = Math.PI / 2 + 0.16; k.scale.z = 0.8; const t = luoi(new T.ConeGeometry(0.085, 0.15, 14), m, 0, 0.905, 0.118); t.rotation.set(Math.PI + 0.1, 0, 0); t.scale.z = 0.35; than.add(k, t) }
    // Chân
    const chan = [], tay = []
    for (const s of [-1, 1]) {
        const c = new T.Group(), gk = new T.Group(); c.position.set(s * 0.078, 0.48, 0); gk.position.y = -0.2; c.add(gk)
        const dai = !dui && !coVay
        if (!coVay) c.add(tien([[0.0, -0.22], [0.075, -0.215], [0.08, -0.1], [0.08, 0.0], [0.074, 0.05], [0, 0.07]], quanMau, 1.4)); if (!dai) c.add(tru(0.056, 0.05, 0.2, D, 0, -0.1, 0))
        if (dai) gk.add(tien([[0, 0.06], [0.07, 0.03], [0.076, -0.04], [0.074, -0.18], [0.08, -0.205], [0.07, -0.21], [0, -0.2]], quanMau, 1.2), tien([[0.081, -0.21], [0.085, -0.19], [0.079, -0.17]], doMac === 'yem' || doMac === 'caoboi' ? vaiBo('#9db9e6') : quanMau, 1.2)); else { if (dui && !coVay) c.add(tien([[0.078, -0.2], [0.084, -0.215], [0.084, -0.185], [0.077, -0.18]], quanMau, 1.4)); gk.add(cau(0.05, D, 0, 0, 0), tru(0.05, 0.048, 0.2, D, 0, -0.09, 0), tru(0.047, 0.047, 0.06, o.mauVo || '#fff', 0, -0.185, 0)) }
        const mg = vl(o.mauGiay || '#e8806a', { roughness: 0.6 }), kg = o.kieuGiay || 'thethao', de = (m, d = 0.24) => hop(0.15, 0.032, d, m, 0, -0.263, 0.042, 0.015)
        if (kg === 'ung') gk.add(cau(0.082, mg, 0, -0.216, 0.05, 1, 0.84, 1.36), tien([[0.07, -0.235], [0.084, -0.2], [0.087, -0.1], [0.094, -0.06], [0.086, -0.052], [0.05, -0.06]], mg, 1.12), tien([[0.093, -0.085], [0.1, -0.07], [0.093, -0.052]], '#fff3e0', 1.12), de('#fff3e0'))
        else if (kg === 'bupbe') gk.add(tru(0.052, 0.052, 0.09, '#fff', 0, -0.165, 0), cau(0.076, mg, 0, -0.228, 0.05, 0.98, 0.62, 1.36), cau(0.06, mg, 0, -0.222, -0.012, 1.08, 0.7, 1.05), cau(0.052, '#fff', 0, -0.195, 0.018, 1, 0.6, 1.2), ong([[-0.062, -0.215, 0.022], [-0.035, -0.17, 0.034], [0.035, -0.17, 0.034], [0.062, -0.215, 0.022]], 0.011, mg, 10), cau(0.013, vl('#ffcf45', { metalness: 0.6, roughness: 0.3 }), s * 0.052, -0.19, 0.032), de('#5a4038'))
        else if (kg === 'sandal') gk.add(cau(0.066, D, 0, -0.222, 0.05, 0.98, 0.62, 1.36), cau(0.052, D, 0, -0.205, -0.012, 1.05, 0.9, 1.05), ong([[-0.068, -0.245, 0.09], [-0.036, -0.186, 0.092], [0.036, -0.186, 0.092], [0.068, -0.245, 0.09]], 0.019, mg, 10), ong([[-0.062, -0.24, 0.0], [-0.04, -0.176, 0.034], [0.04, -0.176, 0.034], [0.062, -0.24, 0.0]], 0.014, mg, 10), de(mg))
        else { gk.add(cau(0.08, mg, 0, -0.218, 0.05, 0.98, 0.8, 1.36), cau(0.062, mg, 0, -0.2, -0.012, 1.08, 1, 1.05), de('#fff3e0')); for (let i = 0; i < 2; i++) gk.add(thanh2([-0.028, -0.166 - i * 0.012, 0.05 + i * 0.026], [0.028, -0.166 - i * 0.012, 0.05 + i * 0.026], 0.0065, vl('#fff'))) }
        than.add(c); chan.push({ goc: c, gk }); c.userData.chan = 1
        // Tay
        const t = new T.Group(), kh = new T.Group(); t.position.set(s * 0.165, 0.915, 0); kh.position.y = -0.2; t.add(kh); const tayDai = ['yem', 'somi', 'khoac', 'caoboi', 'len', 'hoodie'].includes(doMac), mA = doMac === 'khoac' ? vl(o.mauTay || mauAo) : ao, G = gang ? vl('#e07b28') : D
        t.add(tien([[0, 0.055], [0.045, 0.045], [0.063, 0], [0.06, -0.09], [0.063, tayDai ? -0.19 : -0.115], [0.045, tayDai ? -0.21 : -0.112]], mA, 1)); t.add(tru(0.041, 0.039, 0.18, D, 0, -0.11, 0), cau(0.039, tayDai ? mA : D, 0, -0.2, 0, tayDai ? 1.15 : 1, 1, tayDai ? 1.15 : 1)); kh.add(tru(0.039, 0.037, 0.18, D, 0, -0.09, 0)); if (tayDai) kh.add(tien([[0.047, 0.0], [0.052, -0.07], [0.056, -0.085], [0.044, -0.09]], mA))
        const b = new T.Group(); b.position.y = -0.2; b.add(cau(0.05, G, 0, -0.03, 0, 0.88, 1.08, 1.0), cau(0.021, G, -s * 0.012, -0.018, 0.047, 0.9, 1.35, 0.9)); if (gang) b.add(tru(0.05, 0.042, 0.05, G, 0, 0.03, 0)); b.scale.setScalar(1.35); kh.add(b)
        than.add(t); tay.push({ goc: t, kh, ban: b }); t.rotation.z = s * 0.2; kh.rotation.x = -0.18
    }
    if (balo) { const b = hop(0.27, 0.32, 0.15, vl('#8a5a2c'), 0, 0.76, -0.19, 0.05); than.add(b, hop(0.2, 0.13, 0.07, vl('#a8743f'), 0, 0.69, -0.275, 0.03), hop(0.28, 0.1, 0.17, vl('#6d431f'), 0, 0.89, -0.19, 0.04)); const c = nang(0.05, 0.3, vl('#4f8a5a'), 0, 0.975, -0.19); c.rotation.z = Math.PI / 2; than.add(c) }
    // Dáng chibi: thân thu nhỏ, đầu giữ to
    const minh = new T.Group(); for (const m of [...than.children]) if (m !== dau) minh.add(m); minh.scale.set(0.9, 0.7, 0.9); than.add(minh); than.scale.setScalar(1.14)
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
    if (k === 'vay') { t1.goc.rotation.set(-0.35, 0, 1.75); t1.kh.rotation.set(-0.2, 0, 0.75); dau.rotation.z = -0.08; t0.goc.rotation.set(0.1, 0, -0.3) }
    if (k === 'vuive') { t0.goc.rotation.set(-0.35, 0, -2.4); t1.goc.rotation.set(-0.35, 0, 2.4); t0.kh.rotation.set(-0.5, 0, 0.3); t1.kh.rotation.set(-0.5, 0, -0.3); than.position.y = 0.13; c0.goc.rotation.x = -0.5; c0.gk.rotation.x = 0.9; c1.gk.rotation.x = 0.6; dau.rotation.x = -0.12 }
    if (k === 'cuoc') { than.rotation.x = 0.42; dau.rotation.x = -0.1; t0.goc.rotation.set(-1.15, 0, 0.28); t1.goc.rotation.set(-0.95, 0, -0.32); t0.kh.rotation.x = -0.35; t1.kh.rotation.x = -0.65; c0.goc.rotation.x = -0.85; c0.gk.rotation.x = 0.55; c1.goc.rotation.x = 0.05; c1.gk.rotation.x = 0.35 }
    if (k === 'lai') { c0.goc.rotation.x = c1.goc.rotation.x = -1.45; c0.gk.rotation.x = c1.gk.rotation.x = 1.1; t0.goc.rotation.set(-1.05, 0, 0.12); t1.goc.rotation.set(-1.05, 0, -0.12); t0.kh.rotation.x = t1.kh.rotation.x = -0.45 }
    if (k === 'om') { t0.goc.rotation.set(-0.55, 0, 0.1); t1.goc.rotation.set(-0.55, 0, -0.1); t0.kh.rotation.set(-1.05, 0, 0.35); t1.kh.rotation.set(-1.05, 0, -0.35) }
    return n
}
