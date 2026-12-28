// Địa chỉ nơi giữ ván chơi chung (Firebase Realtime Database). Để trống thì chỉ chơi được với máy
const MAY_CHU = ''
const MANG_TP = (() => {
    const thu = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('mc')
    const goc = thu || MAY_CHU, KY_TU = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', so = () => Math.random() * 4294967296 >>> 0
    const ngu = ms => new Promise(r => setTimeout(r, ms))
    async function goi(duong, o = {}) { const k = new AbortController(), t = setTimeout(() => k.abort(), 9000); try { return await fetch(`${goc}/phong/${duong}.json`, { ...o, signal: k.signal, cache: 'no-store' }) } finally { clearTimeout(t) } }
    async function doc(ma) { const r = await goi(`${ma}/g`); if (!r.ok) throw new Error('mang'); const j = await r.json(); return j && JSON.parse(j.s) }
    const ghi = (ma, s) => goi(`${ma}/g`, { method: 'PUT', body: JSON.stringify({ v: s.v, s: JSON.stringify(s), t: { '.sv': 'timestamp' } }) })

    // Phòng trên mạng. Máy chủ chỉ nhận bản có số thứ tự kế tiếp, ai tới sau thì đọc lại rồi thử lại
    function phongMang(ma, khi) {
        let s = null, nguon = null, dong = false, luc = 0
        const nhan = (m) => { if (m && (!s || m.v > s.v)) { s = m; khi.doi(s) } }
        const moi = (d) => { if (d) nhan(JSON.parse(d.s)) }
        function nghe() {
            if (dong) return; if (nguon) nguon.close()
            nguon = new EventSource(`${goc}/phong/${ma}.json`); luc = Date.now()
            nguon.onopen = () => { luc = Date.now(); khi.mang(true) }
            nguon.onerror = () => { khi.mang(false); if (nguon.readyState === 2) setTimeout(nghe, 2500) }
            nguon.addEventListener('keep-alive', () => { luc = Date.now() })
            const doc = (e) => {
                luc = Date.now(); const { path, data } = JSON.parse(e.data); if (!data) return
                if (path === '/') { moi(data.g) } else if (path === '/g') moi(data)
                else if (path.startsWith('/bc/') && data.k !== undefined) khi.noi(path.slice(4), data.k)
            }
            nguon.addEventListener('put', doc); nguon.addEventListener('patch', doc)
        }
        // Điện thoại tắt màn hình hay làm đứt đường nghe, mở lại thì nối lại ngay
        const thuc = () => { if (document.visibilityState === 'visible') { nghe(); doc(ma).then(nhan).catch(() => {}) } }
        const canh = setInterval(() => { if (Date.now() - luc > 75000) nghe() }, 10000)
        document.addEventListener('visibilitychange', thuc); addEventListener('online', thuc)
        async function gui(a) {
            a = { ...a, r: so() }
            for (let i = 0; i < 7; i++) {
                try {
                    if (!s || i) nhan(await doc(ma)); if (!s) return false
                    if (s.rc.includes(a.r)) return true
                    const m = LUAT.lam(s, a); if (!m) return false
                    if ((await ghi(ma, m)).ok) { nhan(m); return true }
                } catch { khi.mang(false) }
                await ngu(120 + Math.random() * 250 * (i + 1))
            }
            return false
        }
        nghe()
        return { ma, gui, noi: (id, k) => goi(`${ma}/bc/${id}`, { method: 'PUT', body: JSON.stringify({ k, t: { '.sv': 'timestamp' } }) }).catch(() => {}), dong() { dong = true; if (nguon) nguon.close(); clearInterval(canh); document.removeEventListener('visibilitychange', thuc); removeEventListener('online', thuc) } }
    }
    async function taoPhong() {
        for (let i = 0; i < 5; i++) { const ma = Array.from({ length: 5 }, () => KY_TU[Math.random() * KY_TU.length | 0]).join(''); if (await doc(ma)) continue; const s = LUAT.phongMoi(); s.v = 1; s.rnd = so(); if ((await ghi(ma, s)).ok) return ma }
        throw new Error('mang')
    }
    // Phòng chơi với máy, nằm ngay trên điện thoại
    function phongMay(khi) { let s = LUAT.phongMoi(); s.rnd = so(); return { ma: null, async gui(a) { const m = LUAT.lam(s, { ...a, r: so() }); if (!m) return false; s = m; khi.doi(s); return true }, noi(id, k) { khi.noi(id, k) }, dong() {} } }
    return { co: !!goc, taoPhong, phongMang, phongMay, doc }
})()
