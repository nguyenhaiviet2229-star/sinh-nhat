// Thú cưng chibi: đầu to, mắt tròn, có khớp để đi, chạy, ngồi, mừng, ngủ
import { T, NET, vl, cau, hop, tru, ong, nhom, luoi, tien, gopKhoi } from './chung.js'
const MO = { roughness: 0.82 }, TR = '#fff8ee', DEN = '#2b1d26', dat = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o }, non = (r, h, m, x, y, z, n = 14) => luoi(new T.ConeGeometry(r, h, Math.max(6, Math.round(n * NET.cau))), typeof m === 'string' ? vl(m, MO) : m, x, y, z)
const doi = f => [-1, 1].flatMap(f)
// Mặt: mắt đen to có hai đốm sáng, má hồng. y là tầm mắt, z là mặt trước của đầu
const MA = o => (o.userData.mat = 1, o), mat = (y, z, x = 0.092, r = 0.037, ma = '#ffa8ae') => doi(s => [MA(cau(r, DEN, s * x, y, z, 0.92, 1.2, 0.5, 14)), MA(cau(r * 0.36, '#fff', s * x + 0.011, y + r * 0.5, z + r * 0.42, 1, 1, 0.5, 8)), MA(cau(r * 0.19, '#fff', s * x - 0.012, y - r * 0.45, z + r * 0.44, 1, 1, 0.5, 7)), cau(0.03, ma, s * (x + 0.055), y - 0.058, z - 0.028, 1.15, 0.7, 0.4, 10)])
const mieng = (y, z, m = '#7a3a3e') => doi(s => ong([[0, y, z], [s * 0.012, y - 0.013, z], [s * 0.03, y - 0.009, z - 0.004]], 0.0045, m, 6))
const vong = (m, y, z, r = 0.115) => { const o = luoi(new T.TorusGeometry(r, 0.018, 7, Math.max(12, Math.round(26 * NET.cau))), m, 0, y, z); o.rotation.x = Math.PI / 2 - 0.35; return [o, cau(0.03, vl('#ffd23f', { roughness: 0.35 }), 0, y - 0.05, z + r + 0.008, 1, 1, 1, 10)] }

