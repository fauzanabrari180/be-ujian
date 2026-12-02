const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const siswaRoutes = require('./routes/siswaRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/siswa', siswaRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
