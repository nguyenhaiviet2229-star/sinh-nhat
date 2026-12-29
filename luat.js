// Luật chơi: tiền tính bằng xu, thời gian lớn tính bằng phút thật (tắt game cây vẫn lớn)
export const CAY = {
    xalach: { gia: 0, ban: 4, phut: 0.6, xp: 2, cap: 1 }, carot: { gia: 6, ban: 15, phut: 1.5, xp: 3, cap: 1 }, cucai: { gia: 9, ban: 22, phut: 2.5, xp: 4, cap: 1 },
    dau: { gia: 14, ban: 34, phut: 4, xp: 6, cap: 2 }, khoaitay: { gia: 16, ban: 39, phut: 5, xp: 7, cap: 2 }, luami: { gia: 18, ban: 46, phut: 7, xp: 8, cap: 3 }, hanhtay: { gia: 22, ban: 56, phut: 9, xp: 9, cap: 3 },
    ngo: { gia: 26, ban: 68, phut: 12, xp: 11, cap: 4 }, duachuot: { gia: 30, ban: 80, phut: 15, xp: 13, cap: 4 }, cachua: { gia: 40, ban: 108, phut: 22, xp: 16, cap: 5 }, bapcai: { gia: 46, ban: 126, phut: 28, xp: 18, cap: 5 },
    toi: { gia: 52, ban: 145, phut: 35, xp: 21, cap: 6 }, otchuong: { gia: 60, ban: 170, phut: 45, xp: 24, cap: 6 }, bingo: { gia: 70, ban: 200, phut: 60, xp: 28, cap: 7 }, catim: { gia: 80, ban: 235, phut: 80, xp: 32, cap: 7 },
    suplo: { gia: 88, ban: 262, phut: 100, xp: 36, cap: 8 }, huongduong: { gia: 95, ban: 290, phut: 120, xp: 40, cap: 9 }, nhadam: { gia: 120, ban: 380, phut: 180, xp: 50, cap: 10 }, duahau: { gia: 150, ban: 480, phut: 240, xp: 60, cap: 11 },
    otcay: { gia: 130, ban: 330, phut: 40, xp: 34, cap: 13 }, dauhalan: { gia: 110, ban: 270, phut: 20, xp: 28, cap: 15 }, khoailang: { gia: 180, ban: 520, phut: 120, xp: 64, cap: 17 }, dua: { gia: 240, ban: 760, phut: 240, xp: 86, cap: 19 }, oaihuong: { gia: 200, ban: 500, phut: 45, xp: 58, cap: 21 },
    vietquat: { gia: 260, ban: 700, phut: 90, xp: 78, cap: 24 }, hoahong: { gia: 320, ban: 900, phut: 150, xp: 98, cap: 27 }, nho: { gia: 420, ban: 1300, phut: 300, xp: 130, cap: 30 }, thanhlong: { gia: 380, ban: 980, phut: 100, xp: 112, cap: 33 }, mia: { gia: 520, ban: 1500, phut: 240, xp: 150, cap: 36 },
    nam: { gia: 450, ban: 1080, phut: 60, xp: 125, cap: 40 }, bapcaitim: { gia: 700, ban: 2100, phut: 360, xp: 200, cap: 44 }, sen: { gia: 800, ban: 2300, phut: 300, xp: 215, cap: 48 }, bivang: { gia: 1000, ban: 3100, phut: 480, xp: 270, cap: 49 }, carotvang: { gia: 1200, ban: 3500, phut: 360, xp: 300, cap: 50 },
}
export const QUA = { tao: { ten: 'Táo', ban: 12, phut: 4, xp: 3, gia: 150, cap: 1, mau: '#ee2f22', la: '#58a832' }, cam: { ten: 'Cam', ban: 20, phut: 7, xp: 5, gia: 300, cap: 3, mau: '#ff9a1f', la: '#7cbf3a' },
    dao: { ten: 'Đào', ban: 38, phut: 14, xp: 9, gia: 800, cap: 7, mau: '#ff9a86', la: '#5fae4a' }, luu: { ten: 'Lựu', ban: 75, phut: 28, xp: 16, gia: 2200, cap: 13, mau: '#c8203c', la: '#4f9f3a' }, trung: { ten: 'Trứng gà', ban: 12, xp: 3 }, namcuc: { ten: 'Nấm rừng', ban: 26, xp: 6 }, sua: { ten: 'Sữa bò', ban: 90, xp: 12 }, thitheo: { ten: 'Thịt heo', ban: 45, xp: 8 },
    trungvit: { ten: 'Trứng vịt', ban: 15, xp: 4 }, longtho: { ten: 'Lông thỏ', ban: 55, xp: 8 }, len: { ten: 'Cuộn len', ban: 130, xp: 18 }, suade: { ten: 'Sữa dê', ban: 190, xp: 24 }, mat: { ten: 'Mật ong', ban: 260, xp: 34 }, trungda: { ten: 'Trứng đà điểu', ban: 450, xp: 55 }, longcong: { ten: 'Lông công', ban: 700, xp: 80 } }