// Mỗi con trả về các khớp: thân, đầu, đuôi, hai tai, chân (4 hoặc 2), cánh
const CON = {
    cho() {
        const m = vl('#e39a4e', MO), t = vl(TR, MO)
        return { cao: 0.2, dau: [0, 0.17, 0.15], duoi: [0, 0.08, -0.2], tai: [0.128, 0.232, -0.005],
            than: [cau(0.165, m, 0, 0.03, -0.03, 0.95, 0.92, 1.28), cau(0.125, t, 0, -0.005, 0.085, 0.95, 1.05, 0.85), ...vong('#e2574c', 0.105, 0.09)],
            hinhDau: [cau(0.205, m, 0, 0.09, 0, 1.12, 0.96, 0.98, 28), cau(0.13, t, 0, 0.035, 0.103, 1.32, 0.86, 0.75), ...doi(s => [cau(0.026, t, s * 0.075, 0.172, 0.158, 1.25, 0.75, 0.5, 10)]), cau(0.066, t, 0, 0.035, 0.187, 1.2, 0.8, 0.75), cau(0.026, DEN, 0, 0.068, 0.234, 1.3, 0.85, 0.75, 12), ...mieng(0.045, 0.234), cau(0.018, '#ff8f9b', 0, 0.017, 0.228, 1, 1.2, 0.45, 10), ...mat(0.095, 0.176)],
            hinhTai: s => [non(0.066, 0.13, m, 0, 0.05, 0), non(0.04, 0.085, '#ffc9b8', 0, 0.042, 0.024)], nghiengTai: 0.36,
            hinhDuoi: [ong([[0, 0, 0], [0, 0.09, -0.07], [0, 0.17, -0.02], [0, 0.17, 0.05]], 0.042, m, 14), cau(0.045, t, 0, 0.163, 0.055, 1, 1, 1, 12)], chan: [[0.085, 0.11], [0.085, -0.15]], mauChan: [m, t] }
    },
    meo() {
        const m = vl('#f6b45c', MO), v = '#d98632', t = vl(TR, MO)
        return { cao: 0.2, dau: [0, 0.165, 0.14], duoi: [0, 0.07, -0.2], tai: [0.128, 0.222, 0],
            than: [cau(0.152, m, 0, 0.02, -0.03, 0.95, 0.92, 1.32), cau(0.112, t, 0, -0.01, 0.085, 0.95, 1.05, 0.85), ...[-0.1, -0.02].map(z => cau(0.14, v, 0, 0.055, z, 0.95, 0.85, 0.14, 14)), ...vong('#5fa8d8', 0.095, 0.085, 0.108)],
            hinhDau: [cau(0.205, m, 0, 0.085, 0, 1.17, 0.94, 0.95, 28), ...[-0.045, 0, 0.045].map((x, i) => cau(0.05, v, x, 0.245 - Math.abs(x) * 0.35, 0.096 - (i === 1 ? 0 : 0.004), 0.24, i === 1 ? 0.95 : 0.7, 0.75, 10)), ...doi(s => [cau(0.05, t, s * 0.032, 0.03, 0.172, 1, 0.8, 0.62, 14), ...[0.045, 0.02].map(y => ong([[s * 0.13, y + 0.004, 0.163], [s * 0.2, y + 0.006, 0.15], [s * 0.255, y - (0.045 - y) * 0.6, 0.12]], 0.0035, '#fff', 6))]), cau(0.014, '#f07f8d', 0, 0.056, 0.204, 1.3, 0.85, 0.7, 10), ...mieng(0.045, 0.205), ...mat(0.092, 0.172, 0.096, 0.041)],
            hinhTai: s => [non(0.076, 0.13, m, 0, 0.045, 0, 10), non(0.047, 0.085, '#ffb3bd', 0, 0.037, 0.027, 10)], nghiengTai: 0.34,
            hinhDuoi: [ong([[0, 0, 0], [0, 0.05, -0.1], [0, 0.17, -0.13], [0, 0.27, -0.08]], 0.029, m, 16), cau(0.034, t, 0, 0.275, -0.077, 1, 1.25, 1, 12)], chan: [[0.075, 0.1], [0.075, -0.15]], mauChan: [m, t] }
    },
    tho() {
        const m = vl('#fdeef0', MO), h = vl('#ffb9c6', MO)
        return { cao: 0.17, nhay: 1, dau: [0, 0.165, 0.105], duoi: [0, 0.04, -0.185], tai: [0.066, 0.24, -0.015],
            than: [cau(0.168, m, 0, 0.02, -0.03, 0.98, 1, 1.15), cau(0.115, '#fff', 0, -0.01, 0.09, 1, 1.1, 0.7), ...doi(s => [cau(0.09, m, s * 0.1, -0.05, -0.09, 0.75, 1, 1.15, 14)]), cau(0.036, '#ff7f9d', -0.034, 0.1, 0.148, 1.15, 0.8, 0.5, 10), cau(0.036, '#ff7f9d', 0.034, 0.1, 0.148, 1.15, 0.8, 0.5, 10), cau(0.017, '#e2577a', 0, 0.1, 0.162, 1, 1, 1, 8)],
            hinhDau: [cau(0.2, m, 0, 0.09, 0, 1.1, 0.97, 0.97, 28), ...doi(s => [cau(0.045, '#fff', s * 0.029, 0.037, 0.175, 1, 0.82, 0.6, 12)]), cau(0.015, '#f07f95', 0, 0.063, 0.206, 1.3, 0.9, 0.7, 10), ...mieng(0.052, 0.207), hop(0.024, 0.02, 0.008, '#fff', 0, 0.025, 0.203, 0.003), ...mat(0.1, 0.17, 0.09, 0.039, '#ff9db0')],
            hinhTai: s => [cau(0.05, m, 0, 0.12, 0, 0.88, 2.7, 0.55, 16), cau(0.032, h, 0, 0.118, 0.018, 0.85, 2.95, 0.45, 12)], nghiengTai: 0.14,
            hinhDuoi: [cau(0.062, '#fff', 0, 0, -0.02, 1, 1, 1, 14)], chan: [[0.068, 0.09], [0.09, -0.11]], mauChan: [m, vl('#fff', MO)], ngan: 1 }
    },
    vit() {
        const m = vl('#ffd84f', MO), c = vl('#ff9a3a', { roughness: 0.6 })
        return { cao: 0.2, hai: 1, dau: [0, 0.17, 0.045], duoi: [0, 0.03, -0.15], canh: [0.15, 0.06, 0],
            than: [cau(0.17, m, 0, 0.02, -0.01, 1, 0.98, 1.08), cau(0.13, '#ffe98f', 0, -0.015, 0.075, 1, 1.05, 0.8), ...doi(s => [cau(0.04, '#5fa8e0', s * 0.036, 0.115, 0.14, 1.1, 0.75, 0.5, 10)]), cau(0.018, '#3d7fc0', 0, 0.115, 0.155, 1, 1, 1, 8)],
            hinhDau: [cau(0.19, m, 0, 0.1, 0, 1.08, 1, 1, 28), cau(0.06, c, 0, 0.055, 0.19, 1.35, 0.42, 0.95, 16), cau(0.05, vl('#f27f24', { roughness: 0.6 }), 0, 0.037, 0.18, 1.2, 0.35, 0.9, 14), ong([[0, 0.28, 0], [0.01, 0.335, -0.015], [0.045, 0.345, -0.02]], 0.014, m, 8), ong([[0, 0.28, -0.01], [-0.02, 0.325, -0.03], [-0.05, 0.325, -0.045]], 0.012, m, 8), ...mat(0.118, 0.165, 0.09, 0.037, '#ff9f7a')],
            hinhCanh: s => [cau(0.09, vl('#ffcb30', MO), s * 0.012, -0.05, -0.01, 0.38, 1, 0.95, 14)], hinhDuoi: [dat(non(0.06, 0.12, m, 0, 0, 0), 0, 0.02, -0.03, -0.95)], chan: [[0.07, 0.01]], hinhChan: s => [tru(0.02, 0.02, 0.09, c, 0, -0.045, 0, 8), ...[-1, 0, 1].map(k => cau(0.03, c, k * 0.028, -0.083, 0.035, 0.85, 0.45, 1.5, 10))] }
    },
    cao() {
        const m = vl('#ee7a3a', MO), t = vl(TR, MO), d = vl('#5a3134', MO)
        return { cao: 0.2, dau: [0, 0.165, 0.145], duoi: [0, 0.04, -0.17], tai: [0.13, 0.222, -0.005],
            than: [cau(0.15, m, 0, 0.02, -0.03, 0.95, 0.94, 1.32), cau(0.118, t, 0, 0.005, 0.095, 0.98, 1.12, 0.75), ...vong('#4fae9a', 0.1, 0.09, 0.108)],
            hinhDau: [cau(0.2, m, 0, 0.085, 0, 1.18, 0.93, 0.95, 28), ...doi(s => [cau(0.11, t, s * 0.098, 0.022, 0.085, 0.98, 0.72, 0.86, 18)]), dat(luoi(new T.ConeGeometry(0.07, 0.13, Math.max(8, Math.round(16 * NET.cau))), t), 0, 0.035, 0.205, Math.PI / 2), cau(0.024, DEN, 0, 0.044, 0.262, 1.15, 0.9, 0.8, 12), ...mat(0.1, 0.17, 0.094, 0.036)],
            hinhTai: s => [non(0.075, 0.17, m, 0, 0.055, 0, 10), non(0.045, 0.11, t, 0, 0.04, 0.027, 10), non(0.035, 0.075, d, 0, 0.104, 0.002, 10)], nghiengTai: 0.34,
            hinhDuoi: [cau(0.095, m, 0, 0.07, -0.12, 0.95, 1.1, 1.5, 18), cau(0.075, t, 0, 0.135, -0.235, 0.95, 1.1, 1.15, 16), cau(0.05, m, 0, 0.01, -0.03, 1, 1, 1.4, 12)], ngaDuoi: 0.25, chan: [[0.075, 0.1], [0.075, -0.15]], mauChan: [m, d] }
    },
    gautruc() {
        const t = vl('#fffaf2', MO), d = vl('#3a3138', MO)
        return { cao: 0.18, dau: [0, 0.18, 0.115], duoi: [0, 0.02, -0.21], tai: [0.145, 0.2, -0.02],
            than: [cau(0.188, t, 0, 0.02, -0.04, 1.02, 0.98, 1.15), cau(0.17, d, 0, 0.055, 0.055, 1.04, 0.92, 0.72)],
            hinhDau: [cau(0.215, t, 0, 0.09, 0, 1.14, 0.94, 0.95, 28), ...doi(s => [dat(cau(0.058, d, 0, 0, 0, 0.92, 1.25, 0.55, 14), s * 0.098, 0.092, 0.165, 0, s * 0.42, s * 0.42), MA(cau(0.029, '#120c10', s * 0.092, 0.1, 0.188, 1, 1.1, 0.6, 12)), MA(cau(0.0125, '#fff', s * 0.092 + 0.009, 0.115, 0.204, 1, 1, 0.6, 8)), cau(0.033, '#ffaab4', s * 0.165, 0.03, 0.128, 1.1, 0.7, 0.5, 10)]), cau(0.07, '#fff', 0, 0.03, 0.172, 1.2, 0.8, 0.7), cau(0.023, DEN, 0, 0.057, 0.219, 1.3, 0.85, 0.7, 12), ...mieng(0.042, 0.219), dat(nhom(ong([[0, 0, 0], [0.05, 0.025, 0.005]], 0.006, '#6aa84a', 4), dat(cau(0.028, '#8fce5a', 0, 0, 0, 1.5, 0.35, 0.8, 10), 0.07, 0.045, 0.005, 0, 0, 0.5)), 0.022, 0.022, 0.218)],
            hinhTai: s => [cau(0.066, d, 0, 0.02, 0, 1, 1, 0.6, 14)], nghiengTai: 0.1, hinhDuoi: [cau(0.05, t, 0, 0, -0.01, 1, 1, 1, 12)], chan: [[0.105, 0.075], [0.1, -0.14]], mauChan: [d, d], to: 1.3 }
    },
    canhcut() {
        const d = vl('#4a6a9c', MO), t = vl('#fffaf2', MO), c = vl('#ffab3d', { roughness: 0.6 })
        return { cao: 0.18, hai: 1, dau: [0, 0.2, 0.02], duoi: [0, -0.06, -0.14], canh: [0.155, 0.12, 0],
            than: [cau(0.175, d, 0, 0.045, -0.01, 1, 1.12, 0.95), cau(0.148, t, 0, 0.02, 0.05, 0.95, 1.13, 0.86), dat(luoi(new T.TorusGeometry(0.125, 0.036, 8, Math.max(12, Math.round(24 * NET.cau))), '#ee6a72'), 0, 0.18, 0.01, Math.PI / 2), hop(0.07, 0.13, 0.035, '#ee6a72', 0.07, 0.11, 0.142, 0.015), hop(0.072, 0.025, 0.037, '#fff', 0.07, 0.075, 0.143, 0.008)],
            hinhDau: [cau(0.195, d, 0, 0.1, 0, 1.08, 0.98, 0.98, 28), ...doi(s => [cau(0.105, t, s * 0.062, 0.08, 0.092, 0.9, 1.08, 0.92, 18)]), dat(luoi(new T.ConeGeometry(0.036, 0.07, 12), c), 0, 0.062, 0.21, Math.PI / 2), ong([[0, 0.28, 0], [0.012, 0.325, 0.01]], 0.013, d, 5), ...mat(0.105, 0.178, 0.078, 0.034)],
            hinhCanh: s => [dat(cau(0.095, d, 0, 0, 0, 0.32, 1.25, 0.7, 14), s * 0.018, -0.085, 0)], hinhDuoi: [dat(non(0.05, 0.09, d, 0, 0, 0), 0, 0, -0.02, -1.9)], chan: [[0.07, 0.03]], hinhChan: s => [tru(0.03, 0.03, 0.06, c, 0, -0.04, 0, 8), cau(0.05, c, 0, -0.072, 0.03, 1, 0.42, 1.4, 12)], chieuChan: 0.09 }
    },
    rong() {
        const m = vl('#7fd0a8', MO), b = vl('#fff2c4', MO), g = vl('#ffb84d', { roughness: 0.5 }), h = vl('#ff9fb4', MO)
        return { cao: 0.2, hai: 1, dau: [0, 0.2, 0.045], duoi: [0, -0.04, -0.12], canh: [0.075, 0.12, -0.12], canhLung: 1,
            than: [cau(0.168, m, 0, 0.035, -0.01, 1, 1.12, 1), cau(0.135, b, 0, 0.015, 0.055, 0.95, 1.13, 0.86), ...doi(s => [dat(cau(0.044, m, 0, 0, 0, 0.8, 1.35, 0.8, 12), s * 0.14, 0.06, 0.075, -0.7, 0, s * 0.35)]), ...[0.12, 0.02].map((y, i) => dat(non(0.036, 0.075, g, 0, 0, 0, 8), 0, y, -0.165 - i * 0.015, -1.35))],
            hinhDau: [cau(0.205, m, 0, 0.1, 0, 1.12, 0.95, 0.96, 28), cau(0.1, m, 0, 0.045, 0.14, 1.3, 0.78, 0.8, 18), ...doi(s => [cau(0.0095, '#3f8a68', s * 0.032, 0.075, 0.218, 1, 1, 0.6, 7), dat(non(0.032, 0.11, g, 0, 0, 0, 10), s * 0.085, 0.31, -0.02, -0.25, 0, -s * 0.28), dat(cau(0.055, h, 0, 0, 0, 1.3, 0.75, 0.25, 10), s * 0.245, 0.125, -0.02, 0, 0, s * 0.45)]), ...[[0.3, 0.02], [0.27, -0.09]].map(([y, z]) => dat(non(0.034, 0.075, g, 0, 0, 0, 8), 0, y, z, z * 6)), ...mieng(0.03, 0.222, '#3a7a5c'), ...mat(0.122, 0.168, 0.1, 0.041)],
            hinhCanh: s => [dat(cau(0.09, h, 0, 0, 0, 1.25, 0.8, 0.16, 12), s * 0.1, 0.05, -0.02, 0, s * 0.35, s * 0.5), dat(cau(0.06, h, 0, 0, 0, 1.25, 0.7, 0.18, 10), s * 0.085, -0.02, -0.015, 0, s * 0.35, -s * 0.1)],
            hinhDuoi: [ong([[0, 0, 0.03], [0, -0.045, -0.09], [0, -0.03, -0.19], [0, 0.05, -0.26]], 0.045, m, 14), dat(non(0.045, 0.09, g, 0, 0, 0, 8), 0, 0.085, -0.285, -0.5), dat(non(0.026, 0.055, g, 0, 0, 0, 7), 0, 0.035, -0.12, -0.4)], chan: [[0.082, 0.02]], hinhChan: s => [tru(0.05, 0.055, 0.12, m, 0, -0.06, 0, 12), cau(0.062, m, 0, -0.118, 0.03, 0.95, 0.55, 1.3, 14), ...[-1, 0, 1].map(k => cau(0.013, '#fff8e6', k * 0.03, -0.122, 0.104 - Math.abs(k) * 0.008, 1, 1, 1, 7))], chieuChan: 0.15 }
    }
}
export const LOAI = Object.keys(CON)
// lien: gộp luôn vào cảnh, không cần khớp (thú bày trong tủ kính)
export function thuCung(k, lien) { const cu = NET.cau; if (!NET.gon && !lien) NET.cau = Math.max(cu, 0.85); try { return dungThu(k, lien) } finally { NET.cau = cu } }
function dungThu(k, lien) {
    const c = (CON[k] || CON.cho)(), goc = new T.Group(), kh = (cha, p, ds) => { const o = nhom(...ds); o.position.set(...p); o.userData.khop = NET.game && !lien; cha.add(o); return o }
    const ngan = c.ngan ? 0.03 : 0, than = kh(goc, [0, c.cao, 0], c.than), dsMat = NET.gon || lien ? [] : c.hinhDau.filter(o => o.userData.mat), yMat = dsMat[0]?.position.y, dau = kh(than, c.dau, c.hinhDau.filter(o => !dsMat.includes(o))), mi = dsMat.length ? kh(dau, [0, yMat, 0], dsMat) : null, duoi = kh(than, c.duoi, c.hinhDuoi); for (const o of dsMat) o.position.y -= yMat; if (c.ngaDuoi) duoi.rotation.x = c.ngaDuoi
    const tai = c.tai ? [-1, 1].map(s => { const t = kh(dau, [s * c.tai[0], c.tai[1], c.tai[2]], c.hinhTai(s)); t.rotation.z = -s * c.nghiengTai; return t }) : [], canh = c.canh ? [-1, 1].map(s => { const t = kh(than, [s * c.canh[0], c.canh[1], c.canh[2]], c.hinhCanh(s)); if (!c.canhLung) t.rotation.z = s * 0.22; return t }) : []
    const chan = c.chan.flatMap(([x, z]) => [-1, 1].map(s => { const to = c.to || 1, y = c.hai ? c.chieuChan || 0.095 : 0.145 - ngan, r = 0.042 * to; return kh(goc, [s * x, y, z], c.hinhChan ? c.hinhChan(s) : [tru(r, r * 1.02, y - 0.03, c.mauChan[0], 0, -(y - 0.03) / 2, 0, 12), cau(r, c.mauChan[0], 0, 0, 0, 1, 0.8, 1, 12), cau(r * 1.18, c.mauChan[1], 0, -y + r * 0.75, 0.012, 1, 0.75, 1.2, 14)]) }))
    if (NET.game && !lien) gopKhoi(goc); goc.userData = { k, than, dau, mi, duoi, tai, canh, chan, hai: !!c.hai, nhay: !!c.nhay, lung: !!c.canhLung }; goc.traverse(o => { o.userData.goc0 = [o.position.clone(), o.rotation.clone()] }); return goc
}
// Dáng thú cưng. p là nhịp bước, g là giờ chạy đều. di, chay, dung, ngoi, vui, ngu
export function dangThu(n, k, p = 0, g = 0) {
    const { than, dau, mi, duoi, tai, canh, chan, hai, nhay, lung } = n.userData, S = Math.sin
    for (const o of [than, dau, duoi, ...tai, ...canh, ...chan]) { const [a, b] = o.userData.goc0; o.position.copy(a); o.rotation.copy(b); o.scale.set(1, 1, 1) }
    if (mi) mi.scale.y = k === 'ngu' ? 0.12 : g % 4.1 < 0.12 ? 0.15 : 1; const chop = g % 3.7 < 0.13 ? 1 : 0, vay = (nhanh, rong) => { duoi.rotation.y += S(g * nhanh) * rong }, dong = (i, x, z = 0) => { tai[i] && (tai[i].rotation.x += x, tai[i].rotation.z += z) }
    if (k === 'di' || k === 'chay') {
        const c = k === 'chay', b = c ? 0.95 : 0.6, s = S(p)
        if (hai) { chan[0].rotation.x = s * b; chan[1].rotation.x = -s * b; chan[0].position.y += Math.max(0, -Math.cos(p)) * 0.035; chan[1].position.y += Math.max(0, Math.cos(p)) * 0.035; than.rotation.z = s * 0.13; than.rotation.x = c ? 0.16 : 0.04; than.position.y += Math.abs(S(p)) * 0.02; dau.rotation.z = -s * 0.09; canh.forEach((q, i) => { q.rotation.z += (i ? 1 : -1) * (lung ? S(g * 22) * 0.45 : c ? 0.9 + S(g * 24) * 0.35 : 0.22 + s * 0.12 * (i ? 1 : -1)) }) }
        else if (nhay) { const h = Math.max(0, s), d = Math.cos(p); than.position.y += h * 0.13; than.rotation.x = -d * 0.2; dau.rotation.x = d * 0.12; chan.forEach((q, i) => { q.position.y += h * 0.13; q.rotation.x = (i < 2 ? -1 : 1) * (h * 0.95) + (s < 0 ? (i < 2 ? 0.1 : -0.1) : 0) }); dong(0, -h * 0.5 - 0.12); dong(1, -h * 0.5 - 0.12) }
        else if (c) { const h = Math.max(0, s); than.position.y += h * 0.06; than.rotation.x = Math.cos(p) * 0.13; dau.rotation.x = -Math.cos(p) * 0.1; chan.forEach((q, i) => { q.position.y += h * 0.05; q.rotation.x = (i < 2 ? S(p + 0.5) : -S(p + 0.1)) * 0.95 }); dong(0, -0.22 - h * 0.25); dong(1, -0.22 - h * 0.25); duoi.rotation.x += 0.25 }
        else { chan.forEach((q, i) => { const a = i === 0 || i === 3 ? s : -s, l = i === 0 || i === 3 ? Math.cos(p) : -Math.cos(p); q.rotation.x = a * b; q.position.y += Math.max(0, -l) * 0.022 }); than.position.y += Math.abs(Math.cos(p)) * 0.014; than.rotation.z = s * 0.035; dau.rotation.z = -s * 0.05; dau.rotation.x = S(p * 2) * 0.03; dong(0, S(p * 2) * 0.09); dong(1, S(p * 2 + 0.4) * 0.09); vay(9, 0.3) }
    } else if (k === 'ngoi') {
        if (hai) { than.position.y -= 0.055; chan.forEach((q, i) => { q.rotation.x = -1.35; q.rotation.y = (i ? 1 : -1) * 0.25; q.position.z += 0.07; q.position.y = 0.055 }) } else { than.rotation.x = -0.5; than.position.y += 0.012; than.position.z -= 0.02; dau.rotation.x = 0.5; chan.forEach((q, i) => { if (i > 1) { q.position.y -= 0.07; q.position.z += 0.06; q.rotation.x = -1.25; q.rotation.y = (i === 3 ? 1 : -1) * 0.3 } else { q.position.z += 0.015; q.position.y += 0.02; q.scale.y = 1.12 } }) }
        dau.rotation.z = S(g * 0.9) * 0.12; dau.rotation.y = S(g * 0.55) * 0.3; vay(7, 0.35); if (chop) dong(0, 0, 0.3)
    } else if (k === 'vui') {
        const h = Math.abs(S(p)); than.position.y += h * 0.2; chan.forEach((q, i) => { q.position.y += h * 0.2; q.rotation.x = (hai ? (i ? 1 : -1) : i < 2 ? -1 : 1) * h * 0.7 }); than.rotation.x = -h * 0.16; than.rotation.z = S(p) * 0.08; dau.rotation.x = -0.12 * h; dau.rotation.z = S(p) * 0.14; canh.forEach((q, i) => { q.rotation.z += (i ? 1 : -1) * (lung ? S(g * 25) * 0.6 : 1.2 + S(g * 25) * 0.6) }); vay(18, 0.6); dong(0, -h * 0.3); dong(1, -h * 0.3)
    } else if (k === 'ngu') {
        than.position.y -= hai ? 0.07 : 0.085; chan.forEach((q, i) => { q.rotation.x = hai || i > 1 ? -1.35 : -1.45; q.position.y = 0.048; q.position.z += hai ? 0.07 : i > 1 ? 0.04 : 0 }); dau.rotation.x = 0.32; dau.rotation.z = 0.16; dau.position.y -= 0.045; than.scale.set(1 + S(g * 1.6) * 0.012, 1 + S(g * 1.6) * 0.025, 1); duoi.rotation.y += hai ? 0 : 0.9; dong(0, 0.25); dong(1, 0.25)
    } else { than.scale.y = 1 + S(g * 2.4) * 0.015; dau.rotation.y = S(g * 0.8) * 0.22; dau.rotation.z = S(g * 0.5) * 0.07; vay(8, 0.32); if (chop) dong(1, 0, -0.3); canh.forEach((q, i) => { q.rotation.z += (i ? 1 : -1) * (lung ? S(g * 5) * 0.2 : 0) }) }
    return n
}
// Thú đi theo chủ: xa thì chạy, gần thì đứng, chủ đứng lâu thì ngồi rồi ngủ. p nhớ chỗ và dáng, chu là {x, z, g}
export const choThu = (x, z) => ({ x: x + 0.95, z: z + 0.2, g: 0, v: 0, pha: 0, yen: 0, mung: 0 })
export function theoChu(n, p, chu, dt, g, nen = 0) {
    const c = chu.nhay; if (c && c.t > 0.12 && p.theo !== c) { p.theo = c; const ben = chu.ben || 0.95, k = Math.atan2(c.x1 - c.x0, c.z1 - c.z0); p.nhay = { x: p.x, z: p.z, x1: c.x1 - Math.cos(k) * ben * 0.6, z1: c.z1 + Math.sin(k) * ben * 0.6, g: k, t: 0 } } // chủ nhảy qua vật cản thì thú nhảy theo
    if (p.nhay) { const q = p.nhay, T = p.theo.T; q.t += dt; const u = Math.min(1, q.t / T); p.x = q.x + (q.x1 - q.x) * u; p.z = q.z + (q.z1 - q.z) * u; p.g += Math.atan2(Math.sin(q.g - p.g), Math.cos(q.g - p.g)) * Math.min(1, dt * 12); p.yen = 0; p.v = 2; n.position.set(p.x, nen + 4 * p.theo.H * u * (1 - u), p.z); n.rotation.y = p.g; dangThu(n, 'chay', 1.6, g); if (u >= 1) p.nhay = null; return n }
    const ben = chu.ben || 0.95, dx = chu.x - Math.cos(chu.g) * ben - p.x, dz = chu.z + Math.sin(chu.g) * ben - p.z, d = Math.hypot(dx, dz); // chỗ của thú là bên cạnh chủ, không đứng khuất sau lưng
    if (d > 14) { Object.assign(p, choThu(chu.x, chu.z)); return theoChu(n, p, chu, 0, g, nen) }
    const muon = d > (p.v > 0.1 ? 0.2 : 1.05) ? Math.min(9, 0.7 + d * 2.8) : 0; p.v += (muon - p.v) * Math.min(1, dt * 9); if (p.v < 0.12 && !muon) p.v = 0
    if (p.v && d > 0.01) { const b = Math.min(p.v * dt, d); p.x += dx / d * b; p.z += dz / d * b; let e = Math.atan2(dx, dz) - p.g; e = Math.atan2(Math.sin(e), Math.cos(e)); p.g += e * Math.min(1, dt * 9); p.yen = 0; p.pha += dt * (n.userData.nhay ? 6.5 + p.v : 5 + p.v * 2.4) } else p.yen += dt
    if (p.mung > 0) p.mung -= dt; n.position.set(p.x, nen, p.z); n.rotation.y = p.g
    if (p.v > 0.12) dangThu(n, p.v > 3.4 ? 'chay' : 'di', p.pha, g); else if (p.mung > 0) dangThu(n, 'vui', g * 7, g); else dangThu(n, p.yen > 30 ? 'ngu' : p.yen > 3.5 ? 'ngoi' : 'dung', 0, g)
    return n
}
