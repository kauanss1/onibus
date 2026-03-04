const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

let ultimaPosicao = {
    lat: -17.2249,
    lon: -46.8572,
    speed: 0,
    time: new Date().toISOString()
};

app.use(express.static('.'));
app.use(express.json()); // Essencial para o Flutter

// ROTA PARA O FLUTTER (POST)
app.post('/', (req, res) => {
    const { lat, lon } = req.body; // O Flutter envia 'lat' e 'lon' minúsculos

    if (lat && lon) {
        ultimaPosicao = {
            lat: lat,
            lon: lon,
            speed: 0,
            time: new Date().toISOString()
        };
        console.log(`[APP] Recebido do Flutter: Lat ${lat} | Lon ${lon}`);
        return res.status(200).json({ status: "sucesso" });
    }
    
    res.status(400).send("Dados incompletos");
});

// MANTENDO A ROTA /LOG PARA TESTES NO NAVEGADOR (GET)
app.get('/log', (req, res) => {
    const { Latitude, Longitude } = req.query;
    if (Latitude && Longitude) {
        ultimaPosicao = {
            lat: Latitude,
            lon: Longitude,
            speed: 0,
            time: new Date().toISOString()
        };
        console.log(`[WEB] Recebido via GET: Lat ${Latitude} | Lon ${Longitude}`);
    }
    res.status(200).send("OK");
});

app.get('/posicao-atual', (req, res) => {
    res.json(ultimaPosicao);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor atualizado rodando na porta ${PORT}`);
});
