(() => {
const $ = id => document.getElementById(id), { O, NHA, THE, DS_THU } = LUAT
const MAU_NG = ['#e5483d', '#2f7fd6', '#8b4fd0', '#e07b12'], MAU_NHOM = ['#a9713f', '#e2559a', '#e3b71c', '#ef7f2d', '#7fb83a', '#2f9d76', '#4aa3df', '#5b5fc7']
const NOI = ['Trả tiền đây!', 'Hên quá!', 'Hu hu', 'Ha ha', 'Giàu to rồi!', 'Nhanh lên nào', 'Tha cho tôi', 'Chơi hay đấy'], HAN = 40
const trongTrai = window.parent !== window, luu = (k, v) => { try { v === undefined ? 0 : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return localStorage.getItem(k) } catch { return null } }
const ngu = ms => document.visibilityState === 'hidden' ? Promise.resolve() : new Promise(r => setTimeout(r, ms))
const so = n => Math.round(n).toLocaleString('vi-VN'), url = new URLSearchParams(location.search)
// Mỗi tab một người khi thử (?ai=), bình thường nhớ theo máy
const toi = url.get('ai') || luu('tp-id') || luu('tp-id', Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6)) || 'khach' + Math.random().toString(36).slice(2, 10)

function h(the, thuoc = {}, ...con) {
    const e = document.createElement(the)
    for (const [k, v] of Object.entries(thuoc)) k === 'bam' ? e.onclick = v : k === 'lop' ? e.className = v : k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v)
    e.append(...con.filter(c => c !== null && c !== undefined && c !== false)); return e
}
const nut = (chu, bam, lop = '', tat = false) => h('button', { type: 'button', lop, bam, disabled: tat }, chu)
function mat(loai, kieu = 'vui') { const c = h('canvas'), x = c.getContext('2d'), k = loai === 'tho' ? 0.68 : 0.86; c.width = c.height = 100; x.translate(50, loai === 'tho' ? 66 : 57); x.scale(k, k); dauThu(x, loai, kieu, 0, 1); return c }

/* Âm thanh */
let am, loa, coTieng = luu('tp-tieng') !== 'tat'
function moTieng() { const A = window.AudioContext || window.webkitAudioContext; if (am || !A) return; am = new A(); loa = am.createGain(); loa.gain.value = coTieng ? 0.5 : 0; loa.connect(am.destination) }
document.addEventListener('pointerdown', () => { moTieng(); if (am && am.state === 'suspended') am.resume() })
function not(f, dai = 0.15, tre = 0, dang = 'triangle', to = 0.25) { if (!am || document.visibilityState === 'hidden') return; const o = am.createOscillator(), g = am.createGain(), t = am.currentTime + tre; o.type = dang; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dai); o.connect(g).connect(loa); o.start(t); o.stop(t + dai + 0.05) }
const giai = (ds, b = 0.08) => ds.forEach((f, i) => not(f, 0.22, i * b))

