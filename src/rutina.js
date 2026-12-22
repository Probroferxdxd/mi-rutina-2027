// Edita este archivo para cambiar tu rutina. carga: 0 (libre) a 3 (alta)
import sprintsImg from "./imagenes/lunes/sprints.jpg";
import saltoVerticalImg from "./imagenes/lunes/salto-vertical.jpg";
import pesoMuertoImg from "./imagenes/lunes/peso-muerto.gif";
import sentadillaBulgarImg from "./imagenes/lunes/sentadilla-bulgar.gif";
import curlFemoralImg from "./imagenes/lunes/curl-femoral.gif";
import gemelosImg from "./imagenes/lunes/elevacion-de-gemelos.gif";
import planchaLateralImg from "./imagenes/lunes/plancha-lateral.gif";

const ejercicio = (nombre, series, descripcion, imagen = "") => ({
  Ejercicio: nombre,
  Imagen: imagen,
  Descripción: descripcion,
  Series: series,
  Realizado: false,
});

export const semana = [
  {
    dia: "Lunes",
    corto: "Lun",
    foco: "Velocidad, salto y piernas",
    carga: 3,
    ejercicios: [
      ejercicio(
        "Sprints de 10 a 20 m",
        "6",
        "Acelera con pasos potentes y rápidos durante 10–20 m. Descansa bien entre repeticiones para mantener la velocidad.",
        sprintsImg,
      ),
      ejercicio(
        "Salto vertical",
        "4 x 4",
        "Desde una posición atlética, impulsa el suelo con ambos pies y salta lo más alto posible. Aterriza suavemente con las rodillas alineadas.",
        saltoVerticalImg,
      ),
      ejercicio(
        "Peso muerto",
        "4 x 5",
        "Con la espalda neutra, lleva la cadera atrás y mantén la carga cerca del cuerpo. Extiende la cadera para levantarte sin redondear la espalda.",
        pesoMuertoImg,
      ),
      ejercicio(
        "Sentadilla búlgara",
        "3 x 8 por pierna",
        "Apoya el pie trasero en un banco y baja con control sobre la pierna delantera. Mantén el tronco estable y la rodilla alineada con el pie.",
        sentadillaBulgarImg,
      ),
      ejercicio(
        "Curl nórdico asistido o femoral",
        "3 x 6",
        "Fortalece la parte posterior del muslo: baja lentamente desde las rodillas con ayuda de las manos o usa la máquina de curl femoral.",
        curlFemoralImg,
      ),
      ejercicio(
        "Elevación de gemelos",
        "3 x 15",
        "Eleva los talones hasta quedar sobre las puntas, haz una pausa arriba y baja lentamente con recorrido cómodo.",
        gemelosImg,
      ),
      ejercicio(
        "Plancha lateral",
        "3 x 30 s por lado",
        "Apoya antebrazo y pies, eleva la cadera y mantén cabeza, tronco y piernas alineados. Evita que la cadera caiga.",
        planchaLateralImg,
      ),
    ],
  },
  {
    dia: "Martes",
    corto: "Mar",
    foco: "Empuje, tirón y handstand",
    carga: 2,
    ejercicios: [
      ejercicio(
        "Handstand contra la pared",
        "10 min",
        "Practica la posición invertida con el abdomen firme y empuja el suelo con los hombros. Usa la pared para mantener el equilibrio y sal de la posición con control.",
      ),
      ejercicio(
        "Press de banca",
        "4 x 6 a 8",
        "Baja la barra hacia el pecho con control y los pies apoyados. Empuja hacia arriba sin rebotar ni perder la posición de los hombros.",
      ),
      ejercicio(
        "Dominadas (progresión)",
        "4 series",
        "Elige una variante que puedas controlar (asistida, con banda o completa). Inicia colgando con control y lleva el pecho hacia la barra sin balancearte.",
      ),
      ejercicio(
        "Fondos",
        "3 x 6 a 10",
        "En barras paralelas o una variante asistida, baja solo hasta un rango cómodo y empuja para extender los brazos. Mantén los hombros estables.",
      ),
      ejercicio(
        "Remo en máquina o mancuerna",
        "3 x 10",
        "Lleva el codo hacia atrás y acerca la carga al torso. Evita encoger los hombros o girar el cuerpo para impulsarte.",
      ),
      ejercicio(
        "Planche lean",
        "4 x 15 s",
        "En posición de flexión, inclina los hombros un poco por delante de las muñecas y mantén el cuerpo firme. Ajusta la inclinación para sostenerla sin dolor.",
      ),
      ejercicio(
        "Hollow hold",
        "3 x 30 s",
        "Túmbate boca arriba, pega la zona lumbar al suelo y eleva hombros y piernas. Acorta la palanca doblando las rodillas si la espalda se arquea.",
      ),
    ],
  },
  {
    dia: "Miércoles",
    corto: "Mié",
    foco: "Recuperación",
    carga: 1,
    ejercicios: [
      ejercicio(
        "Cardio suave",
        "25 min",
        "Haz una actividad continua a ritmo cómodo, pudiendo hablar mientras te mueves. La idea es favorecer la recuperación, no terminar agotado.",
      ),
      ejercicio(
        "Movilidad",
        "15 min",
        "Recorre suavemente las articulaciones principales con movimientos controlados y sin rebotes. Mantén cada rango sin forzar ni provocar dolor.",
      ),
      ejercicio(
        "Equilibrio en una pierna",
        "5 min",
        "Mantén el apoyo sobre un pie con la rodilla ligeramente flexionada y la cadera nivelada. Cambia de lado y usa un apoyo cercano si hace falta.",
      ),
    ],
  },
  {
    dia: "Jueves",
    corto: "Jue",
    foco: "Agilidad de receptor y cuerpo completo",
    carga: 2,
    ejercicios: [
      ejercicio(
        "Salidas de receptor, 10 m",
        "6",
        "Desde una postura atlética, acelera con decisión durante 10 m, manteniendo el tronco estable y los primeros pasos cortos y potentes.",
      ),
      ejercicio(
        "Cambios de dirección en T o L",
        "6",
        "Corre el recorrido marcado y planta el pie para cambiar de dirección con control. Mantén el centro de gravedad bajo y evita resbalar.",
      ),
      ejercicio(
        "Rutas slant, out, curl",
        "8",
        "Practica rutas slant (diagonal), out (giro hacia fuera) y curl (frena y regresa hacia el balón). Corre cada corte con precisión y acelera al salir.",
      ),
      ejercicio(
        "Atrapadas",
        "50",
        "Recibe el balón con las manos, mira la pelota hasta asegurarla y amortigua el contacto. Practica distintas alturas y direcciones con lanzamientos controlados.",
      ),
      ejercicio(
        "Sentadilla goblet o con barra",
        "4 x 8",
        "Desciende llevando la cadera entre las piernas y manteniendo el pecho estable. Empuja el suelo para subir, con rodillas alineadas con los pies.",
      ),
      ejercicio(
        "Press de hombros",
        "3 x 8 a 10",
        "Empuja las mancuernas o la barra desde los hombros hacia arriba. Mantén abdomen firme y evita arquear la zona lumbar.",
      ),
      ejercicio(
        "Zancada caminando",
        "3 x 10 por pierna",
        "Da un paso al frente y baja ambas rodillas con control. Impúlsate con la pierna adelantada para continuar, manteniendo el equilibrio.",
      ),
      ejercicio(
        "Intervalos 15 s fuerte, 45 s suave",
        "8",
        "Alterna 15 segundos de esfuerzo rápido con 45 segundos de recuperación a ritmo fácil. Ajusta la intensidad para poder completar todas las rondas.",
      ),
    ],
  },
  {
    dia: "Viernes",
    corto: "Vie",
    foco: "Tirón, front lever y parkour",
    carga: 2,
    ejercicios: [
      ejercicio(
        "Front lever tuck",
        "5 x 8 a 10 s",
        "Cuélgate de una barra, lleva las rodillas al pecho e inclina el torso hacia atrás mientras mantienes los brazos extendidos. Sostén una posición compacta y controlada.",
      ),
      ejercicio(
        "Dominadas negativas",
        "3 x 4",
        "Comienza arriba con ayuda de un banco o salto y baja lentamente hasta extender los brazos. Usa una bajada controlada y evita dejarte caer.",
      ),
      ejercicio(
        "Jalón al pecho",
        "3 x 10",
        "Tira de la barra hacia la parte alta del pecho llevando los codos hacia abajo. Regresa despacio sin balancear el tronco.",
      ),
      ejercicio(
        "Flexiones",
        "3 x 10 a 15",
        "Mantén el cuerpo alineado y baja el pecho con control. Empuja el suelo hasta extender los brazos; apoya las rodillas o eleva las manos si necesitas ajustar la dificultad.",
      ),
      ejercicio(
        "Frog stand",
        "4 x 20 s",
        "Apoya las manos en el suelo, coloca las rodillas sobre los brazos y desplaza el peso hacia delante hasta despegar los pies si puedes. Practica sobre una superficie acolchada y sal con control.",
      ),
      ejercicio(
        "Parkour: equilibrio, recepciones y vaults",
        "20 min",
        "Practica equilibrios bajos, aterrizajes silenciosos con rodillas flexionadas y vaults sencillos sobre obstáculos estables y bajos. Prioriza técnica y supervisión.",
      ),
    ],
  },
  { dia: "Sábado", corto: "Sáb", foco: "Descanso", carga: 0, ejercicios: [] },
  {
    dia: "Domingo",
    corto: "Dom",
    foco: "Fútbol americano",
    carga: 3,
    ejercicios: [
      ejercicio(
        "Práctica con el equipo",
        "mañana",
        "Participa en la práctica de fútbol americano siguiendo las indicaciones del entrenador. Incluye calentamiento, técnica y pausas de hidratación.",
      ),
    ],
  },
];

