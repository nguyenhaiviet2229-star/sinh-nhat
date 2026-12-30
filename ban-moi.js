// Tự nhận bản mới. Mã bản nằm ngay trong game.js (dong.mjs thay vào), nên luôn biết đúng code nào đang chạy dù địa chỉ ghi gì
// Link game cho trình duyệt giữ trang tới 10 phút, máy chủ trung gian cũng vậy và không để ý phần sau dấu ?. Vì thế tải thử trang mới và game mới trước, đúng bản rồi mới chuyển
// Ở màn chờ thì tự lên bản mới. Đang chơi thì bản mới về tới link là làm mờ cả màn hình, chỉ có nút Tải lại, bấm mới chơi tiếp được. Mất mạng thì mở ra cho chơi tạm, có mạng lại hiện
// Số phiên bản 1.N: thu-github.mjs lấy số đang trên link cộng một, dong.mjs ghi vào đây
export const BAN = '__BAN_GAME__', BAN_LUC = +'__BAN_LUC__' || 0, BAN_SO = +'__BAN_SO__' || 0
const DANG = /^[0-9a-f]{8}$/, KHOA_LAN = 'nt3d-ban', KHOA_VAO = 'nt3d-tu-vao', KHOA_MUON = 'nt3d-muon', GIAN = [5, 30, 90, 240, 300], TOI_DA = GIAN.length + 1, NHIP = 180000, ngu = ms => new Promise(f => setTimeout(f, ms))
const doc = k => { try { return JSON.parse(sessionStorage.getItem(k)) } catch { return null } }, ghi = (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); return true } catch { return false } }
/* Địa chỉ trang kèm mã bản, giữ nguyên các tham số khác */
export const diaChi = (href, b) => { const u = new URL(href); u.searchParams.set('b', b); return u.href }
/* X: ban() đang bận gì đó, mo() đang mở bảng hay làm việc cần cả màn hình, dung() cho nhân vật đứng lại, choi() đang trong trại, luu() lưu lên máy, yen() máy chủ đã nhận hết, h, nut, tin */
export function taoBanMoi(X) {
    const chay = DANG.test(BAN), o = X.h('div'); o.id = 'ban-moi'; o.hidden = true; document.body.append(o)
    let moi = null, biKhoa = false, dangHoi = false, dangDoi = false, kieu = '', nho = null, ranhTu = 0, hoiLuc = 0, choMang = 0
    let san = null, lanDo = 0, choDo = 0, tuVao = false // san: bản đã về tới link
    // Số lần đã thử cho bản này. Trình duyệt không cho nhớ thì đọc từ địa chỉ (b=<mã>-<lần>) để vẫn không lặp mãi
    const docLan = () => { const l = nho?.m === moi ? nho : doc(KHOA_LAN); if (l?.m === moi) return nho = l; const b = new URLSearchParams(location.search).get('b') || '', [m, n] = b.split('-'); let duocNho = false; try { sessionStorage.setItem('nt3d-t', '1'); sessionStorage.removeItem('nt3d-t'); duocNho = true } catch { } return nho = { m: moi, n: !duocNho && m === moi ? (+n || 0) + 1 : 0, cho: 0 } }
    const tang = l => { nho = { m: moi, n: l.n + 1, cho: Date.now() + (GIAN[l.n] || 0) * 1000 }; ghi(KHOA_LAN, nho) }
    function hien(k) {
        const dau = !X.choi(); o.classList.toggle('dau', dau); if (k === kieu) return; kieu = k; o.hidden = !k; o.classList.toggle('co-nut', k === 'nut' || k === 'khoa'); o.classList.toggle('moi', k === 'moi')
        if (k === 'moi') { X.dung(); const n = X.nut('Tải lại', 'tai', bam); o.replaceChildren(X.h('div', 'the', X.h('p', '', 'Nông trại vừa được nâng cấp, bạn tải lại trang nhé!'), n)); return n.focus({ preventScroll: true }) }
        o.replaceChildren(...(!k ? [] : k === 'sap' ? ['Có bản mới, sắp cập nhật'] : [...(k === 'khoa' ? [X.h('span', '', 'Game có bản mới, cập nhật để chơi tiếp nhé')] : []), X.nut('Cập nhật game', '', bam)]))
    }
    async function lay(u) { const c = new AbortController(), hen = setTimeout(() => c.abort(), 25000); try { const r = await fetch(u, { cache: 'reload', signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.text() } finally { clearTimeout(hen) } }
    /* Trang và game trên link đã đúng bản b chưa. Mất mạng thì ném lỗi. Tải kiểu 'reload' nên bản cũ trong bộ nhớ trình duyệt cũng được thay luôn */
    async function sanSang(b, u, nhe) { if (!(await lay(u)).includes(`game.js?v=${b}"`)) return false; if (nhe) return true; const [js] = await Promise.all([lay(new URL(`game.js?v=${b}`, location.href)), lay(new URL(`style.css?v=${b}`, location.href))]); return js.includes(b) }
    const chuyen = u => { X.luu(); if (X.choi() || tuVao) ghi(KHOA_VAO, Date.now()); location.replace(u) }
    async function doi() {
        const l = docLan(), b = moi, u = diaChi(location.href, l.n ? `${b}-${l.n}` : b); let duoc
        try { duoc = await sanSang(b, u) } catch { choMang = Date.now() + 15000; return } if (b !== moi) return; if (!duoc) return tang(l)
        for (let i = 0; i < 60 && !X.yen(); i++) await ngu(100); if (X.ban() || document.hidden) return; tang(l); chuyen(u); await ngu(8000)
    }
    /* Vừa bấm Tải lại mà link trả nhầm trang cũ thì tự thử tiếp, khỏi hỏi lần nữa */
    const vuaMuon = () => { const m = doc(KHOA_MUON); return m?.b === moi && Date.now() - m.l < 90000 }
    /* Đang chơi: âm thầm xem bản mới đã về tới link chưa, về rồi mới hiện bảng. Không tự tải lại */
    async function nhipChoi() {
        if (san !== moi) {
            hien(''); if (Date.now() < Math.max(choDo, choMang)) return; const b = moi; dangDoi = true
            try { if (await sanSang(b, diaChi(location.href, b))) san = b; else choDo = Date.now() + GIAN[Math.min(lanDo++, GIAN.length - 1)] * 1000 } catch { choMang = Date.now() + 15000 } finally { dangDoi = false }
            if (san !== moi || !X.choi() || biKhoa) return
        }
        hien(X.mo() ? '' : 'moi')
    }
    async function nhip() {
        if (!chay || dangDoi || document.hidden) return
        if (biKhoa && !moi && Date.now() - hoiLuc > 15000) kiem()
        if (!moi) return hien(biKhoa ? 'khoa' : ''); if (!biKhoa && X.choi() && !vuaMuon()) return nhipChoi(); const l = docLan(), bao = biKhoa ? 'khoa' : 'sap'
        if (l.n >= TOI_DA) return hien(biKhoa ? 'khoa' : 'nut'); hien(bao)
        if (X.ban()) { ranhTu = 0; return } ranhTu ||= Date.now()
        if (Date.now() < Math.max(l.cho, choMang) || X.choi() && Date.now() - ranhTu < 2500) return
        dangDoi = true; try { await doi() } finally { dangDoi = false }
    }
    async function kiem() {
        if (!chay || dangHoi || document.hidden) return; dangHoi = true; hoiLuc = Date.now(); const c = new AbortController(), hen = setTimeout(() => c.abort(), 10000)
        try { const r = await fetch(new URL('phien-ban.json?t=' + Date.now(), location.href), { cache: 'no-store', signal: c.signal }), v = r.ok ? await r.json() : null; if (DANG.test(v?.b)) { if (v.b === BAN) { moi = nho = null; ghi(KHOA_LAN, null) } else if (v.l > BAN_LUC) moi = v.b } } catch { } finally { clearTimeout(hen); dangHoi = false } nhip()
    }
    /* Người chơi tự bấm: vẫn xem trang mới có thật chưa, để không rơi vào trang trắng lúc mất mạng */
    async function bam(e) {
        const n = e?.currentTarget, chu = n?.textContent; if (dangDoi) return; dangDoi = true; if (n) { n.disabled = true; n.textContent = n.className === 'tai' ? 'Đang tải…' : 'Đang cập nhật…' }
        try { if (!moi) await kiem(); const b = moi || BAN, u = diaChi(location.href, `${b}-${Date.now().toString(36)}`); if (moi && await sanSang(b, u, san === b)) { ghi(KHOA_MUON, { b, l: Date.now() }); for (let i = 0; i < 60 && !X.yen(); i++) await ngu(100); return chuyen(u) } san = null; X.tin('Bản mới chưa về tới, đợi vài phút rồi bấm lại nhé') } catch { san = null; X.tin('Chưa có mạng, có mạng rồi tải lại nhé') } finally { dangDoi = false; if (n) { n.disabled = false; n.textContent = chu } }
    }
    if (chay) { setInterval(nhip, 1000); for (const e of ['keydown', 'keyup']) addEventListener(e, q => { if (kieu === 'moi') q.stopImmediatePropagation() }, true); /* đang chờ tải lại thì phím không điều khiển nhân vật */ setInterval(kiem, NHIP); document.addEventListener('visibilitychange', kiem); addEventListener('pageshow', e => e.persisted && kiem()); addEventListener('online', kiem); kiem() }
    return { BAN, SO: BAN_SO, chu: chay ? `Phiên bản 1.${BAN_SO}` : 'Bản chạy thử', kiem, nhip, get san() { return san }, get lanDo() { return lanDo }, bam, get moi() { return moi }, get kieu() { return kieu }, get biKhoa() { return biKhoa },
        /* Dữ liệu trên máy hoặc trên mạng đã thuộc bản mới hơn: ngừng ghi, nhắc cập nhật */
        khoa() { if (biKhoa) return; biKhoa = true; hoiLuc = 0; nhip() },
        /* Vừa tự cập nhật giữa lúc chơi thì vào lại luôn, khỏi gõ tên */
        vuaDoi() { const l = doc(KHOA_VAO); ghi(KHOA_VAO, null); return tuVao = !!l && Date.now() - l < 180000 } }
}
