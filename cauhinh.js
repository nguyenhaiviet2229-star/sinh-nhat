// MUỐN CHỈNH TÊN, GIÁ, THỜI GIAN THÌ SỬA FILE NÀY
// gia: tiền mua. ban: tiền bán. phut: số phút để chín (tưới nước thì phần còn lại nhanh gấp đôi). cap: cấp mở khoá
// mua: mùa hợp (0 xuân, 1 hạ, 2 thu, 3 đông), gieo đúng mùa bán được giá gấp rưỡi
const CAU_HINH = {
    ten: 'Nông Trại Vui',
    // Nơi giữ tài khoản và trại chơi chung (Firebase). Để trống thì chỉ chơi một mình
    mayChu: { url: '', khoa: '' },
    xuDau: 60, // tiền lúc mới chơi
    phutMoiMua: 6,
    cay: {
        cai: { ten: 'Cải xanh', gia: 0, ban: 4, phut: 0.7, xp: 2, cap: 1, mua: [0, 3] },
        carot: { ten: 'Cà rốt', gia: 6, ban: 15, phut: 2, xp: 3, cap: 1, mua: [0, 2] },
        dau: { ten: 'Dâu tây', gia: 14, ban: 34, phut: 5, xp: 6, cap: 2, mua: [0] },
        lua: { ten: 'Lúa mì', gia: 18, ban: 46, phut: 8, xp: 8, cap: 3, mua: [1, 2] },
        ngo: { ten: 'Ngô', gia: 26, ban: 68, phut: 14, xp: 11, cap: 4, mua: [1] },
        cachua: { ten: 'Cà chua', gia: 40, ban: 108, phut: 25, xp: 16, cap: 5, mua: [1] },
        bi: { ten: 'Bí ngô', gia: 70, ban: 200, phut: 60, xp: 28, cap: 7, mua: [2] },
        huong: { ten: 'Hướng dương', gia: 95, ban: 290, phut: 120, xp: 40, cap: 9, mua: [1] },
        dua: { ten: 'Dưa hấu', gia: 150, ban: 480, phut: 240, xp: 60, cap: 11, mua: [1] },
    },
    // nhom: cay (cây ăn quả), vat (con vật), do (trang trí). sp: thứ thu được. re: vuốt để đặt nhiều ô liền. cao: chiều cao để chạm cho trúng
    do: {
        tao: { nhom: 'cay', ten: 'Cây táo', sp: 'Táo', gia: 120, ban: 30, phut: 8, xp: 6, cap: 2, cao: 90 },
        cam: { nhom: 'cay', ten: 'Cây cam', sp: 'Cam', gia: 260, ban: 62, phut: 18, xp: 10, cap: 4, cao: 90 },
        dao: { nhom: 'cay', ten: 'Cây đào', sp: 'Đào', gia: 480, ban: 125, phut: 45, xp: 18, cap: 6, cao: 90 },
        xoai: { nhom: 'cay', ten: 'Cây xoài', sp: 'Xoài', gia: 900, ban: 260, phut: 120, xp: 32, cap: 9, cao: 90 },
        ga: { nhom: 'vat', ten: 'Gà', sp: 'Trứng', gia: 90, ban: 20, phut: 5, xp: 4, cap: 2, cao: 52 },
        heo: { nhom: 'vat', ten: 'Heo', sp: 'Nấm', gia: 240, ban: 55, phut: 15, xp: 9, cap: 3, cao: 56 },
        cuu: { nhom: 'vat', ten: 'Cừu', sp: 'Len', gia: 420, ban: 105, phut: 35, xp: 15, cap: 5, cao: 56 },
        bo: { nhom: 'vat', ten: 'Bò sữa', sp: 'Sữa', gia: 800, ban: 210, phut: 75, xp: 26, cap: 7, cao: 62 },
        aoca: { nhom: 'vat', ten: 'Ao cá', sp: 'Cá', gia: 350, ban: 80, phut: 25, xp: 12, cap: 4, cao: 24 },
        duong: { nhom: 'do', ten: 'Lối đi', gia: 5, cap: 1, re: true, phang: true, cao: 0 },
        rao: { nhom: 'do', ten: 'Hàng rào', gia: 8, cap: 1, re: true, cao: 24 },
        hoado: { nhom: 'do', ten: 'Hoa hồng', gia: 12, cap: 1, re: true, cao: 24 },
        hoavang: { nhom: 'do', ten: 'Hoa cúc', gia: 12, cap: 1, re: true, cao: 24 },
        hoatim: { nhom: 'do', ten: 'Oải hương', gia: 16, cap: 2, re: true, cao: 24 },
        bunhin: { nhom: 'do', ten: 'Bù nhìn', gia: 80, cap: 2, cao: 64 },
        ghe: { nhom: 'do', ten: 'Ghế gỗ', gia: 60, cap: 2, cao: 28 },
        den: { nhom: 'do', ten: 'Đèn vườn', gia: 75, cap: 3, cao: 66 },
        phun: { nhom: 'do', ten: 'Đài phun nước', gia: 400, cap: 5, cao: 60 },
        coixay: { nhom: 'do', ten: 'Cối xay gió', gia: 900, cap: 6, cao: 110 },
    },
    // Máy cày trong Xây > Xe. nhanh: tốc độ chạy, xang: xăng tốn cho một lần làm 9 ô (bình đầy là 100)
    xe: {
        codien: { ten: 'Đỏ Cổ Điển', gia: 0, nhanh: 6, xang: 4, cap: 1 },
        cam: { ten: 'Cam Đời Mới', gia: 400, nhanh: 6.6, xang: 3.6, cap: 3 },
        ngoc: { ten: 'Ngọc Hoàng Hôn', gia: 900, nhanh: 6.8, xang: 3.2, cap: 5 },
        keo: { ten: 'Kẹo Ngọt', gia: 1600, nhanh: 7, xang: 2.8, cap: 7 },
        tim: { ten: 'Tím Lướt Gió', gia: 2800, nhanh: 8, xang: 2.8, cap: 9 },
        lua: { ten: 'Ngọn Lửa', gia: 5000, nhanh: 9, xang: 2.4, cap: 11 },
    },
    // Các bạn phụ việc: tự đi tưới và hái khi đang mở game
    giup: [{ thu: 'cun', gia: 300, cap: 3 }, { thu: 'tho', gia: 1200, cap: 6 }, { thu: 'gau', gia: 3500, cap: 9 }],
}
