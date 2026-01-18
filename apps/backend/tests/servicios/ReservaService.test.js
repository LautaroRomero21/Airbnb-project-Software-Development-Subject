import { ReservaService } from "../../services/ReservaService.js";
import { ReservaRepository } from "../../models/repositories/ReservaRepository.js";
import { AlojamientoRepository } from "../../models/repositories/AlojamientoRepository.js";
import { NotFoundError, ValidationError, ConflictError } from "../../utils/AppError.js";

jest.mock("../../models/repositories/ReservaRepository.js");
jest.mock("../../models/repositories/AlojamientoRepository.js");

describe("ReservaService", () => {
    let reservaService;
    let reservaRepoMock;
    let alojamientoRepoMock;

    beforeEach(() => {
        reservaRepoMock = new ReservaRepository();
        alojamientoRepoMock = new AlojamientoRepository();

        reservaService = new ReservaService(reservaRepoMock, alojamientoRepoMock);

        jest.clearAllMocks();
    });

    describe("crearReserva", () => {
        // it("debería crear una reserva correctamente", async () => {
        //     const huespedId = "huespedId1";
        //     const alojamientoId = "alojamientoId1";
        //     const fechaInicio = "2025-06-01";
        //     const fechaFin = "2025-06-05";
        //     const cantHuespedes = 2;

        //     // Mock alojamiento
        //     alojamientoRepoMock.buscarPorId = jest.fn().mockResolvedValue({
        //         _id: alojamientoId,
        //         maxHuespedes: 4,
        //         precioPorNoche: 100,
        //         reservas: [],
        //         save: jest.fn().mockResolvedValue(true),
        //     });

        //     reservaRepoMock.findConflictingReservations = jest.fn().mockResolvedValue([]);
        //     reservaRepoMock.create = jest.fn().mockImplementation(async (reserva) => {
        //         return {
        //             ...reserva,
        //             _id: "reservaId1",
        //             save: jest.fn(),
        //         };
        //     });

        //     const rangoFechasMock = {
        //         fechaInicio: new Date(fechaInicio),
        //         fechaFin: new Date(fechaFin),
        //         esValido: () => true,
        //     };

        //     reservaRepoMock.findByIdWithPopulate = jest.fn().mockResolvedValue({
        //         _id: "reservaId1",
        //         huesped: huespedId,
        //         alojamiento: alojamientoId,
        //         rangoFechas: rangoFechasMock,
        //         estado: "pendiente",
        //         precioPorNoche: 100,
        //         cantHuespedes,
        //     });

        //     const resultado = await reservaService.crearReserva({
        //         huespedId,
        //         alojamientoId,
        //         fechaInicio,
        //         fechaFin,
        //         cantHuespedes,
        //     });

        //     expect(alojamientoRepoMock.buscarPorId).toHaveBeenCalledWith(alojamientoId);
        //     expect(reservaRepoMock.findConflictingReservations).toHaveBeenCalled();
        //     expect(reservaRepoMock.create).toHaveBeenCalled();
        //     expect(resultado).toHaveProperty("_id", "reservaId1");
        // });

        it("debería lanzar ValidationError si fechas inválidas", async () => {
            await expect(
                reservaService.crearReserva({
                    huespedId: "x",
                    alojamientoId: "y",
                    fechaInicio: "2025-06-05",
                    fechaFin: "2025-06-01",
                    cantHuespedes: 1,
                })
            ).rejects.toThrow(ValidationError);
        });

    });
});
