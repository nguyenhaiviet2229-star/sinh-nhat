// Luật chơi: tiền tính bằng xu, thời gian lớn tính bằng phút thật (tắt game cây vẫn lớn)
/* Tính năng nào mở ở cấp mấy: chỉ cần sửa số cap ở đây. Từng loại cây, con vật, món ăn, đồ trang trí có cấp riêng, thấp hơn cấp của tính năng chứa nó thì tự nâng lên cho bằng */
export const MO = {
    ruong: { ten: 'Trồng cây và bán hàng', ta: 'Gieo hạt, tưới, hái rồi bán lấy xu', bt: '🥕', cap: 1 },
    don: { ten: 'Đơn hàng', ta: 'Gom đủ đồ khách cần, bấm Gửi đơn là có nhiều xu', bt: '📋', cap: 2 },
    dat: { ten: 'Mua thêm đất', ta: 'Chạm bãi cỏ trống để mở thêm ruộng', bt: '🟫', cap: 3 },
    nuoi: { ten: 'Chuồng và vật nuôi', ta: 'Nuôi con vật lớn lên, lấy trứng, sữa, thịt', bt: '🐔', cap: 3 },
    bep: { ten: 'Nấu ăn', ta: 'Nấu nông sản thành món, mang ra phố bán giá cao', bt: '🍳', cap: 4 },
    cayqua: { ten: 'Cây ăn quả', ta: 'Trồng một lần, hái quả nhiều lần', bt: '🌳', cap: 4 },
    pho: { ten: 'Ra phố, tiệm nông sản', ta: 'Đi dạo khu phố, xem các tiệm, gặp bạn bè', bt: '🏪', cap: 1 },
    voi: { ten: 'Vòi tưới tự động', ta: 'Ruộng tự tưới, khỏi phải tưới tay', bt: '💧', cap: 5 },
    trangtri: { ten: 'Trang trí, xây dựng', ta: 'Rào, đèn, hoa, nhà, đặt đâu tuỳ bạn', bt: '🪴', cap: 6 },
    xe: { ten: 'Máy cày', ta: 'Làm 4 ô ruộng một lượt', bt: '🚜', cap: 1 },
    ao: { ten: 'Ao cá', ta: 'Thả cá giống, cho ăn, lớn thì vớt', bt: '🐟', cap: 7 },
    quanao: { ten: 'Tiệm quần áo', ta: 'Tiệm ở phố, mua đồ mới cho nhân vật', bt: '👗', cap: 1 },
    phanbon: { ten: 'Phân bón', ta: 'Mua ở Cửa hàng, bón là cây chín ngay', bt: '💩', cap: 8 },
    nangcap: { ten: 'Nâng cấp dụng cụ', ta: 'Mua ở Cửa hàng, dùng mãi, làm nhanh hơn', bt: '⛏️', cap: 9 },
    pet: { ten: 'Thú cưng', ta: 'Tiệm ở phố, đón thú cưng đi cùng bạn', bt: '🐶', cap: 10 },
    casino: { ten: 'Casino', ta: 'Chơi trò chơi cùng cả nhà ở phố', bt: '🎲', cap: 1 },
}
// Bài hướng dẫn và tính năng của nó, hiện theo đúng thứ tự này. Tên bài đã xem được ghi vào nv.hd nên đừng đổi tên cũ
export const HD = { gieo: 'ruong', ban: 'ruong', xe: 'xe', pho: 'pho', don: 'don', dat: 'dat', nuoi: 'nuoi', bep: 'bep', cayqua: 'cayqua', voi: 'voi', trangtri: 'trangtri', ao: 'ao', quanao: 'quanao', phanbon: 'phanbon', nangcap: 'nangcap', pet: 'pet', casino: 'casino' }
export const sachHd = ds => Array.isArray(ds) ? Object.keys(HD).filter(k => ds.includes(k)) : []
const nangCap = (ds, k) => { for (const d of ds) d.cap = Math.max(d.cap, MO[k].cap) }
export const CAY = {
    xalach: { gia: 0, ban: 2, phut: 0.6, xp: 1, cap: 1 }, carot: { gia: 6, ban: 10, phut: 1.5, xp: 1, cap: 1 }, cucai: { gia: 6, ban: 12, phut: 2.5, xp: 1, cap: 1 },
    dau: { gia: 9, ban: 18, phut: 4, xp: 2, cap: 2 }, khoaitay: { gia: 9, ban: 20, phut: 5, xp: 2, cap: 2 }, luami: { gia: 12, ban: 27, phut: 7, xp: 2, cap: 3 }, hanhtay: { gia: 15, ban: 34, phut: 9, xp: 2, cap: 3 },
    ngo: { gia: 19, ban: 43, phut: 12, xp: 3, cap: 4 }, duachuot: { gia: 23, ban: 52, phut: 15, xp: 3, cap: 4 }, cachua: { gia: 32, ban: 72, phut: 22, xp: 4, cap: 5 }, bapcai: { gia: 39, ban: 88, phut: 28, xp: 4, cap: 5 },
    toi: { gia: 47, ban: 106, phut: 35, xp: 5, cap: 6 }, otchuong: { gia: 58, ban: 131, phut: 45, xp: 5, cap: 6 }, bingo: { gia: 75, ban: 170, phut: 60, xp: 6, cap: 7 }, catim: { gia: 95, ban: 215, phut: 80, xp: 7, cap: 7 },
    suplo: { gia: 115, ban: 259, phut: 100, xp: 8, cap: 8 }, huongduong: { gia: 130, ban: 295, phut: 120, xp: 8, cap: 9 }, nhadam: { gia: 190, ban: 425, phut: 180, xp: 10, cap: 10 }, duahau: { gia: 240, ban: 540, phut: 240, xp: 12, cap: 11 },
    otcay: { gia: 52, ban: 117, phut: 40, xp: 6, cap: 13 }, dauhalan: { gia: 30, ban: 67, phut: 20, xp: 4, cap: 15 }, khoailang: { gia: 135, ban: 305, phut: 120, xp: 10, cap: 17 }, dua: { gia: 245, ban: 550, phut: 240, xp: 14, cap: 19 }, oaihuong: { gia: 58, ban: 131, phut: 45, xp: 7, cap: 21 },
    vietquat: { gia: 105, ban: 235, phut: 90, xp: 10, cap: 24 }, hoahong: { gia: 160, ban: 360, phut: 150, xp: 13, cap: 27 }, nho: { gia: 290, ban: 650, phut: 300, xp: 18, cap: 30 }, thanhlong: { gia: 115, ban: 259, phut: 100, xp: 12, cap: 33 }, mia: { gia: 245, ban: 550, phut: 240, xp: 18, cap: 36 },
    nam: { gia: 75, ban: 170, phut: 60, xp: 10, cap: 40 }, bapcaitim: { gia: 335, ban: 755, phut: 360, xp: 24, cap: 44 }, sen: { gia: 290, ban: 655, phut: 300, xp: 23, cap: 48 }, bivang: { gia: 430, ban: 970, phut: 480, xp: 29, cap: 49 }, carotvang: { gia: 345, ban: 775, phut: 360, xp: 25, cap: 50 },
}
export const QUA = { tao: { ten: 'Táo', ban: 6, phut: 4, xp: 1, gia: 150, cap: 4, mau: '#ee2f22', la: '#58a832' }, cam: { ten: 'Cam', ban: 10, phut: 7, xp: 2, gia: 300, cap: 4, mau: '#ff9a1f', la: '#7cbf3a' },
    dao: { ten: 'Đào', ban: 19, phut: 14, xp: 3, gia: 600, cap: 7, mau: '#ff9a86', la: '#5fae4a' }, luu: { ten: 'Lựu', ban: 36, phut: 28, xp: 5, gia: 1400, cap: 13, mau: '#c8203c', la: '#4f9f3a' }, trung: { ten: 'Trứng gà', ban: 12, xp: 1 }, namcuc: { ten: 'Nấm rừng', ban: 12, xp: 1 }, sua: { ten: 'Sữa bò', ban: 100, xp: 8 }, thitheo: { ten: 'Thịt heo', ban: 22, xp: 1 },
    trungvit: { ten: 'Trứng vịt', ban: 22, xp: 2 }, longtho: { ten: 'Lông thỏ', ban: 50, xp: 4 }, len: { ten: 'Cuộn len', ban: 135, xp: 10 }, suade: { ten: 'Sữa dê', ban: 250, xp: 14 }, mat: { ten: 'Mật ong', ban: 360, xp: 15 }, trungda: { ten: 'Trứng đà điểu', ban: 1100, xp: 30 }, longcong: { ten: 'Lông công', ban: 2200, xp: 45 } }
