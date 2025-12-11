// Estado de la aplicación
let state = {
    selectedRival: null,
    formation: '4-4-2',
    matchInterval: null,
    time: 0,
    isPaused: false,
    stats: {
        home: { score: 0, possession: 50, shots: 0, corners: 0, fouls: 0, cards: [] },
        away: { score: 0, possession: 50, shots: 0, corners: 0, fouls: 0, cards: [] }
    },
    events: [],
    lineup: {
        porteros: [],
        defensas: [],
        mediocampistas: [],
        delanteros: []
    }
};

let currentModalLine = null;
let currentModalIndex = null;

// Referencias DOM
const elements = {
    screens: document.querySelectorAll('.screen'),
    rivalGrid: document.getElementById('rivalGrid'),
    footballField: document.getElementById('footballField'),
    formationSelect: document.getElementById('formationSelect'),
    matchTime: document.getElementById('matchTime'),
    homeScore: document.getElementById('homeScore'),
    awayScore: document.getElementById('awayScore'),
    incidentsFeed: document.getElementById('incidentsFeed'),
    possessionHome: document.getElementById('possessionHome'),
    possessionAway: document.getElementById('possessionAway'),
    shotsHome: document.getElementById('shotsHome'),
    shotsAway: document.getElementById('shotsAway'),
    cornersHome: document.getElementById('cornersHome'),
    cornersAway: document.getElementById('cornersAway'),
    foulsHome: document.getElementById('foulsHome'),
    foulsAway: document.getElementById('foulsAway'),
    homeFlag: document.getElementById('homeFlag'),
    awayFlag: document.getElementById('awayFlag'),
    rivalName: document.getElementById('rivalName'),
    btnFinalStats: document.getElementById('btnFinalStats'),
    playerModal: document.getElementById('playerModal'),
    playerList: document.getElementById('playerList')
};

