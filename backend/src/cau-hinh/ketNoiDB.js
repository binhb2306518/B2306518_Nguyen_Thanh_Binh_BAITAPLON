const mongoose = require('mongoose');

/**
 * Ket noi toi co so du lieu MongoDB.
 * Su dung bien moi truong MONGODB_URI hoac mac dinh localhost.
 */
const ketNoiDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quan_ly_muon_sach';
        const conn = await mongoose.connect(uri);
        console.log(`[MongoDB] Ket noi thanh cong: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[MongoDB] Loi ket noi: ${error.message}`);
        process.exit(1);
    }
};

module.exports = ketNoiDB;
