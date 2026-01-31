const express = require('express');
const path = require('path');
const app = express();

// O Render define a porta automaticamente na variável process.env.PORT
const PORT = process.env.PORT || 3000;

// Variável na memória para o "Módulo Passageiro" consultar a posição
let ultimaPosicao = {
    lat: -17.2249, // Padrão inicial: Paracatu
    lon: -46.8572,
    speed: 0,
    time: new Date().toISOString()
};

app.use(express.static('.'));
app.use(express.json());

// ROTA 1: Recebe dados do GPS Logger (Módulo Motorista)
app.get('/log', (req, res) => {
    const { Latitude, Longitude, Velocidade, Hora } = req.query;

    if (Latitude && Longitude) {
        ultimaPosicao = {
            lat: Latitude,
            lon: Longitude,
            speed: Velocidade || 0,
            time: Hora || new Date().toISOString()
        };
        console.log(`[GPS] Atualizado: Lat ${Latitude} | Lon ${Longitude}`);
    }
    res.status(200).send("OK");
});

// ROTA 2: API que o Mapa (index.html) consome
app.get('/posicao-atual', (req, res) => {
    res.json(ultimaPosicao);
});

// ROTA 3: Serve o seu dashboard gráfico
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// IMPORTANTE: Na nuvem, não usamos '0.0.0.0' fixo no listen da mesma forma
app.listen(PORT, () => {
    console.log(`🚀 BusTrace rodando na porta ${PORT}`);
});