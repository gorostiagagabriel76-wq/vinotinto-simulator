// ===== DATOS DE JUGADORES DE VENEZUELA =====
const venezuelaPlayers = {
    porteros: [
        { id: 1, nombre: "Wuilker Faríñez", numero: 1 },
        { id: 2, nombre: "Joel Graterol", numero: 22 },
        { id: 3, nombre: "Rafael Romo", numero: 12 }
    ],
    defensas: [
        { id: 4, nombre: "Nahuel Ferraresi", numero: 2 },
        { id: 5, nombre: "Yordan Osorio", numero: 3 },
        { id: 6, nombre: "Wilker Ángel", numero: 4 },
        { id: 7, nombre: "Christian Makoun", numero: 5 },
        { id: 8, nombre: "Jon Aramburu", numero: 15 },
        { id: 9, nombre: "Alexander González", numero: 16 },
        { id: 10, nombre: "Miguel Navarro", numero: 17 }
    ],
    mediocampistas: [
        { id: 11, nombre: "Tomás Rincón", numero: 13 },
        { id: 12, nombre: "Yangel Herrera", numero: 6 },
        { id: 13, nombre: "José Martínez", numero: 8 },
        { id: 14, nombre: "Cristian Cásseres", numero: 14 },
        { id: 15, nombre: "Eduard Bello", numero: 7 },
        { id: 16, nombre: "Yeferson Soteldo", numero: 10 },
        { id: 17, nombre: "Darwin Machís", numero: 11 },
        { id: 18, nombre: "Jefferson Savarino", numero: 9 }
    ],
    delanteros: [
        { id: 19, nombre: "Salomón Rondón", numero: 23 },
        { id: 20, nombre: "Josef Martínez", numero: 19 },
        { id: 21, nombre: "Eric Ramírez", numero: 18 },
        { id: 22, nombre: "Jhon Murillo", numero: 20 }
    ]
};

// ===== DATOS DE EQUIPOS RIVALES =====
const rivalTeams = [
    { id: 1, nombre: "Argentina", flag: "🇦🇷", nivel: 95 },
    { id: 2, nombre: "Brasil", flag: "🇧🇷", nivel: 94 },
    { id: 3, nombre: "Colombia", flag: "🇨🇴", nivel: 85 },
    { id: 4, nombre: "Uruguay", flag: "🇺🇾", nivel: 88 },
    { id: 5, nombre: "Chile", flag: "🇨🇱", nivel: 80 },
    { id: 6, nombre: "Ecuador", flag: "🇪🇨", nivel: 82 },
    { id: 7, nombre: "Perú", flag: "🇵🇪", nivel: 78 },
    { id: 8, nombre: "Paraguay", flag: "🇵🇾", nivel: 76 },
    { id: 9, nombre: "Bolivia", flag: "🇧🇴", nivel: 70 },
    { id: 10, nombre: "México", flag: "🇲🇽", nivel: 86 },
    { id: 11, nombre: "Estados Unidos", flag: "🇺🇸", nivel: 83 },
    { id: 12, nombre: "España", flag: "🇪🇸", nivel: 92 },
    { id: 13, nombre: "Italia", flag: "🇮🇹", nivel: 90 },
    { id: 14, nombre: "Alemania", flag: "🇩🇪", nivel: 91 },
    { id: 15, nombre: "Francia", flag: "🇫🇷", nivel: 93 },
    { id: 16, nombre: "Portugal", flag: "🇵🇹", nivel: 89 }
];

// ===== FORMACIONES =====
const formations = {
    "4-4-2": {
        portero: [{ x: 50, y: 90 }],
        defensas: [
            { x: 20, y: 70 },
            { x: 40, y: 70 },
            { x: 60, y: 70 },
            { x: 80, y: 70 }
        ],
        mediocampistas: [
            { x: 20, y: 45 },
            { x: 40, y: 45 },
            { x: 60, y: 45 },
            { x: 80, y: 45 }
        ],
        delanteros: [
            { x: 35, y: 20 },
            { x: 65, y: 20 }
        ]
    },
    "4-3-3": {
        portero: [{ x: 50, y: 90 }],
        defensas: [
            { x: 20, y: 70 },
            { x: 40, y: 70 },
            { x: 60, y: 70 },
            { x: 80, y: 70 }
        ],
        mediocampistas: [
            { x: 30, y: 50 },
            { x: 50, y: 50 },
            { x: 70, y: 50 }
        ],
        delanteros: [
            { x: 20, y: 20 },
            { x: 50, y: 20 },
            { x: 80, y: 20 }
        ]
    },
    "3-5-2": {
        portero: [{ x: 50, y: 90 }],
        defensas: [
            { x: 30, y: 70 },
            { x: 50, y: 70 },
            { x: 70, y: 70 }
        ],
        mediocampistas: [
            { x: 15, y: 50 },
            { x: 35, y: 50 },
            { x: 50, y: 50 },
            { x: 65, y: 50 },
            { x: 85, y: 50 }
        ],
        delanteros: [
            { x: 35, y: 20 },
            { x: 65, y: 20 }
        ]
    },
    "4-2-3-1": {
        portero: [{ x: 50, y: 90 }],
        defensas: [
            { x: 20, y: 70 },
            { x: 40, y: 70 },
            { x: 60, y: 70 },
            { x: 80, y: 70 }
        ],
        mediocampistas: [
            { x: 35, y: 55 },
            { x: 65, y: 55 },
            { x: 25, y: 35 },
            { x: 50, y: 35 },
            { x: 75, y: 35 }
        ],
        delanteros: [
            { x: 50, y: 15 }
        ]
    }
};