export const CAY_TOI_DA = 20, laCay = k => !!QUA[k]?.gia
export const NUOI = { ga: { ten: 'Gà', bt: '🐔', sp: 'trung', giaCon: 40, max: 8, gia: 2, ngay: 1, giaChuong: 50, cap: 2 }, heo: { ten: 'Heo', bt: '🐷', sp: 'namcuc', sp2: 'thitheo', giaCon: 250, max: 6, gia: 6, ngay: 3, giaChuong: 400, cap: 3 }, bo: { ten: 'Bò', bt: '🐮', sp: 'sua', giaCon: 900, max: 5, gia: 15, ngay: 5, giaChuong: 1500, cap: 6 },
    vit: { ten: 'Vịt', bt: '🦆', sp: 'trungvit', giaCon: 90, max: 6, gia: 3, ngay: 1, giaChuong: 120, cap: 4 }, tho: { ten: 'Thỏ', bt: '🐰', sp: 'longtho', giaCon: 400, max: 6, gia: 10, ngay: 2, giaChuong: 600, cap: 5 }, cuu: { ten: 'Cừu', bt: '🐑', sp: 'len', giaCon: 1800, max: 5, gia: 25, ngay: 4, giaChuong: 2500, cap: 9 },
    de: { ten: 'Dê', bt: '🐐', sp: 'suade', giaCon: 3000, max: 5, gia: 35, ngay: 5, giaChuong: 4500, cap: 12 }, ong: { ten: 'Ong', bt: '🐝', sp: 'mat', giaCon: 5000, max: 6, gia: 40, ngay: 3, giaChuong: 7000, cap: 15 }, dadieu: { ten: 'Đà điểu', bt: '🪶', sp: 'trungda', giaCon: 9000, max: 4, gia: 80, ngay: 6, giaChuong: 13000, cap: 20 }, cong: { ten: 'Công', bt: '🦚', sp: 'longcong', giaCon: 16000, max: 4, gia: 120, ngay: 7, giaChuong: 24000, cap: 27 } }
