const DINH_DANG_CHO_PHEP = ['image/jpeg', 'image/png', 'image/webp'];
const DUNG_LUONG_TOI_DA = 2 * 1024 * 1024; // 2MB

/**
 * Doc file anh tu input[type="file"], kiem tra dinh dang (.jpg, .jpeg, .png, .webp) & <= 2MB,
 * nen va resize de luu gon nhe duoi dang Base64.
 */
export const docAnhUpload = (file, maxWidth = 450, maxHeight = 600) => {
    return new Promise((resolve, reject) => {
        if (!file || !DINH_DANG_CHO_PHEP.includes(file.type)) {
            return reject(new Error('Chỉ chấp nhận ảnh định dạng .jpg, .jpeg, .png hoặc .webp.'));
        }
        if (file.size > DUNG_LUONG_TOI_DA) {
            return reject(new Error('Dung lượng ảnh tối đa là 2MB.'));
        }
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let { width, height } = img;
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.82));
            };
            img.onerror = () => reject(new Error('Khong the doc file anh.'));
            img.src = e.target.result;
        };
        reader.onerror = () => reject(new Error('Loi doc file.'));
        reader.readAsDataURL(file);
    });
};

/**
 * Chuyen duong dan cuc bo (VD: D:\CT449_DoAn\AnhSach\S01001.jpg) sang URL /AnhSach/S01001.jpg
 * de trinh duyet load duoc qua Vite proxy -> Backend static.
 */
export const chuanHoaAnh = (url) => {
    if (!url) return 'https://placehold.co/300x400/0F4C5C/FFFFFF?text=Sach';
    const match = url.match(/AnhSach[\\/](.+)$/i);
    if (match) return `/AnhSach/${match[1].replace(/\\/g, '/')}`;
    return url;
};
