require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const { sequelize } = require('./models');
const productRoutesFactory = require('./routes/productRoutes');

//  dùng multer từ file riêng 
const upload = require('./middlewares/upload');

const app = express();

//  PORT server 
const PORT = process.env.PORT || 3000;

// thư mục upload
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';

// ================= MIDDLEWARE =================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ================= STATIC =================
app.use('/uploads', express.static(path.join(process.cwd(), UPLOAD_DIR)));
app.use('/public', express.static(path.join(__dirname, 'public')));

// ================= VIEW =================
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// ================= CREATE FOLDER =================
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// ================= ROUTES =================
app.use('/api/products', productRoutesFactory(upload));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// ================= START SERVER =================
(async () => {
    try {
        await sequelize.authenticate();
        console.log('DB connected.');

        await sequelize.sync();
        console.log('DB synced.');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Unable to start server:', err);
    }
})();