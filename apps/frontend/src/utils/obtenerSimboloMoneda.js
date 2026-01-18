import monedas from './monedas.json';

export function obtenerSimboloMoneda(codigoMoneda) {
    const moneda = monedas.find(m => m.value === codigoMoneda);
    return moneda ? moneda.simbolo : codigoMoneda;
}