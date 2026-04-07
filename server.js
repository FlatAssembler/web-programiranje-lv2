const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}))

 app.get('/', (req, res) => {
    res.render('index');
 });

 app.get('/slike', (req, res)=>{
    let popisSlika = fs.readdirSync("public/slike");
    popisSlika = popisSlika.filter((putanja)=>/\.(jpg)|(webp)$/.test(putanja));
    res.render('slike', {popisSlika});
 });

 app.get('/grafikon', (req, res)=>{
    res.render('grafikon');
 });

 app.listen(PORT, () => {
    console.log(`Server radi na http://localhost:${PORT}`);
 });