// Calentamiento: unos 15 minutos
export const calentamientoGeneral = [
  ["Trote suave o máquina de cardio", "5 min"],
  ["Círculos de cuello, hombros, muñecas, cadera y tobillos", "10 por lado"],
  ["Sentadillas sin peso", "2 x 10"],
  ["Puente de glúteo", "2 x 10"],
  ["Flexiones escapulares", "2 x 10"],
];

export const calentamientoPorDia = {
  Lunes: [
    ["Skipping y talones al glúteo", "2 x 20 m"],
    ["Aceleraciones progresivas", "3 x 20 m"],
    ["Saltos suaves", "2 x 5"],
  ],
  Martes: [
    ["Preparación de muñecas en el suelo", "2 min"],
    ["Rotación externa sin peso o con banda", "2 x 12"],
    ["Press de banca ligero", "2 x 8"],
  ],
  Miércoles: [
    ["Gato y vaca", "10"],
    ["Zancada con giro de tronco", "5 por lado"],
  ],
  Jueves: [
    ["Skipping lateral y carioca", "2 x 15 m"],
    ["Aceleraciones progresivas", "3 x 15 m"],
    ["Pases y atrapadas suaves", "20"],
  ],
  Viernes: [
    ["Retracciones escapulares colgado", "2 x 8"],
    ["Preparación de muñecas", "2 min"],
    ["Recepciones desde poca altura", "2 x 5"],
  ],
  Domingo: [
    ["Zancadas y balanceos de pierna", "2 x 10"],
    ["Aceleraciones progresivas", "4 x 20 m"],
    ["Atrapadas suaves", "20"],
  ],
};
