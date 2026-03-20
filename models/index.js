const { Sequelize } = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(config.database, config.username, config.password, {
    host: config.host,
    port: config.port, // 👈 THÊM DÒNG NÀY
    dialect: config.dialect,
    logging: config.logging
});

// import models																	
const Product = require('./product')(sequelize);

module.exports = {
    sequelize,
    Product
};



