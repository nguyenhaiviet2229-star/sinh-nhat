// Đồ dùng chung: vật liệu, hoạ tiết tự vẽ bằng canvas, khối dựng sẵn
import * as T from 'three'
import { RoundedBoxGeometry } from './three/RoundedBoxGeometry.js'
import { mergeGeometries } from './three/BufferGeometryUtils.js'
export { T, mergeGeometries }
// Độ chi tiết: game đặt thấp lại để điện thoại chạy nổi
export const NET = { cau: 1, la: [4, 8], hop: 3, game: false }
let hat = 7
export const ng = (a = 1, b) => { hat = (hat * 16807) % 2147483647; const r = hat / 2147483647; return b === undefined ? r * a : a + r * (b - a) }
// Dựng gọn cho người và xe của bạn chơi chung: ít mặt, ít lần vẽ
export const dungGon = f => { const c = { ...NET }; Object.assign(NET, { cau: 0.5, hop: 1, gon: true }); try { return f() } finally { NET.gon = false; NET.cau = c.cau; NET.hop = c.hop } }
export const datHat = n => { hat = n }
const nho = new Map()
export function vl(mau, them = {}) { const k = mau + JSON.stringify(them); if (!nho.has(k)) nho.set(k, new T.MeshStandardMaterial({ color: mau, roughness: 0.72, ...them })); return nho.get(k) }
export function hoaTiet(w, h, ve, lapX = 1, lapY = 1, mauSac = true) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; ve(cv.getContext('2d'), w, h)
    const t = new T.CanvasTexture(cv); if (mauSac) t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(lapX, lapY); t.anisotropy = 8; return t
}
/* Ảnh vân vẽ sẵn trong thư mục vat (cong-cu/ve-vat.py). Tải lỗi thì dùng màu trơn, game vẫn chạy */
const VAT = {}, taiVat = new T.TextureLoader(); await Promise.race([Promise.all(['go', 'san', 'tuong', 'chan', 'dat', 'nen', 'da', 'vo', 'ngoi'].map(async k => { try { const [map, normalMap] = await Promise.all([taiVat.loadAsync(`vat/${k}.webp`), taiVat.loadAsync(`vat/${k}-n.webp`)]); map.colorSpace = T.SRGBColorSpace; for (const t of [map, normalMap]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4 } VAT[k] = { map, normalMap } } catch { } })), new Promise(f => setTimeout(f, 12000))])
export const boVat = (k, x = 1, y = 1) => { const v = VAT[k]; if (!v) return null; const f = t => { const q = t.clone(); q.repeat.set(x, y); return q }; return { map: f(v.map), normalMap: f(v.normalMap) } }
export const vatThat = (k, x = 1, y = 1, them = {}, mau = '#ccc') => { const v = boVat(k, x, y); return new T.MeshStandardMaterial(v ? { ...v, ...them } : { ...them, color: mau }) }
export const nhom = (...ds) => { const g = new T.Group(); if (ds.length) g.add(...ds); return g }
export function luoi(geo, mat, x = 0, y = 0, z = 0) { const m = new T.Mesh(geo, typeof mat === 'string' ? vl(mat) : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m }
export const cau = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1, n = 24) => { n = Math.max(7, Math.round(n * NET.cau)); const m = luoi(new T.SphereGeometry(r, n, Math.ceil(n * 0.7)), mat, x, y, z); m.scale.set(sx, sy, sz); return m }
export const hop = (w, h, d, mat, x, y, z, bo = 0.04) => luoi(new RoundedBoxGeometry(w, h, d, NET.hop, Math.min(bo, w / 2.01, h / 2.01, d / 2.01)), mat, x, y, z)
export const tru = (r1, r2, h, mat, x, y, z, n = 18) => luoi(new T.CylinderGeometry(r1, r2, h, Math.max(6, Math.round(n * NET.cau))), mat, x, y, z)
export const nang = (r, l, mat, x, y, z) => luoi(new T.CapsuleGeometry(r, l, NET.game ? 3 : 6, NET.game ? 7 : 16), mat, x, y, z)
export const ong = (diem, r, mat, n = 20, kin = false) => luoi(new T.TubeGeometry(new T.CatmullRomCurve3(diem.map(p => new T.Vector3(...p)), kin), NET.game ? Math.max(4, n >> 1) : n, r, NET.game ? 5 : 8, kin), mat)
export const tien = (diem, mat, sz = 1, n = 28) => { if (diem[0][1] > diem.at(-1)[1]) diem = [...diem].reverse(); const m = luoi(new T.LatheGeometry(diem.map(p => new T.Vector2(...p)), Math.max(8, Math.round(n * NET.cau))), mat); m.scale.z = sz; return m }
// Thanh nối hai điểm
export function thanh(a, b, r, mat) { const A = new T.Vector3(...a), B = new T.Vector3(...b), m = tru(r, r, A.distanceTo(B), mat, 0, 0, 0, 10); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); return m }

