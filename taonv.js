// Màn tạo nhân vật: chọn kiểu và màu cho mắt, tóc, quần áo, mũ, giày
import { DA, TOC, DO, MU, GIAY, MAU_MU, coMi } from './nguoi.js'
import { coDoMac } from './luat.js'
export const MAU = {
    toc: { 'Đen': '#2a2026', 'Nâu đậm': '#4a2a1c', 'Hạt dẻ': '#7a4028', 'Nâu sữa': '#8c5f45', 'Vàng be': '#e3b98a', 'Vàng nắng': '#f0b52e', 'Cam đỏ': '#c9401c', 'Hồng': '#ff6fa3', 'Tím': '#b26ae0', 'Xanh biển': '#3f6fd0', 'Bạc hà': '#5fc0a8', 'Bạc': '#e6e0da' },
    mat: { 'Nâu': '#7a4a30', 'Hạt dẻ': '#a5652c', 'Đen': '#3a2c2c', 'Mật ong': '#d0922a', 'Xanh lá': '#4f9a4a', 'Ngọc': '#2f9a8a', 'Xanh trời': '#3a8ad0', 'Xanh biển': '#4a62c8', 'Tím': '#8a5ad0', 'Hồng': '#d8609a', 'Đỏ': '#c4443c', 'Xám': '#7f8a98' },
    vai: { 'Đỏ': '#d8433a', 'Cam': '#f08a3c', 'Vàng': '#ffcf4a', 'Xanh lá': '#6fae4a', 'Ngọc': '#57b7b0', 'Xanh trời': '#7fb2e8', 'Xanh bò': '#3a62a8', 'Tím': '#9a6ad0', 'Hồng': '#ff8fb8', 'Kem': '#fff3dc', 'Nâu': '#8a5a3a', 'Than': '#3a3f4a' }
}
const Q = ['mauQuan', 'Màu quần'], A = ['mauAo', 'Màu áo']
export const PHAN = { yem: [['mauDo', 'Màu yếm'], ['mauAo', 'Màu áo kẻ']], aothun: [A, Q], khoac: [['mauDo', 'Màu áo khoác'], ['mauAo', 'Màu áo trong'], Q], vay: [A, ['mauDo', 'Màu váy']], somi: [['mauAo', 'Màu áo kẻ'], Q], caoboi: [A, Q], dam: [['mauDo', 'Màu váy']], len: [A, Q], hoodie: [A, Q], hocsinh: [['mauDo', 'Màu váy và cổ áo'], ['mauAo', 'Màu nơ']], aodai: [['mauAo', 'Màu áo dài'], Q], gaubong: [['mauAo', 'Màu gấu']], sieunhan: [A, ['mauDo', 'Màu áo choàng']], congchua: [['mauDo', 'Màu váy']] }
export const THE = { mat: ['Mặt', '<circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="M8 16q4 3 8 0"/>'], toc: ['Tóc', '<path d="M4 15C3 6 8 3 12 3s9 3 8 12M4 15q5-1 7-6 4 5 9 6"/>'], ao: ['Quần áo', '<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3q-4 3-8 0z"/>'], mu: ['Mũ', '<path d="M2 17q10 4 20 0M6 16C6 8 8 5 12 5s6 3 6 11"/>'], giay: ['Giày', '<path d="M3 7v11h18c0-4-4-4-7-5-2-1-3-4-4-6-2 2-5 2-7 0z"/>'] }
const h = (the, lop, ...con) => { const e = document.createElement(the); if (lop) e.className = lop; e.append(...con); return e }
const bam = (n, f) => { n.type = 'button'; n.onclick = f; return n }
// khung: thẻ chứa, nv: nhân vật (sửa trực tiếp), hinh(nv, 'dau'|'nguoi'|'chan') trả về địa chỉ ảnh, doi(): gọi sau mỗi lần đổi, xong(): bấm Xong
export function manTao(khung, nv, { hinh, doi, xong }) {
    let the = 'toc'
    const sua = o => { Object.assign(nv, o); doi(nv); ve() }
    const hangKieu = (k, ten, ds, goc, soi, them = v => ({})) => [h('h3', '', ten), h('div', 'kieu', ...Object.entries(ds).filter(([v]) => coDoMac(nv, k, v)).map(([v, chu]) => { const o = { [k]: v, ...them(v) }, i = new Image(); i.src = hinh({ ...nv, ...o, ...soi }, goc); i.alt = ''; const b = bam(h('button', nv[k] === v ? 'chon' : '', i, h('span', '', chu)), () => sua(o)); b.setAttribute('aria-pressed', nv[k] === v); return b }))]
    const hangMau = (k, ten, ds, goc) => { const dang = Object.entries(ds).find(([, m]) => m === (nv[k] ?? goc)); return [h('h3', '', ten, ...(dang ? [h('small', '', dang[0])] : [])), h('div', 'mau', ...Object.entries(ds).map(([chu, m]) => { const b = bam(h('button', dang?.[1] === m ? 'chon' : ''), () => sua({ [k]: m })); b.style.setProperty('--m', typeof m === 'number' ? DA[m] : m); b.title = chu; b.setAttribute('aria-label', ten + ': ' + chu); b.setAttribute('aria-pressed', dang?.[1] === m); return b }))] }
    const batTat = ds => h('div', 'bat', ...ds.map(([k, chu]) => { const co = !!(k === 'mi' ? coMi(nv) : nv[k]), b = bam(h('button', co ? 'chon' : '', chu), () => sua({ [k]: !co })); b.setAttribute('aria-pressed', co); return b }))
    const trong = {
        mat: () => [...hangMau('mat', 'Màu mắt', MAU.mat), ...hangMau('da', 'Màu da', { 'Hồng hào': 0, 'Sáng': 1, 'Bánh mật': 2, 'Nâu': 3, 'Nâu đậm': 4 }, 0), h('h3', '', 'Thêm trên mặt'), batTat([['kinh', 'Kính'], ['tan', 'Tàn nhang'], ['mi', 'Mi cong'], ['rau', 'Râu']])],
        toc: () => [...hangKieu('kieuToc', 'Kiểu tóc', TOC, 'dau', { kieuMu: 'khong' }), ...hangMau('mauToc', 'Màu tóc', MAU.toc)],
        ao: () => [...hangKieu('doMac', 'Bộ đồ', DO, 'nguoi', {}), ...PHAN[nv.doMac].flatMap(([k, ten]) => hangMau(k, ten, MAU.vai)), h('h3', '', 'Mang thêm'), batTat([['balo', 'Ba lô'], ['gang', 'Găng tay']])],
        mu: () => [...hangKieu('kieuMu', 'Kiểu mũ', MU, 'mu', {}, v => ({ mauMu: MAU_MU[v] })), ...(nv.kieuMu === 'khong' ? [h('p', 'nhac', 'Chọn một chiếc mũ để đổi màu')] : hangMau('mauMu', { rom: 'Màu dải mũ', hoa: 'Màu hoa', nonla: 'Màu quai nón', vuong: 'Màu đá quý', tho: 'Màu lòng tai', taimeo: 'Màu lòng tai' }[nv.kieuMu] || 'Màu mũ', MAU.vai))],
        giay: () => [...hangKieu('kieuGiay', 'Kiểu giày', GIAY, 'chan', {}), ...hangMau('mauGiay', 'Màu giày', MAU.vai)]
    }
    const nn = ds => { const v = Object.values(ds); return v[Math.floor(Math.random() * v.length)] }, nk = (ds, k) => nn(Object.keys(ds).filter(v => coDoMac(nv, k, v)))
    const ngau = () => { const m = Math.random() < 0.5 ? 'khong' : nk(MU, 'kieuMu'); sua({ kieuToc: nk(TOC, 'kieuToc'), mauToc: nn(MAU.toc), mat: nn(MAU.mat), doMac: nk(DO, 'doMac'), mauDo: nn(MAU.vai), mauAo: nn(MAU.vai), mauQuan: nn(MAU.vai), kieuMu: m, mauMu: nn(MAU.vai), kieuGiay: nk(GIAY, 'kieuGiay'), mauGiay: nn(MAU.vai) }) }
    function ve() {
        const cu = khung.querySelector('.cuon')?.scrollTop || 0, ngang = khung.querySelector('.kieu')?.scrollLeft || 0, cung = khung.dataset.the === the
        const cuon = h('div', 'cuon', ...trong[the]()); khung.dataset.the = the
        khung.replaceChildren(h('div', 'the', ...Object.entries(THE).map(([k, [ten, hv]]) => { const b = bam(h('button', k === the ? 'chon' : ''), () => { the = k; ve() }); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${hv}</svg>${ten}`; b.setAttribute('aria-pressed', k === the); b.dataset.k = k; return b })), cuon, h('div', 'cuoi', bam(h('button', 'ngau', 'Ngẫu nhiên'), ngau), bam(h('button', 'xong', 'Xong'), xong)))
        const hang = cuon.querySelector('.kieu'); if (cung) { cuon.scrollTop = cu; if (hang) hang.scrollLeft = ngang } else if (hang) { const c = hang.querySelector('.chon'); if (c) hang.scrollLeft = c.offsetLeft - hang.offsetLeft - hang.clientWidth / 2 + c.clientWidth / 2 }
    }
    ve(); return { ve, sang: k => { the = k; ve() } }
}
