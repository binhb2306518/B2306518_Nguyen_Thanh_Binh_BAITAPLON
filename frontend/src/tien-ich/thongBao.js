import Swal from 'sweetalert2';

const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2600,
    timerProgressBar: true
});

export const thongBaoThanhCong = (tieuDe) => {
    Toast.fire({ icon: 'success', title: tieuDe });
};

export const thongBaoLoi = (tieuDe) => {
    Toast.fire({ icon: 'error', title: tieuDe });
};

export const xacNhanHanhDong = async (tieuDe, noiDung = '') => {
    const kq = await Swal.fire({
        title: tieuDe,
        text: noiDung,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#0F4C5C',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Xac nhan',
        cancelButtonText: 'Huy'
    });
    return kq.isConfirmed;
};
