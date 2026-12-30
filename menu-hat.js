// Menu hạt giống: chạm ô đất trống thì mở, chạm thêm ô khác để chọn nhiều, chọn hạt xong thì nhân vật (hay máy cày) chạy tới gieo lần lượt.
// Việc gieo nằm trong hàng điểm (hang-diem.js), mỗi điểm có thêm hat: loại hạt. Xu chỉ trừ lúc gieo thật từng ô, ở lamO của game3d.js
import { CAY, phutChu, so } from './luat.js'
const CHAM_DUP = 450, CHO_MO = 0.35
/* X: T, t, toi, h, nut, tin, anh, hinh, tenMon, HANG, cam, canh(), oTrong(i), tamO, doiHat(k), xeBat(), ban(), vuong(), vien(), KC, dem() */
export function taoMenuHat(X) {
    const { T, t, toi, h, nut, tin, HANG } = X
    let mo = false, ds = [], tay = false, tuMo = false, dem = 0, cho = 0, cuoi = [-1, 0], veLan = '', veDau = '', day = 0, dayToi = 0, hienCu = false; const choAnh = []
    const ten = h('b'), nHet = nut('', 'mh-het', () => gieoHet()), nDong = nut('Đóng', 'mh-dong', () => dong()), hang = h('div', 'mh-hang'), o = h('div', '', h('div', 'mh-dau', ten, nHet, nDong), hang)
    o.id = 'menu-hat'; o.hidden = true; o.setAttribute('role', 'group'); o.setAttribute('aria-label', 'Chọn hạt giống'); document.getElementById('hud').append(o)
    hang.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) hang.scrollLeft += e.deltaY }, { passive: true })
    const trong = () => t.dat.map((d, i) => d && X.oTrong(i) ? i : -1).filter(i => i >= 0), dangCho = () => [toi.dich, ...HANG.ds].filter(d => d?.hat), xaO = (i, x, z) => { const [a, b] = X.tamO(i); return Math.hypot(a - x, b - z) }
    const ganNhat = (l, x = toi.x, z = toi.z) => l.reduce((a, i) => a < 0 || xaO(i, x, z) < xaO(a, x, z) ? i : a, -1), hien = () => mo && !X.ban()
    /* Chạm một ô trống. Trả về false nếu ô đó đã nằm trong hàng đang chạy gieo, để hàng điểm lo như cũ */
    function cham(i) {
        if (dangCho().some(d => d.o === i)) return false; const luc = performance.now(), dup = cuoi[0] === i && luc - cuoi[1] < CHAM_DUP; cuoi = [i, luc]; if (dup && mo) return true
        if (!mo) { mo = true; tay = true; ds = [i]; dayToi = 0 } else if (!tay) { tay = true; ds = [i] } else if (ds.includes(i)) { ds = ds.filter(q => q !== i); if (!ds.length) { dong(); return true } } else ds.push(i)
        X.keu(620); return true
    }
    function dong() { mo = tay = tuMo = false; ds = []; dayToi = 0 }
    /* Dừng hẳn: kéo cần gạt, bấm Dừng, ra phố, đặt đồ */
    function dung() { dong(); toi.gieoTiep = null }
    function gieo(l, k) { mo = tay = false; ds = []; dayToi = 0; dem = 0; tuMo = true; cho = CHO_MO; for (const i of l) if (X.oTrong(i)) { const [x, z] = X.tamO(i); HANG.them({ x, z, o: i, gan: X.xeBat() ? 1.7 : 1.05, hat: k }) } }
    function chon(k) {
        const d = CAY[k]; if (!mo) return; if (d.cap > t.cap) return tin(`${X.tenMon(k)} mở ở cấp ${d.cap}`); if (t.xu < d.gia) return tin(`Hạt ${X.tenMon(k).toLowerCase()} giá ${d.gia} xu, bạn chưa đủ`)
        X.doiHat(k); X.keu(660); gieo(ds, k)
    }
    /* Hạt đang chọn cho mọi ô trống: đi từ ô đã chạm rồi tới ô gần nhất kế tiếp. Không đủ xu thì chỉ nhận số ô đủ tiền */
    function tinhHet() { const g = CAY[t.hat].gia, n = trong().filter(i => !dangCho().some(d => d.o === i)).length, du = g ? Math.min(n, Math.floor(t.xu / g)) : n; return { n, du, tien: du * g } }
    function gieoHet() {
        if (!mo) return; const { n, du } = tinhHet(), k = t.hat; if (!n) return dong(); if (!du) return tin(`Hạt ${X.tenMon(k).toLowerCase()} giá ${CAY[k].gia} xu, bạn chưa đủ`)
        const con = new Set(trong().filter(i => !dangCho().some(d => d.o === i))), l = []; let { x, z } = toi; const lay = i => { con.delete(i); l.push(i);[x, z] = X.tamO(i) }; if (tay) for (const i of ds) if (con.has(i)) lay(i); while (con.size) lay(ganNhat([...con], x, z)); X.keu(660); gieo(l.slice(0, du), k)
    }
    function hetXu() { const n = dem; HANG.xoa(); tin(n ? `Hết xu rồi, gieo được ${n} ô thôi. Bán nông sản rồi gieo tiếp nhé` : 'Bạn chưa đủ xu mua hạt này') }
    /* Vẽ thẻ hạt: hạt vừa dùng đứng đầu, rồi theo cấp mở. Ảnh hạt chưa mở vẽ dần mỗi khung một cái cho khỏi khựng */
    function veThe() {
        const ks = Object.keys(CAY).sort((a, b) => (b === t.hat) - (a === t.hat) || CAY[a].cap - CAY[b].cap), ma = t.cap + '|' + ks.map(k => +(t.xu < CAY[k].gia)).join('') + t.hat; if (ma === veLan) return; const doi = !veLan.endsWith(t.hat), cu = hang.scrollLeft; veLan = ma; choAnh.length = 0
        hang.replaceChildren(...ks.map(k => { const d = CAY[k], khoa = d.cap > t.cap, thieu = !khoa && t.xu < d.gia, hinh = h('span', 'mh-anh'), b = h('button', (khoa ? 'khoa' : thieu ? 'thieu' : '') + (k === t.hat ? ' chon' : ''), hinh, h('b', '', X.tenMon(k)), h('small', '', khoa ? `🔒 Cấp ${d.cap}` : d.gia ? so(d.gia) + ' xu' : 'Miễn phí'), h('small', '', phutChu(d.phut))); b.type = 'button'; b.dataset.k = k; b.onclick = () => chon(k); const ve = () => hinh.append(X.anh(X.hinh(k))); khoa ? choAnh.push(ve) : ve(); return b })); hang.scrollLeft = doi ? 0 : cu
    }
    function veChu() {
        const { n, du, tien } = tinhHet(), a = tay ? ds.length > 1 ? `Đã chọn ${ds.length} ô` : 'Chọn hạt' : 'Gieo tiếp', b = du < n ? `Đủ xu gieo ${du}/${n} ô: ${so(tien)} xu` : `Gieo hết ${n} ô trống: ${tien ? so(tien) + ' xu' : 'miễn phí'}`; if (a + b === veDau) return; veDau = a + b; ten.textContent = a; nHet.replaceChildren(...b.split(/(?<=:) /).map((c, i) => h('span', '', i ? c : c + ' '))); nHet.setAttribute('aria-label', `${b}, hạt ${X.tenMon(t.hat).toLowerCase()}`)
    }
    /* Dấu trên các ô đã chọn: viền sáng và số thứ tự */
    const dau = []; let hinhV = null, mauV = null, matS = null
    function veDauO(co) {
        const l = co ? ds : []; l.forEach((i, n) => { if (!dau[n]) { hinhV ??= X.vien(); mauV ??= new T.MeshBasicMaterial({ color: '#fff36b', transparent: true, depthWrite: false, toneMapped: false }); matS ??= new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); const g = new T.Group(), v = new T.Mesh(hinhV, mauV), s = new T.Mesh(matS, HANG.hinhSo(1)); v.rotation.x = -Math.PI / 2; v.renderOrder = 3; s.renderOrder = 4; s.position.y = 0.05; g.add(v, s); g.userData.s = s; dau[n] = g } const g = dau[n], [x, z] = X.tamO(i); if (g.parent !== X.canh()) X.canh().add(g); g.visible = true; g.position.set(x, 0.18, z); g.userData.s.material = HANG.hinhSo(Math.min(99, n + 1)); g.userData.s.rotation.y = X.goc() })
        for (let n = l.length; n < dau.length; n++) dau[n].visible = false
    }
    /* Ô vừa chọn nằm dưới menu thì đẩy khung nhìn lên vừa đủ thấy, đóng menu thì về chỗ cũ */
    const vv = new T.Vector3(); function dayKhung(dt, co) {
        if (X.lech()) { day = dayToi = 0; dayKhung.co = false; return } const W = innerWidth, H = innerHeight; if (co && ds.length) { const m = X.KC / 2, mep = o.getBoundingClientRect().top - 12; X.cam.updateMatrixWorld(); let y, tr, het = -1e9; for (const i of ds) { const [x, z] = X.tamO(i); y = -1e9; tr = 1e9; for (const [a, b] of [[-m, -m], [m, -m], [-m, m], [m, m]]) { vv.set(x + a, 0, z + b).project(X.cam); if (vv.z < 1) { const q = (1 - vv.y) * H / 2 + day; y = Math.max(y, q); tr = Math.min(tr, q) } } het = Math.max(het, y) } const can = Math.max(y - mep, Math.min(het - mep, tr - 90)); if (can > dayToi) dayToi = Math.min(can, H * 0.45); else if (tr - dayToi < 90) dayToi = Math.max(0, can, Math.min(dayToi, tr - 90)) } else if (!co) dayToi = 0
        day += (dayToi - day) * Math.min(1, dt * 9); if (Math.abs(dayToi - day) < 0.5) day = dayToi; if (day) X.cam.setViewOffset(W, H, 0, day, W, H); else if (dayKhung.co) X.cam.clearViewOffset(); dayKhung.co = !!day
    }
    function nhip(dt) {
        for (const d of dangCho()) if (d.o !== undefined && !X.oTrong(d.o)) { if (toi.dich === d) toi.dich = null; else HANG.ds.splice(HANG.ds.indexOf(d), 1) } // ô đã có người gieo trước thì bỏ qua
        if (mo) { const con = ds.filter(X.oTrong); if (con.length < ds.length) { ds = con; if (!con.length) { mo = tay = false } } }
        if (tuMo && !mo) { if (dangCho().length || toi.dich || HANG.dai || toi.lam > 0 || toi.gieoTiep || toi.noi || X.ban() || X.vuong()) cho = CHO_MO; else if ((cho -= dt) <= 0) { const i = ganNhat(trong()); if (i < 0) tuMo = false; else { mo = true; tay = false; ds = [i]; dayToi = 0 } } }
        const co = hien(); if (co !== hienCu) { hienCu = co; o.hidden = !co; document.body.classList.toggle('dang-hat', co); if (co) veLan = veLan && veLan + ' ' } if (co) { veThe(); veChu(); choAnh.shift()?.() } veDauO(co); dayKhung(dt, co)
    }
    return { cham, chon, gieoHet, dong, dung, hetXu, nhip, ghi() { dem++ }, get mo() { return mo }, get hien() { return hienCu && hien() }, get tay() { return mo && tay }, get ds() { return [...ds] }, get tuMo() { return tuMo }, get day() { return day }, get dau() { return dau.filter(g => g.visible) }, o }
}
