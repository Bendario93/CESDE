const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');

const entrada = readline.createInterface({
    input: stdin,
    output: stdout
});

// CREDENCIALES DEL SISTEMA
const USUARIO_BENDARIO = 'prestamos_bendario';
const CLAVE_BODEGA = 'taladro_2026';

// INVENTARIO DE HERRAMIENTAS
const TOTAL_SOLDADORES = 5;
const TOTAL_TESTER = 8;
const TOTAL_PLANCHAS = 4;

let soldadoresDisponibles = 5;
let testerDisponibles = 8;
let planchasDisponibles = 4;

// FUNCIONES FLECHA
const calcularHerramientasDisponiblesBendario = (total, prestadas) => total - prestadas;

const calcularMoraDevolucion = (dias) => dias * 2500;

// VALIDAR ACCESO
async function validarAccesoBendario() {
    let intentos = 0;

    while (intentos < 3) {
        const usuario = await entrada.question('Usuario: ');
        const clave = await entrada.question('Clave: ');

        if (usuario === USUARIO_BENDARIO && clave === CLAVE_BODEGA) {
            console.log('Acceso concedido a la bodega Bendario.');
            return true;
        }

        intentos++;
        console.log(`Datos incorrectos. Intentos restantes: ${3 - intentos}`);
    }

    console.log('Acceso bloqueado.');
    return false;
}

// MOSTRAR INVENTARIO
function mostrarHerramientasBendario() {
    console.log('\nHerramientas disponibles:');
    console.log(`Soldador metal: ${soldadoresDisponibles}`);
    console.log(`Tester electrico: ${testerDisponibles}`);
    console.log(`Plancha rebalinadora: ${planchasDisponibles}`);
}

// REGISTRAR PRESTAMO
async function prestarHerramientasBendario() {
    const herramienta = (await entrada.question(
        '¿Qué herramienta? soldador metal, tester electrico o plancha rebalinadora: '
    )).toLowerCase();

    const unidades = Number(
        await entrada.question('¿Cuántas unidades quieres prestar?: ')
    );

    if (unidades <= 0 || !Number.isInteger(unidades)) {
        console.log('Escribe una cantidad entera mayor que cero.');
        return;
    }

    if (herramienta === 'soldador metal' && unidades <= soldadoresDisponibles) {
        soldadoresDisponibles = calcularHerramientasDisponiblesBendario(
            soldadoresDisponibles, unidades
        );

    } else if (herramienta === 'tester electrico' && unidades <= testerDisponibles) {
        testerDisponibles = calcularHerramientasDisponiblesBendario(
            testerDisponibles, unidades
        );

    } else if (herramienta === 'plancha rebalinadora' && unidades <= planchasDisponibles) {
        planchasDisponibles = calcularHerramientasDisponiblesBendario(
            planchasDisponibles, unidades
        );

    } else {
        console.log('No hay suficientes unidades o el nombre no es válido.');
        return;
    }

    console.log(`Préstamo registrado: ${unidades} ${herramienta}(s).`);
}

// REGISTRAR DEVOLUCION
async function registrarDevolucionBendario() {
    const herramienta = (await entrada.question(
        '¿Qué herramienta devuelves? soldador metal, tester electrico o plancha rebalinadora: '
    )).toLowerCase();

    const unidades = Number(
        await entrada.question('¿Cuántas unidades devuelves?: ')
    );

    let prestadas = 0;

    if (herramienta === 'soldador metal') {
        prestadas = TOTAL_SOLDADORES - soldadoresDisponibles;

    } else if (herramienta === 'tester electrico') {
        prestadas = TOTAL_TESTER - testerDisponibles;

    } else if (herramienta === 'plancha rebalinadora') {
        prestadas = TOTAL_PLANCHAS - planchasDisponibles;

    } else {
        console.log('Ese nombre de herramienta no es válido.');
        return;
    }

    if (!Number.isInteger(unidades) || unidades <= 0 || unidades > prestadas) {
        console.log(`La devolución no es válida. Hay ${prestadas} unidad(es) prestadas.`);
        return;
    }

    if (herramienta === 'soldador metal') {
        soldadoresDisponibles += unidades;

    } else if (herramienta === 'tester electrico') {
        testerDisponibles += unidades;

    } else {
        planchasDisponibles += unidades;
    }

    const diasRe