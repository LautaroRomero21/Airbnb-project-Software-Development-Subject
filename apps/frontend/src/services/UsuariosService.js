import api from './api';

export async function loginSimulado(email, rol) {
    const res = await api.post('/usuarios/login-simulado', { email, rol });
    return res.data; // Contiene { mensaje, usuario }
}
