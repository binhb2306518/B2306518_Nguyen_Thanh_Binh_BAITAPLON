require('dotenv').config();
const ketNoiDB = require('./src/cau-hinh/ketNoiDB');
const NhaXuatBan = require('./src/mo-hinh/NhaXuatBan');
const Sach = require('./src/mo-hinh/Sach');
const DocGia = require('./src/mo-hinh/DocGia');
const NhanVien = require('./src/mo-hinh/NhanVien');
const TheoDoiMuonSach = require('./src/mo-hinh/TheoDoiMuonSach');

const taoDuLieuMau = async () => {
    try {
        await ketNoiDB();

        // Xoa sach toan bo du lieu cu truoc khi them moi
        await Promise.all([
            TheoDoiMuonSach.deleteMany({}),
            Sach.deleteMany({}),
            NhaXuatBan.deleteMany({}),
            DocGia.deleteMany({}),
            NhanVien.deleteMany({})
        ]);

        // 1. 10 Nhà Xuất Bản
        const danhSachNXB = await NhaXuatBan.insertMany([
            { maNXB: 'NXB001', tenNXB: 'Nhà Xuất Bản Trẻ', diaChi: '161B Lý Chính Thắng, Phường Võ Thị Sáu, Quận 3, TP.HCM' },
            { maNXB: 'NXB002', tenNXB: 'Nhà Xuất Bản Kim Đồng', diaChi: '55 Quang Trung, Phường Nguyễn Du, Quận Hai Bà Trưng, Hà Nội' },
            { maNXB: 'NXB003', tenNXB: 'Nhà Xuất Bản Giáo Dục Việt Nam', diaChi: '81 Trần Hưng Đạo, Quận Hoàn Kiếm, Hà Nội' },
            { maNXB: 'NXB004', tenNXB: 'Nhà Xuất Bản Văn Học', diaChi: '18 Nguyễn Trường Tộ, Quận Ba Đình, Hà Nội' },
            { maNXB: 'NXB005', tenNXB: 'Nhà Xuất Bản Tổng Hợp TP.HCM', diaChi: '62 Nguyễn Thị Minh Khai, Phường Đa Kao, Quận 1, TP.HCM' },
            { maNXB: 'NXB006', tenNXB: 'Nhà Xuất Bản Lao Động', diaChi: '175 Giảng Võ, Quận Đống Đa, Hà Nội' },
            { maNXB: 'NXB007', tenNXB: 'Nhà Xuất Bản Thế Giới', diaChi: '46 Trần Hưng Đạo, Quận Hoàn Kiếm, Hà Nội' },
            { maNXB: 'NXB008', tenNXB: 'Nhà Xuất Bản Hội Nhà Văn', diaChi: '65 Nguyễn Du, Phường Nguyễn Du, Quận Hai Bà Trưng, Hà Nội' },
            { maNXB: 'NXB009', tenNXB: 'Nhà Xuất Bản Thanh Niên', diaChi: '270 Nguyễn Đình Chiểu, Phường Võ Thị Sáu, Quận 3, TP.HCM' },
            { maNXB: 'NXB010', tenNXB: 'Nhà Xuất Bản Dân Trí', diaChi: 'Số 9, Ngõ 26 Hoàng Cầu, Quận Đống Đa, Hà Nội' }
        ]);

        // 2. 50 Đầu Sách
        const duLieuSach = [
            // --- NXB001 - Nhà Xuất Bản Trẻ ---
            { maSach: 'S01001', tenSach: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ', donGia: 84000, soQuyen: 12, namXuatBan: 2008, maNXB: danhSachNXB[0]._id, nguonGoc_TacGia: 'Nguyễn Nhật Ánh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S01001.jpg', moTa: 'Câu chuyện tuổi thơ trong veo qua đôi mắt trẻ thơ, một trong những tác phẩm nổi tiếng nhất của Nguyễn Nhật Ánh.' },
            { maSach: 'S01002', tenSach: 'Mắt Biếc', donGia: 110000, soQuyen: 10, namXuatBan: 1990, maNXB: danhSachNXB[0]._id, nguonGoc_TacGia: 'Nguyễn Nhật Ánh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S01002.jpg', moTa: 'Chuyện tình đơn phương kéo dài của Ngạn dành cho Hà Lan, lấy bối cảnh làng Đo Đo.' },
            { maSach: 'S01003', tenSach: 'Cô Gái Đến Từ Hôm Qua', donGia: 90000, soQuyen: 9, namXuatBan: 1989, maNXB: danhSachNXB[0]._id, nguonGoc_TacGia: 'Nguyễn Nhật Ánh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S01003.jpg', moTa: 'Câu chuyện vui nhộn về tuổi học trò và cô bạn gái bí ẩn đến từ quá khứ.' },
            { maSach: 'S01004', tenSach: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh', donGia: 125000, soQuyen: 12, namXuatBan: 2010, maNXB: danhSachNXB[0]._id, nguonGoc_TacGia: 'Nguyễn Nhật Ánh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S01004.jpg', moTa: 'Tuổi thơ ở miền quê nghèo qua câu chuyện hai anh em Thiều và Tường.' },
            { maSach: 'S01005', tenSach: 'Ngồi Khóc Trên Cây', donGia: 98000, soQuyen: 8, namXuatBan: 2013, maNXB: danhSachNXB[0]._id, nguonGoc_TacGia: 'Nguyễn Nhật Ánh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S01005.jpg', moTa: 'Chuyện tình học trò nhẹ nhàng và giàu suy ngẫm của Rieng và Kiên.' },

            // --- NXB002 - Nhà Xuất Bản Kim Đồng ---
            { maSach: 'S02001', tenSach: 'Dế Mèn Phiêu Lưu Ký', donGia: 75000, soQuyen: 15, namXuatBan: 1941, maNXB: danhSachNXB[1]._id, nguonGoc_TacGia: 'Tô Hoài', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S02001.jpg', moTa: 'Cuộc phiêu lưu của chú dế mèn yêu đời, tác phẩm thiếu nhi kinh điển của văn học Việt Nam.' },
            { maSach: 'S02002', tenSach: 'Doraemon - Tập 1', donGia: 20000, soQuyen: 20, namXuatBan: 1969, maNXB: danhSachNXB[1]._id, nguonGoc_TacGia: 'Fujiko F. Fujio', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S02002.jpg', moTa: 'Chú mèo máy Doraemon từ thế kỷ 22 đến giúp Nobita với các bảo bối thần kỳ.' },
            { maSach: 'S02003', tenSach: 'Thám Tử Lừng Danh Conan - Tập 1', donGia: 22000, soQuyen: 20, namXuatBan: 1994, maNXB: danhSachNXB[1]._id, nguonGoc_TacGia: 'Gosho Aoyama', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S02003.jpg', moTa: 'Học sinh thiên tài Shinichi bị thu nhỏ thành Conan và tiếp tục phá các vụ án.' },
            { maSach: 'S02004', tenSach: 'Dragon Ball - Tập 1', donGia: 22000, soQuyen: 18, namXuatBan: 1984, maNXB: danhSachNXB[1]._id, nguonGoc_TacGia: 'Akira Toriyama', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S02004.jpg', moTa: 'Hành trình tìm ngọc rồng của cậu bé Son Goku.' },
            { maSach: 'S02005', tenSach: 'One Piece - Tập 1', donGia: 25000, soQuyen: 18, namXuatBan: 1997, maNXB: danhSachNXB[1]._id, nguonGoc_TacGia: 'Eiichiro Oda', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S02005.jpg', moTa: 'Monkey D. Luffy bắt đầu hành trình trở thành Vua Hải Tặc.' },

            // --- NXB003 - Nhà Xuất Bản Giáo Dục Việt Nam ---
            { maSach: 'S03001', tenSach: 'Toán Cao Cấp - Tập 1: Đại Số Và Hình Học Giải Tích', donGia: 62000, soQuyen: 10, namXuatBan: 2001, maNXB: danhSachNXB[2]._id, nguonGoc_TacGia: 'Nguyễn Đình Trí', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S03001.jpg', moTa: 'Giáo trình Toán cao cấp dành cho sinh viên các trường khối kỹ thuật.' },
            { maSach: 'S03002', tenSach: 'Toán Cao Cấp - Tập 2: Phép Tính Giải Tích Một Biến Số', donGia: 68000, soQuyen: 10, namXuatBan: 2001, maNXB: danhSachNXB[2]._id, nguonGoc_TacGia: 'Nguyễn Đình Trí', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S03002.jpg', moTa: 'Giáo trình phép tính giải tích một biến số và chuỗi.' },
            { maSach: 'S03003', tenSach: 'Toán Cao Cấp - Tập 3: Phép Tính Giải Tích Nhiều Biến Số', donGia: 70000, soQuyen: 8, namXuatBan: 2001, maNXB: danhSachNXB[2]._id, nguonGoc_TacGia: 'Nguyễn Đình Trí', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S03003.jpg', moTa: 'Giáo trình phép tính giải tích nhiều biến số và phương trình vi phân.' },
            { maSach: 'S03004', tenSach: 'Vật Lý Đại Cương - Tập 1: Cơ Nhiệt', donGia: 55000, soQuyen: 9, namXuatBan: 2002, maNXB: danhSachNXB[2]._id, nguonGoc_TacGia: 'Lương Duyên Bình', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S03004.jpg', moTa: 'Giáo trình Vật lý đại cương phần Cơ học và Nhiệt học.' },
            { maSach: 'S03005', tenSach: 'Vật Lý Đại Cương - Tập 2: Điện Dao Động Sóng', donGia: 58000, soQuyen: 9, namXuatBan: 2002, maNXB: danhSachNXB[2]._id, nguonGoc_TacGia: 'Lương Duyên Bình', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S03005.jpg', moTa: 'Giáo trình Vật lý đại cương phần Điện từ, Dao động và Sóng.' },

            // --- NXB004 - Nhà Xuất Bản Văn Học ---
            { maSach: 'S04001', tenSach: 'Số Đỏ', donGia: 85000, soQuyen: 6, namXuatBan: 1936, maNXB: danhSachNXB[3]._id, nguonGoc_TacGia: 'Vũ Trọng Phụng', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S04001.jpg', moTa: 'Tiểu thuyết hiện thực phê phán xã hội thành thị Việt Nam đầu thế kỷ XX.' },
            { maSach: 'S04002', tenSach: 'Chí Phèo', donGia: 65000, soQuyen: 9, namXuatBan: 1941, maNXB: danhSachNXB[3]._id, nguonGoc_TacGia: 'Nam Cao', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S04002.jpg', moTa: 'Truyện ngắn nổi tiếng về bi kịch người nông dân bị tha hóa.' },
            { maSach: 'S04003', tenSach: 'Tắt Đèn', donGia: 55000, soQuyen: 8, namXuatBan: 1939, maNXB: danhSachNXB[3]._id, nguonGoc_TacGia: 'Ngô Tất Tố', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S04003.jpg', moTa: 'Tiểu thuyết phản ánh cuộc sống khốn cùng của chị Dậu dưới thời thuộc Pháp.' },
            { maSach: 'S04004', tenSach: 'Lão Hạc', donGia: 55000, soQuyen: 8, namXuatBan: 1943, maNXB: danhSachNXB[3]._id, nguonGoc_TacGia: 'Nam Cao', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S04004.jpg', moTa: 'Truyện ngắn cảm động về lão nông dân nghèo giữ lòng tự trọng.' },
            { maSach: 'S04005', tenSach: 'Nhà Giả Kim', donGia: 98000, soQuyen: 11, namXuatBan: 1988, maNXB: danhSachNXB[3]._id, nguonGoc_TacGia: 'Paulo Coelho', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S04005.jpg', moTa: 'Hành trình theo đuổi ước mơ của chàng chăn cừu Santiago.' },

            // --- NXB005 - Nhà Xuất Bản Tổng Hợp TP.HCM ---
            { maSach: 'S05001', tenSach: 'Đắc Nhân Tâm', donGia: 110000, soQuyen: 14, namXuatBan: 1936, maNXB: danhSachNXB[4]._id, nguonGoc_TacGia: 'Dale Carnegie', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S05001.jpg', moTa: 'Nghệ thuật giao tiếp và thu phục lòng người.' },
            { maSach: 'S05002', tenSach: 'Quẳng Gánh Lo Đi Và Vui Sống', donGia: 98000, soQuyen: 10, namXuatBan: 1948, maNXB: danhSachNXB[4]._id, nguonGoc_TacGia: 'Dale Carnegie', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S05002.jpg', moTa: 'Các nguyên tắc giúp giảm lo âu và sống vui vẻ hơn.' },
            { maSach: 'S05003', tenSach: '7 Thói Quen Hiệu Quả', donGia: 139000, soQuyen: 8, namXuatBan: 1989, maNXB: danhSachNXB[4]._id, nguonGoc_TacGia: 'Stephen R. Covey', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S05003.jpg', moTa: 'Bảy thói quen giúp phát triển bản thân và trở thành người hiệu quả.' },
            { maSach: 'S05004', tenSach: 'Hiểu Về Trái Tim', donGia: 118000, soQuyen: 7, namXuatBan: 2011, maNXB: danhSachNXB[4]._id, nguonGoc_TacGia: 'Minh Niệm', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S05004.jpg', moTa: 'Tập sách về sự thấu hiểu nội tâm và chuyển hóa đau khổ.' },
            { maSach: 'S05005', tenSach: 'Nhà Lãnh Đạo Không Chức Danh', donGia: 95000, soQuyen: 8, namXuatBan: 2010, maNXB: danhSachNXB[4]._id, nguonGoc_TacGia: 'Robin Sharma', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S05005.jpg', moTa: 'Bài học lãnh đạo mà bất kỳ ai cũng có thể áp dụng.' },

            // --- NXB006 - Nhà Xuất Bản Lao Động ---
            { maSach: 'S06001', tenSach: 'Cha Giàu Cha Nghèo', donGia: 86000, soQuyen: 12, namXuatBan: 1997, maNXB: danhSachNXB[5]._id, nguonGoc_TacGia: 'Robert T. Kiyosaki', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S06001.jpg', moTa: 'Hai cách nghĩ về tiền bạc từ hai người cha.' },
            { maSach: 'S06002', tenSach: 'Dạy Con Làm Giàu', donGia: 89000, soQuyen: 9, namXuatBan: 2001, maNXB: danhSachNXB[5]._id, nguonGoc_TacGia: 'Robert T. Kiyosaki', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S06002.jpg', moTa: 'Giáo dục tài chính cho trẻ em từ sớm.' },
            { maSach: 'S06003', tenSach: 'Người Giàu Có Nhất Thành Babylon', donGia: 69000, soQuyen: 10, namXuatBan: 1926, maNXB: danhSachNXB[5]._id, nguonGoc_TacGia: 'George S. Clason', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S06003.jpg', moTa: 'Những bài học quản lý tài chính cá nhân qua các ngụ ngôn cổ đại.' },
            { maSach: 'S06004', tenSach: 'Nghĩ Giàu Làm Giàu', donGia: 109000, soQuyen: 11, namXuatBan: 1937, maNXB: danhSachNXB[5]._id, nguonGoc_TacGia: 'Napoleon Hill', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S06004.jpg', moTa: 'Mười ba nguyên tắc thành công và làm giàu.' },
            { maSach: 'S06005', tenSach: 'Dám Bị Ghét', donGia: 95000, soQuyen: 9, namXuatBan: 2013, maNXB: danhSachNXB[5]._id, nguonGoc_TacGia: 'Kishimi Ichiro, Koga Fumitake', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S06005.jpg', moTa: 'Đối thoại triết học theo tâm lý học Adler về hạnh phúc và tự do.' },

            // --- NXB007 - Nhà Xuất Bản Thế Giới ---
            { maSach: 'S07001', tenSach: 'Tư Duy Nhanh Và Chậm', donGia: 189000, soQuyen: 6, namXuatBan: 2011, maNXB: danhSachNXB[6]._id, nguonGoc_TacGia: 'Daniel Kahneman', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S07001.jpg', moTa: 'Hai hệ thống tư duy chi phối cách con người phán đoán và quyết định.' },
            { maSach: 'S07002', tenSach: 'Khởi Nghiệp Tinh Gọn', donGia: 119000, soQuyen: 7, namXuatBan: 2011, maNXB: danhSachNXB[6]._id, nguonGoc_TacGia: 'Eric Ries', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S07002.jpg', moTa: 'Phương pháp xây dựng doanh nghiệp khởi nghiệp trong điều kiện bất định.' },
            { maSach: 'S07003', tenSach: 'Lược Sử Thời Gian', donGia: 98000, soQuyen: 8, namXuatBan: 1988, maNXB: danhSachNXB[6]._id, nguonGoc_TacGia: 'Stephen Hawking', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S07003.jpg', moTa: 'Cuốn sách phổ thông nổi tiếng về vũ trụ, hố đen và thời gian.' },
            { maSach: 'S07004', tenSach: 'Clean Code - Mã Sạch', donGia: 185000, soQuyen: 8, namXuatBan: 2008, maNXB: danhSachNXB[6]._id, nguonGoc_TacGia: 'Robert C. Martin', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S07004.jpg', moTa: 'Cẩm nang viết mã nguồn sạch và dễ bảo trì.' },
            { maSach: 'S07005', tenSach: 'Design Patterns - Mẫu Thiết Kế', donGia: 250000, soQuyen: 3, namXuatBan: 1994, maNXB: danhSachNXB[6]._id, nguonGoc_TacGia: 'Gang of Four', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S07005.jpg', moTa: '23 mẫu thiết kế hướng đối tượng kinh điển.' },

            // --- NXB008 - Nhà Xuất Bản Hội Nhà Văn ---
            { maSach: 'S08001', tenSach: 'Tuổi Trẻ Đáng Giá Bao Nhiêu', donGia: 90000, soQuyen: 10, namXuatBan: 2016, maNXB: danhSachNXB[7]._id, nguonGoc_TacGia: 'Rosie Nguyễn', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S08001.jpg', moTa: 'Sách kỹ năng sống dành cho người trẻ.' },
            { maSach: 'S08002', tenSach: 'Nhật Ký Đặng Thùy Trâm', donGia: 98000, soQuyen: 9, namXuatBan: 2005, maNXB: danhSachNXB[7]._id, nguonGoc_TacGia: 'Đặng Thùy Trâm', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S08002.jpg', moTa: 'Những trang nhật ký của nữ bác sĩ trẻ tại chiến trường Quảng Ngãi.' },
            { maSach: 'S08003', tenSach: 'Cây Cam Ngọt Của Tôi', donGia: 108000, soQuyen: 8, namXuatBan: 1968, maNXB: danhSachNXB[7]._id, nguonGoc_TacGia: 'José Mauro de Vasconcelos', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S08003.jpg', moTa: 'Câu chuyện cảm động về cậu bé Zezé và cây cam ngọt.' },
            { maSach: 'S08004', tenSach: 'Hai Số Phận', donGia: 159000, soQuyen: 6, namXuatBan: 1979, maNXB: danhSachNXB[7]._id, nguonGoc_TacGia: 'Jeffrey Archer', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S08004.jpg', moTa: 'Cuộc đời đối nghịch của hai người đàn ông sinh cùng ngày.' },
            { maSach: 'S08005', tenSach: 'Nỗi Buồn Chiến Tranh', donGia: 99000, soQuyen: 7, namXuatBan: 1990, maNXB: danhSachNXB[7]._id, nguonGoc_TacGia: 'Bảo Ninh', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S08005.jpg', moTa: 'Tiểu thuyết về ký ức và tổn thương của người lính sau chiến tranh.' },

            // --- NXB009 - Nhà Xuất Bản Thanh Niên ---
            { maSach: 'S09001', tenSach: 'Sapiens - Lược Sử Loài Người', donGia: 249000, soQuyen: 6, namXuatBan: 2011, maNXB: danhSachNXB[8]._id, nguonGoc_TacGia: 'Yuval Noah Harari', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S09001.jpg', moTa: 'Lịch sử loài người từ thời cổ đại đến hiện đại.' },
            { maSach: 'S09002', tenSach: 'Từ Tốt Đến Vĩ Đại', donGia: 139000, soQuyen: 7, namXuatBan: 2001, maNXB: danhSachNXB[8]._id, nguonGoc_TacGia: 'Jim Collins', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S09002.jpg', moTa: 'Vì sao một số công ty vượt lên từ tốt thành vĩ đại.' },
            { maSach: 'S09003', tenSach: 'Thói Quen Nguyên Tử', donGia: 129000, soQuyen: 9, namXuatBan: 2018, maNXB: danhSachNXB[8]._id, nguonGoc_TacGia: 'James Clear', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S09003.jpg', moTa: 'Phương pháp xây dựng thói quen tốt bằng những thay đổi nhỏ.' },
            { maSach: 'S09004', tenSach: 'Muôn Kiếp Nhân Sinh', donGia: 168000, soQuyen: 8, namXuatBan: 2020, maNXB: danhSachNXB[8]._id, nguonGoc_TacGia: 'Nguyên Phong', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S09004.jpg', moTa: 'Những câu chuyện về luật nhân quả và luân hồi.' },
            { maSach: 'S09005', tenSach: 'Trên Đường Băng', donGia: 80000, soQuyen: 11, namXuatBan: 2017, maNXB: danhSachNXB[8]._id, nguonGoc_TacGia: 'Tony Buổi Sáng', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S09005.jpg', moTa: 'Những bài học về sự nghiệp dành cho người trẻ.' },

            // --- NXB010 - Nhà Xuất Bản Dân Trí ---
            { maSach: 'S10001', tenSach: 'Chuyện Con Mèo Dạy Hải Âu Bay', donGia: 54000, soQuyen: 12, namXuatBan: 1996, maNXB: danhSachNXB[9]._id, nguonGoc_TacGia: 'Luis Sepúlveda', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S10001.jpg', moTa: 'Câu chuyện về lòng tốt và tình bạn giữa mèo và hải âu.' },
            { maSach: 'S10002', tenSach: 'Hoàng Tử Bé', donGia: 62000, soQuyen: 10, namXuatBan: 1943, maNXB: danhSachNXB[9]._id, nguonGoc_TacGia: 'Antoine de Saint-Exupéry', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S10002.jpg', moTa: 'Chuyện cổ tích dành cho người lớn về tình yêu và sự trưởng thành.' },
            { maSach: 'S10003', tenSach: 'Truyện Kiều', donGia: 79000, soQuyen: 8, namXuatBan: 1820, maNXB: danhSachNXB[9]._id, nguonGoc_TacGia: 'Nguyễn Du', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S10003.jpg', moTa: 'Kiệt tác thơ Nôm của văn học Việt Nam.' },
            { maSach: 'S10004', tenSach: 'Đời Thay Đổi Khi Chúng Ta Thay Đổi', donGia: 65000, soQuyen: 9, namXuatBan: 1988, maNXB: danhSachNXB[9]._id, nguonGoc_TacGia: 'Andrew Matthews', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S10004.jpg', moTa: 'Cách nhìn tích cực để thay đổi cuộc sống.' },
            { maSach: 'S10005', tenSach: 'Để Cho Ngày Mai Vui Hơn Hôm Nay', donGia: 70000, soQuyen: 6, namXuatBan: 2020, maNXB: danhSachNXB[9]._id, nguonGoc_TacGia: 'Nhiều tác giả', hinhAnh: 'D:\\CT449_DoAn\\AnhSach\\S10005.jpg', moTa: 'Tuyển tập bài viết nhẹ nhàng về cuộc sống.' }
        ];
        await Sach.insertMany(duLieuSach);

        // 3. 1 Tai khoan Admin
        await NhanVien.create({
            msnv: 'ADMIN01',
            hoTenNV: 'Nguyễn Thanh Bình',
            password: '123456',
            chucVu: 'Admin',
            diaChi: 'Ninh Kiều, Cần Thơ',
            soDienThoai: '0354496983',
            avatar: 'https://ui-avatars.com/api/?name=Nguyen+Quan+Tri&background=0F4C5C&color=fff'
        });

        console.log('[Seed] Da xoa du lieu cu va nap 10 NXB, 50 Sach, 1 Admin (NV01 / 123456) thanh cong!');
        process.exit(0);
    } catch (error) {
        console.error('[Seed] Loi:', error.message);
        process.exit(1);
    }
};

taoDuLieuMau();