export const CAY_TOI_DA = 20, laCay = k => !!QUA[k]?.gia
export const NUOI = { ga: { ten: 'Gà', bt: '🐔', sp: 'trung', giaCon: 40, max: 8, gia: 2, ngay: 1, giaChuong: 50, cap: 3 }, heo: { ten: 'Heo', bt: '🐷', sp: 'thitheo', thit: 4, giaCon: 50, max: 6, gia: 8, ngay: 3, giaChuong: 200, cap: 4 }, bo: { ten: 'Bò', bt: '🐮', sp: 'sua', giaCon: 320, max: 5, gia: 15, ngay: 5, giaChuong: 900, cap: 7 },
    vit: { ten: 'Vịt', bt: '🦆', sp: 'trungvit', giaCon: 110, max: 6, gia: 3, ngay: 1, giaChuong: 300, cap: 5 }, tho: { ten: 'Thỏ', bt: '🐰', sp: 'longtho', giaCon: 180, max: 6, gia: 8, ngay: 2, giaChuong: 500, cap: 6 }, cuu: { ten: 'Cừu', bt: '🐑', sp: 'len', giaCon: 600, max: 5, gia: 20, ngay: 4, giaChuong: 2000, cap: 9 },
    de: { ten: 'Dê', bt: '🐐', sp: 'suade', giaCon: 1200, max: 5, gia: 35, ngay: 5, giaChuong: 4000, cap: 12 }, ong: { ten: 'Ong', bt: '🐝', sp: 'mat', giaCon: 1900, max: 6, gia: 45, ngay: 3, giaChuong: 7000, cap: 15 }, dadieu: { ten: 'Đà điểu', bt: '🪶', sp: 'trungda', giaCon: 5500, max: 4, gia: 130, ngay: 6, giaChuong: 14000, cap: 20 }, cong: { ten: 'Công', bt: '🦚', sp: 'longcong', giaCon: 10500, max: 4, gia: 250, ngay: 7, giaChuong: 32000, cap: 27 } }