// ===== TIPOS DE INCIDENCIAS =====
const incidentTypes = {
    GOAL: 'goal',
    YELLOW_CARD: 'yellow-card',
    RED_CARD: 'red-card',
    CORNER: 'corner',
    SHOT: 'shot',
    FOUL: 'foul',
    SUBSTITUTION: 'substitution',
    OFFSIDE: 'offside',
    SAVE: 'save',
    POST: 'post',     // Nuevo: Balón al palo
    VAR: 'var',       // Nuevo: Revisión VAR
    INJURY: 'injury', // Nuevo: Lesión leve
    MISSED: 'missed', // Nuevo: Ocasión fallada
    COMMENT: 'comment' // Nuevo: Comentario de ambiente
};

// ===== MENSAJES DE INCIDENCIAS =====
const incidentMessages = {
    goal: [
        "¡GOOOOOL! ¡GOOOOOL! ¡GOOOOOL! ¡{player} la manda a guardar para {team}!",
        "¡Qué definición de {player}! Golazo imparable para {team}.",
        "¡Apareció el matador! {player} no perdona y marca el tanto.",
        "¡Joya de gol! {player} se inventó una genialidad. Gol de {team}.",
        "¡Explotó el estadio! {player} rompe la red con un derechazo.",
        "Cabezazo letal de {player}. ¡El portero ni la vio! Gol de {team}.",
        "Contragolpe de manual que finaliza {player}. ¡Gol de {team}!",
        "¡Error en la salida rival y {player} factura! Gol para {team}."
    ],
    yellowCard: [
        "Tarjeta amarilla para {player} ({team}) por una entrada tardía.",
        "El árbitro no duda: amarilla para {player} ({team}).",
        "{player} ({team}) es amonestado por protestar.",
        "Juego peligroso de {player} ({team}). Se gana la amarilla.",
        "{player} corta un contragolpe y ve la cartulina amarilla."
    ],
    redCard: [
        "¡ROJA DIRECTA! {player} ({team}) se va a las duchas temprano.",
        "¡Qué irresponsabilidad! Segunda amarilla y expulsión para {player} ({team}).",
        "Entrada criminal de {player}. El árbitro expulsa al jugador de {team}."
    ],
    corner: [
        "¡Córner para {team}! Suben los centrales a buscar el cabezazo.",
        "El portero desvía al tiro de esquina. Oportunidad para {team}.",
        "Balón despejado a la esquina. {team} buscará el gol por arriba.",
        "Presión asfixiante de {team} que gana un nuevo córner."
    ],
    shot: [
        "¡Ufff! Disparo venenoso de {player} ({team}) que pasa cerca.",
        "¡Bombazo de {player}! El portero de {team} estaba atento.",
        "{player} prueba suerte desde lejos... ¡casi sorprende!",
        "Remate mordido de {player} que controla fácil el arquero.",
        "¡Volea espectacular de {player}! Se va por encima del travesaño."
    ],
    foul: [
        "Falta táctica de {player} ({team}) en el mediocampo.",
        "El árbitro pita infracción de {player} ({team}) cerca del área.",
        "Juego trabado. Nueva falta de {team}, esta vez de {player}.",
        "{player} derriba al contrario. Tiro libre para el rival."
    ],
    save: [
        "¡ATAJADÓN! El portero de {team} vuela para evitar el gol.",
        "¡Mano a mano que salva el arquero de {team}! Gigante.",
        "¡Increíble reflejo! El guardameta de {team} la saca de la línea.",
        "El portero de {team} se hace enorme y bloquea el disparo."
    ],
    post: [
        "¡AL PALO! ¡El disparo de {player} ({team}) se estrella en la madera!",
        "¡El travesaño le dice que no a {player}! Se salva la defensa.",
        "¡Ni el portero llegaba! Pero el poste derecho salva al rival de {team}."
    ],
    var: [
        "✋ El árbitro detiene el juego. Están revisando una jugada en el VAR...",
        "📺 Revisión de VAR en curso. Momentos de tensión en el estadio.",
        "Polémica en el área. El juez consulta con el videoarbitraje."
    ],
    injury: [
        "{player} ({team}) queda tendido en el césped. Entran las asistencias.",
        "Parece que {player} tiene molestias musculares. El juego se detiene.",
        "Golpe fuerte sobre {player}. Esperemos que pueda continuar."
    ],
    missed: [
        "¡LO QUE SE PERDIÓ! {player} ({team}) estaba solo y la mandó afuera.",
        "¡Increíble fallo de {player}! Era más difícil errarlo que hacerlo.",
        "{player} ({team}) se nubla en el último metro y pierde la ocasión."
    ],
    comment: [
        "El partido está muy disputado en la mitad de la cancha.",
        "{team} intenta tomar el control del balón, pero el rival presiona bien.",
        "La afición no deja de alentar. ¡Gran ambiente en el estadio!",
        "El técnico de {team} pide más intensidad a sus jugadores.",
        "Se nota el cansancio en algunos jugadores. El ritmo ha bajado un poco.",
        "{team} está volcando el ataque por la banda derecha.",
        "¡Qué lindo túnel! Lujo en el mediocampo que aplaude la grada."
    ]
};
