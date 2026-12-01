import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const apiKey = process.env.WEATHER_API_KEY;

app.get('/api/search/:city', (req, res) => {
    const cityName = encodeURIComponent(req.params.city);
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=imperial`)
        .then(response => res.send(response.data))
        .catch(err => {
            const status = err.response?.status || 500;
            const message = err.response?.data?.message || 'Unable to fetch weather data';
            res.status(status).json({ message });
        });
});

export default app;
