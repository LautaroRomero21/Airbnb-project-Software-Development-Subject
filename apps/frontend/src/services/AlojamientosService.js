import api from './api';

export async function obtenerAlojamientos(filtros = {}, page = 1, limit = 10) {
    const params = { ...filtros, page, limit };
    const res = await api.get('/alojamientos', { params });

    const backendUrl = api.defaults.baseURL;

    const resultadosAdaptados = res.data.resultados.map(aloj => ({
        ...aloj,
        fotos: aloj.fotos?.map(f => ({
            ...f,
            path: f.path?.startsWith('http')
                ? f.path
                : `${backendUrl}${f.path}`
        })) || []
    }));

    return {
        ...res.data,
        resultados: resultadosAdaptados
    };
}

export async function obtenerAlojamientoPorId(id) {
    const res = await api.get(`/alojamientos/${id}`);

    const backendUrl = api.defaults.baseURL;
    const alojamiento = res.data;

    const fotosAdaptadas = alojamiento.fotos?.map(f => ({
        ...f,
        path: f.path?.startsWith('http')
            ? f.path
            : `${backendUrl}${f.path}`
    })) || [];

    return {
        ...alojamiento,
        fotos: fotosAdaptadas
    };
}

export async function obtenerFechasOcupadasPorAlojamiento(id) {
    const res = await api.get(`/alojamientos/${id}/fechas-ocupadas`);
    return res.data;
}

export async function obtenerAlojamientosDestacados(limit = 10) {
    const res = await api.get('/alojamientos', {
        params: {
            destacado: true,
            page: 1,
            limit
        }
    });

    const backendUrl = api.defaults.baseURL;

    const resultadosAdaptados = res.data.resultados.map(aloj => ({
        ...aloj,
        fotos: aloj.fotos?.map(f => ({
            ...f,
            path: f.path?.startsWith('http')
                ? f.path
                : `${backendUrl}${f.path}`
        })) || []
    }));

    return resultadosAdaptados;
}