// Generador de imagen SVG
const emojiToImg = (emoji) => {
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`;
};

// Inicialización
function init() {
    renderRivals();
    updateFormation();
    const homeFlagImg = emojiToImg('🇻🇪');
    document.getElementById('homeFlag').src = homeFlagImg;
    const finalFlag = document.getElementById('finalHomeFlag');
    if (finalFlag) finalFlag.src = homeFlagImg;
}

// Navegación
window.showScreen = function (screenId) {
    elements.screens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === screenId) {
            screen.classList.add('active');
        }
    });

    if (screenId === 'setupScreen') {
        renderField();
    }
};

// Renderizar Rivales
function renderRivals() {
    elements.rivalGrid.innerHTML = '';
    rivalTeams.forEach(team => {
        const card = document.createElement('div');
        card.className = 'rival-card';
        card.onclick = () => selectRival(team, card);
        card.innerHTML = `
            <div class="rival-flag">${team.flag}</div>
            <div class="rival-name">${team.nombre}</div>
            <div style="font-size: 0.8rem; color: #aaa; margin-top: 5px;">Nivel: ${team.nivel}</div>
        `;
        elements.rivalGrid.appendChild(card);
    });
}

function selectRival(team, cardElement) {
    state.selectedRival = team;
    document.querySelectorAll('.rival-card').forEach(el => el.classList.remove('selected'));
    cardElement.classList.add('selected');
}

// Formación y Estado de Jugadores
window.updateFormation = function () {
    const formationKey = elements.formationSelect.value;
    state.formation = formationKey;
    const formationData = formations[formationKey];

    // Resetear lineup SOLO si es la primera vez o cambia drásticamente
    // Para simplificar, reseteamos a default al cambiar formación
    state.lineup.porteros = venezuelaPlayers.porteros.slice(0, 1);
    state.lineup.defensas = venezuelaPlayers.defensas.slice(0, formationData.defensas.length);
    state.lineup.mediocampistas = venezuelaPlayers.mediocampistas.slice(0, formationData.mediocampistas.length);
    state.lineup.delanteros = venezuelaPlayers.delanteros.slice(0, formationData.delanteros.length);

    renderField();
};

function renderField() {
    const formationData = formations[state.formation];
    elements.footballField.innerHTML = '';

    const createPlayerDot = (x, y, player, lineType, index) => {
        const dot = document.createElement('div');
        dot.className = 'player-slot';
        dot.style.left = `calc(${x}% - 25px)`;
        dot.style.bottom = `calc(${y}% - 25px)`;

        // USO DE WINDOW PARA ASEGURAR ALCANCE
        dot.onclick = function () { window.openPlayerModal(lineType, index); };

        const number = player ? player.numero : '?';
        const name = player ? player.nombre.split(' ').pop() : 'Vacio';

        dot.innerHTML = `
            <div class="player-edit-hint">✏️</div>
            <span class="player-number">${number}</span>
            <div class="player-name-tag">${name}</div>
        `;
        return dot;
    };

    const gkPos = formationData.portero[0];
    elements.footballField.appendChild(createPlayerDot(gkPos.x, gkPos.y, state.lineup.porteros[0], 'porteros', 0));

    formationData.defensas.forEach((pos, idx) => {
        elements.footballField.appendChild(createPlayerDot(pos.x, pos.y, state.lineup.defensas[idx], 'defensas', idx));
    });

    formationData.mediocampistas.forEach((pos, idx) => {
        elements.footballField.appendChild(createPlayerDot(pos.x, pos.y, state.lineup.mediocampistas[idx], 'mediocampistas', idx));
    });

    formationData.delanteros.forEach((pos, idx) => {
        elements.footballField.appendChild(createPlayerDot(pos.x, pos.y, state.lineup.delanteros[idx], 'delanteros', idx));
    });
}

// === MODAL DE SELECCIÓN ===
window.openPlayerModal = function (lineType, index) {
    console.log('Abriendo modal para:', lineType, index);
    currentModalLine = lineType;
    currentModalIndex = index;

    const modal = document.getElementById('playerModal');
    const list = document.getElementById('playerList');

    modal.classList.add('active');
    list.innerHTML = '';

    const availablePlayers = venezuelaPlayers[lineType];
    const currentPlayerId = state.lineup[lineType][index] ? state.lineup[lineType][index].id : -1;

    // Obtener todos los IDs de jugadores actualmente en cancha
    const playersInFieldIds = new Set();
    ['porteros', 'defensas', 'mediocampistas', 'delanteros'].forEach(line => {
        state.lineup[line].forEach(p => {
            if (p && p.id) playersInFieldIds.add(p.id);
        });
    });

    availablePlayers.forEach(p => {
        // Filtrar si ya está en cancha, SALVO que sea el jugador actual que estamos editando (para permitir re-selección)
        if (playersInFieldIds.has(p.id) && p.id !== currentPlayerId) {
            return; // Saltar este jugador
        }

        const item = document.createElement('div');
        item.className = 'player-list-item ' + (p.id === currentPlayerId ? 'selected' : '');
        item.innerHTML = `
            <span>#${p.numero} <strong>${p.nombre}</strong></span>
            ${p.id === currentPlayerId ? '<span>✅</span>' : ''}
        `;
        item.onclick = () => { selectPlayerForSlot(p); };
        list.appendChild(item);
    });
};

window.closePlayerModal = function () {
    document.getElementById('playerModal').classList.remove('active');
    currentModalLine = null;
    currentModalIndex = null;
};

function selectPlayerForSlot(player) {
    if (currentModalLine && currentModalIndex !== null) {
        state.lineup[currentModalLine][currentModalIndex] = player;
        renderField();
        window.closePlayerModal();
    }
}

// Iniciar Partido
window.startMatch = function () {
    if (!state.selectedRival) {
        alert("¡Por favor selecciona un rival primero!");
        return;
    }

    state.time = 0;
    state.stats = {
        home: { score: 0, possession: 50, shots: 0, corners: 0, fouls: 0, cards: [] },
        away: { score: 0, possession: 50, shots: 0, corners: 0, fouls: 0, cards: [] }
    };
    state.events = [];

    document.getElementById('awayFlag').src = emojiToImg(state.selectedRival.flag);
    elements.rivalName.innerText = state.selectedRival.nombre;
    elements.homeScore.innerText = '0';
    elements.awayScore.innerText = '0';
    elements.incidentsFeed.innerHTML = '';
    elements.btnFinalStats.style.display = 'none';

    showScreen('matchScreen');

    // Intervalo de 333ms para aprox 30 segundos
    if (state.matchInterval) clearInterval(state.matchInterval);
    state.matchInterval = setInterval(matchLoop, 333);
};

function matchLoop() {
    state.time++;
    elements.matchTime.innerText = state.time + "'";

    simulatePossession();

    if (Math.random() < 0.35) {
        generateEvent();
    }

    if (state.time >= 90) {
        endMatch();
    }
}

function simulatePossession() {
    const rivalLevel = state.selectedRival.nivel;
    const venezuelaLevel = 85;
    const diff = venezuelaLevel - rivalLevel;
    let basePossession = 50 + (diff * 0.5);
    const currentFluctuation = (Math.random() * 10) - 5;
    let currentPossession = Math.round(basePossession + currentFluctuation);
    currentPossession = Math.max(20, Math.min(80, currentPossession));

    state.stats.home.possession = currentPossession;
    state.stats.away.possession = 100 - currentPossession;
    updateLiveStats();
}

function generateEvent() {
    const isHomeEvent = Math.random() * 100 < state.stats.home.possession;
    const team = isHomeEvent ? 'home' : 'away';
    const teamName = isHomeEvent ? 'Venezuela' : state.selectedRival.nombre;

    const roll = Math.random();
    let eventType = null;
    let player = null;

    if (roll < 0.03) { eventType = 'goal'; state.stats[team].score++; state.stats[team].shots++; }
    else if (roll < 0.05) { eventType = 'post'; state.stats[team].shots++; }
    else if (roll < 0.08) { eventType = 'save'; state.stats[team].shots++; }
    else if (roll < 0.12) { eventType = 'missed'; state.stats[team].shots++; }
    else if (roll < 0.22) { eventType = 'shot'; state.stats[team].shots++; }
    else if (roll < 0.27) { eventType = 'corner'; state.stats[team].corners++; }
    else if (roll < 0.32) {
        eventType = 'foul'; state.stats[team].fouls++;
        if (Math.random() < 0.2) eventType = 'yellow-card';
        if (Math.random() < 0.02) eventType = 'red-card';
    }
    else if (roll < 0.34) { eventType = 'injury'; }
    else if (roll < 0.36) { eventType = 'var'; }
    else if (roll < 0.50) { eventType = 'comment'; }

    if (!eventType) return;

    if (isHomeEvent) {
        let lines = ['delanteros', 'mediocampistas', 'defensas'];
        if (eventType === 'save' || eventType === 'injury') lines = ['porteros', ...lines];

        if (eventType === 'goal' || eventType === 'shot' || eventType === 'missed') {
            const r = Math.random();
            if (r < 0.5) lines = ['delanteros'];
            else if (r < 0.8) lines = ['mediocampistas'];
            else lines = ['defensas'];
        }

        let targetLine = lines[Math.floor(Math.random() * lines.length)];
        let availablePlayers = state.lineup[targetLine];

        if (!availablePlayers || availablePlayers.length === 0) {
            targetLine = 'mediocampistas';
            availablePlayers = state.lineup['mediocampistas'];
        }
        if (!availablePlayers || availablePlayers.length === 0) {
            availablePlayers = [...state.lineup.defensas, ...state.lineup.mediocampistas, ...state.lineup.delanteros];
        }

        const pObj = availablePlayers[Math.floor(Math.random() * availablePlayers.length)];
        player = pObj ? pObj.nombre : 'Jugador';

    } else {
        player = eventType === 'var' ? 'Árbitro' : `Jugador ${state.selectedRival.nombre}`;
    }

    addIncident(eventType, team, teamName, player);
    if (!['comment', 'var', 'injury'].includes(eventType)) updateLiveStats();
}

function addIncident(type, team, teamName, player) {
    const msgTemplateArray = incidentMessages[type === 'yellow-card' ? 'yellowCard' : (type === 'red-card' ? 'redCard' : type)] || incidentMessages.comment;
    let msg = msgTemplateArray[Math.floor(Math.random() * msgTemplateArray.length)];
    msg = msg.replace(/{player}/g, `<strong>${player}</strong>`).replace(/{team}/g, `<strong>${teamName}</strong>`);
    const icons = { 'goal': '⚽', 'yellow-card': '🟨', 'red-card': '🟥', 'corner': '⛳', 'foul': '👟', 'shot': '🚀', 'post': '🥅', 'save': '🧤', 'missed': '❌', 'var': '📺', 'injury': '🚑', 'comment': '🎙️' };
    const icon = icons[type] || '🔹';

    if (['goal', 'yellow-card', 'red-card'].includes(type)) {
        state.events.push({ time: state.time, type, team, player, icon });
        if (type.includes('card')) { state.stats[team].cards.push({ time: state.time, type, player }); }
    }

    const div = document.createElement('div');
    div.className = `incident ${type}`;
    div.innerHTML = `<span class="incident-time">${state.time}'</span><span class="incident-icon">${icon}</span><span class="incident-text">${msg}</span>`;
    elements.incidentsFeed.prepend(div);
}

