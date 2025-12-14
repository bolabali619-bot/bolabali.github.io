const express = require('express');
const XLSX = require('xlsx');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.static('public'));

let data = [];

app.post('/add', (req, res) => {
    data.push(req.body);
    res.json({success:true});
});

app.get('/export', (req, res) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Jurnal");

    XLSX.writeFile(wb, "jurnal_trading.xlsx");
    res.download("jurnal_trading.xlsx");
});

app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});
