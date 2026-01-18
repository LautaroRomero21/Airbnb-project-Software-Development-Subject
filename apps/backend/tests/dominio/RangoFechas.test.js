import { RangoFechas } from '../../models/entities/Reserva/RangoFechas.js';

describe('RangoFechas', () => {
    it('debería crear un rango de fechas válido', () => {
        const rango = new RangoFechas(new Date('2025-05-01'), new Date('2025-05-07'));

        expect(rango.fechaInicio).toEqual(new Date('2025-05-01'));
        expect(rango.fechaFin).toEqual(new Date('2025-05-07'));
        expect(rango.esValido()).toBe(true);
    });

    it('debería arrojar error si la fecha de inicio es mayor a la de fin', () => {
        const rango = new RangoFechas(new Date('2025-05-07'), new Date('2025-05-01'));

        expect(rango.esValido()).toBe(false);
    });

    it('debería arrojar error si falta la fecha de inicio o fin', () => {
        expect(() => new RangoFechas(null, new Date('2025-05-07')))
            .toThrow('Las fechas de inicio y fin son obligatorias.');
        expect(() => new RangoFechas(new Date('2025-05-01'), null))
            .toThrow('Las fechas de inicio y fin son obligatorias.');
    });
});
