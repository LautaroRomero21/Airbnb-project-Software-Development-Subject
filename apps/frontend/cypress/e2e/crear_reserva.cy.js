const email = 'grupo3@gmail.com';
const rol ='ANFITRION';
const alojamientoId = '68535c25104819af5de6b701';

const seleccionarPrimerDiaLibre = ()=>{
        cy.get('[class="flatpickr-day"]', { timeout: 10000 }).then((celdas) => {
            const disponibles = [...celdas].filter((el) => {
                const clases = el.className;
                return !clases.includes('disabled') 
            });
            expect(disponibles.length).to.be.at.least(2);

            cy.wrap(disponibles[0]).click();
        });
}

const login = ()=>{
    cy.visit('/');
    cy.get('#email').type(email);
    cy.get('#rol').select(rol)
    cy.get('button[type="submit"]').click();
}

const navegarAAlojamiento = () =>{
    cy.get('[href="/alojamientos"]').click()
    cy.contains('RESERVAR ↓').click()
    cy.url().should('include', `/alojamientos/${alojamientoId}`);
}

const completarCantidadHuespedes = (cantidadHuespedes)=>{
    cy.get('input#cantHuespedes').should('be.visible').clear().type(cantidadHuespedes.toString());
}

const desplegarCalendario = ()=>{
   cy.get('input[type="text"]').click()
}

const confirmarReserva = ()=>{
    cy.contains("CONFIRMAR RESERVA").click()
    cy.get(".ant-btn-primary").click()
}

const validarRedireccionamientoAReservas = ()=>{
    cy.url().should('include', '/reservas/historial');
    cy.contains('Reserva realizada correctamente.').should('exist');
}


describe('Flujo de creación de reserva', () => {
    it('Permite reservar un alojamiento con fechas válidas', () => {
        login()
        navegarAAlojamiento()
        completarCantidadHuespedes(2)
        desplegarCalendario()
        seleccionarPrimerDiaLibre()
        seleccionarPrimerDiaLibre()
        confirmarReserva()
        validarRedireccionamientoAReservas()
    });
});
