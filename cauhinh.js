// CHỈ CẦN SỬA FILE NÀY
// Ảnh: bỏ vào thư mục "anh" với tên 1.jpg, 2.jpg ... 9.jpg (hoặc .png). Chưa có ảnh nào thì hiện ảnh mặc định.
const CAU_HINH = {
    ten: 'Thị Cà', // dùng trong câu "Chúc mừng sinh nhật ..."
    loiChao: 'Xin Chào Thị Cà!!!', // chữ to ở màn mở đầu và các ô chữ trên đường
    tuoi: 10,
    loiChuc: 'Chúc mừng tuổi mới! Chúc con luôn tự tin, học giỏi, chơi hết mình và có thật nhiều bạn tốt. Cả nhà yêu con!',
    // Mỗi dòng là một điểm dừng, theo thứ tự ảnh 1 đến 9
    // tro: khoi (xếp khối), dau (võ đài thú), dua (đua xe thú), cau (câu cá), ran (rắn), kim (kim cương), gach (phá gạch), tranh (ghép tranh), so (2048)
    diem: [
        { tro: 'khoi', tieuDe: 'Điểm số 1', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'dau', tieuDe: 'Điểm số 2', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'dua', tieuDe: 'Điểm số 3', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'cau', tieuDe: 'Điểm số 4', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'ran', tieuDe: 'Điểm số 5', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'kim', tieuDe: 'Điểm số 6', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'gach', tieuDe: 'Điểm số 7', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'tranh', tieuDe: 'Điểm số 8', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
        { tro: 'so', tieuDe: 'Điểm số 9', chu: 'Viết vài dòng về tấm ảnh này nhé.' },
    ],
}