const van = (c, w, h, nen, dam, sang, n = 46) => { // vân gỗ chạy ngang
    c.fillStyle = nen; c.fillRect(0, 0, w, h); c.lineCap = 'round'
    for (let i = 0; i < n; i++) { const y = ng(h), a = ng(2, 7), f = ng(0.5, 2), p = ng(6); c.beginPath(); for (let x = -10; x <= w + 10; x += 12) c.lineTo(x, y + Math.sin(x / w * 6.283 * Math.round(f) + p) * a); c.strokeStyle = i % 3 ? dam : sang; c.globalAlpha = ng(0.25, 0.7); c.lineWidth = ng(1, 4); c.stroke() }
    c.globalAlpha = 1; for (let i = 0; i < 3; i++) { const x = ng(w), y = ng(h); for (let r = 14; r > 2; r -= 4) { c.beginPath(); c.ellipse(x, y, r * 1.7, r, 0, 0, 7); c.strokeStyle = dam; c.lineWidth = 2; c.stroke() } }
}
export const HT = {
    go: hoaTiet(256, 128, (c, w, h) => van(c, w, h, '#c98a3c', '#8f5a20', '#ecb768')),
    goDam: hoaTiet(256, 128, (c, w, h) => van(c, w, h, '#8a5631', '#58331a', '#b67d4c')),
    vanDo: hoaTiet(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.save(); c.translate(i * 64 + 64, 0); c.rotate(Math.PI / 2); van(c, h, 64, ['#c2321f', '#b52b1a', '#cb3a25'][i % 3], '#7c1a10', '#e4604a', 22); c.restore(); c.fillStyle = '#5d130c'; c.fillRect(i * 64 - 2, 0, 5, h) } }),
    ngoi: hoaTiet(512, 512, (c, w, h) => { c.fillStyle = '#9a5f5a'; c.fillRect(0, 0, w, h); for (let y = 9; y >= 0; y--) for (let x = -1; x < 9; x++) { const X = x * 64 + (y % 2) * 32, Y = y * 52; c.beginPath(); c.roundRect(X + 2, Y - 8, 60, 58, [0, 0, 16, 16]); c.fillStyle = ['#cf8a84', '#c47d78', '#d99a92', '#ca857f'][Math.floor(ng(4))]; c.fill(); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(X + 2, Y - 8, 60, 10) } }),
    ngoiCam: hoaTiet(512, 512, (c, w, h) => { c.fillStyle = '#a85c58'; c.fillRect(0, 0, w, h); for (let y = 9; y >= 0; y--) for (let x = -1; x < 9; x++) { const X = x * 64 + (y % 2) * 32, Y = y * 52; c.beginPath(); c.roundRect(X + 2, Y - 8, 60, 58, [0, 0, 22, 22]); c.fillStyle = ['#e59a90', '#dc8c84', '#eda99d'][Math.floor(ng(3))]; c.fill(); c.fillStyle = 'rgba(70,10,0,.28)'; c.fillRect(X + 2, Y - 8, 60, 10) } }),
    co: hoaTiet(512, 512, (c, w, h) => { c.fillStyle = '#5fa82a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = ng(w), y = ng(h), r = ng(5, 26); c.globalAlpha = ng(0.08, 0.28); c.fillStyle = ['#3f8a1e', '#7cc53a', '#8fd147', '#4c9a22'][i % 4]; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { c.beginPath(); c.ellipse(x + dx, y + dy, r, r * 0.6, ng(3), 0, 7); c.fill() } } c.globalAlpha = 1 }, 34, 34),
    dat: hoaTiet(512, 512, (c, w, h) => { // luống đất: từng dải đất cày như ván gỗ, bìa cỏ lởm chởm
        c.clearRect(0, 0, w, h); const vien = []; for (let i = 0; i < 90; i++) { const g = i / 90 * Math.PI * 2, k = 1 / Math.max(Math.abs(Math.cos(g)), Math.abs(Math.sin(g))), r = 236 * Math.min(k, 1.3) - ng(0, 20); vien.push([256 + Math.cos(g) * r, 256 + Math.sin(g) * r]) }
        c.save(); c.beginPath(); vien.forEach(p => c.lineTo(...p)); c.closePath(); c.clip(); c.fillStyle = '#a85a24'; c.fillRect(0, 0, w, h)
        for (let i = 0; i < 8; i++) { const y = i * 64; c.save(); c.translate(0, y); c.beginPath(); c.rect(0, 0, w, 64); c.clip(); van(c, w, 64, ['#b8672b', '#a95c25', '#c27234'][i % 3], '#713410', '#dd9150', 16); c.restore(); const g = c.createLinearGradient(0, y, 0, y + 64); g.addColorStop(0, 'rgba(60,22,4,.85)'); g.addColorStop(0.13, 'rgba(60,22,4,.1)'); g.addColorStop(0.35, 'rgba(255,190,110,.2)'); g.addColorStop(1, 'rgba(70,28,6,.35)'); c.fillStyle = g; c.fillRect(0, y, w, 64) }
        for (let i = 0; i < 26; i++) { c.fillStyle = i % 3 ? '#5b2a0d' : '#e6b27c'; c.beginPath(); c.ellipse(ng(w), ng(h), ng(3, 8), ng(2, 5), 0, 0, 7); c.fill() } c.restore()
    }),
    caro: hoaTiet(128, 128, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(214,40,28,.6)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 32, 0, 16, 128); c.fillRect(0, i * 32, 128, 16) } }, 6, 3),
    caroXanh: hoaTiet(128, 128, (c) => { c.fillStyle = '#f2f6ff'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(30,96,190,.55)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 32, 0, 16, 128); c.fillRect(0, i * 32, 128, 16) } }, 6, 3),
    bo: hoaTiet(256, 256, (c, w, h) => { c.fillStyle = '#ddd'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.globalAlpha = 0.14; c.fillStyle = i % 2 ? '#fff' : '#778'; c.fillRect(ng(w), ng(h), ng(2, 14), 1.5) } c.globalAlpha = 1 }, 3, 3),
    la: hoaTiet(128, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#bbb'); g.addColorStop(0.49, '#fff'); g.addColorStop(0.5, '#777'); g.addColorStop(0.53, '#eee'); g.addColorStop(1, '#b0b0b0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.lineWidth = 3; for (let i = -1; i < 8; i++) { c.strokeStyle = 'rgba(60,60,60,.42)'; c.beginPath(); c.moveTo(64, i * 20 + 6); c.quadraticCurveTo(24, i * 20 + 14, 0, i * 20 + 42); c.moveTo(64, i * 20 + 6); c.quadraticCurveTo(104, i * 20 + 14, 128, i * 20 + 42); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(64, i * 20 + 11); c.quadraticCurveTo(24, i * 20 + 19, 0, i * 20 + 47); c.stroke() } }),
}
const phu = (t, x, y) => { const q = t.clone(); q.repeat.set(x, y); return q }
export const VL = {
    go: vatThat('go', 1, 1, { roughness: 0.7 }, '#c99868'), goDam: vatThat('go', 1, 1, { roughness: 0.75, color: '#c9a48c' }, '#9a6a45'), goThan: vatThat('vo', 2, 1.5, { roughness: 0.9 }, '#7d6048'),
    vanDo: new T.MeshStandardMaterial({ map: phu(HT.vanDo, 0.32, 0.32), roughness: 0.62 }), ngoi: new T.MeshStandardMaterial({ map: phu(HT.ngoi, 0.4, 0.4), roughness: 0.8 }), ngoiCam: new T.MeshStandardMaterial({ map: phu(HT.ngoiCam, 0.4, 0.4), roughness: 0.7 }),
}
export const vaiBo = mau => { const k = 'bo' + mau; if (!nho.has(k)) nho.set(k, new T.MeshStandardMaterial({ color: mau, map: HT.bo, roughness: 0.85 })); return nho.get(k) }
export const vaiCaro = xanh => { const k = 'caro' + !!xanh; if (!nho.has(k)) nho.set(k, new T.MeshStandardMaterial({ map: xanh ? HT.caroXanh : HT.caro, roughness: 0.8 })); return nho.get(k) }

