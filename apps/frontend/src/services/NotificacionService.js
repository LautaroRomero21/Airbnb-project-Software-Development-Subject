import api from './api';

export async function obtenerNotificaciones(userId) {
    const [resNoLeidas, resLeidas] = await Promise.all([
        api.get(`/notificaciones/no-leidas/${userId}`),
        api.get(`/notificaciones/leidas/${userId}`),
    ]);
    const todas = [...resNoLeidas.data, ...resLeidas.data];
    todas.sort((a, b) => new Date(b.fechaAlta) - new Date(a.fechaAlta));
    return todas;
}

export async function obtenerNoLeidas(userId) {
    const res = await api.get(`/notificaciones/no-leidas/${userId}`);
    return res.data;
}

export async function marcarComoLeida(id) {
    return api.patch(`/notificaciones/${id}/marcar-como-leida`);
}