nangCap(Object.values(NUOI), 'nuoi'); nangCap(Object.values(QUA).filter(d => d.gia), 'cayqua')
// Nuôi tính theo ngày trong game, mỗi ngày 10 phút thật
export const NGAY_PHUT = 7; for (const d of Object.values(NUOI)) d.phut = d.ngay * NGAY_PHUT
// Con mới mua còn nhỏ, cho ăn thì lớn sau LON ngày. Loài có thit: nuôi lấy thịt, lớn thì bắt, mỗi con được bấy nhiêu thịt và không còn trong chuồng nữa. Loài khác: lớn rồi mỗi lần cho ăn được 1 món sau ngay ngày
const LON = { ga: 1, vit: 1, tho: 1, ong: 1, heo: 3, bo: 3, cuu: 2, de: 2, dadieu: 3, cong: 3 }; for (const k in NUOI) { NUOI[k].lon = LON[k]; NUOI[k].phutLon = LON[k] * NGAY_PHUT }
// t.con: từng con mua về {k, tu: lúc cho ăn, luc: lúc lớn}, luc 0 là còn đói. t.dan: số con đã lớn sẵn từ bản trước
export const conCua = (t, k) => (t.con || []).filter(c => c.k === k), soCon = (t, k) => Math.max(0, t.dan[k] || 0) + conCua(t, k).length, conLonRoi = (c, luc) => c.luc > 0 && c.luc <= luc, soLon = (t, k, luc) => Math.max(0, t.dan[k] || 0) + conCua(t, k).filter(c => conLonRoi(c, luc)).length, conDoi = (t, k) => conCua(t, k).filter(c => !c.luc)
export const coCon = (c, luc) => c.luc ? Math.min(1, Math.max(0, (luc - c.tu) / Math.max(1, c.luc - c.tu))) : 0
export const CAP_CUOI = 50, canXp = n => Math.round(30 * n ** 1.4), TUOI_BOT = 0.35, KHOA = 'nt3d'
export const NV0 = { kieuToc: 'ngan', mauToc: '#6b3518', mat: '#4a7a3a', da: 0, doMac: 'yem', mauDo: '#3565b8', mauAo: '#e8553a', kieuMu: 'rom', mauMu: '#d23a22', kieuGiay: 'thethao', mauGiay: '#a5522a', gang: true }
export const NV_NHA = [{ kieuToc: 'bob', mauToc: '#7a4028', mat: '#3a8ad0', doMac: 'hoodie', mauAo: '#ff8fb8', mauQuan: '#fff3dc', kieuMu: 'khong', mauGiay: '#57b7b0' }, { kieuToc: 'haibui', mauToc: '#ff6fa3', mat: '#8a5ad0', doMac: 'hocsinh', mauDo: '#7fb2e8', mauAo: '#d8433a', kieuMu: 'khong', kieuGiay: 'bupbe', mauGiay: '#d8433a' }, { kieuToc: 're', mauToc: '#4a2a1c', mat: '#4f9a4a', doMac: 'hoodie', mauAo: '#ffcf4a', mauQuan: '#3a62a8', kieuMu: 'khong', mauGiay: '#d8433a' }, { kieuToc: 'bim', mauToc: '#e3b98a', mat: '#2f9a8a', doMac: 'vay', mauDo: '#ff8fb8', mauAo: '#fff3dc', kieuMu: 'hoa', mauMu: '#ff7fae', mauGiay: '#ff8fb8' }].map(v => ({ ...NV0, gang: false, ...v })) // dáng ban đầu của 4 nhân vật
// Trại mới: 500 xu và 16 ô đã cuốc xếp vuông 4 x 4 ngay trước mặt người chơi
// Mùa chơi: tăng số này VÀ đổi mã trại ở maychu.js thì mọi người chơi lại từ đầu đúng một lần, bản cũ được cất. Đừng đổi nếu Việt chưa bảo
export const VU = 3
// Số phiên bản dữ liệu: tăng 1 khi cách ghi bản lưu hoặc trại chung đổi khiến code cũ ghi vào sẽ hỏng. Máy còn chạy code cũ sẽ ngừng ghi và được nhắc cập nhật
export const BAN_DL = 2
export const moi = () => ({ pb: 3, vu: VU, xu: 500, xp: 0, cap: 1, o: Object.fromEntries(Array.from({ length: DAT.dau }, (_, i) => [i, {}])), dat: Array.from({ length: DAT.dau }, (_, i) => [i % 4 - 2, 2 + (i >> 2)]), khoDo: {}, khoO: [], qua: {}, don: null, soDon: 0, hat: 'carot', gio: 0.06, ngay: 1, chao: 0, coNv: false, nv: { ...NV0 }, tieng: true, nhe: false, nuoi: {}, tt: [{ k: 'c_tao', x: 8.6, z: -7.35, g: 0, q: 0 }], x: 0.4, z: -3 })
export const so = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? (n / 1e3).toFixed(1) + 'K' : Math.floor(n).toLocaleString('vi-VN')
export const demNguoc = ms => { const g = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(g / 3600), p = Math.floor(g / 60) % 60, hai = n => String(n).padStart(2, '0'); return h ? `${h}:${hai(p)}:${hai(g % 60)}` : `${p}:${hai(g % 60)}` }
export const phutChu = p => p < 1 ? Math.ceil(p * 60) + ' giây' : p < 60 ? (p % 1 && p < 10 ? p.toFixed(1).replace('.', ',') : Math.ceil(p)) + ' phút' : Math.floor(p / 60) + ' giờ' + (p % 60 >= 1 ? ' ' + Math.floor(p % 60) + ' phút' : '')
export const TEN_GAME = 'Nông Trại Thị Cà'
// Đất: thứ tự trong danh sách quyết định số ô, chỉ được thêm vào cuối
// Bản đồ và đất mở thêm: mở từng ô ở bất cứ chỗ trống nào, ô sau đắt hơn ô trước một chút
export const BAN_DO = { x0: -52, x1: 58, z0: -58, z1: 46 }, DAT = { max: 200, dau: 16, moiCap: 4, gia: n => Math.round((100 + 10 * n + 0.35 * n * n + 0.004 * n ** 3) / 10) * 10 }
export const GIA_VOI = 50
// Cá nuôi trong ao: mua cá giống, cho ăn, lớn thì vớt
// capCu: cấp mở của bản trước, chỉ dùng cho trại đã có ao từ hồi đó
export const TRAI_CA = { gia: 300, cap: MO.ao.cap }, CHO_AO = 8, AN_CA = 2
export const CA = {
    caro: { ten: 'Cá rô', bt: '🐟', giong: 4, phut: 3, ban: 12, xp: 1, cap: 7, capCu: 1, mau: '#8fa3a8' }, catre: { ten: 'Cá trê', bt: '🐡', giong: 9, phut: 6, ban: 22, xp: 2, cap: 7, capCu: 2, mau: '#6b5a4a' }, cachep: { ten: 'Cá chép', bt: '🐠', giong: 18, phut: 12, ban: 40, xp: 3, cap: 7, capCu: 4, mau: '#ff7a2a' },
    cahoi: { ten: 'Cá hồi', bt: '🍣', giong: 45, phut: 30, ban: 95, xp: 6, cap: 7, capCu: 7, mau: '#f08a78' }, cavang: { ten: 'Cá vàng', bt: '✨', giong: 170, phut: 90, ban: 300, xp: 12, cap: 15, mau: '#ffc928' },
}
nangCap(Object.values(CA), 'ao')
// Đơn hàng: tồn tại đúng một ngày trong game, càng lên cấp càng khó và trả càng hậu
export const DON = { phut: NGAY_PHUT, themCap: 0.01, xuCap: 5, bac: [{ ten: 'đồng', bt: '🥉', tu: 1, nhan: 1.1 }, { ten: 'bạc', bt: '🥈', tu: 8, nhan: 1.2 }, { ten: 'vàng', bt: '🥇', tu: 20, nhan: 1.3 }] }
export const CB = {
    nuoctao: { ten: 'Nước táo', bt: '🧃', can: { tao: 3 }, phut: 2, ban: 30, xp: 3, cap: 2 }, banhmi: { ten: 'Bánh mì', bt: '🍞', can: { luami: 3 }, phut: 3, ban: 115, xp: 4, cap: 3 },
    nuoccam: { ten: 'Nước cam', bt: '🍊', can: { cam: 3 }, phut: 3, ban: 49, xp: 4, cap: 3 }, trungchien: { ten: 'Trứng chiên hành', bt: '🍳', can: { trung: 3, hanhtay: 1 }, phut: 3, ban: 105, xp: 4, cap: 3 },
    bapno: { ten: 'Bắp rang bơ', bt: '🍿', can: { ngo: 3 }, phut: 4, ban: 185, xp: 5, cap: 4 }, salad: { ten: 'Rau trộn', bt: '🥗', can: { xalach: 3, carot: 2, duachuot: 1 }, phut: 3, ban: 115, xp: 4, cap: 4 },
    canhnam: { ten: 'Canh thịt khoai', bt: '🍲', can: { thitheo: 2, khoaitay: 2, carot: 1 }, phut: 5, ban: 140, xp: 6, cap: 5 }, cakho: { ten: 'Cá kho', bt: '🍛', can: { cachep: 2, hanhtay: 2 }, phut: 8, ban: 220, xp: 9, cap: 5 },
    suachua: { ten: 'Sữa chua', bt: '🥛', can: { sua: 2 }, phut: 6, ban: 285, xp: 7, cap: 6 }, banhbi: { ten: 'Bánh bí ngô', bt: '🥧', can: { bingo: 2, trung: 2, sua: 1 }, phut: 15, ban: 660, xp: 17, cap: 7 },
    phomai: { ten: 'Phô mai', bt: '🧀', can: { sua: 4 }, phut: 12, ban: 570, xp: 14, cap: 8 }, sinhto: { ten: 'Sinh tố dưa hấu', bt: '🍉', can: { duahau: 2, sua: 1 }, phut: 20, ban: 1640, xp: 24, cap: 11 },
    banhkem: { ten: 'Bánh kem dứa', bt: '🎂', can: { trung: 6, sua: 4, dua: 1 }, phut: 30, ban: 1440, xp: 41, cap: 19 }, trahoa: { ten: 'Trà hoa hồng', bt: '🍵', can: { hoahong: 2, oaihuong: 1 }, phut: 25, ban: 1200, xp: 39, cap: 27 },
    banhbao: { ten: 'Bánh bao trứng', bt: '🥟', can: { trungvit: 2, bapcai: 1 }, phut: 6, ban: 190, xp: 7, cap: 5 }, phomaide: { ten: 'Phô mai dê', bt: '🧀', can: { suade: 3 }, phut: 15, ban: 1040, xp: 19, cap: 12 },
    banhmat: { ten: 'Bánh mật ong', bt: '🍯', can: { mat: 2, luami: 2, trung: 1 }, phut: 20, ban: 1100, xp: 26, cap: 15 }, opla: { ten: 'Trứng ốp khổng lồ', bt: '🍳', can: { trungda: 1, hanhtay: 2 }, phut: 12, ban: 1600, xp: 17, cap: 20 },
    mutdao: { ten: 'Mứt đào', bt: '🍑', can: { dao: 4 }, phut: 8, ban: 120, xp: 9, cap: 7 }, nuocluu: { ten: 'Nước lựu', bt: '🍹', can: { luu: 3 }, phut: 10, ban: 170, xp: 13, cap: 13 },
    cachien: { ten: 'Cá rô chiên', bt: '🐟', can: { caro: 2, xalach: 2 }, phut: 2, ban: 44, xp: 3, cap: 2 }, canhca: { ten: 'Canh cá trê', bt: '🍲', can: { catre: 2, khoaitay: 2 }, phut: 4, ban: 125, xp: 5, cap: 3 }, thitxao: { ten: 'Thịt heo xào rau', bt: '🥘', can: { thitheo: 2, xalach: 3, carot: 1 }, phut: 4, ban: 90, xp: 5, cap: 3 },
    thitkho: { ten: 'Thịt kho trứng', bt: '🍖', can: { thitheo: 2, trung: 2, hanhtay: 1 }, phut: 6, ban: 150, xp: 7, cap: 4 }, thitnuong: { ten: 'Thịt nướng ngô', bt: '🍢', can: { thitheo: 3, ngo: 2 }, phut: 7, ban: 220, xp: 8, cap: 6 }, capcuon: { ten: 'Bắp cải cuộn thịt', bt: '🥬', can: { thitheo: 3, bapcai: 2 }, phut: 9, ban: 345, xp: 11, cap: 8 },
    casot: { ten: 'Cá chép sốt cà', bt: '🍅', can: { cachep: 2, cachua: 2, toi: 1 }, phut: 10, ban: 470, xp: 12, cap: 9 }, canuong: { ten: 'Cá hồi nướng', bt: '🍣', can: { cahoi: 2, cachua: 2 }, phut: 10, ban: 470, xp: 12, cap: 10 }, thitsuplo: { ten: 'Súp lơ xào thịt', bt: '🥦', can: { thitheo: 3, suplo: 2, toi: 1 }, phut: 14, ban: 960, xp: 17, cap: 12 },
    lau: { ten: 'Lẩu thịt cá', bt: '🫕', can: { thitheo: 3, cahoi: 2, bapcai: 2, hanhtay: 2 }, phut: 15, ban: 710, xp: 20, cap: 16 }, cahap: { ten: 'Cá hồi hấp đậu', bt: '🍱', can: { cahoi: 3, dauhalan: 3 }, phut: 18, ban: 690, xp: 26, cap: 22 }, mamco: { ten: 'Mâm cỗ Thị Cà', bt: '🍽️', can: { thitheo: 5, cahoi: 3, bapcaitim: 1 }, phut: 30, ban: 1610, xp: 58, cap: 44 },
    nuocnho: { ten: 'Nước nho', bt: '🍇', can: { nho: 3 }, phut: 30, ban: 2690, xp: 48, cap: 30 }, nuocmia: { ten: 'Nước mía', bt: '🥤', can: { mia: 2 }, phut: 20, ban: 1530, xp: 35, cap: 36 },
}
// Món nào cũng mở sau khi mở bếp và sau mọi nguyên liệu của nó
nangCap(Object.values(CB), 'bep'); for (const d of Object.values(CB)) for (const m in d.can) d.cap = Math.max(d.cap, (CAY[m] || CA[m] || (QUA[m].gia ? QUA[m] : Object.values(NUOI).find(n => n.sp === m))).cap)
// Nấu ăn chia theo nhóm, mỗi món nằm trong đúng một nhóm
export const NHOM_BEP = {
    nuoc: { ten: 'Nước ép', bt: '🧃', mon: ['nuoctao', 'nuoccam', 'sinhto', 'nuocluu', 'nuocnho', 'nuocmia'] }, banh: { ten: 'Bánh', bt: '🥐', mon: ['banhmi', 'bapno', 'banhbao', 'banhbi', 'banhmat', 'banhkem'] },
    thit: { ten: 'Món thịt', bt: '🍖', mon: ['thitxao', 'thitkho', 'thitnuong', 'capcuon', 'thitsuplo'] }, ca: { ten: 'Món cá', bt: '🐟', mon: ['cachien', 'canhca', 'cakho', 'casot', 'canuong', 'cahap'] },
    canh: { ten: 'Canh, lẩu', bt: '🍲', mon: ['trungchien', 'canhnam', 'lau', 'opla', 'mamco'] }, nhe: { ten: 'Ăn nhẹ', bt: '🥗', mon: ['salad', 'suachua', 'mutdao', 'phomai', 'phomaide', 'trahoa'] },
}
// Chợ nông sản mua món nấu: mỗi phiên 15 phút mua 6 món, giá cao hơn giá gốc. Tính theo giờ nên máy nào cũng thấy cùng 6 món
export const CHO = { phut: 15, mon: 6, tu: 1.2, buoc: 0.05, bac: 8 }
const bam = (k, p) => { let n = p * 7919 + 17; for (const c of k) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; n ^= n >>> 15; n = Math.imul(n, 2246822519) >>> 0; return (n ^ n >>> 13) >>> 0 }
export const phienCho = luc => Math.floor(luc / (CHO.phut * 6e4)), monCho = (p, cap) => { const ds = Object.keys(CB).sort((a, b) => CB[a].cap - CB[b].cap), toi = Math.max(cap, CB[ds[CHO.mon - 1]].cap); return ds.filter(k => CB[k].cap <= toi).sort((a, b) => bam(a, p) - bam(b, p)).slice(0, CHO.mon) }, nhanCho = (k, p) => CHO.tu + bam(k + 'g', p) % (CHO.bac + 1) * CHO.buoc
// Tiền đơn hàng: tính theo giá bán lẻ cao nhất (món đang có ⭐ gấp rưỡi, món nấu lúc phố trả cao nhất) rồi mới nhân theo bậc đơn, nên giao đơn luôn lời hơn bán lẻ. Mỗi cấp trả thêm 1% và 5 xu
export const giaDon = (mon, bac, nang = {}, cap = 1) => Math.round(mon.reduce((a, { k, n }) => a + n * (CB[k] ? CB[k].ban * (CHO.tu + CHO.bac * CHO.buoc) * (1 + (nang.quay || 0) * 0.05) : (CAY[k] || QUA[k] || CA[k]).ban * 1.5), 0) * (1 + (nang.gio || 0) * 0.04) * DON.bac[bac].nhan * (1 + DON.themCap * (cap - 1))) + 25 + DON.xuCap * (cap - 1)
export const NANG = {
    dungcu: { ten: 'Dụng cụ xịn', bt: '⛏️', ta: 'Làm việc nhanh hơn 10% mỗi bậc', gia: 150, max: 5 }, giay: { ten: 'Giày chạy', bt: '👟', ta: 'Đi nhanh hơn 6% mỗi bậc', gia: 120, max: 5 }, gio: { ten: 'Khéo bán hàng', bt: '🧺', ta: 'Bán được giá hơn 4% mỗi bậc', gia: 300, max: 5 },
    giong: { ten: 'Giống tốt', bt: '🌱', ta: 'Cây mới gieo lớn nhanh hơn 5% mỗi bậc', gia: 400, max: 5 }, xuong: { ten: 'Thêm bếp', bt: '🔥', ta: 'Xưởng làm thêm 1 món cùng lúc', gia: 500, max: 4 },
    chuong: { ten: 'Chăm vật nuôi', bt: '🐮', ta: 'Mỗi lần nhặt thêm 1 món', gia: 600, max: 3 },
    quay: { ten: 'Khách quen ở phố', bt: '🏪', ta: 'Tiệm trả giá hơn 5% mỗi bậc', gia: 400, max: 3 },
    ao: { ten: 'Ao rộng hơn', bt: '🐟', ta: 'Nuôi thêm 4 con cá mỗi bậc', gia: 350, max: 3 },
}
export const giaNang = (k, bac) => Math.round(NANG[k].gia * 2.4 ** bac / 10) * 10
// Thú cưng đi theo người: từ cấp CAP_PET mới mua được, ai có sẵn thì vẫn dùng. Con nào muốn mở muộn hơn thì đặt cap riêng cao hơn
export const CAP_PET = MO.pet.cap
export const PET = { cho: { ten: 'Chó Shiba', bt: '🐶', gia: 600, cap: CAP_PET }, meo: { ten: 'Mèo mướp', bt: '🐱', gia: 600, cap: CAP_PET }, vit: { ten: 'Vịt con', bt: '🐥', gia: 1200, cap: CAP_PET }, tho: { ten: 'Thỏ trắng', bt: '🐰', gia: 1500, cap: CAP_PET }, canhcut: { ten: 'Cánh cụt', bt: '🐧', gia: 3000, cap: CAP_PET }, cao: { ten: 'Cáo nhỏ', bt: '🦊', gia: 4500, cap: CAP_PET }, gautruc: { ten: 'Gấu trúc', bt: '🐼', gia: 9000, cap: CAP_PET }, rong: { ten: 'Rồng con', bt: '🐲', gia: 20000, cap: CAP_PET } }
// Đồ mới bán bằng xu ở tiệm quần áo. Kiểu nào không có trong bảng này thì miễn phí
export const DO_MUA = { kieuToc: { nam: 800, song: 1200, haiduoi: 1500 }, doMac: { aodai: 2500, gaubong: 3000, sieunhan: 4000, congchua: 6000 }, kieuMu: { taimeo: 800, ech: 1200, noel: 1500, phuthuy: 2200 }, kieuGiay: { depbong: 600, canh: 1800 } }
// Đồ đã mua ghi trong nv.co dạng 'kieuMu:ech' hay 'pet:cho', nên lưu theo từng người
export const giaDo = (k, v) => k === 'pet' ? PET[v]?.gia || 0 : DO_MUA[k]?.[v] || 0, coDoMac = (nv, k, v) => !giaDo(k, v) || !!nv.co?.includes(k + ':' + v), sachCo = co => Array.isArray(co) ? [...new Set(co)].filter(c => typeof c === 'string' && giaDo(...c.split(':')) > 0) : []
export const PHAN = { gia: 30, goi: 5 }
export const VIEC = { thu: 'Thu hoạch', gieo: 'Gieo hạt', tuoi: 'Tưới cây', nhat: 'Nhặt đồ của vật nuôi', cau: 'Vớt cá nuôi', don: 'Giao đơn hàng', bep: 'Nấu xong món ăn' }
// Một ngày chia đều ba buổi
export const BUOI = ['Sáng', 'Trưa', 'Tối'], buoi = gio => Math.min(2, Math.floor(gio * 3))
export const DANH = [
    ['thu', 50, 'Tay hái mới', 100], ['thu', 500, 'Thợ gặt', 800], ['thu', 5000, 'Vua mùa màng', 6000], ['tuoi', 100, 'Bạn của cây', 200], ['tuoi', 1000, 'Thần mưa', 2000], ['nhat', 40, 'Người chăn nuôi', 300], ['nhat', 400, 'Chủ trại lớn', 2500],
    ['cau', 10, 'Người nuôi cá', 150], ['cau', 100, 'Vua ao cá', 1500], ['don', 5, 'Giao hàng chăm chỉ', 250], ['don', 50, 'Cả làng yêu quý', 3000], ['bep', 5, 'Đầu bếp tập sự', 250], ['bep', 60, 'Siêu đầu bếp', 3500], ['dat', 1, 'Mở mang bờ cõi', 500], ['dat', 100, 'Địa chủ Thị Cà', 10000], ['xu', 10000, 'Hũ tiền đầy', 500], ['xu', 1000000, 'Triệu phú nông trại', 20000],
]
// Sang mùa mới: giữ hình dáng, còn quần áo mua bằng xu và thú cưng thì về đồ mặc định
export const nvSangVu = nv => { const r = { ...NV0, ...nv, co: [], pet: '', hd: [] }; for (const k in DO_MUA) if (giaDo(k, r[k])) r[k] = NV0[k]; return r }
