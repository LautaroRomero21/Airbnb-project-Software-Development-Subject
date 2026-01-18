import api from './api';

export async function obtenerReservasPorUsuario(huespedId) {
    const res = await api.get(`/reservas/usuario/${huespedId}`);
    const reservas = res.data;

    return reservas.sort(
        (a, b) =>
            new Date(b.rangoFechas.fechaInicio) - new Date(a.rangoFechas.fechaInicio)
    );
}

export async function cancelarReserva(reservaId, motivo) {
    const res = await api.patch(`/reservas/${reservaId}/cancelar`, { motivo });
    return res.data;
}

export async function modificarReserva(reservaId, datos) {
    const res = await api.patch(`/reservas/${reservaId}/modificar`, datos);
    return res.data;
}

export async function aceptarReserva(reservaId) {
    const res = await api.patch(`/reservas/${reservaId}/aceptar`);
    return res.data;
}

export async function obtenerReservasPorAnfitrion(anfitrionId) {
    const res = await api.get(`/reservas/anfitrion/${anfitrionId}`);
    return res.data;
}

export async function crearReserva({ alojamientoId, huespedId, fechaInicio, fechaFin, cantHuespedes }) {
    const res = await api.post('/reservas/crear', {
        alojamientoId,
        huespedId,
        fechaInicio,
        fechaFin,
        cantHuespedes
    });
    return res.data;
}