/* Khoá cử chỉ của trình duyệt điện thoại */
for (const s of ['contextmenu', 'dblclick', 'dragstart', 'gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(s, e => e.preventDefault(), { passive: false })
document.addEventListener('touchmove', (e) => { if (!e.cancelable) return; const m = e.target.closest && e.target.closest('#cua, .cuon'); if (e.touches.length > 1 || !m || m.scrollHeight <= m.clientHeight + 1) e.preventDefault() }, { passive: false })
let chamTruoc = 0
document.addEventListener('touchend', (e) => { const nay = Date.now(); if (e.cancelable && nay - chamTruoc < 350 && !e.target.closest('button, input, canvas')) e.preventDefault(); chamTruoc = nay }, { passive: false })
if (!trongTrai) { const giu = () => { try { history.pushState({ tp: 1 }, '') } catch {} }; addEventListener('popstate', giu); document.addEventListener('pointerup', giu, { once: true }) }

/* Vào phòng */
let phong = null, s = null, ban = null, ten = luu('tp-ten') || '', thu = DS_THU.includes(luu('tp-thu')) ? luu('tp-thu') : 'heo'
const khi = { doi(m) { nhanTrangThai(m) }, mang(tot) { $('mat-mang').hidden = tot }, noi: hienNoi }
function roiPhong() { if (phong) phong.dong(); phong = s = ban = null; hang = []; dangDien = false; clearInterval(nhip); luu('tp-phong', null); $('van').hidden = true; $('phu').hidden = true; $('mat-mang').hidden = true; $('cua').hidden = false }
async function vaoPhong(ma, bao) {
    phong = MANG_TP.phongMang(ma, khi)
    const p = phong; if (!await p.gui({ k: 'vao', p: toi, ten: ten || 'Bạn', thu })) {
        const g = s && s.ng.find(q => q.id === toi)
        if (g) { luu('tp-phong', ma); return } // vẫn đang ngồi trong ván này
        const vi = !s ? 'Không thấy phòng này. Kiểm tra lại mã nhé.' : s.gd === 'cho' ? 'Phòng đã đủ 4 người.' : 'Phòng đang chơi dở, đợi ván sau nhé.'
        roiPhong(); return manVao(vi)
    }
    luu('tp-phong', ma)
}
function luuTen() { const o = $('o-ten'); if (o) ten = o.value.trim().slice(0, 14); luu('tp-ten', ten); luu('tp-thu', thu) }
function manVao(loi) {
    const maLink = (url.get('p') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5), cu = luu('tp-phong'), veTrai = trongTrai && nut('Về nông trại', () => parent.postMessage('ve-trai', '*'), 'nhat')
    const goi = async (b, f) => { luuTen(); b.disabled = true; try { await f() } catch { roiPhong(); manVao('Chưa nối được mạng. Thử lại sau ít giây nhé.') } }
    const oMa = h('input', { maxLength: 5, placeholder: 'Mã phòng', autocomplete: 'off', 'aria-label': 'Mã phòng', autocapitalize: 'characters' })
    const vaoMa = async (e, ma) => goi(e.currentTarget, () => vaoPhong(ma))
    const chung = !MANG_TP.co ? [] : maLink && !loi
        ? [nut(`Vào phòng ${maLink}`, e => vaoMa(e, maLink), 'chinh')]
        : [cu && cu !== maLink && !loi && nut(`Quay lại phòng ${cu}`, e => vaoMa(e, cu)), nut('Tạo phòng rủ bạn chơi', e => goi(e.currentTarget, async () => vaoPhong(await MANG_TP.taoPhong())), 'chinh'),
            h('div', { lop: 'ngang' }, oMa, nut('Vào phòng', (e) => { const m = oMa.value.trim().toUpperCase(); if (m.length === 5) vaoMa(e, m); else oMa.focus() }))]
    $('cua').replaceChildren(h('div', { lop: 'to' },
        h('h1', {}, 'Cờ Tỷ Phú Nông Trại'), h('p', {}, 'Mua ruộng, xây nhà, thu tiền thuê. Ai giàu nhất trại thì thắng.'), loi && h('p', { lop: 'loi' }, loi),
        h('label', {}, 'Tên của bạn', h('input', { id: 'o-ten', value: ten, maxLength: 14, placeholder: 'Bạn', autocomplete: 'off' })),
        h('div', { lop: 'chon-thu' }, ...DS_THU.map(t => h('button', { type: 'button', 'aria-label': THU[t].ten, 'aria-pressed': t === thu, bam(e) { thu = t; for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', b === e.currentTarget) } }, mat(t)))),
        ...chung, nut('Chơi với máy', async () => { luuTen(); phong = MANG_TP.phongMay(khi); await phong.gui({ k: 'vao', p: toi, ten: ten || 'Bạn', thu }); for (let i = 0; i < 3; i++) await phong.gui({ k: 'may' }) }, MANG_TP.co ? '' : 'chinh'), veTrai))
}
const chepLink = async (b, ma) => {
    const l = `${location.origin}${location.pathname}?p=${ma}`
    try { if (navigator.share) { await navigator.share({ title: 'Cờ Tỷ Phú Nông Trại', text: `Vào chơi cờ tỷ phú với mình, mã phòng ${ma}`, url: l }); return } } catch (e) { if (e.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(l); b.textContent = 'Đã chép link, gửi cho bạn bè nhé' } catch { const o = h('input', { value: l, readOnly: true, 'aria-label': 'Link mời' }); b.replaceWith(o); o.select() }
}
function manCho() {
    const day = s.ng.length >= LUAT.TOI_DA, lua = (ten, ds, k) => h('div', {}, h('small', {}, ten), h('div', { lop: 'lua' }, ...ds.map(([v, chu]) => h('button', { type: 'button', 'aria-pressed': s.opt[k] === v, bam: () => phong.gui({ k: 'opt', [k]: v }) }, chu))))
    $('cua').replaceChildren(h('div', { lop: 'to' },
        phong.ma ? h('div', {}, h('small', {}, 'Mã phòng'), h('b', { lop: 'ma' }, phong.ma)) : h('h1', {}, 'Chơi với máy'),
        phong.ma && nut('Gửi link mời bạn bè', e => chepLink(e.currentTarget, phong.ma)),
        h('div', { lop: 'ghe' }, ...s.ng.map(p => h('div', {}, mat(p.thu), h('span', {}, p.ten, h('small', {}, p.id === toi ? 'Bạn' : p.bot ? 'Máy' : 'Đã vào')), p.bot && nut('Bỏ', () => phong.gui({ k: 'boMay', id: p.id })))),
            ...Array.from({ length: LUAT.TOI_DA - s.ng.length }, () => h('div', { lop: 'trong' }, 'Ghế trống'))),
        !day && nut('Thêm máy', () => phong.gui({ k: 'may' })),
        lua('Số vòng chơi', [[12, '12'], [20, '20'], [30, '30'], [0, 'Tới cùng']], 'vong'), lua('Tiền khởi đầu', [[1500, '1.500'], [2000, '2.000'], [3000, '3.000']], 'xu'),
        nut(s.ng.length < 2 ? 'Cần ít nhất 2 người' : 'Bắt đầu', () => phong.gui({ k: 'batDau' }), 'chinh', s.ng.length < 2),
        nut('Rời phòng', async (e) => { e.currentTarget.disabled = true; await phong.gui({ k: 'ra', p: toi }); roiPhong(); url.delete('p'); manVao() }, 'nhat')))
}

/* Nhận trạng thái mới: diễn lại các sự kiện chưa xem rồi mới mở bảng chọn */
let hang = [], dangDien = false, mucGiua = null
function nhanTrangThai(m) {
    const cu = s; s = m
    if (m.gd === 'cho') { ban = null; hang = []; $('van').hidden = $('phu').hidden = true; $('cua').hidden = false; const o = document.activeElement; if (!o || o.tagName !== 'INPUT' || o.id !== 'o-ten') manCho(); return }
    if (!ban) {
        ban = JSON.parse(JSON.stringify(m)); $('cua').hidden = true; $('van').hidden = false; $('phu').hidden = true; mucGiua = null; $('tin').textContent = ''; $('bang').replaceChildren(); coLai()
        if (cu && cu.gd === 'cho' && m.seq <= 3) { ban.seq = 0; for (const p of ban.ng) p.o = 0 }
        clearInterval(nhip); nhip = setInterval(dem, 300)
    }
    const moi = m.sk.filter(e => e.i > ban.seq && !hang.some(x => x.i === e.i))
    if (moi.length && moi[0].i > (hang.length ? hang[hang.length - 1].i : ban.seq) + 1) { hang = []; ban = JSON.parse(JSON.stringify(m)) } else hang.push(...moi)
    if (!dangDien) dien()
}
const nguoi = id => ban.ng.find(p => p.id === id), goiTen = id => id === toi ? 'Bạn' : (nguoi(id) || {}).ten || ''
const tin = (c) => { $('tin').textContent = c }
let bay = [], xuc = { x: 3, y: 4, lac: 0 }, nhip = 0, lucDoi = Date.now()
const troi = (o, chu, mau) => { const c = tam(o); bay.push({ chu, mau, x: c.x, y: c.y, s: 1 }) }
async function dien() {
    dangDien = true; const van = phong
    while (hang.length && phong === van) { const e = hang.shift(); ban.seq = Math.max(ban.seq, e.i); await mot(e) }
    if (phong !== van) return
    dangDien = false; if (!s || !ban) return
    const vt = {}; for (const p of ban.ng) vt[p.id] = p.v; ban = JSON.parse(JSON.stringify(s)); for (const p of ban.ng) p.v = vt[p.id]
    lucDoi = Date.now(); veNguoi(); veLop(); bang(); if (s.gd === 'het') ketQua()
}
async function mot(e) {
    const p = e.p && nguoi(e.p), nhanh = hang.length > 25 ? 0.3 : 1, cho = ms => ngu(ms * nhanh)
    if (e.t === 'luot') { ban.luot = ban.ng.indexOf(p); mucGiua = null; $('bang').replaceChildren(); veNguoi(); tin(e.p === toi ? 'Tới lượt bạn' : `Lượt của ${p.ten}`); if (e.p === toi) giai([660, 880]); return cho(250) }
    if (e.t === 'dau') { giai([523, 659, 784, 1047]); tin('Bắt đầu!'); return cho(700) }
    if (e.t === 'do') { $('bang').replaceChildren(); xuc.lac = 1; for (let i = 0; i < 6; i++) { not(180 + Math.random() * 120, 0.05, 0, 'square', 0.08); await cho(90) } xuc = { x: e.x, y: e.y, lac: 0 }; not(330, 0.15); tin(`${goiTen(e.p)} đổ được ${e.x + e.y}${e.x === e.y ? ', đổ đôi!' : ''}`); return cho(450) }
    if (e.t === 'di') { const b = Math.sign(e.k); for (let i = 0; i < Math.abs(e.k); i++) { const tu = p.o; p.o = (p.o + b + 32) % 32; p.v = { tu, t0: performance.now(), dai: 150 * nhanh }; not(420 + i * 25, 0.07, 0, 'triangle', 0.16); await cho(165) } return cho(200) }
    if (e.t === 'bay') { const tu = p.o; p.o = e.o; p.v = { tu, t0: performance.now(), dai: 700 * nhanh, cao: 1 }; giai([400, 500, 620, 760], 0.09); tin(`${goiTen(e.p)} tới ${O[e.o].ten}`); return cho(850) }
    if (e.t === 'tien') { p.xu += e.n; veNguoi(); troi(p.o, (e.n > 0 ? '+' : '') + so(e.n), e.n > 0 ? '#2e7d1f' : '#c4281c'); if (e.ly === 'luong') tin(`${goiTen(e.p)} qua Cổng trại, nhận ${so(e.n)} xu`); giai(e.n > 0 ? [880, 1175] : [330, 260]); return cho(450) }
    if (e.t === 'tra') { const d = nguoi(e.d); p.xu -= e.n; d.xu += e.n; veNguoi(); tin(e.mua ? `${goiTen(e.p)} mua lại đất của ${goiTen(e.d)}` : `${goiTen(e.p)} trả ${goiTen(e.d)} ${so(e.n)} xu`); troi(p.o, '-' + so(e.n), '#c4281c'); giai(e.d === toi ? [880, 1175, 1568] : [330, 260]); return cho(1100) }
    if (e.t === 'dat') { if (e.c) { ban.dat[e.o] = { c: e.c, l: e.l }; nay = { o: e.o, t0: performance.now() }; if (e.bao) tin(`Bão làm hỏng nhà ở ${O[e.o].ten}`); else tin(`${goiTen(e.c)}: ${O[e.o].ten}${e.l ? ', ' + NHA[e.l].toLowerCase() : ''}`); giai([523, 784]) } else delete ban.dat[e.o]; veLop(); return cho(600) }
    if (e.t === 'the') { tin(`${goiTen(e.p)} rút thẻ`); $('bang').replaceChildren(h('div', {}, h('h2', {}, 'Thẻ may rủi'), h('p', {}, THE[e.c].chu))); giai([700, 600, 800]); await cho(2100); $('bang').replaceChildren(); return }
    if (e.t === 'tu') { const tu = p.o; p.o = 6; p.tu = 3; p.v = { tu, t0: performance.now(), dai: 600, cao: 1 }; tin(`${goiTen(e.p)} bị nhốt vào chuồng!`); giai([400, 330, 260, 200], 0.12); return cho(1100) }
    if (e.t === 'raTu') { p.tu = 0; tin(`${goiTen(e.p)} được thả ra`); return cho(600) }
    if (e.t === 'le') { ban.le = { o: e.o, x: e.x }; veLop(); tin(`Lễ hội ở ${O[e.o].ten}: tiền thuê x${e.x}`); giai([659, 784, 988, 1319]); return cho(1000) }
    if (e.t === 'xe') { tin(`${goiTen(e.p)} có vé xe, lượt sau đi đâu cũng được`); return cho(1000) }
    if (e.t === 'thieu') { tin(`${goiTen(e.p)} không đủ xu mua`); return cho(600) }
    if (e.t === 'chet') { p.chet = 1; p.xu = 0; for (const o in ban.dat) if (ban.dat[o].c === e.p) delete ban.dat[o]; veLop(); veNguoi(); tin(`${goiTen(e.p)} phá sản!`); giai([392, 330, 262, 196], 0.16); return cho(1500) }
    if (e.t === 'ket') { tin(e.p === toi ? 'Bạn thắng!' : `${goiTen(e.p)} thắng!`); giai([523, 659, 784, 1047, 1319], 0.12); return cho(1500) }
}

/* Đồng hồ: máy và người vắng thì đánh hộ, ai trong phòng cũng có thể làm thay, bản tới trước được nhận */
let daGui = -1
function dem() {
    if (!s || !ban || s.gd !== 'choi' || dangDien || document.visibilityState === 'hidden') return
    const p = s.ng[s.luot], qua = (Date.now() - lucDoi) / 1000, cho = s.ng.filter(q => !q.bot && !q.treo && !q.chet), thuTu = Math.max(0, cho.findIndex(q => q.id === toi)), nhuong = thuTu * 1.6
    const may = p.bot || p.treo, han = may ? 0.7 + nhuong : phong.ma ? HAN + (p.id === toi ? 0 : 2 + nhuong) : Infinity
    const con = !may && phong.ma ? Math.max(0, Math.ceil(HAN - qua)) : 99, e = document.querySelector('.ng.luot em.gio'); if (e) { e.hidden = con > 15; e.textContent = `${con} giây` }
    if (qua > han && daGui !== s.v) { daGui = s.v; const v = s.v; phong.gui({ k: 'auto', v, treo: !may }).then(ok => { if (!ok && s && s.v === v) setTimeout(() => { if (daGui === v) daGui = -1 }, 1500) }) }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible' || !s || s.gd !== 'choi') return; lucDoi = Date.now(); const p = s.ng.find(q => q.id === toi); if (p && p.treo && !p.roi) phong.gui({ k: 've', p: toi }) })

function veNguoi() {
    if ($('ds-nguoi').children.length !== ban.ng.length || [...$('ds-nguoi').children].some((e, i) => e.dataset.id !== ban.ng[i].id)) $('ds-nguoi').replaceChildren(...ban.ng.map(p => { const e = h('div', { lop: 'ng' }, mat(p.thu), h('div', {}, h('b', {}, p.id === toi ? 'Bạn' : p.ten), h('span', {})), h('em', { lop: 'gio', hidden: true }), h('em', { lop: 'tt', hidden: true })); e.dataset.id = p.id; e.style.setProperty('--m', MAU_NG[p.mau]); return e }))
    ban.ng.forEach((p, i) => { const e = $('ds-nguoi').children[i]; e.className = `ng${i === ban.luot && !p.chet ? ' luot' : ''}${p.chet ? ' chet' : ''}`; e.querySelector('span').textContent = so(p.xu); e.querySelector('.gio').hidden = true; const t = e.querySelector('.tt'), c = p.chet ? 'Phá sản' : p.roi ? 'Đã rời' : p.treo ? 'Đánh hộ' : p.tu ? 'Bị nhốt' : p.bay ? 'Có vé xe' : ''; t.textContent = c; t.hidden = !c })
}
function hienNoi(id, k) { if (!ban || !NOI[k]) return; const e = [...$('ds-nguoi').children].find(x => x.dataset.id === id); if (!e) return; const cu = e.querySelector('q'); if (cu) cu.remove(); const q = h('q', {}, NOI[k]); e.append(q); not(900, 0.1); setTimeout(() => q.remove(), 2800) }

/* Bảng chọn ở giữa bàn */
let chonO = null, choO = null
async function lam(a) { const v = s.v; $('bang').querySelectorAll('button').forEach((b) => { b.disabled = true }); if (!await phong.gui({ ...a, p: toi }) && s && s.v === v) bang() }
function bang() {
    chonO = null; choO = null; const p = s.ng[s.luot]; if (mucGiua === 'noi') return
    if (s.gd !== 'choi') return $('bang').replaceChildren()
    const minh = s.ng.find(q => q.id === toi)
    if (p.id !== toi) { $('bang').replaceChildren(...(minh && minh.treo && !minh.chet ? [h('div', {}, h('p', {}, 'Máy đang đánh hộ bạn.'), nut('Tôi quay lại rồi', () => phong.gui({ k: 've', p: toi }), 'chinh'))] : [])); if (!hang.length) tin(`Đợi ${p.ten}...`); return }
    const o = p.o, x = O[o], d = s.dat[o], ds = [], them = (...e) => ds.push(...e)
    if (s.pha === 'do') {
        if (p.tu) { tin('Bạn đang bị nhốt'); them(h('p', {}, `Đổ đôi thì được ra. Còn ${p.tu} lần thử, hết là được thả.`), nut('Thử đổ đôi', () => lam({ k: 'do' }), 'chinh'), nut(`Nộp phạt ${LUAT.PHAT} xu`, () => lam({ k: 'phat' }), '', p.xu < LUAT.PHAT), p.ve ? nut('Dùng chìa khoá', () => lam({ k: 'dungVe' })) : null) }
        else { tin(s.doi ? 'Đổ đôi, bạn được đi tiếp' : 'Tới lượt bạn'); them(nut('Đổ xúc xắc', () => lam({ k: 'do' }), 'chinh')) }
    } else if (s.pha === 'bay') { tin('Bạn có vé xe'); choO = i => i !== o && ((i) => lam({ k: 'bay', o: i })); chonO = O.map((_, i) => i).filter(i => i !== o); them(h('p', {}, 'Chạm vào ô muốn tới trên bàn cờ.'), nut('Không đi xe, đổ xúc xắc', () => lam({ k: 'do' }))) }
    else if (s.pha === 'mua') {
        tin('Đất chưa có chủ'); them(h('h2', {}, x.ten))
        if (x.l === 'ao') them(h('p', {}, 'Càng nhiều ao, tiền thuê càng cao. Đủ 4 ao là thắng.'), nut(`Mua ${so(x.gia)} xu`, () => lam({ k: 'mua', l: 0 }), 'chinh'))
        else them(h('div', { lop: 'cap' }, ...[0, 1, 2, 3].filter(l => l <= LUAT.capToiDa(p)).map(l => h('button', { type: 'button', disabled: p.xu < LUAT.von(o, l), bam: () => lam({ k: 'mua', l }) }, NHA[l], h('small', {}, `${so(LUAT.von(o, l))} xu`), h('small', {}, `Thuê ${so(LUAT.thue(s, o, toi, l))}`)))), p.qua ? null : h('p', {}, h('small', {}, 'Đi hết 1 vòng để xây nhà to hơn.')))
        them(nut('Không mua', () => lam({ k: 'bo' })))
    } else if (s.pha === 'nang') {
        tin('Đất của bạn'); them(h('h2', {}, x.ten), h('div', { lop: 'cap' }, ...(d.l === 3 ? [4] : [1, 2, 3].filter(l => l > d.l && l <= LUAT.capToiDa(p))).map((l, _, a) => h('button', { type: 'button', lop: a.length === 1 ? 'mot' : '', disabled: p.xu < (l - d.l) * LUAT.giaXay(o), bam: () => lam({ k: 'nang', l }) }, NHA[l], h('small', {}, `${so((l - d.l) * LUAT.giaXay(o))} xu`), h('small', {}, `Thuê ${so(LUAT.thue(s, o, toi, l))}`)))), nut('Để sau', () => lam({ k: 'bo' })))
    } else if (s.pha === 'mualai') { const n = LUAT.giaMuaLai(o, d.l); tin(`Đất của ${goiTen(d.c)}`); them(h('h2', {}, x.ten), h('p', {}, `${NHA[d.l]}, tiền thuê ${so(LUAT.thue(s, o))} xu`), nut(`Mua lại ${so(n)} xu`, () => lam({ k: 'mualai' }), 'chinh'), nut('Thôi', () => lam({ k: 'bo' }))) }
    else if (s.pha === 'le') { tin('Lễ hội!'); chonO = LUAT.cua(s, toi); choO = i => chonO.includes(i) && (j => lam({ k: 'le', o: j })); them(h('p', {}, 'Chạm vào một ô của bạn để tăng tiền thuê gấp đôi. Chọn lại ô cũ thì tăng thêm, tối đa gấp 4.')) }
    else if (s.pha === 'no') { tin(`Thiếu ${so(s.no.n - p.xu)} xu`); chonO = LUAT.cua(s, toi); choO = i => chonO.includes(i) && (j => lam({ k: 'ban', o: j })); them(h('p', {}, `Phải trả ${so(s.no.n)} xu. Chạm vào ô muốn bán, giá bán hiện trên ô.`), nut('Bán giúp tôi', () => lam({ k: 'auto', v: s.v }), 'chinh')) }
    $('bang').replaceChildren(h('div', { lop: 'cuon' }, ...ds.filter(Boolean)))
}
function xemO(i) {
    const x = O[i], d = ban.dat[i], c = d && nguoi(d.c), dong = () => { $('phu').hidden = true }, ds = [h('h2', {}, x.ten)]
    const hang = (a, b) => h('tr', {}, h('td', {}, a), h('td', {}, b))
    if (x.gia) {
        ds.push(h('p', {}, c ? `Của ${goiTen(d.c)}. ${x.l === 'dat' ? NHA[d.l] + '. ' : ''}Tiền thuê hiện tại: ${so(LUAT.thue(ban, i))} xu.` : `Chưa có chủ. Giá ${so(x.gia)} xu.`))
        ds.push(h('table', {}, ...(x.l === 'ao' ? LUAT.AO.map((n, k) => hang(`Có ${k + 1} ao`, `${so(n)} xu`)) : NHA.map((t, l) => hang(t, `${so(Math.round(x.gia * [0.2, 0.6, 1.2, 2, 3.2][l] / 10) * 10)} xu`)))))
        if (x.l === 'dat') ds.push(h('p', {}, h('small', {}, `Cùng nhóm: ${LUAT.nhom(x.n).map(k => O[k].ten).join(', ')}. Có cả nhóm thì tiền thuê gấp đôi. Mỗi cấp nhà tốn ${so(LUAT.giaXay(i))} xu.`)))
    } else ds.push(h('p', {}, { dau: `Đi qua hoặc dừng ở đây được nhận ${LUAT.LUONG} xu.`, tu: 'Dừng ở đây là bị nhốt. Đổ đôi, nộp phạt hoặc dùng chìa khoá để ra, hết 3 lần thì được thả.', hoi: 'Chọn một ô của bạn để tăng tiền thuê gấp đôi, chọn lại ô cũ thì tăng tới gấp 4.', xe: 'Lượt sau được tới ô bất kỳ.', the: 'Rút một thẻ: có thể được xu, mất xu hoặc di chuyển.', thue: 'Nộp 10% tổng tài sản, nhưng không quá 20% số xu đang có.' }[x.l]))
    ds.push(nut('Đóng', dong, 'chinh')); $('phu').replaceChildren(h('div', { lop: 'cuon' }, ...ds)); $('phu').hidden = false
}
function ketQua() {
    const ly = { vong: 'Hết số vòng, ai nhiều tài sản nhất thì thắng.', nhom: 'Thắng ngay vì có đủ 3 nhóm đất.', ao: 'Thắng ngay vì có đủ 4 ao.', phasan: 'Những người khác đã phá sản.', hetNguoi: 'Mọi người chơi đã phá sản, xếp hạng theo tài sản.' }[s.kq.ly], dau = s.kq.ds[0].id
    $('phu').replaceChildren(h('div', { lop: 'cuon' }, h('h2', {}, dau === toi ? 'Bạn thắng rồi!' : `${goiTen(dau)} thắng!`), h('p', {}, ly),
        ...s.kq.ds.map((k, i) => { const p = nguoi(k.id); return h('div', { lop: `hang${i ? '' : ' nhat-ban'}` }, mat(p.thu, i ? 'thuong' : 'vui'), h('span', {}, `${i + 1}. ${goiTen(k.id)}`), k.chet ? 'Phá sản' : `${so(k.ts)} xu`) }),
        nut('Chơi ván nữa', () => phong.gui({ k: 'choiLai' }), 'chinh'), nut('Xem lại bàn cờ', () => { $('phu').hidden = true; $('bang').replaceChildren(h('div', {}, nut('Kết quả', ketQua, 'chinh'))) }), nut('Rời phòng', roiVan, 'nhat')))
    $('phu').hidden = false
}
function roiVan() { const p = phong; p.gui({ k: 'ra', p: toi }).finally(() => p.dong()); phong = { dong() {} }; roiPhong(); url.delete('p'); manVao() }
$('nut-roi').onclick = () => { if (!s) return; $('phu').replaceChildren(h('div', {}, h('h2', {}, 'Rời ván này?'), h('p', {}, phong.ma ? 'Máy sẽ đánh hộ bạn tới hết ván.' : 'Ván đang chơi sẽ mất.'), nut('Rời ván', roiVan, 'chinh'), nut('Ở lại', () => { $('phu').hidden = true }))); $('phu').hidden = false }
$('nut-noi').onclick = () => { if (!ban) return; if (mucGiua === 'noi') { mucGiua = null; $('bang').replaceChildren(); if (!dangDien) bang(); return } mucGiua = 'noi'; $('bang').replaceChildren(h('div', {}, h('div', { lop: 'noi' }, ...NOI.map((c, k) => nut(c, () => { mucGiua = null; phong.noi(toi, k); if (phong.ma) hienNoi(toi, k); $('bang').replaceChildren(); if (!dangDien) bang() }))))) }
$('nut-tieng').onclick = () => { coTieng = !coTieng; luu('tp-tieng', coTieng ? 'bat' : 'tat'); if (loa) loa.gain.value = coTieng ? 0.5 : 0; $('nut-tieng').textContent = `Tiếng: ${coTieng ? 'bật' : 'tắt'}` }
$('nut-tieng').textContent = `Tiếng: ${coTieng ? 'bật' : 'tắt'}`
$('nut-luat').onclick = () => {
    $('phu').replaceChildren(h('div', { lop: 'cuon' }, h('h2', {}, 'Luật chơi'), h('ul', {}, ...['Đổ xúc xắc rồi đi. Đổ đôi được đi tiếp, đổ đôi 3 lần liền thì bị nhốt.', 'Dừng ở đất trống thì mua được, có thể xây nhà luôn. Dừng lại ở đất của mình thì xây tiếp.', 'Dừng ở đất người khác thì trả tiền thuê, sau đó có thể mua lại đất đó. Biệt thự thì không mua lại được.', 'Có cả nhóm màu thì tiền thuê gấp đôi.', 'Không đủ tiền trả thì phải bán đất. Bán hết vẫn thiếu là phá sản.', 'Thắng ngay khi có đủ 3 nhóm màu hoặc cả 4 ao. Hết số vòng thì ai nhiều tài sản nhất thắng.', 'Chạm vào một ô bất kỳ để xem giá.'].map(t => h('li', {}, t))), nut('Đóng', () => { $('phu').hidden = true }, 'chinh'))); $('phu').hidden = false
}

/* Vẽ bàn cờ: 7 cột, 11 hàng, đi quanh theo chiều kim đồng hồ từ góc dưới phải */
const cv = $('ban'), c = cv.getContext('2d'), lop = document.createElement('canvas'), cl = lop.getContext('2d')
let k = 50, tl = 2, nay = null
const viTri = i => i <= 6 ? [6 - i, 10] : i <= 16 ? [0, 16 - i] : i <= 22 ? [i - 16, 0] : [6, i - 22], tam = (i) => { const [x, y] = viTri(i); return { x: (x + 0.5) * k, y: (y + 0.5) * k } }
function coLai() {
    const w = innerWidth, cao = innerHeight, st = getComputedStyle($('van')), le = parseFloat(st.paddingTop) + parseFloat(st.paddingBottom) || 12
    k = Math.floor(Math.min((w - 12) / 7, (cao - le - (cao <= 640 ? 48 : 56) - 44 - 12) / 11, 84)); tl = Math.min(devicePixelRatio || 1, 3)
    const g = document.documentElement.style; g.setProperty('--o', `${k}px`); g.setProperty('--rong', `${k * 7}px`); g.setProperty('--cao', `${k * 11}px`)
    for (const x of [cv, lop]) { x.width = k * 7 * tl; x.height = k * 11 * tl } if (ban) veLop()
}
addEventListener('resize', coLai)
const nhat = (m, p) => { const n = parseInt(m.slice(1), 16), f = v => Math.round(v + (255 - v) * p); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})` }
const dam = (m, p) => { const n = parseInt(m.slice(1), 16), f = v => Math.round(v * (1 - p)); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})` }
// Hình ô, tâm (0, 0), nằm gọn trong 24 x 24
function hinhO(x, ten) {
    if (/^q\d$/.test(ten)) return veQua(x, +ten[1], 0, 0, 12)
    if (THU[ten]) { x.save(); x.translate(0, ten === 'tho' ? 4 : 1); const q = ten === 'tho' ? 0.19 : 0.25; x.scale(q, q); dauThu(x, ten, 'thuong', 0, 1); return x.restore() }
    const la = (a, b, g) => bau(x, a, b, 4, 2, '#4fa53a', g)
    if (ten === 'chua' || ten === 'cam' || ten === 'dao') { const m = { chua: '#e5483d', cam: '#ff9a2e', dao: '#ff9fb0' }[ten]; tron(x, 0, 1, 10, m); bau(x, -4, -3, 2.5, 3.5, 'rgba(255,255,255,.5)', 0.5); if (ten === 'chua') for (let i = 0; i < 5; i++) bau(x, Math.cos(i * 1.256 - 1.57) * 4, -7 + Math.sin(i * 1.256 - 1.57) * 2, 3.5, 1.5, '#4fa53a', i * 1.256 - 1.57); else { hopTron(x, -1, -12, 2, 5, 1, '#8a5a2b'); la(4, -10, -0.4) } }
    if (ten === 'lua') for (const g of [-0.45, 0, 0.45]) { x.save(); x.translate(0, 11); x.rotate(g); hopTron(x, -0.8, -20, 1.6, 20, 1, '#b8902a'); for (let i = 0; i < 4; i++) for (const q of [-1, 1]) bau(x, q * 2.4, -20 + i * 3.4, 1.7, 3, '#f0b92a', q * 0.5); x.restore() }
    if (ten === 'che') { for (const [a, b, r] of [[-6, 4, 6], [6, 4, 6], [0, -1, 8]]) tron(x, a, b, r, '#3f8f4a'); for (const [a, b] of [[-3, -4], [4, -1], [-6, 4], [6, 5]]) bau(x, a, b, 3, 1.6, '#8bd46a', -0.6) }
    if (ten === 'hoa') { hoa(x, -5, 3, 6, '#ff7fae'); hoa(x, 6, 5, 5, '#a98bff'); hoa(x, 2, -6, 5.5, '#ff9a4d') }
    if (ten === 'coi') { x.beginPath(); x.moveTo(-6, 12); x.lineTo(-4, -4); x.lineTo(4, -4); x.lineTo(6, 12); x.closePath(); x.fillStyle = '#d98b4a'; x.fill(); for (let i = 0; i < 4; i++) { x.save(); x.translate(0, -4); x.rotate(i * Math.PI / 2 + 0.6); hopTron(x, -1.8, -11, 3.6, 10, 1, '#fff'); x.restore() } tron(x, 0, -4, 2, '#8a5a2b') }
    if (ten === 'kinh') { x.beginPath(); x.moveTo(-11, 10); x.lineTo(-11, -1); x.quadraticCurveTo(0, -17, 11, -1); x.lineTo(11, 10); x.closePath(); x.fillStyle = '#c9ecf7'; x.fill(); x.strokeStyle = '#6fb6cc'; x.lineWidth = 1.6; x.stroke(); x.beginPath(); x.moveTo(0, -9); x.lineTo(0, 10); x.moveTo(-11, 0); x.lineTo(11, 0); x.stroke(); la(-5, 6, 0.5); la(5, 6, -0.5) }
    if (ten === 'ao') { bau(x, 0, 2, 12, 8, '#4aa8dc'); bau(x, 0, 1, 10, 6.3, '#7fd0f2'); bau(x, -4, 1, 4, 2.2, '#5bb03c'); hoa(x, 5, 1, 3, '#ff9fc4') }
}
// Nhà nhìn thẳng, chân ở y = 0, l từ 1 đến 4
function veNha(x, l, m) {
    const mai = (a, b, w, cao) => { x.beginPath(); x.moveTo(a - w / 2, b); x.lineTo(a, b - cao); x.lineTo(a + w / 2, b); x.closePath(); x.fillStyle = m; x.fill(); x.strokeStyle = dam(m, 0.3); x.lineWidth = 1.2; x.stroke() }, tuong = (a, w, cao, mau) => { x.fillStyle = mau; x.fillRect(a - w / 2, -cao, w, cao) }, cua = (a, b, w, cao, mau = '#7a4a28') => { x.fillStyle = mau; x.fillRect(a - w / 2, b - cao, w, cao) }
    if (l === 1) { tuong(0, 15, 8, '#f4d27a'); cua(0, 0, 5, 6); mai(0, -7, 21, 9) }
    if (l === 2) { tuong(0, 20, 11, '#fff3dc'); cua(-4, 0, 5, 8); cua(5, -4, 5, 4, '#7fd0f2'); hopTron(x, 5, -21, 3.5, 7, 0.5, '#8a5a2b'); mai(0, -10, 26, 10) }
    if (l === 3) { tuong(0, 25, 13, '#fff3dc'); cua(0, 0, 8, 10); x.strokeStyle = '#fff'; x.lineWidth = 1; x.beginPath(); x.moveTo(-4, -10); x.lineTo(4, 0); x.moveTo(4, -10); x.lineTo(-4, 0); x.stroke(); cua(-9, -5, 4, 4, '#7fd0f2'); cua(9, -5, 4, 4, '#7fd0f2'); x.beginPath(); x.moveTo(-15, -12); x.lineTo(-10, -20); x.lineTo(0, -26); x.lineTo(10, -20); x.lineTo(15, -12); x.closePath(); x.fillStyle = m; x.fill(); x.strokeStyle = dam(m, 0.3); x.stroke(); tron(x, 0, -17, 2.6, '#fff3dc') }
    if (l === 4) { for (const q of [-1, 1]) { x.save(); x.translate(q * 12, 0); tuong(0, 10, 18, '#ffe9c2'); cua(0, -8, 4, 5, '#7fd0f2'); mai(0, -17, 14, 10); x.restore() } tuong(0, 17, 22, '#fff3dc'); cua(0, 0, 7, 9); cua(-4, -13, 4, 4, '#7fd0f2'); cua(4, -13, 4, 4, '#7fd0f2'); mai(0, -21, 23, 11); hopTron(x, -0.6, -40, 1.2, 9, 0, '#7a4a28'); x.beginPath(); x.moveTo(0.6, -40); x.lineTo(8, -37.5); x.lineTo(0.6, -35); x.fillStyle = '#ffd23f'; x.fill() }
}
function veLop() {
    if (!ban) return
    const x = cl; x.setTransform(tl, 0, 0, tl, 0, 0); x.clearRect(0, 0, k * 7, k * 11)
    // Nền gỗ và sân cỏ giữa bàn
    hopTron(x, 0, 4, k * 7, k * 11 - 4, 14, '#6f4522'); hopTron(x, 0, 0, k * 7, k * 11 - 5, 14, '#a8683a')
    x.save(); x.beginPath(); x.roundRect(k, k, k * 5, k * 9, 6); x.clip(); x.fillStyle = '#9ed46b'; x.fillRect(k, k, k * 5, k * 9); for (let i = 0; i < 9; i++) if (i % 2) { x.fillStyle = '#95cc62'; x.fillRect(k, k * (1 + i), k * 5, k) }
    const nhe = (f, a, b, q, ...t) => { x.save(); x.translate(k * a, k * b); x.scale(k / 53 * q, k / 53 * q); f(x, ...t); x.restore() }
    nhe(nhaKho, 1.75, 1.8, 0.33); nhe(coiXay, 5.35, 1.75, 0.36); nhe(cay, 1.45, 3.7, 0.42, 0, 0, 3); nhe(cay, 5.6, 3.6, 0.45, 0, 0, 2); nhe(ao, 1.75, 9.1, 0.32); nhe(romCuon, 5.2, 9.4, 0.42); nhe(luong, 3.5, 9.4, 0.36, { q: 2 }); nhe(cay, 5.55, 7.9, 0.4, 0, 0, 1); nhe(cay, 1.5, 7.4, 0.42, 0, 0, 6)
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${k * 0.36}px 'Bungee', sans-serif`; x.lineJoin = 'round'; x.strokeStyle = '#4a7a2b'; x.lineWidth = k * 0.1; for (const [t, y] of [['CỜ TỶ PHÚ', 1.55], ['NÔNG TRẠI', 1.98]]) { x.strokeText(t, k * 3.5, k * y); x.fillText(t, k * 3.5, k * y) }
    x.restore()
    O.forEach((o, i) => veO(x, o, i))
}
function veO(x, o, i) {
    const [cot, hg] = viTri(i), d = ban.dat[i], p = d && ban.ng.find(q => q.id === d.c), m = p && MAU_NG[p.mau], le = ban.le && ban.le.o === i, u = k / 53
    x.save(); x.translate(cot * k, hg * k); x.scale(u, u)
    hopTron(x, 1.5, 4, 50, 48, 5, dam(m || '#c9b98f', 0.25)); hopTron(x, 1.5, 1.5, 50, 47, 5, m ? nhat(m, 0.72) : { dau: '#ffe27a', tu: '#c9c2b6', hoi: '#ffc4d8', xe: '#bfe3f7', the: '#ffe9b0', thue: '#e6d9f2' }[o.l] || '#fffaf0')
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3a291c'; const chu = (t, y, c = 9) => { x.font = `700 ${c}px 'Be Vietnam Pro', sans-serif`; x.fillText(t, 26.5, y, 48) }
    if (o.gia) {
        x.save(); x.beginPath(); x.roundRect(1.5, 1.5, 50, 47, 5); x.clip(); x.fillStyle = o.l === 'ao' ? '#4aa8dc' : MAU_NHOM[o.n]; x.fillRect(1.5, 1.5, 50, 5); x.restore()
        x.save(); x.translate(26.5, 18); x.scale(0.88, 0.88); if (d && d.l) { x.translate(0, 13); veNha(x, d.l, m) } else hinhO(x, o.hinh || 'ao'); x.restore()
        if (m && !d.l) { hopTron(x, 41, 9, 1.8, 18, 0.5, '#5a4030'); x.beginPath(); x.moveTo(42.8, 9); x.lineTo(50.5, 12.5); x.lineTo(42.8, 16); x.fillStyle = m; x.fill() }
        x.fillStyle = '#3a291c'; chu(o.ten, 34.5); if (m) x.fillStyle = dam(m, 0.4); chu(so(m ? LUAT.thue(ban, i) : o.gia), 44, 10)
        if (le) { hopTron(x, 2, 8, 18, 13, 4, '#d3266a'); x.fillStyle = '#fff'; x.font = "700 10px 'Be Vietnam Pro'"; x.fillText('x' + ban.le.x, 11, 14.8) }
    } else {
        x.save(); x.translate(26.5, 19)
        if (o.l === 'dau') { for (const q of [-13, 10]) hopTron(x, q, -8, 3, 20, 1, '#8a5a2b'); hopTron(x, -16, -13, 32, 8, 2, '#d3266a'); x.fillStyle = '#fff'; x.font = "700 6px 'Be Vietnam Pro'"; x.fillText('+200', 0, -8.8) }
        if (o.l === 'tu') { hopTron(x, -13, -12, 26, 24, 3, '#7d7468'); hopTron(x, -10, -9, 20, 18, 1, '#4a4238'); x.fillStyle = '#d6d0c4'; for (const q of [-8, -3, 2, 7]) x.fillRect(q, -9, 2, 18) }
        if (o.l === 'hoi') { x.beginPath(); x.moveTo(-15, 11); x.lineTo(-12, -2); x.lineTo(0, -13); x.lineTo(12, -2); x.lineTo(15, 11); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.fillStyle = '#e5483d'; for (const q of [-9, -1, 7]) { x.beginPath(); x.moveTo(0, -13); x.lineTo(q - 2, 11); x.lineTo(q + 3, 11); x.fill() } hopTron(x, -4, 2, 8, 9, 3, '#7a1f3d') }
        if (o.l === 'xe') { hopTron(x, -16, -8, 32, 16, 4, '#ff9a2e'); for (const q of [-13, -5, 3]) hopTron(x, q, -5, 6, 6, 1, '#d8f1fb'); hopTron(x, 10, -5, 5, 10, 1, '#d8f1fb'); for (const q of [-8, 8]) { tron(x, q, 9, 4, '#3b3431'); tron(x, q, 9, 1.6, '#cfc7bb') } }
        if (o.l === 'the') { x.rotate(-0.12); hopTron(x, -9, -13, 18, 25, 3, '#e07b12'); hopTron(x, -7, -11, 14, 21, 2, '#ffd23f'); x.fillStyle = '#a34a00'; x.font = "16px 'Bungee'"; x.fillText('?', 0, 0.5) }
        if (o.l === 'thue') { bau(x, 0, 3, 11, 9.5, '#a8783f'); hopTron(x, -5, -11, 10, 6, 2, '#8a5a2b'); x.fillStyle = '#ffe27a'; x.font = "11px 'Bungee'"; x.fillText('%', 0, 4) }
        x.restore(); chu(o.ten, 41.5)
    }
    x.restore()
}
const xucXac = (x, a, b, r, n, g) => { x.save(); x.translate(a, b); x.rotate(g); hopTron(x, -r, -r + 4, r * 2, r * 2, r * 0.34, '#c9bda5'); hopTron(x, -r, -r, r * 2, r * 2, r * 0.34, '#fff'); const q = r * 0.5; for (const [u, v] of [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]]][n]) tron(x, u * q, v * q, r * 0.17, n === 1 || n === 4 ? '#e5483d' : '#3a291c'); x.restore() }
let truoc = performance.now()
function ve(t) {
    requestAnimationFrame(ve); const dt = Math.min(0.05, (t - truoc) / 1000); truoc = t; if (!ban || $('van').hidden) return
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(lop, 0, 0); c.setTransform(tl, 0, 0, tl, 0, 0)
    if (nay) { const q = (t - nay.t0) / 500, [a, b] = viTri(nay.o); if (q > 1) nay = null; else { c.strokeStyle = `rgba(255,255,255,${1 - q})`; c.lineWidth = 5; c.beginPath(); c.roundRect(a * k - q * 8, b * k - q * 8, k + q * 16, k + q * 16, 8); c.stroke() } }
    if (chonO && !dangDien) for (const i of chonO) { const [a, b] = viTri(i); c.strokeStyle = `rgba(211,38,106,${0.65 + Math.sin(t / 180) * 0.35})`; c.lineWidth = 3.5; c.beginPath(); c.roundRect(a * k + 2.5, b * k + 2.5, k - 5, k - 6, 5); c.stroke(); if (s.pha === 'no' && s.dat[i]) { hopTron(c, a * k + 3, b * k + k * 0.72, k - 6, k * 0.24, 4, '#d3266a'); c.fillStyle = '#fff'; c.font = `700 ${k * 0.19}px 'Be Vietnam Pro'`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+' + so(LUAT.giaBan(i, s.dat[i].l)), (a + 0.5) * k, b * k + k * 0.845) } }
    const l = xuc.lac; for (const [q, n] of [[-1, xuc.x], [1, xuc.y]]) xucXac(c, k * (3.5 + q * 0.62) + (l ? Math.sin(t / 30 + q) * 5 : 0), k * 3.25 - (l ? Math.abs(Math.sin(t / 70 + q)) * k * 0.4 : 0), k * 0.46, l ? 1 + (t / 60 + q * 2 + 6 | 0) % 6 : n, l ? t / 90 * q : q * 0.08)
    if (ban.opt.vong) { c.font = `700 ${k * 0.24}px 'Be Vietnam Pro'`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2f5518'; c.fillText(`Vòng ${Math.min(s.vong, ban.opt.vong)}/${ban.opt.vong}`, k * 3.5, k * 2.5) }
    // Quân cờ: cùng ô thì đứng dàn ra
    ban.ng.map((p, i) => ({ p, i })).filter(q => !q.p.chet).map(({ p, i }) => {
        const cung = ban.ng.filter(q => !q.chet && q.o === p.o), j = cung.indexOf(p), lx = cung.length > 1 ? (j % 2 ? 1 : -1) * k * 0.19 : 0, ly = cung.length > 2 ? (j > 1 ? 1 : -1) * k * 0.13 : 0, d = tam(p.o); let x = d.x + lx, y = d.y + ly, cao = 0
        if (p.v) { const q = Math.min(1, (t - p.v.t0) / p.v.dai), a = tam(p.v.tu), e = q * q * (3 - 2 * q); x = a.x + (x - a.x) * e; y = a.y + (y - a.y) * e; cao = Math.sin(q * Math.PI) * k * (p.v.cao ? 1.6 : 0.3); if (q >= 1) p.v = null }
        return { p, x, y, cao, i }
    }).sort((a, b) => a.y - b.y).forEach(({ p, x, y, cao, i }) => {
        const den = i === ban.luot, r = k * (den ? 0.3 : 0.25), nh = den && !dangDien ? Math.abs(Math.sin(t / 260)) * k * 0.09 : 0
        bau(c, x, y + r * 0.95, r * 0.9, r * 0.32, 'rgba(50,35,15,.35)'); c.save(); c.translate(x, y - cao - nh)
        tron(c, 0, 0, r * 1.1, '#fff'); tron(c, 0, 0, r, MAU_NG[p.mau]); const q = r / (p.thu === 'tho' ? 66 : 53); c.translate(0, p.thu === 'tho' ? r * 0.22 : 0); c.scale(q, q); dauThu(c, p.thu, p.tu ? 'dau' : cao ? 'vui' : 'thuong', 0, t / 1000 + i); c.restore()
    })
    for (const b of bay) { b.s -= dt * 0.8; c.globalAlpha = Math.max(0, Math.min(1, b.s * 2.5)); c.font = `${k * 0.42}px 'Bungee', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; const y = b.y - k * 0.5 - (1 - b.s) * k * 0.7, x = Math.max(k, Math.min(k * 6, b.x)); c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(b.chu, x, y); c.fillStyle = b.mau; c.fillText(b.chu, x, y) } c.globalAlpha = 1; bay = bay.filter(b => b.s > 0)
}
cv.addEventListener('pointerup', (e) => { if (!ban) return; const r = cv.getBoundingClientRect(), a = (e.clientX - r.left) / k | 0, b = (e.clientY - r.top) / k | 0, i = O.findIndex((_, j) => { const [x, y] = viTri(j); return x === a && y === b }); if (i < 0) return; const f = choO && !dangDien && choO(i); if (f) { const g = choO; choO = null; chonO = null; void g; f(i) } else xemO(i) })
document.fonts.load("20px 'Bungee'").then(() => document.fonts.load("700 12px 'Be Vietnam Pro'")).then(veLop).catch(() => {})
manVao(); requestAnimationFrame(ve)
if (/^(localhost|127)/.test(location.hostname) || location.protocol === 'file:') window.TP = { get s() { return s }, get ban() { return ban }, get phong() { return phong }, get dangDien() { return dangDien }, toi, dien: () => bang(), dat(m) { s = m; ban = JSON.parse(JSON.stringify(m)); hang = []; dangDien = false; veNguoi(); veLop(); bang(); if (m.gd === 'het') ketQua() } }
})()
