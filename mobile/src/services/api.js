import axios from "axios";

// URL da API configurável por ambiente: crie um arquivo .env na pasta mobile
// com EXPO_PUBLIC_API_URL=http://SEU-IP:3333 (veja .env.example).
// Sem a variável, usa o IP de desenvolvimento atual como padrão.
const api = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.0.179:3333',
});

export default api;
