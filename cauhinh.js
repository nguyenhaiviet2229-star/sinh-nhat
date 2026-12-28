// CHỈ CẦN SỬA FILE NÀY
// Mỗi điểm dừng có một bạn thú. Muốn hiện ảnh riêng thay cho hình thú thì bỏ 1.jpg ... 9.jpg vào thư mục "anh".
const CAU_HINH = {
    ten: 'Nông Trại Vui', // chữ to ở màn mở đầu
    loiChao: 'Nông Trại Vui', // các ô chữ trên đường
    loiChuc: 'Cả nông trại đã đông đủ và mùa này bội thu. Cảm ơn bạn đã đón mọi người về nhà!',
    soCaRot: 10,
    // Mỗi dòng là một điểm dừng, theo thứ tự 1 đến 9
    // tro: cau (câu cá), dua (đua xe thú), dau (võ đài), bong (đá bóng), bai (đánh bài), pha (pha nước ép), ran (sâu ăn táo), kim (hái nông sản), so (gộp thú), khoi (xếp luống rau), gach (phá đống rơm), tranh (ghép tranh)
    // ban: meo, cun, tho, gau, truc, ech, heo, ga, bo, cuu
    diem: [
        { tro: 'cau', ban: 'ech', tieuDe: 'Ếch Xanh', chu: 'Canh ao cả ngày, hát cả đêm.' },
        { tro: 'dua', ban: 'tho', tieuDe: 'Thỏ Trắng', chu: 'Chạy nhanh nhất trại, mê cà rốt nhất làng.' },
        { tro: 'dau', ban: 'gau', tieuDe: 'Gấu Mật', chu: 'Nhìn to vậy thôi chứ hiền lắm.' },
        { tro: 'bong', ban: 'cun', tieuDe: 'Cún Nâu', chu: 'Ném gì cũng nhặt về, kể cả quả bóng.' },
        { tro: 'bai', ban: 'heo', tieuDe: 'Heo Hồng', chu: 'Thua bài là đòi ăn thêm bữa nữa.' },
        { tro: 'pha', ban: 'bo', tieuDe: 'Bò Sữa', chu: 'Sữa tươi mỗi sáng là nhờ bạn này.' },
        { tro: 'ran', ban: 'ga', tieuDe: 'Gà Con', chu: 'Dậy sớm nhất, gọi cả trại dậy theo.' },
        { tro: 'kim', ban: 'cuu', tieuDe: 'Cừu Bông', chu: 'Ôm một cái là buồn ngủ ngay.' },
        { tro: 'so', ban: 'meo', tieuDe: 'Mèo Cam', chu: 'Phụ trách nằm phơi nắng trên nóc kho.' },
    ],
}
