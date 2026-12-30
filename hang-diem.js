// Hàng điểm chạm để đi: chạm nhiều chỗ thì nhớ theo thứ tự rồi chạy lần lượt. Điểm đang chạy tới nằm ở toi.dich, các điểm chờ nằm trong ds
export const DIEM_MAX = 30
const CHAM_DUP = 450, GAN_NHAU = 0.9, KHOA = ['mang', 'o', 'cay', 'ao']
const giong = (a, b) => KHOA.some(k => a[k] !== undefined || b[k] !== undefined) ? KHOA.every(k => a[k] === b[k]) : Math.hypot(a.x - b.x, a.z - b.z) < GAN_NHAU
/* X: T, toi, tin, h, nut, goc() góc máy quay, canh() cảnh đang đứng, nen() độ cao mặt đất, xeBat() */
export function taoHangDiem(X) {
    const { T, toi } = X, ds = [], dau = [], hinh = []; let cuoi = null, dauCu = ''
    const tat = () => toi.dich ? [toi.dich, ...ds] : [...ds]
    const n = X.nut('Dừng', 'go', () => xoa()); n.id = 'dung-di'; n.hidden = true; document.getElementById('hud').append(n)
    function xoa() { X.khiXoa?.(); ds.length = 0; toi.dich = cuoi = null; toi.ket = 0 }
    const tiep = () => { toi.dich = ds.shift() || null; toi.ket = 0; return toi.dich }
    /* Thêm một điểm. Chạm đúp chỉ tính một lần, chạm lại điểm đang chờ thì bỏ điểm đó, chạm lại điểm đang chạy tới thì vẫn chạy. Trả về true nếu có thêm */
    function them(d) {
        const luc = performance.now(), co = tat().find(q => giong(q, d)); if (cuoi && giong(cuoi.d, d) && luc - cuoi.luc < CHAM_DUP && (co || cuoi.bo)) { cuoi.luc = luc; return false }
        cuoi = { d, luc }; if (co) { const i = ds.indexOf(co); if (i >= 0) { ds.splice(i, 1); for (const q of ds.slice(i)) q.so--; cuoi.bo = true } return false }
        const a = tat(); if (a.length >= DIEM_MAX && !d.hat) { X.tin(`Nhớ được ${DIEM_MAX} điểm thôi, đợi chạy bớt nhé`); return false }
        d.so = (a.at(-1)?.so || 0) + 1; d.goc = X.goc(); d.tot = Infinity; d.cho = 0; if (toi.dich || ds.length) ds.push(d); else { toi.dich = d; toi.ket = 0 } return true
    }
    /* Còn điểm sau thì chạy lướt qua điểm này, không cần dừng đúng tâm */
    const gan = d => ds.length && KHOA.every(k => d[k] === undefined) ? Math.max(d.gan, X.xeBat() ? 1.6 : 0.55) : d.gan
    /* Đi mãi mà không tới gần thêm thì bỏ điểm này */
    function canh(dt) { const d = toi.dich; if (!d) return; const k = Math.hypot(d.x - toi.x, d.z - toi.z); if (!(k > (d.tot ?? Infinity) - 0.3)) { d.tot = k; d.cho = 0 } else if ((d.cho = (d.cho || 0) + dt) > 4) toi.dich = null }
    /* Đụng vật không nhảy qua được thì lách sang bên nào thoáng hơn, thử tối đa 4 lần rồi mới chịu bỏ */
    function lach() {
        const d = toi.dich; if (!d || X.xeBat() || (d.lanLach = (d.lanLach || 0) + 1) > 4) return false; const g = Math.atan2(d.x - toi.x, d.z - toi.z), kho = b => { const p = { x: toi.x + Math.sin(g + b * 1.35) * 0.9, z: toi.z + Math.cos(g + b * 1.35) * 0.9 }, a = p.x, c = p.z; X.chan(p); return Math.hypot(p.x - a, p.z - c) }
        if (!d.ben || d.lanLach === 3) d.ben = d.ben ? -d.ben : kho(1) <= kho(-1) ? 1 : -1; d.lach = 0.3 + d.lanLach * 0.12; toi.ket = 0; return true
    }
    const lech = dt => { const d = toi.dich; return d?.lach > 0 ? (d.lach -= dt, d.ben * 1.35) : 0 }
    /* Dấu trên mặt đất: vòng tròn nhỏ có số, nằm phẳng nên cây luôn ở phía trên */
    function hinhSo(i) {
        if (hinh[i]) return hinh[i]; const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.beginPath(); g.arc(48, 48, 40, 0, 7); g.fillStyle = 'rgba(107,58,76,.5)'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#fff3ea'; g.stroke()
        g.fillStyle = '#fff'; g.font = `700 ${i > 9 ? 44 : 52}px 'Be Vietnam Pro',sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i, 48, 52); const m = new T.CanvasTexture(c); m.colorSpace = T.SRGBColorSpace; m.anisotropy = 4
        return hinh[i] = new T.MeshBasicMaterial({ map: m, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, fog: false })
    }
    let mat = null; function ve() {
        const a = tat().filter(d => d.so).slice(0, DIEM_MAX), g = X.goc(), cn = X.canh(), k = a.map(d => d.so + ':' + d.x.toFixed(1) + ',' + d.z.toFixed(1)).join('|') + (cn?.id ?? ''); n.hidden = a.length < 2
        if (k !== dauCu) {
            dauCu = k; a.forEach((d, i) => { if (!dau[i]) { mat ??= new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); dau[i] = new T.Mesh(mat, hinhSo(1)); dau[i].renderOrder = 2 } const m = dau[i], lui = d.cay !== undefined ? 1.7 : d.mang !== undefined ? 0.7 : 0; m.material = hinhSo(Math.min(99, d.so)); if (m.parent !== cn) cn.add(m); m.visible = true; m.position.set(d.x + Math.sin(d.goc) * lui, X.nen() + 0.2, d.z + Math.cos(d.goc) * lui); m.scale.setScalar(X.nen() ? 0.55 : 0.85) })
            for (let i = a.length; i < dau.length; i++) dau[i].visible = false
        } for (let i = 0; i < a.length; i++) dau[i].rotation.y = g
    }
    return { hinhSo, them, xoa, tiep, gan, canh, lach, lech, ve, ds, get dai() { return ds.length }, get chay() { return !!toi.dich || ds.length > 0 }, get dau() { return dau.filter(m => m.visible) } }
}
