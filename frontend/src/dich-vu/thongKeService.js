import apiClient from './apiClient';

export default {
    layTongQuan: () => apiClient.get('/thong-ke/tong-quan')
};