// Nuôi tính theo ngày trong game, mỗi ngày 10 phút thật
export const NGAY_PHUT = 7; for (const d of Object.values(NUOI)) d.phut = d.ngay * NGAY_PHUT
export const CAP_CUOI = 50, canXp = n => Math.round(30 * n ** 1.4), TUOI_BOT = 0.35, KHOA = 'nt3d'
export const NV0 = { kieuToc: 'ngan', mauToc: '#6b3518', mat: '#4a7a3a', da: 0, doMac: 'yem', mauDo: '#3565b8', mauAo: '#e8553a', kieuMu: 'rom', mauMu: '#d23a22', kieuGiay: 'thethao', mauGiay: '#a5522a', gang: true }
export const NV_NHA = [{ kieuToc: 'bob', mauToc: '#7a4028', mat: '#3a8ad0', doMac: 'hoodie', mauAo: '#ff8fb8', mauQuan: '#fff3dc', kieuMu: 'khong', mauGiay: '#57b7b0' }, { kieuToc: 'haibui', mauToc: '#ff6fa3', mat: '#8a5ad0', doMac: 'hocsinh', mauDo: '#7fb2e8', mauAo: '#d8433a', kieuMu: 'khong', kieuGiay: 'bupbe', mauGiay: '#d8433a' }, { kieuToc: 're', mauToc: '#4a2a1c', mat: '#4f9a4a', doMac: 'hoodie', mauAo: '#ffcf4a', mauQuan: '#3a62a8', kieuMu: 'khong', mauGiay: '#d8433a' }, { kieuToc: 'bim', mauToc: '#e3b98a', mat: '#2f9a8a', doMac: 'vay', mauDo: '#ff8fb8', mauAo: '#fff3dc', kieuMu: 'hoa', mauMu: '#ff7fae', mauGiay: '#ff8fb8' }].map(v => ({ ...NV0, gang: false, ...v })) // dáng ban đầu của 4 nhân vật
// Trại mới: 500 xu và 16 ô đã cuốc xếp vuông 4 x 4 ngay trước mặt người chơi
export const moi = () => ({ pb: 3, xu: 500, xp: 0, cap: 1, o: Object.fromEntries(Array.from({ length: DAT.dau }, (_, i) => [i, {}])), dat: Array.from({ length: DAT.dau }, (_, i) => [i % 4 - 2, 2 + (i >> 2)]), khoDo: {}, khoO: [], qua: {}, don: null, soDon: 0, hat: 'carot', gio: 0.06, ngay: 1, chao: 0, coNv: false, nv: { ...NV0 }, tieng: true, nhe: false, nuoi: {}, tt: [{ k: 'c_tao', x: 8.6, z: -7.35, g: 0, q: 0 }], x: -1.2, z: -3 })
export const so = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? (n / 1e3).toFixed(1) + 'K' : Math.floor(n).toLocaleString('vi-VN')
export const phutChu = p => p < 1 ? Math.ceil(p * 60) + ' giây' : p < 60 ? (p % 1 && p < 10 ? p.toFixed(1).replace('.', ',') : Math.ceil(p)) + ' phút' : Math.floor(p / 60) + ' giờ' + (p % 60 >= 1 ? ' ' + Math.floor(p % 60) + ' phút' : '')
export const TEN_GAME = 'Nông Trại Thị Cà'
// Đất: thứ tự trong danh sách quyết định số ô, chỉ được thêm vào cuối
// Bản đồ và đất mở thêm: mở từng ô ở bất cứ chỗ trống nào, ô sau đắt hơn ô trước một chút
export const BAN_DO = { x0: -52, x1: 58, z0: -58, z1: 46 }, DAT = { max: 200, dau: 16, moiCap: 4, gia: n => Math.round((100 + 10 * n + n * n + 0.03 * n ** 3) / 10) * 10 }
export const GIA_VOI = 50
// Cá nuôi trong ao: mua cá giống, cho ăn, lớn thì vớt
export const TRAI_CA = { gia: 300, cap: 3 }, CHO_AO = 8, AN_CA = 2
export const CA = {
    caro: { ten: 'Cá rô', bt: '🐟', giong: 4, phut: 3, ban: 10, xp: 3, cap: 1, mau: '#8fa3a8' }, catre: { ten: 'Cá trê', bt: '🐡', giong: 9, phut: 6, ban: 22, xp: 5, cap: 2, mau: '#6b5a4a' }, cachep: { ten: 'Cá chép', bt: '🐠', giong: 18, phut: 12, ban: 45, xp: 9, cap: 4, mau: '#ff7a2a' },
    cahoi: { ten: 'Cá hồi', bt: '🍣', giong: 45, phut: 30, ban: 110, xp: 16, cap: 8, mau: '#f08a78' }, cavang: { ten: 'Cá vàng', bt: '✨', giong: 170, phut: 90, ban: 400, xp: 45, cap: 15, mau: '#ffc928' },
}
// Đơn hàng: tồn tại đúng một ngày trong game, càng lên cấp càng khó và trả càng hậu
export const DON = { phut: NGAY_PHUT, bac: [{ ten: 'đồng', bt: '🥉', tu: 1, nhan: 1.5 }, { ten: 'bạc', bt: '🥈', tu: 8, nhan: 1.8 }, { ten: 'vàng', bt: '🥇', tu: 20, nhan: 2.2 }] }
export const CB = {
    nuoctao: { ten: 'Nước táo', bt: '🧃', can: { tao: 3 }, phut: 2, ban: 65, xp: 8, cap: 2 }, banhmi: { ten: 'Bánh mì', bt: '🍞', can: { luami: 3 }, phut: 3, ban: 230, xp: 18, cap: 3 },
    nuoccam: { ten: 'Nước cam', bt: '🍊', can: { cam: 3 }, phut: 3, ban: 105, xp: 11, cap: 3 }, trungchien: { ten: 'Trứng chiên hành', bt: '🍳', can: { trung: 3, hanhtay: 1 }, phut: 3, ban: 150, xp: 14, cap: 3 },
    bapno: { ten: 'Bắp rang bơ', bt: '🍿', can: { ngo: 3 }, phut: 4, ban: 330, xp: 22, cap: 4 }, salad: { ten: 'Rau trộn', bt: '🥗', can: { xalach: 3, carot: 2, duachuot: 1 }, phut: 3, ban: 210, xp: 18, cap: 4 },
    canhnam: { ten: 'Canh nấm', bt: '🍲', can: { namcuc: 2, khoaitay: 2, carot: 1 }, phut: 5, ban: 250, xp: 22, cap: 5 }, cakho: { ten: 'Cá kho', bt: '🍛', can: { cachep: 2, hanhtay: 2 }, phut: 8, ban: 430, xp: 30, cap: 5 },
    suachua: { ten: 'Sữa chua', bt: '🥛', can: { sua: 2 }, phut: 6, ban: 210, xp: 22, cap: 6 }, banhbi: { ten: 'Bánh bí ngô', bt: '🥧', can: { bingo: 2, trung: 2, sua: 1 }, phut: 15, ban: 800, xp: 50, cap: 7 },
    phomai: { ten: 'Phô mai', bt: '🧀', can: { sua: 4 }, phut: 12, ban: 430, xp: 34, cap: 8 }, sinhto: { ten: 'Sinh tố dưa hấu', bt: '🍉', can: { duahau: 2, sua: 1 }, phut: 20, ban: 1650, xp: 80, cap: 11 },
    banhkem: { ten: 'Bánh kem dứa', bt: '🎂', can: { trung: 6, sua: 4, dua: 1 }, phut: 30, ban: 1800, xp: 100, cap: 19 }, trahoa: { ten: 'Trà hoa hồng', bt: '🍵', can: { hoahong: 2, oaihuong: 1 }, phut: 25, ban: 3700, xp: 150, cap: 27 },
    banhbao: { ten: 'Bánh bao trứng', bt: '🥟', can: { trungvit: 2, bapcai: 1 }, phut: 6, ban: 260, xp: 22, cap: 5 }, phomaide: { ten: 'Phô mai dê', bt: '🧀', can: { suade: 3 }, phut: 15, ban: 800, xp: 55, cap: 12 },
    banhmat: { ten: 'Bánh mật ong', bt: '🍯', can: { mat: 2, luami: 2, trung: 1 }, phut: 20, ban: 1050, xp: 65, cap: 15 }, opla: { ten: 'Trứng ốp khổng lồ', bt: '🍳', can: { trungda: 1, hanhtay: 2 }, phut: 12, ban: 950, xp: 60, cap: 20 },
    mutdao: { ten: 'Mứt đào', bt: '🍑', can: { dao: 4 }, phut: 8, ban: 260, xp: 22, cap: 7 }, nuocluu: { ten: 'Nước lựu', bt: '🍹', can: { luu: 3 }, phut: 10, ban: 380, xp: 30, cap: 13 },
    cachien: { ten: 'Cá rô chiên', bt: '🐟', can: { caro: 2, xalach: 2 }, phut: 2, ban: 45, xp: 7, cap: 2 }, canhca: { ten: 'Canh cá trê', bt: '🍲', can: { catre: 2, khoaitay: 2 }, phut: 4, ban: 170, xp: 16, cap: 3 }, thitxao: { ten: 'Thịt heo xào rau', bt: '🥘', can: { thitheo: 2, xalach: 3, carot: 1 }, phut: 4, ban: 165, xp: 16, cap: 3 },
    thitkho: { ten: 'Thịt kho trứng', bt: '🍖', can: { thitheo: 2, trung: 2, hanhtay: 1 }, phut: 6, ban: 230, xp: 20, cap: 4 }, thitnuong: { ten: 'Thịt nướng ngô', bt: '🍢', can: { thitheo: 3, ngo: 2 }, phut: 7, ban: 380, xp: 27, cap: 6 }, capcuon: { ten: 'Bắp cải cuộn thịt', bt: '🥬', can: { thitheo: 3, bapcai: 2 }, phut: 9, ban: 540, xp: 36, cap: 8 },
    casot: { ten: 'Cá chép sốt cà', bt: '🍅', can: { cachep: 2, cachua: 2, toi: 1 }, phut: 10, ban: 640, xp: 40, cap: 9 }, canuong: { ten: 'Cá hồi nướng', bt: '🍣', can: { cahoi: 2, cachua: 2 }, phut: 10, ban: 620, xp: 40, cap: 10 }, thitsuplo: { ten: 'Súp lơ xào thịt', bt: '🥦', can: { thitheo: 3, suplo: 2, toi: 1 }, phut: 14, ban: 1150, xp: 62, cap: 12 },
    lau: { ten: 'Lẩu thịt cá', bt: '🫕', can: { thitheo: 3, cahoi: 2, bapcai: 2, namcuc: 2 }, phut: 15, ban: 950, xp: 60, cap: 16 }, cahap: { ten: 'Cá hồi hấp đậu', bt: '🍱', can: { cahoi: 3, dauhalan: 3 }, phut: 18, ban: 1600, xp: 85, cap: 22 }, mamco: { ten: 'Mâm cỗ Thị Cà', bt: '🍽️', can: { thitheo: 5, cahoi: 3, bapcaitim: 1 }, phut: 30, ban: 3900, xp: 170, cap: 44 },
    nuocnho: { ten: 'Nước nho', bt: '🍇', can: { nho: 3 }, phut: 30, ban: 6200, xp: 210, cap: 30 }, nuocmia: { ten: 'Nước mía', bt: '🥤', can: { mia: 2 }, phut: 20, ban: 4700, xp: 180, cap: 36 },
}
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
export const NANG = {
    dungcu: { ten: 'Dụng cụ xịn', bt: '⛏️', ta: 'Làm việc nhanh hơn 10% mỗi bậc', gia: 150, max: 5 }, giay: { ten: 'Giày chạy', bt: '👟', ta: 'Đi nhanh hơn 6% mỗi bậc', gia: 120, max: 5 }, gio: { ten: 'Khéo bán hàng', bt: '🧺', ta: 'Bán được giá hơn 4% mỗi bậc', gia: 300, max: 5 },
    giong: { ten: 'Giống tốt', bt: '🌱', ta: 'Cây mới gieo lớn nhanh hơn 5% mỗi bậc', gia: 400, max: 5 }, xuong: { ten: 'Thêm bếp', bt: '🔥', ta: 'Xưởng làm thêm 1 món cùng lúc', gia: 500, max: 4 },
    chuong: { ten: 'Chăm vật nuôi', bt: '🐮', ta: 'Mỗi lần nhặt thêm 1 món', gia: 600, max: 3 },
    quay: { ten: 'Khách quen ở phố', bt: '🏪', ta: 'Tiệm trả giá hơn 5% mỗi bậc', gia: 400, max: 3 },
    ao: { ten: 'Ao rộng hơn', bt: '🐟', ta: 'Nuôi thêm 4 con cá mỗi bậc', gia: 350, max: 3 },
}
export const giaNang = (k, bac) => Math.round(NANG[k].gia * 2.4 ** bac / 10) * 10
// Thú cưng đi theo người: từ cấp CAP_PET mới mua được, ai có sẵn thì vẫn dùng. Con nào muốn mở muộn hơn thì đặt cap riêng cao hơn
export const CAP_PET = 10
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