function updateLiveStats() {
    elements.homeScore.innerText = state.stats.home.score;
    elements.awayScore.innerText = state.stats.away.score;
    elements.possessionHome.innerText = state.stats.home.possession + '%';
    elements.possessionHome.style.width = state.stats.home.possession + '%';
    elements.possessionAway.innerText = state.stats.away.possession + '%';
    elements.possessionAway.style.width = state.stats.away.possession + '%';
    elements.shotsHome.innerText = state.stats.home.shots;
    elements.shotsAway.innerText = state.stats.away.shots;
    elements.cornersHome.innerText = state.stats.home.corners;
    elements.cornersAway.innerText = state.stats.away.corners;
    elements.foulsHome.innerText = state.stats.home.fouls;
    elements.foulsAway.innerText = state.stats.away.fouls;
}

function endMatch() {
    clearInterval(state.matchInterval);
    const div = document.createElement('div');
    div.className = 'incident';
    div.style.textAlign = 'center';
    div.style.background = 'var(--vinotinto)';
    div.innerHTML = `<strong>¡FINAL DEL PARTIDO!</strong>`;
    elements.incidentsFeed.prepend(div);
    elements.btnFinalStats.style.display = 'block';
}

window.showFinalStats = function () {
    const finalHomeFlag = document.getElementById('finalHomeFlag');
    if (finalHomeFlag) finalHomeFlag.src = emojiToImg('🇻🇪');

    const finalAwayFlag = document.getElementById('finalAwayFlag');
    if (finalAwayFlag) finalAwayFlag.src = emojiToImg(state.selectedRival.flag);

    const finalRivalName = document.getElementById('finalRivalName');
    if (finalRivalName) finalRivalName.innerText = state.selectedRival.nombre;

    document.getElementById('finalHomeScore').innerText = state.stats.home.score;
    document.getElementById('finalAwayScore').innerText = state.stats.away.score;

    // Goleadores
    const scorersContainer = document.getElementById('scorersList');
    scorersContainer.innerHTML = '';
    const goals = state.events.filter(e => e.type === 'goal');

    if (goals.length === 0) { scorersContainer.innerHTML = '<div style="color:#aaa; text-align:center;">Sin goles</div>'; } else {
        goals.forEach(goal => {
            const div = document.createElement('div');
            div.className = 'scorer-item';
            div.innerHTML = `<div class="scorer-info"><span class="scorer-icon">⚽</span><div><div class="scorer-name">${goal.player}</div><div class="scorer-team">${goal.team === 'home' ? 'Venezuela' : state.selectedRival.nombre}</div></div></div><div class="scorer-time">${goal.time}'</div>`;
            scorersContainer.appendChild(div);
        });
    }

    // Tarjetas
    const cardsContainer = document.getElementById('cardsList');
    cardsContainer.innerHTML = '';
    const allCards = [...state.stats.home.cards.map(c => ({ ...c, team: 'home' })), ...state.stats.away.cards.map(c => ({ ...c, team: 'away' }))];

    if (allCards.length === 0) { cardsContainer.innerHTML = '<div style="color:#aaa; text-align:center;">Partido limpio</div>'; } else {
        allCards.sort((a, b) => a.time - b.time).forEach(card => {
            const div = document.createElement('div');
            div.className = 'card-item';
            div.innerHTML = `<div class="card-info"><span class="scorer-icon">${card.type === 'red-card' ? '🟥' : '🟨'}</span><div><div class="card-name">${card.player || 'Jugador'}</div><div class="card-team">${card.team === 'home' ? 'Venezuela' : state.selectedRival.nombre}</div></div></div><div class="card-time">${card.time}'</div>`;
            cardsContainer.appendChild(div);
        });
    }

    // Estadísticas Clean
    const statsList = [
        { name: 'Posesión', home: state.stats.home.possession, away: state.stats.away.possession, unit: '%' },
        { name: 'Tiros', home: state.stats.home.shots, away: state.stats.away.shots, unit: '' },
        { name: 'Corners', home: state.stats.home.corners, away: state.stats.away.corners, unit: '' },
        { name: 'Faltas', home: state.stats.home.fouls, away: state.stats.away.fouls, unit: '' }
    ];

    const detailedContainer = document.getElementById('detailedStats');
    detailedContainer.innerHTML = '';

    statsList.forEach(stat => {
        const div = document.createElement('div');
        div.className = 'stat-row-clean';
        div.innerHTML = `
            <div class="stat-val-clean left">${stat.home}${stat.unit}</div>
            <div class="stat-label-clean">${stat.name}</div>
            <div class="stat-val-clean right">${stat.away}${stat.unit}</div>
        `;
        detailedContainer.appendChild(div);
    });

    showScreen('statsScreen');
};

document.addEventListener('DOMContentLoaded', init);

// Registro del Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((registration) => {
                console.log('ServiceWorker registrado con éxito: ', registration.scope);
            })
            .catch((err) => {
                console.log('Fallo en el registro del ServiceWorker: ', err);
            });
    });
}
