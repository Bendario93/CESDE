const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');
const entrada = readline.createInterface({ input: stdin, output: stdout });

const USUARIO_BENDARIO = 'prestamos_bendario';
const CLAVE_BODEGA = 'taladro_2026';
const TOTAL_TALADROS = 5;
const TOTAL_MARTILLOS = 8;
const TOTAL_SIERRAS = 4;
let taladrosDisponibles = 5;
let martillosDisponibles = 8;
let sierrasDisponibles = 4;

const calcularHerramientasDispobiblesBendario = (total, prestadas) => total - prestadas;
const calcularMoraDevolucion = (dias) => dias * 2500;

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

function mostrarHerramientasBendario() {
  console.log('\nHerramientas disponibles:');
  console.log(`Taladros: ${taladrosDisponibles}`);
  console.log(`Martillos: ${martillosDisponibles}`);
  console.log(`Sierras: ${sierrasDisponibles}`);
}

async function prestarHerramientasBendario() {
  const herramienta = (await entrada.question('¿Qué herramienta? taladro, martillo o sierra: ')).toLowerCase();
  const unidades = Number(await entrada.question('¿Cuántas unidades quieres prestar?: '));

  if (unidades <= 0 || !Number.isInteger(unidades)) {
    console.log('Escribe una cantidad entera mayor que cero.');
    return;
  }

  if (herramienta === 'taladro' && unidades <= taladrosDisponibles) {
    taladrosDisponibles = calcularHerramientasDispobiblesBendario(taladrosDisponibles, unidades);
  } else if (herramienta === 'martillo' && unidades <= martillosDisponibles) {
    martillosDisponibles = calcularHerramientasDispobiblesBendario(martillosDisponibles, unidades);
  } else if (herramienta === 'sierra' && unidades <= sierrasDisponibles) {
    sierrasDisponibles = calcularHerramientasDispobiblesBendario(sierrasDisponibles, unidades);
  } else {
    console.log('No hay suficientes unidades o el nombre no es válido.');
    return;
  }

  console.log(`Préstamo registrado: ${unidades} ${herramienta}(s).`);
}

async function registrarDevolucionBendario() {
  const herramienta = (await entrada.question('¿Qué herramienta devuelves? taladro, martillo o sierra: ')).toLowerCase();
  const unidades = Number(await entrada.question('¿Cuántas unidades devuelves?: '));
  let prestadas = 0;

  if (herramienta === 'taladro') {
    prestadas = TOTAL_TALADROS - taladrosDisponibles;
  } else if (herramienta === 'martillo') {
    prestadas = TOTAL_MARTILLOS - martillosDisponibles;
  } else if (herramienta === 'sierra') {
    prestadas = TOTAL_SIERRAS - sierrasDisponibles;
  } else {
    console.log('Ese nombre de herramienta no es válido.');
    return;
  }

  if (!Number.isInteger(unidades) || unidades <= 0 || unidades > prestadas) {
    console.log(`La devolución no es válida. Hay ${prestadas} unidad(es) prestadas.`);
    return;
  }

  if (herramienta === 'taladro') {
    taladrosDisponibles += unidades;
  } else if (herramienta === 'martillo') {
    martillosDisponibles += unidades;
  } else {
    sierrasDisponibles += unidades;
  }

  const diasRetraso = Number(await entrada.question('¿Cuántos días tarde se devolvió? (0 si fue a tiempo): '));
  const mora = calcularMoraDevolucion(diasRetraso);
  console.log(`Devolución registrada. Mora estimada: $${mora} pesos.`);
}

async function ejecutarMenuBendario() {
  let opcion = '';

  while (opcion !== '4') {
    console.log('\n--- Bodega de herramietas Bendario ---');
    console.log('1. Ver herramientas');
    console.log('2. Prestar herramienta');
    console.log('3. Registrar devolución');
    console.log('4. Salir');
    opcion = await entrada.question('Elige una opción: ');

    switch (opcion) {
      case '1':
        mostrarHerramientasBendario();
        break;
      case '2':
        await prestarHerramientasBendario();
        break;
      case '3':
        await registrarDevolucionBendario();
        break;
      case '4':
        console.log('Hasta luego.');
        break;
      default:
        console.log('Opción no válida.');
    }
  }
}

async function iniciarBodegaBendario() {
  const acceso = await validarAccesoBendario();
  if (acceso === true) {
    await ejecutarMenuBendario();
  }
  entrada.close();
}

iniciarBodegaBendario();

