// Casino Thị Cà: sảnh chọn trò, bàn chơi, chơi chung qua mạng, máy thế chỗ. Không cá cược, thắng thì cả trại được thưởng xu.
// Bàn nằm ở trai/<mã>/d/don/d2/ban/<trò>/v<số>: mỗi nước là một bản mới, máy chủ chỉ nhận người ghi trước nên bấm cùng lúc không đè nhau
import { TRO, diemGhe, raiQuan, laQuan, oThat, CANH, HINH_THE, DUONG, MAU_NGUA, TEN_MAU } from './tro-choi-luat.js'
// Để thấp hơn hẳn làm ruộng: chơi cho vui, không phải để cày tiền
export const THUONG = 30
const TEN_MAY = ['Máy Bờm', 'Máy Cuội', 'Máy Bống'], CAM = ['👏', '😂', '😍', '😭', '😡', '🎉'], CAU = ['Nhanh lên nào!', 'Hay quá!', 'Ván nữa nhé!'], NOI_LAU = 4500
const LUAT = {
    quan: ['Chọn một ô ở hàng của mình, rồi chọn rải sang trái hay phải.', 'Rải hết mà ô kế tiếp còn quân thì bốc lên rải tiếp. Ô kế trống thì ăn hết ô sau nó, cứ cách một ô trống lại được ăn nữa.', 'Gặp ô quan, hoặc hai ô trống liền nhau, thì hết lượt.', 'Mỗi dân 1 điểm, mỗi quan 10 điểm. Hai ô quan trống thì hết ván, quân hàng ai người ấy lấy.'],
    ngua: ['Gieo được 1 hoặc 6 thì ngựa ra chuồng và được gieo thêm lượt nữa.', 'Dừng đúng ô có ngựa khác là đá nó về chuồng. Không nhảy qua đầu ngựa đang chắn đường.', 'Đi hết một vòng thì lên chuồng đích cùng màu. Ai đưa hết ngựa lên chuồng trước là thắng.'],
    caro: ['Hai người lần lượt đánh vào ô trống.', 'Ai có 5 quân liền nhau trước, ngang, dọc hay chéo, là thắng.'],
    lat: ['Mỗi lượt lật 2 thẻ. Trúng cặp giống nhau thì được giữ và lật tiếp.', 'Sai thì thẻ úp lại, tới lượt người khác. Nhớ chỗ nhé!', 'Hết thẻ, ai nhiều cặp nhất là thắng.'],
}
const PEB = ['#f6e3c8', '#d9b48c', '#b98a6a', '#e9c7b0', '#a9765c', '#f2d2a0']
/* Đường 56 ô trên lưới 15 x 15 */
const DUONG_O = []; { const cot = (x, a, b) => { for (let y = a; a < b ? y <= b : y >= b; y += a < b ? 1 : -1) DUONG_O.push([x, y]) }, hang = (y, a, b) => { for (let x = a; a < b ? x <= b : x >= b; x += a < b ? 1 : -1) DUONG_O.push([x, y]) }; cot(6, 14, 8); hang(8, 5, 0); DUONG_O.push([0, 7]); hang(6, 0, 6); cot(6, 5, 0); DUONG_O.push([7, 0]); cot(8, 0, 6); hang(6, 9, 14); DUONG_O.push([14, 7]); hang(8, 14, 8); cot(8, 9, 14); DUONG_O.push([7, 14]) }
const LEN = [k => [7, 13 - k], k => [1 + k, 7], k => [7, 1 + k], k => [13 - k, 7]], SAN = [[0, 9], [0, 0], [9, 0], [9, 9]]
export const choNgua = (mau, p, i) => p < 0 ? [SAN[mau][0] + 1.5 + (i % 2) * 2, SAN[mau][1] + 1.5 + (i >> 1) * 2] : p < DUONG ? DUONG_O[oThat(mau, p)] : LEN[mau](p - DUONG)
const NGUA = '<path d="M.24 .92H.78C.75 .68 .82 .5 .73 .3 .68 .2 .6 .14 .52 .12L.48 .02.4 .13C.28 .19 .2 .33 .13 .45 .1 .54 .2 .61 .28 .56L.43 .51C.43 .65 .27 .7 .24 .92Z"/><circle cx=".42" cy=".29" r=".045" fill="#fff" stroke="none"/>'
const CHAM = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }
const xiNgau = x => `<svg viewBox="0 0 40 40" aria-label="${x ? 'Được ' + x : 'Xí ngầu'}"><rect x="1.500" y="1.500" width="37" height="37" rx="9" fill="#fff" stroke="#e6b4be" stroke-width="3"/>${(CHAM[x] || []).map(([a, b]) => `<circle cx="${10 + a * 10}" cy="${10 + b * 10}" r="${x === 1 ? 5 : 3.6}" fill="${x === 1 || x === 4 ? '#c24c6c' : '#6b3a4c'}"/>`).join('')}</svg>`