// Tán lá: sáng tối theo hình tròn của cả tán chứ không theo từng tấm lá
export const laMem = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;') }; m.customProgramCacheKey = () => 'lamem'; return m }
let hHat; const hatMin = m => { hHat ??= hoaTiet(128, 128, (c, w, h) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.globalAlpha = 0.22; c.fillStyle = i % 2 ? '#fff' : '#000'; const x = ng(w), y = ng(h), r = ng(1, 6); for (const a of [-w, 0, w]) for (const b of [-h, 0, h]) { c.beginPath(); c.arc(x + a, y + b, r, 0, 7); c.fill() } } c.globalAlpha = 1 }, 1, 1, false); m.onBeforeCompile = q => { q.uniforms.uHat = { value: hHat }; q.vertexShader = 'varying vec3 vCho;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCho=position;'); q.fragmentShader = 'varying vec3 vCho;uniform sampler2D uHat;\n' + q.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat hat0=texture2D(uHat,(vCho.xy+vCho.zx*.63)*1.6).g;diffuseColor.rgb*=.86+.26*hat0;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(hat0-.5)*.3,.1,1.);') }; m.customProgramCacheKey = () => 'hatmin' }
/* Chất vải cho nhân vật: vân sợi nổi nhẹ theo vị trí, màu đậm và ấm như bản thiết kế */
export const chatVai = m => {
    const bong = m.roughness < 0.5; m.onBeforeCompile = q => {
        q.vertexShader = 'varying vec3 vP0;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP0=position;')
        q.fragmentShader = `varying vec3 vP0;float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return nz(p)*.5+nz(p*2.1)*.3+nz(p*4.3)*.2;}
` + q.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
float vv=fb(vP0*30.),vl2=fb(vP0*5.),gr=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=max(vec3(0.),mix(vec3(gr),diffuseColor.rgb,1.28));diffuseColor.rgb*=${bong ? '.94+.12*vv+.12*vl2' : '.8+.36*vv+.26*vl2'};roughnessFactor=clamp(roughnessFactor+(vv-.5)*.35,.08,1.);`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float hx=dFdx(vv),hy=dFdy(vv);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${bong ? '.0008' : '.004'});}`)
    }; m.customProgramCacheKey = () => 'vai' + bong; return m
}
/* Gộp nhiều khối thành ít lần vẽ: màu nướng vào đỉnh, dùng chung vật liệu. Nhóm có userData.khop là khớp cử động, để riêng */
const vatChung = new Map()
function chungVat(m) {
    if (NET.gon) { const k = 'gon' + (m.map?.uuid || ''); if (!vatChung.has(k)) { const v = new T.MeshStandardMaterial({ map: m.map, side: T.DoubleSide, vertexColors: true, roughness: 0.6 }); vatChung.set(k, !m.map || [HT.caro, HT.caroXanh, HT.bo].includes(m.map) ? chatVai(v) : v) } return vatChung.get(k) }
    const k = [m.map ? m.map.uuid : '-', m.side, m.roughness < 0.42 ? 1 : 0, m.metalness > 0.4 ? 1 : 0, m.alphaTest].join(); if (!vatChung.has(k)) { const v = new T.MeshStandardMaterial({ map: m.map, normalMap: m.normalMap, alphaTest: m.alphaTest, side: m.side, vertexColors: true, roughness: m.roughness < 0.42 ? 0.35 : 0.8, metalness: m.metalness > 0.4 ? 0.5 : 0 }); if (m.alphaTest) laMem(v); else if (!m.map) hatMin(v); vatChung.set(k, v) } return vatChung.get(k)
}
export function gopKhoi(goc, sau = true) {
    goc.updateMatrixWorld(true); const nguoc = goc.matrixWorld.clone().invert(), nh = new Map(), bo = [], khop = []
    const di = o => { for (const c of o.children) { if (c.userData.khop) { khop.push(c); continue } if (c.isMesh) { const m = c.material; let g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); const nh0 = g.attributes.nhuom?.array; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.applyMatrix4(nguoc.clone().multiply(c.matrixWorld)); const n = g.attributes.position.count, mau = new Float32Array(n * 3), s = m.emissiveIntensity && m.emissive?.getHex() ? 1.16 : 1; for (let i = 0; i < n; i++) { mau[i * 3] = m.color.r * s; mau[i * 3 + 1] = m.color.g * s; mau[i * 3 + 2] = m.color.b * s } if (nh0) for (let i = 0; i < mau.length; i++) mau[i] *= nh0[i]; g.setAttribute('color', new T.BufferAttribute(mau, 3)); const v = chungVat(m); if (!nh.has(v)) nh.set(v, []); nh.get(v).push(g) } di(c) } }
    di(goc); const ds = [...nh].map(([mat, g]) => ({ mat, geo: mergeGeometries(g) })); if (sau === 'goi') return ds
    for (const c of [...goc.children]) if (!c.userData.khop) goc.remove(c)
    for (const k of khop) { if (k.parent !== goc) { goc.attach(k) } gopKhoi(k) }
    for (const { mat, geo } of ds) { const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; goc.add(m) } return goc
}