export function taoTroChoi(X) {
    const { h, nut, tin } = X, M = X.M, man = h('section', 'tro-choi'), chip = nut('', 'tc-moi', () => { if (chip.dataset.tc) mo(chip.dataset.tc) }); man.hidden = chip.hidden = true; man.id = 'tro-choi'; (X.noi || document.body).append(chip, man)
    const rieng = {}, tam = {}, daThay = {}, daBao = new Set(), bong = new Map(), TOC = X.toc || 1, ngu = ms => new Promise(f => setTimeout(f, ms * TOC))
    let xem = null, dau = '', dangGhi = false, chieu = 0, chonO = null, dangLuat = false, tatDung = false, choMay = {}, moiLuc = 0
    const p = () => M?.nha && M.phong?.daVao ? M.phong : null, toi = () => X.khoa(), nay = () => Date.now() + (M?.lech || 0), khoaTen = s => M?.khoaTen ? M.khoaTen(String(s || '')) : String(s)
    const phien = M?.phien || 'may', boQua = new Set(), online = g => !g.m && (g.k === toi() && g.s === phien || !!p()?.nguoi().some(([, v]) => khoaTen(v.ten) === g.k)), kho2 = () => p()?.S?.d?.don?.d2 || {}
    /* Bàn mới nhất của một trò. Bàn mà mọi người đã thoát hết thì coi như trống */
    function docGoc(tc) {
        if (!p()) return rieng[tc] || { v: 0, tt: 'trong' }; const ds = kho2().ban?.[tc] || {}, k = Object.keys(ds).sort().at(-1); let b = null; try { b = k ? JSON.parse(ds[k]) : null } catch { } if (!b || !Number.isInteger(b.v)) b = { v: k ? +k.slice(1) || 0 : 0, tt: 'trong' }
        if (tam[tc]) { if (tam[tc].v > b.v) return tam[tc]; delete tam[tc] } return b
    }
    const hopLe = b => b.tt === 'trong' || Array.isArray(b.ghe) && TRO[b.tc] && (b.tt === 'cho' || !!b.van)
    function doc(tc) { const b = docGoc(tc); return !hopLe(b) || b.tt !== 'trong' && !b.ghe.some(g => !g.m && online(g)) && nay() - b.l > 25000 ? { v: b.v, tt: 'trong' } : b }
    async function ghi(tc, cu, moi) {
        if (dangGhi) return false; moi = { ...moi, v: cu.v + 1, tc, l: Math.round(nay()) }; const q = p(); if (!q) { rieng[tc] = moi; capNhat(); return true }
        dangGhi = true; tam[tc] = moi; capNhat(); const so = n => 'v' + String(n).padStart(7, '0'); try { const ok = await q.taoMoi(`d/don/d2/ban/${tc}/${so(moi.v)}`, JSON.stringify(moi)); if (!ok) { delete tam[tc]; return false } if (moi.v > 4) q.ghiGop(`d/don/d2/ban/${tc}`, { [so(moi.v - 4)]: null }).catch(() => { }); return true } catch { delete tam[tc]; tin('Mạng chập chờn, bấm lại nhé'); return false } finally { dangGhi = false; capNhat() }
    }
    const gheToi = b => b.ghe?.findIndex(g => !g.m && g.k === toi() && g.s === phien) ?? -1, maMoi = () => Math.random().toString(36).slice(2, 9)
    /* Vào bàn, rời bàn, bắt đầu */
    // Trùng lúc với nước đi của người khác thì đợi chút rồi làm lại
    const lamLai = async (f, xong, dung) => { for (let lan = 0; lan < 5; lan++) { if (await f() === null || xong()) return; if (dung?.()) return; await new Promise(q => setTimeout(q, 250)) } }, ngoi = async tc => { await lamLai(() => man.hidden ? null : ngoi1(tc), () => gheToi(doc(tc)) >= 0, () => man.hidden); if (man.hidden) await roiHet() }, roi = tc => lamLai(() => roi1(tc), () => gheToi(doc(tc)) < 0)
    async function ngoi1(tc) {
        for (const k in TRO) if (k !== tc && gheToi(doc(k)) >= 0) await roi(k); const b = doc(tc), g = { k: toi(), ten: X.ten(), s: phien }, cu = b.ghe?.findIndex(q => !q.m && q.k === toi() && !online(q)) ?? -1; if (gheToi(b) >= 0) return
        if (cu >= 0 && b.tt !== 'xong') return ghi(tc, b, { ...b, ghe: b.ghe.map((q, j) => j === cu ? g : q) }); if (b.tt === 'trong' || b.tt === 'xong') return ghi(tc, b, { id: maMoi(), tt: 'cho', ghe: [g], chu: g.ten, chon: TRO[tc].chon?.[0][1] }); if (b.tt === 'cho' && b.ghe.length < TRO[tc].max) return ghi(tc, b, { ...b, ghe: [...b.ghe, g] })
        const i = b.tt === 'choi' ? b.ghe.findIndex(q => q.m) : -1; if (i >= 0) return ghi(tc, b, { ...b, ghe: b.ghe.map((q, j) => j === i ? g : q) }); tin('Bàn đang đủ người rồi'); return null
    }
    async function roi1(tc) {
        const b = doc(tc), i = gheToi(b); if (i < 0) return; const con = b.ghe.some((g, j) => j !== i && !g.m && online(g)); if (!con) return ghi(tc, b, { tt: 'trong' })
        return ghi(tc, b, { ...b, ghe: b.tt === 'cho' ? b.ghe.filter((_, j) => j !== i) : b.ghe.map((g, j) => j === i ? { m: 1, ten: TEN_MAY.find(t => !b.ghe.some(q => q.ten === t)) } : g) })
    }
    const themMay = (tc, b) => ghi(tc, b, { ...b, ghe: [...b.ghe, { m: 1, ten: TEN_MAY.find(t => !b.ghe.some(g => g.ten === t)) }] })
    function batDau(tc, b) { const ghe = [...b.ghe]; while (ghe.length < TRO[tc].min) ghe.push({ m: 1, ten: TEN_MAY.find(t => !ghe.some(g => g.ten === t)) }); return ghi(tc, b, { ...b, id: maMoi(), tt: 'choi', ghe, van: TRO[tc].moi(ghe.length, b.chon) }) }
    /* Đi một nước. Người ghi được nước cuối thì lo phần thưởng, nên chỉ thưởng đúng một lần */
    async function di(tc, b, ghe, n) {
        const van = TRO[tc].di(b.van, ghe, n); if (!van || dangGhi) return; const ok = await ghi(tc, b, { ...b, van, tt: van.xong ? 'xong' : 'choi' }); if (!ok || !van.xong) return
        const nguoi = van.xong.map(i => b.ghe[i]).filter(g => !g.m); if (!nguoi.length) return; X.thuong(THUONG); const q = p(); if (q && van.xong.length < b.ghe.length) for (const g of nguoi) q.ghiGop(`d/don/d2/thang/${g.k}`, { ten: g.ten, n: { '.sv': { increment: 1 } } }).catch(() => { })
    }
    const toiDi = n => { const b = doc(xem), i = gheToi(b); if (b.tt === 'choi' && b.van.luot === i && Date.now() > chieu) { chonO = null; di(xem, b, i, n) } }
    /* Nhịp nửa giây: máy đi, đi hộ người mất mạng, lời rủ chơi */
    function nhip() {
        if (tatDung) return; let moi = null
        for (const tc in TRO) {
            const b = doc(tc), i = gheToi(b); if (b.tt === 'cho' && i < 0 && !boQua.has(b.id) && b.ghe.length < TRO[tc].max && b.ghe.some(g => !g.m && online(g))) { if (!daBao.has(b.id)) { daBao.add(b.id); moiLuc = Date.now(); if (man.hidden) X.reo?.() } if (Date.now() - moiLuc < 60000) moi = [tc, `${b.ghe.find(online).ten} rủ chơi ${TRO[tc].ten}`] }
            if (i < 0 || b.tt !== 'choi') continue; const g = b.ghe[b.van.luot];
            if (!g.m && online(g)) { delete choMay[tc]; continue } const lai = b.ghe.find(q => !q.m && online(q)); if (!lai || lai.k !== toi() || lai.s !== phien || dangGhi) continue
            const c = choMay[tc]?.v === b.v ? choMay[tc] : (choMay[tc] = { v: b.v, luc: Math.max(Date.now(), xem === tc ? chieu : 0) + (tc === 'lat' ? 1300 : tc === 'ngua' ? 700 : 1000) * TOC }); if (Date.now() >= c.luc) { delete choMay[tc]; di(tc, b, b.van.luot, TRO[tc].may(b.van, 0.2)) }
        }
        chip.hidden = !moi || !man.hidden || !X.san() || !X.duoc(); if (moi) { chip.textContent = moi[1]; chip.dataset.tc = moi[0] } if (!man.hidden) capNhat()
    }
    /* Nói chuyện bằng hình */
    function noi(c) { bong.set(toi(), { c, luc: Date.now(), l: 0 }); p()?.ghiGop('d/don/d2/noi', { [toi()]: JSON.stringify({ c, l: Math.round(nay()) }) }).catch(() => { }); capNhat() }
    function docNoi() { const ds = kho2().noi || {}; for (const k in ds) { if (k === toi()) continue; let v; try { v = JSON.parse(ds[k]) } catch { continue } if (![...CAM, ...CAU].includes(v?.c) || !(v.l > nay() - 8000) || bong.get(k)?.l === v.l) continue; bong.set(k, { c: v.c, l: v.l, luc: Date.now() }) } for (const [k, b] of bong) if (Date.now() - b.luc > NOI_LAU && !b.het) b.het = true }

    /* ===== Màn hình ===== */
    const the = (lop, html) => { const e = h('div', lop); e.innerHTML = html; return e }, anhGhe = g => { const u = !g.m && X.anhNguoi?.(g.k), o = h('span', 'tc-mat'); if (u) { const i = new Image(); i.src = u; i.alt = ''; o.append(i) } else o.textContent = g.m ? '🤖' : g.ten[0].toUpperCase(); return o }
    function veGhe(tc, b) {
        const ds = b.ghe.map((g, i) => { const dang = b.tt === 'choi' && b.van.luot === i, e = h('div', 'tc-ghe' + (dang ? ' dang' : '') + (b.van?.xong?.includes(i) ? ' thang' : ''), anhGhe(g), h('b', '', g.ten)), d = b.van ? diemGhe(tc, b.van, i) : ''; if (tc === 'ngua' && b.van) e.style.setProperty('--m', MAU_NGUA[b.van.mau[i]]); if (tc === 'caro' && b.van) e.append(h('i', 'tc-quan q' + i)); else if (d !== '') e.append(h('i', '', String(d))); if (!g.m && !online(g)) e.append(h('small', '', 'đang vắng')); const n = !g.m && bong.get(g.k); if (n && !n.het) e.append(h('em', n.c.length > 2 ? 'chu' : '', n.c)); return e })
        return h('div', 'tc-hang n' + b.ghe.length, ...ds)
    }
    function veSanh() {
        const the4 = Object.entries(TRO).map(([tc, T]) => { const b = doc(tc), i = gheToi(b), nguoi = (b.ghe || []).filter(g => !g.m).map(g => g.ten).join(', '), tr = i >= 0 ? 'Bạn đang ở bàn này' : b.tt === 'cho' ? `${nguoi} đang đợi` : b.tt === 'choi' ? `${nguoi} đang chơi` : T.min === T.max ? `${T.min} người` : `${T.min} đến ${T.max} người`, e = nut('', 'tc-the ' + tc + (b.tt === 'cho' ? ' doi' : ''), () => mo(tc)); e.append(the('tc-hinh', HINH[tc]), h('b', '', T.ten), h('span', '', T.ta), h('small', '', tr)); return e })
        const xh = Object.values(kho2().thang || {}).filter(v => v?.n > 0).sort((a, b) => b.n - a.n).slice(0, 4), con = [h('div', 'tc-luoi', ...the4)]; if (xh.length) con.push(h('div', 'tc-xh', h('b', '', 'Thắng nhiều nhất'), ...xh.map((v, i) => h('span', '', `${['🥇', '🥈', '🥉', '⭐'][i]} ${String(v.ten).slice(0, 20)}: ${v.n}`))))
        con.push(h('p', 'tc-ghi', `Chơi vui, không đặt cược. Thắng một ván cả trại được ${THUONG} xu. Thiếu người thì có máy chơi cùng.`)); return con
    }
    function veCho(tc, b) {
        const T = TRO[tc], i = gheToi(b), con = [the('tc-hinh to ' + tc, HINH[tc])]; if (b.tt === 'trong' || b.tt === 'xong' && i < 0) return [...con, h('p', 'tc-loi', T.ta), nut('Mở bàn', 'tc-nut chinh', () => ngoi(tc))]
        con.push(veGhe(tc, b)); if (i < 0) return [...con, h('p', 'tc-loi', `${b.chu} đang đợi bạn chơi cùng`), nut('Ngồi vào', 'tc-nut chinh', () => ngoi(tc))]
        const du = b.ghe.length >= T.max; con.push(h('p', 'tc-loi', b.ghe.length > 1 ? 'Đủ người thì bắt đầu nhé' : p() ? 'Đang đợi người nhà vào. Bắt đầu luôn thì chơi với máy.' : 'Chưa có mạng nên bạn chơi với máy nhé.')); if (T.chon) con.push(h('div', 'tc-chon', ...T.chon.map(([ten, v]) => { const q = nut(`${ten} (${v} ngựa)`, b.chon === v ? 'chon' : '', () => ghi(tc, b, { ...b, chon: v })); q.setAttribute('aria-pressed', b.chon === v); return q })))
        con.push(nut(b.ghe.length < T.min ? 'Bắt đầu với máy' : 'Bắt đầu', 'tc-nut chinh', () => batDau(tc, doc(tc)))); if (!du && T.max > 2) con.push(nut('Thêm một máy', 'tc-nut', () => themMay(tc, doc(tc)))); con.push(nut('Rời bàn', 'tc-nut nhe', () => roi(tc))); return con
    }
    const VE = {
        quan(b, v, i, luot, anh) {
            const dich = i === 1 ? 6 : 0, e = h('div', 'bq' + (luot ? ' luot' : '')), veO = vi => {
                const k = (vi + dich) % 12, o = v.o[k], q = laQuan(k), cuaToi = !q && vi >= 1 && vi <= 5, c = h(cuaToi ? 'button' : 'div', `bq-o v${vi}` + (q ? ' quan' : '') + (anh?.vi === k ? ' vi' : '') + (anh?.an && anh.vi === k ? ' an' : '') + (luot && cuaToi && o.d ? ' duoc' : '') + (chonO === k ? ' chon' : '')); c.innerHTML = daCuoi(o, k); c.append(h('b', '', String(o.d + o.q * 10))); if (anh?.an && anh.vi === k) c.append(h('em', '', '+' + anh.an))
                if (cuaToi) { c.type = 'button'; c.setAttribute('aria-label', `Ô ${vi}, ${o.d} quân`); c.onclick = () => { if (!luot || !o.d) return; chonO = chonO === k ? null : k; dau = ''; capNhat() }; if (chonO === k && luot) c.classList.add('chon') } return c
            }; for (let vi = 0; vi < 12; vi++) e.append(veO(vi)); const nh = h('div', 'bq-huong'); if (luot && chonO !== null) nh.append(nut('⬅ Rải sang trái', 'tc-nut chinh', () => toiDi({ o: chonO, h: -1 })), nut('Rải sang phải ➡', 'tc-nut chinh', () => toiDi({ o: chonO, h: 1 }))); else nh.append(h('p', 'tc-loi', luot ? 'Chọn một ô ở hàng dưới của bạn' : '')); return [e, nh]
        },
        ngua(b, v, i, luot, anh) {
            let s = `<rect width="15" height="15" rx=".7" fill="#fff8ee"/>`; for (let m = 0; m < 4; m++) { const [x, y] = SAN[m], coi = v.mau.includes(m); s += `<g opacity="${coi ? 1 : 0.35}"><rect x="${x + 0.25}" y="${y + 0.25}" width="5.500" height="5.500" rx="1" fill="${MAU_NGUA[m]}"/><rect x="${x + 0.95}" y="${y + 0.95}" width="4.100" height="4.100" rx=".8" fill="#fff" opacity=".82"/></g>` }
            DUONG_O.forEach(([x, y], k) => { const m = k % 14 === 0 ? k / 14 : -1; s += `<circle cx="${x + 0.5}" cy="${y + 0.5}" r=".42" fill="${m >= 0 ? MAU_NGUA[m] : '#fff'}" stroke="${m >= 0 ? MAU_NGUA[m] : '#dfb9b4'}" stroke-width=".07"/>` }); for (let m = 0; m < 4; m++) for (let k = 0; k < 6; k++) { const [x, y] = LEN[m](k); s += `<rect x="${x + 0.1}" y="${y + 0.1}" width=".8" height=".8" rx=".2" fill="${MAU_NGUA[m]}" opacity=".78"/><text x="${x + 0.5}" y="${y + 0.71}" font-size=".56" text-anchor="middle" fill="#fff" font-weight="700">${k + 1}</text>` }
            s += '<path d="M7.500 7.080l.13 .28 .3 .03-.23 .2 .07 .3-.27-.16-.27 .16 .07-.3-.23-.2 .3-.03z" fill="#e0a21c" transform="translate(-3.750 -3.750) scale(1.500)"/>'
            const nuoc = luot && v.x !== null ? TRO.ngua.cacNuoc(v).map(n => n.i) : [], ds = []; v.ng.forEach((d, g) => d.forEach((q, j) => { const m = v.mau[g], dc = anh && anh.g === g && anh.i === j ? anh.p : q, [x, y] = choNgua(m, dc, j), di = g === i && nuoc.includes(j); ds.push([y, `<g class="con${di ? ' di' : ''}"${di ? ` data-i="${j}" role="button" tabindex="0" aria-label="Đi ngựa ${j + 1}"` : ''} transform="translate(${x} ${y - 0.18})">${di ? '<circle cx=".5" cy=".62" r=".78" class="vong"/>' : ''}<ellipse cx=".5" cy=".96" rx=".36" ry=".12" fill="#6b3a4c" opacity=".25"/><g fill="${MAU_NGUA[m]}" stroke="#fff" stroke-width=".07" stroke-linejoin="round" transform="translate(-.08 -.1) scale(1.160)">${NGUA}</g>${di ? '<circle cx=".5" cy=".6" r="1.050" fill="transparent"/>' : ''}</g>`]) })); s += ds.sort((a, b) => a[0] - b[0]).map(d => d[1]).join('')
            const e = the('bn', `<svg viewBox="0 0 15 15">${s}</svg>`); e.onclick = k => { const g = k.target.closest?.('[data-i]'); if (g) toiDi({ i: +g.dataset.i }) }; e.onkeydown = k => { if (k.key === 'Enter' && k.target.dataset?.i) toiDi({ i: +k.target.dataset.i }) }
            const gieo = luot && v.x === null && !anh, x = anh?.x ?? v.x ?? v.cuoi?.x, d = nut('', 'xn' + (gieo ? ' gieo' : '') + (anh?.lac ? ' lac' : ''), () => { if (gieo) toiDi({ gieo: 1 }) }); d.innerHTML = xiNgau(x) + (gieo ? '<span>Gieo</span>' : ''); d.disabled = !gieo; const c = v.cuoi, ten = c && b.ghe[c.g]?.ten
            return [e, h('div', 'bn-duoi', d, h('p', 'tc-loi', anh ? '' : gieo ? 'Bấm để gieo xí ngầu' : luot ? 'Chạm vào con ngựa muốn đi' : c?.het ? `${ten} gieo được ${c.x}, chưa đi được` : c?.da ? `${ten} đá ngựa của ${b.ghe[c.da[0]].ten}!` : ''))]
        },
        caro(b, v, i, luot) { const e = h('div', 'bc' + (luot ? ' luot' : '')); for (let k = 0; k < CANH * CANH; k++) { const q = v.o[k], o = h('button', q === '.' ? '' : 'co q' + q + (v.cuoi === k ? ' cuoi' : '') + (v.day?.includes(k) ? ' day' : '')); o.type = 'button'; o.dataset.k = k; o.setAttribute('aria-label', `Hàng ${Math.floor(k / CANH) + 1} cột ${k % CANH + 1}`); e.append(o) } e.onclick = k => { const o = k.target.closest('button'); if (o && luot) toiDi({ i: +o.dataset.k }) }; return [e] },
        lat(b, v, i, luot) { const e = h('div', 'bl' + (luot ? ' luot' : '')); v.t.forEach((t, k) => { const mo = v.cua[k] >= 0 || v.lat.includes(k), o = h('button', (mo ? 'ngua' : '') + (v.cua[k] >= 0 ? ' trung' : '') + (v.cuoi === k ? ' cuoi' : '')); o.type = 'button'; o.innerHTML = `<span class="lung">🌸</span><span class="mat">${mo ? HINH_THE[t] : ''}</span>`; o.setAttribute('aria-label', mo ? 'Thẻ ' + HINH_THE[t] : `Thẻ úp ${k + 1}`); o.onclick = () => { if (luot) toiDi({ i: k }) }; e.append(o) }); return [e] },
    }
    function daCuoi(o, k) { let s = o.q ? `<ellipse cx="50" cy="50" rx="${o.d ? 21 : 26}" ry="${o.d ? 28 : 34}" fill="#c24c6c" stroke="#fff" stroke-width="3"/><ellipse cx="43" cy="38" rx="7" ry="10" fill="#fff" opacity=".35"/>` : ''; const n = Math.min(o.d, 14); for (let j = 0; j < n; j++) { const a = j * 2.4 + k, r = (o.q ? 33 : 0) + (o.q ? 3 : 11) * Math.sqrt(o.q ? j % 3 : j + (n > 1 ? 0.5 : 0)); s += `<circle cx="${50 + Math.cos(a) * r}" cy="${50 + Math.sin(a) * r}" r="9.500" fill="${PEB[(j + k) % 6]}" stroke="#7a4a35" stroke-width="1.300"/>` } return `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>` }
    function veKetQua(tc, b) {
        const x = b.van.xong, i = gheToi(b), hoa = x.length === b.ghe.length, nguoi = x.some(k => !b.ghe[k].m), e = h('div', 'tc-kq' + (x.includes(i) && !hoa ? ' thang' : ''), h('strong', '', hoa ? 'Hoà rồi!' : x.includes(i) ? 'Bạn thắng rồi!' : `${x.map(k => b.ghe[k].ten).join(' và ')} thắng!`)); if (nguoi) e.append(h('p', '', `Cả trại được ${THUONG} xu`))
        if (i >= 0) e.append(nut('Chơi ván nữa', 'tc-nut chinh', () => batDau(tc, doc(tc)))); else e.append(nut('Mở bàn mới', 'tc-nut chinh', () => ngoi(tc))); return e
    }
    /* Chiếu lại nước vừa đi */
    function chieuLai(tc, cu, b) {
        const c = b.van.cuoi, thoi = () => xem !== tc || man.hidden || daThay[tc]?.v !== b.v, ve = (van, anh) => veBan(tc, { ...b, tt: 'choi', van }, anh); if (tc === 'quan' && c) { const ds = raiQuan(cu.van, c).buoc, t = Math.max(130, Math.min(260, 6500 / ds.length)); chieu = Date.now() + (ds.length * t + 2500) * TOC; (async () => { for (const s of ds) { if (thoi()) return; ve({ ...cu.van, o: s.o }, s); await ngu(s.an ? t + 350 : t) } chieu = 0; dau = ''; capNhat() })(); return true }
        if (tc === 'ngua' && c) { const gieo = c.i === undefined, q = c.tu < 0 ? [c.den] : Array.from({ length: c.den - c.tu }, (_, k) => c.tu + 1 + k); chieu = Date.now() + (gieo ? 1100 : q.length * 150 + 700) * TOC; (async () => { if (gieo) for (let k = 0; k < 6; k++) { if (thoi()) return; ve(cu.van, { x: 1 + (k * 5 + c.x) % 6, lac: 1 }); await ngu(85) } else for (const d of q) { if (thoi()) return; ve(cu.van, { g: c.g, i: c.i, p: d, x: c.x }); await ngu(150) } chieu = 0; dau = ''; capNhat() })(); return true } return false
    }
    function veBan(tc, b, anh) {
        const i = gheToi(b), luot = b.tt === 'choi' && !anh && b.van.luot === i, con = [veGhe(tc, b), h('div', 'tc-ban ' + tc, ...VE[tc](b, b.van, i, luot, anh))]; if (b.tt === 'xong') con.push(veKetQua(tc, b)); else { const g = b.ghe[b.van.luot]; con.push(h('p', 'tc-luot' + (luot ? ' toi' : ''), anh ? '\u00a0' : luot ? 'Tới lượt bạn' : `Đợi ${g.ten}${tc === 'ngua' ? ` (${TEN_MAU[b.van.mau[b.van.luot]]})` : ''}`)) }
        if (i >= 0) con.push(h('div', 'tc-noi', ...CAM.map(c => { const q = nut(c, '', () => noi(c)); q.setAttribute('aria-label', 'Gửi ' + c); return q }), ...CAU.map(c => nut(c, 'chu', () => noi(c)))), nut('Rời bàn', 'tc-nut nhe', () => roi(tc))); else if (b.tt === 'choi' && b.ghe.some(g => g.m || g.k === toi() && !online(g))) con.push(nut('Vào chơi', 'tc-nut chinh', () => ngoi(tc))); datRuot('ban ' + tc, con)
    }
    const dauMan = h('div', 'tc-dau'), ruot = h('div', 'tc-ruot'); man.append(dauMan, ruot)
    function datRuot(lop, con) { const cu = ruot.scrollTop, giu = ruot.dataset.lop === lop; ruot.className = 'tc-ruot ' + lop; ruot.dataset.lop = lop; ruot.replaceChildren(...con); ruot.scrollTop = giu ? cu : 0 }
    function veDau() { const ten = h('h2', '', xem ? TRO[xem].ten : 'Casino Thị Cà'), ds = xem ? [nut('‹ Sảnh', 'tc-lui', () => mo(null)), ten, nut('Luật', 'tc-lui', () => { dangLuat = !dangLuat; dau = ''; capNhat() })] : [ten]; dauMan.replaceChildren(...ds, nut('Đóng', 'tc-lui', dong)) }
    function capNhat() {
        docNoi(); if (man.hidden) return; const b = xem ? doc(xem) : null, noiNay = [...bong].filter(([, v]) => !v.het).map(([k, v]) => k + v.c + v.luc).join(), chuKy = xem ? JSON.stringify([xem, b, dangLuat, chonO, noiNay, b.ghe?.map(g => g.m || online(g)), toi(), !!p()]) : JSON.stringify([Object.keys(TRO).map(k => { const q = doc(k); return [q.v, q.tt, gheToi(q)] }), kho2().thang, toi()])
        if (chuKy === dau) return; const cu = xem && daThay[xem]; if (xem) { const moi = cu?.id === b.id && b.v === cu.v + 1 && b.van && cu.van && JSON.stringify(b.van) !== JSON.stringify(cu.van); if (!cu || cu.v !== b.v || cu.id !== b.id) daThay[xem] = b; if (moi) chonO = null; if (moi && !dangLuat && chieuLai(xem, cu, b)) { dau = chuKy; return } if (Date.now() < chieu && !dangLuat) return } dau = chuKy
        if (!xem) return datRuot('sanh', veSanh()); if (dangLuat) return datRuot('luat', [...LUAT[xem].map(c => h('p', '', c)), nut('Hiểu rồi', 'tc-nut chinh', () => { dangLuat = false; dau = ''; capNhat() })])
        if (b.tt === 'choi' || b.tt === 'xong') veBan(xem, b); else datRuot('cho', veCho(xem, b))
    }
    function mo(tc = null) { if (!X.san() || X.khoaMo()) return; if (man.hidden) X.khiMo?.(); xem = TRO[tc] ? tc : null; dangLuat = false; chonO = null; chieu = 0; dau = ''; if (xem) daThay[xem] = doc(xem); man.hidden = false; chip.hidden = true; veDau(); capNhat() }
    /* Đóng là rời bàn luôn, máy chơi nốt cho người còn lại. Đang gửi dở nước đi thì đợi gửi xong rồi rời */
    async function roiHet() { for (let lan = 0; lan < 30 && man.hidden; lan++) { const ds = Object.keys(TRO).filter(tc => gheToi(doc(tc)) >= 0); if (!ds.length) return; for (const tc of ds) { const b = doc(tc); boQua.add(b.id); await roi(tc) } await new Promise(f => setTimeout(f, 200)) } }
    function dong() { man.hidden = true; xem = null; X.khiDong?.(); return roiHet() }
    addEventListener('keydown', e => { if (!man.hidden && e.code === 'Escape') dong() }); const hen = setInterval(nhip, Math.max(50, 400 * TOC))
    return { mo, dong, noi, doc, ngoi, roi, di: toiDi, batDau: tc => batDau(tc, doc(tc)), nhip, get dangMo() { return !man.hidden }, get chieu() { return Date.now() < chieu }, bo() { tatDung = true; clearInterval(hen); man.remove(); chip.remove() } }
}
const HINH = {
    quan: `<svg viewBox="0 0 120 74"><rect x="5" y="9" width="110" height="56" rx="28" fill="#e2b483" stroke="#a8744d" stroke-width="4"/><path d="M33 9v56M87 9v56M33 37h54M51 9v56M69 9v56" stroke="#a8744d" stroke-width="3"/><ellipse cx="19" cy="37" rx="7" ry="12" fill="#c24c6c"/><ellipse cx="101" cy="37" rx="7" ry="12" fill="#c24c6c"/>${[[40, 20], [45, 27], [58, 22], [62, 28], [76, 20], [81, 27], [41, 50], [59, 48], [63, 55], [77, 50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${PEB[i % 6]}" stroke="#7a4a35"/>`).join('')}</svg>`,
    ngua: `<svg viewBox="0 0 120 74">${[[8, 0], [34, 2], [60, 1]].map(([x, m]) => `<g transform="translate(${x} 10) scale(56)" fill="${MAU_NGUA[m]}" stroke="#fff" stroke-width=".05" stroke-linejoin="round">${NGUA}</g>`).join('')}<g transform="translate(84 34) rotate(12) scale(.8)">${xiNgau(6).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`,
    caro: `<svg viewBox="0 0 120 74"><path d="M46 6v62M74 6v62M18 26h84M18 48h84" stroke="#e6b4be" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke-width="6" stroke-linecap="round"><path d="M26 10l11 11M37 10l-11 11M54 31l12 12M66 31l-12 12M83 53l12 12M95 53l-12 12" stroke="#c24c6c"/><circle cx="60" cy="15" r="6.500" stroke="#4f8a3c"/><circle cx="89" cy="37" r="6.500" stroke="#4f8a3c"/></g></svg>`,
    lat: `<svg viewBox="0 0 120 74">${[[14, -9, '🐷'], [44, 0, ''], [74, 9, '🐷']].map(([x, g, c]) => `<g transform="rotate(${g} ${x + 16} 40)"><rect x="${x}" y="12" width="32" height="48" rx="7" fill="${c ? '#fff' : '#c24c6c'}" stroke="#e6b4be" stroke-width="3"/><text x="${x + 16}" y="44" font-size="20" text-anchor="middle">${c || '🌸'}</text></g>`).join('')}</svg>`,
}
