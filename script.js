// Padeleo Dashboard - Complete Mock Implementation

// ===== MOCK DATA =====
const mockData = {
    user: {
        id: 1,
        name: 'Carlos García',
        email: 'carlos.garcia@email.com',
        telefono: '+34 612 345 678',
        ciudad: 'Granada',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
        elo: 1543,
        eloHistory: [1420, 1445, 1480, 1495, 1510, 1505, 1520, 1535, 1543],
        nivel: 2.8,
        nivelTexto: 'Intermedio Alto',
        posicion: 'reves',
        partidos: 47,
        victorias: 32,
        ranking: 24
    },

    partidos: [
        { id: 1, club: 'Club Granada', distancia: '2.3 km', fecha: '2026-04-16', hora: '20:00', pista: 'Pista 3', tipo: 'Indoor', jugadores: [{ nombre: 'Julia', avatar: 'julia' }, { nombre: 'Ana', avatar: 'ana' }], huecos: 2, nivel: 2.5, categoria: 'todos' },
        { id: 2, club: 'Club Granada', distancia: '2.3 km', fecha: '2026-04-16', hora: '21:00', pista: 'Pista 5', tipo: 'Outdoor', jugadores: [{ nombre: 'Adri', avatar: 'adri' }, { nombre: 'Mar', avatar: 'mar' }], huecos: 2, nivel: 3.0, categoria: 'torneo' },
        { id: 3, club: 'Club Albaicín', distancia: '2.1 km', fecha: '2026-04-17', hora: '08:00', pista: 'Pista 1', tipo: 'Indoor', jugadores: [{ nombre: 'Juan', avatar: 'juan' }, { nombre: 'Pedro', avatar: 'pedro' }], huecos: 2, nivel: 2.0, categoria: 'mi-grupo' },
        { id: 4, club: 'Padel Center', distancia: '3.5 km', fecha: '2026-04-17', hora: '19:00', pista: 'Pista 2', tipo: 'Indoor', jugadores: [{ nombre: 'Laura', avatar: 'laura' }], huecos: 3, nivel: 2.8, categoria: 'todos' },
        { id: 5, club: 'Sport Club', distancia: '4.2 km', fecha: '2026-04-18', hora: '10:00', pista: 'Pista 4', tipo: 'Outdoor', jugadores: [{ nombre: 'Miguel', avatar: 'miguel' }, { nombre: 'Sara', avatar: 'sara' }, { nombre: 'Luis', avatar: 'luis' }], huecos: 1, nivel: 3.2, categoria: 'torneo' },
        { id: 6, club: 'Club Norte', distancia: '5.0 km', fecha: '2026-04-18', hora: '18:00', pista: 'Pista 6', tipo: 'Indoor', jugadores: [{ nombre: 'Elena', avatar: 'elena' }], huecos: 3, nivel: 2.3, categoria: 'todos' },
        { id: 7, club: 'Arena Padel', distancia: '3.8 km', fecha: '2026-04-19', hora: '11:00', pista: 'Pista 2', tipo: 'Indoor', jugadores: [{ nombre: 'Pablo', avatar: 'pablo' }, { nombre: 'Marta', avatar: 'marta' }], huecos: 2, nivel: 3.5, categoria: 'torneo' }
    ],

    proximosPartidos: [
        { id: 101, club: 'Club El Tour', cancha: 'Cancha 3', dia: 'Miércoles', hora: '21:00', rival: 'Pedro Martínez', avatar: 'pedro' },
        { id: 102, club: 'Club El Palmar', cancha: 'Cancha 2', dia: 'Viernes', hora: '21:30', rival: 'Ana López', avatar: 'ana' }
    ],

    historialPartidos: [
        { fecha: '2026-04-14', rival: 'Pedro y Juan', resultado: 'victoria', marcador: '6-4, 6-3', eloChange: '+15' },
        { fecha: '2026-04-12', rival: 'Ana y Laura', resultado: 'victoria', marcador: '7-5, 6-4', eloChange: '+12' },
        { fecha: '2026-04-10', rival: 'Miguel y Sara', resultado: 'derrota', marcador: '4-6, 3-6', eloChange: '-8' },
        { fecha: '2026-04-08', rival: 'Carlos y Elena', resultado: 'victoria', marcador: '6-2, 6-1', eloChange: '+18' },
        { fecha: '2026-04-05', rival: 'Pablo y Marta', resultado: 'victoria', marcador: '6-3, 7-5', eloChange: '+10' }
    ],

    noticias: [
        { id: 1, titulo: 'Inscripciones abiertas para torneo S.S', autor: 'Padeleo Oficial', avatar: 'padeleo', tiempo: 'Hace 2 horas' },
        { id: 2, titulo: 'Los mejores en torneo Cinco Estrellas', autor: 'Deportes Granada', avatar: 'deportes', tiempo: 'Hace 5 horas' },
        { id: 3, titulo: 'Nueva pista inaugurada en Club Norte', autor: 'Club Norte', avatar: 'clubnorte', tiempo: 'Hace 1 día' }
    ],

    pistas: [
        { id: 1, nombre: 'Padel Center Jerez', imagen: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&h=250&fit=crop', numPistas: 12, direccion: 'Av. de la Constitución 45, Jerez', distancia: '2.3 km', tipo: 'Indoor/Outdoor', disponibles: [{ hora: '09:00', precio: 18 }, { hora: '10:00', precio: 18 }, { hora: '16:00', precio: 22 }, { hora: '18:00', precio: 24 }, { hora: '20:00', precio: 28 }] },
        { id: 2, nombre: 'ePSYLON Arena Club', imagen: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&h=250&fit=crop', numPistas: 8, direccion: 'C/ Deportes 12, Granada', distancia: '1.8 km', tipo: 'Indoor', disponibles: [{ hora: '11:00', precio: 20 }, { hora: '14:00', precio: 20 }, { hora: '18:00', precio: 25 }, { hora: '21:00', precio: 28 }] },
        { id: 3, nombre: 'Club Deportivo Granada', imagen: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=250&fit=crop', numPistas: 6, direccion: 'Paseo del Salón 8, Granada', distancia: '3.1 km', tipo: 'Outdoor', disponibles: [{ hora: '08:00', precio: 15 }, { hora: '10:00', precio: 16 }, { hora: '12:00', precio: 18 }] },
        { id: 4, nombre: 'Padel Indoor Norte', imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop', numPistas: 10, direccion: 'Av. Norte 234, Granada', distancia: '4.5 km', tipo: 'Indoor', disponibles: [{ hora: '17:00', precio: 24 }, { hora: '19:00', precio: 26 }, { hora: '21:00', precio: 26 }] }
    ],

    ranking: [
        { posicion: 1, nombre: 'Alberto Fernández', club: 'Club Granada', elo: 1892, partidos: 78, victorias: 62, trend: 'up', change: 3 },
        { posicion: 2, nombre: 'María González', club: 'Padel Center', elo: 1845, partidos: 65, victorias: 51, trend: 'same', change: 0 },
        { posicion: 3, nombre: 'David López', club: 'Arena Padel', elo: 1798, partidos: 82, victorias: 58, trend: 'up', change: 1 },
        { posicion: 4, nombre: 'Laura Martín', club: 'Club Norte', elo: 1756, partidos: 54, victorias: 42, trend: 'down', change: 2 },
        { posicion: 5, nombre: 'Javier Ruiz', club: 'Sport Club', elo: 1723, partidos: 71, victorias: 48, trend: 'up', change: 4 },
        { posicion: 24, nombre: 'Carlos García', club: 'Club Granada', elo: 1543, partidos: 47, victorias: 32, trend: 'up', change: 2, isCurrentUser: true }
    ],

    notificaciones: [
        { id: 1, tipo: 'partido', mensaje: 'Tu partido de mañana a las 20:00 está confirmado', tiempo: '5 min', leida: false },
        { id: 2, tipo: 'reserva', mensaje: 'Reserva confirmada en Club Granada', tiempo: '1 hora', leida: false },
        { id: 3, tipo: 'torneo', mensaje: 'Nuevo torneo disponible en tu zona', tiempo: '3 horas', leida: true },
        { id: 4, tipo: 'social', mensaje: 'Pedro te ha enviado una solicitud de partido', tiempo: '1 día', leida: true }
    ]
};

// ===== STATE =====
const state = {
    currentView: 'dashboard',
    filtroActivo: 'todos',
    soloDisponibles: true,
    soloMiZona: false,
    nivelMin: 1.2,
    nivelMax: 3.5,
    mesActual: new Date().getMonth(),
    añoActual: new Date().getFullYear(),
    diaSeleccionado: null,
    partidosUnidos: [],
    pistasReservadas: [],
    partidosCreados: []
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    initNavigation();
    initMobileMenu();
    renderDashboard();
    initModals();
    console.log('Padeleo Dashboard loaded!');
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('menu-overlay');

    if (!menuToggle || !sidebar || !overlay) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        sidebar.classList.toggle('open');
        overlay.classList.toggle('visible');
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    });

    overlay.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        sidebar.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    });

    // Close menu when clicking a sidebar link
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                menuToggle.classList.remove('active');
                sidebar.classList.remove('open');
                overlay.classList.remove('visible');
                document.body.style.overflow = '';
            }
        });
    });

    // Close menu on resize if open
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && sidebar.classList.contains('open')) {
            menuToggle.classList.remove('active');
            sidebar.classList.remove('open');
            overlay.classList.remove('visible');
            document.body.style.overflow = '';
        }
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    // Nav links
    document.querySelectorAll('[data-view]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.dataset.view;
            navigateTo(view);
        });
    });
}

function navigateTo(view) {
    state.currentView = view;

    // Update nav active states
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll(`[data-view="${view}"]`).forEach(l => l.classList.add('active'));

    // Hide all views
    document.querySelectorAll('.view-content').forEach(v => v.classList.add('hidden'));

    // Show target view
    const targetView = document.getElementById(`view-${view}`);
    if (targetView) {
        targetView.classList.remove('hidden');
        renderView(view);
    }
}

function renderView(view) {
    switch (view) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'reservar':
            renderReservar();
            break;
        case 'buscar':
            renderBuscar();
            break;
        case 'crear':
            renderCrear();
            break;
        case 'ranking':
            renderRanking();
            break;
        case 'perfil':
            renderPerfil();
            break;
    }
}

// ===== DASHBOARD =====
function renderDashboard() {
    renderEloChart();
    renderProximosPartidos();
    renderNoticias();
    renderPartidos();
    renderPistas();
    renderCalendario();
    renderNotificaciones();
    initDashboardListeners();
}

function renderEloChart() {
    const container = document.querySelector('.elo-chart');
    if (!container) return;

    const history = mockData.user.eloHistory;
    const width = 200;
    const height = 60;
    const padding = 5;

    const maxElo = Math.max(...history);
    const minElo = Math.min(...history);
    const range = maxElo - minElo || 1;

    const points = history.map((elo, i) => {
        const x = padding + (i / (history.length - 1)) * (width - padding * 2);
        const y = height - padding - ((elo - minElo) / range) * (height - padding * 2);
        return `${x},${y}`;
    }).join(' ');

    container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="chart-line">
            <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#22c55e;stop-opacity:0.3" />
                    <stop offset="100%" style="stop-color:#22c55e;stop-opacity:0" />
                </linearGradient>
            </defs>
            <polygon points="${padding},${height - padding} ${points} ${width - padding},${height - padding}" fill="url(#chartGradient)"/>
            <polyline points="${points}" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" class="chart-line-animate"/>
        </svg>
    `;
}

function renderProximosPartidos() {
    const container = document.querySelector('.card-partido');
    if (!container) return;

    const html = mockData.proximosPartidos.map(p => `
        <div class="partido-item" data-id="${p.id}">
            <div class="partido-avatar">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${p.avatar}" alt="${p.rival}">
            </div>
            <div class="partido-info">
                <span class="partido-club">${p.club}</span>
                <span class="partido-details">${p.cancha} | ${p.dia} - ${p.hora}h</span>
            </div>
            <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m9 18 6-6-6-6"></path>
            </svg>
        </div>
    `).join('');

    container.innerHTML = `<h3>Próximo Partido</h3>${html}`;
}

function renderNoticias() {
    const container = document.querySelector('.card-noticias');
    if (!container) return;

    const html = mockData.noticias.map(n => `
        <div class="noticia-item">
            <div class="noticia-avatar">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${n.avatar}" alt="${n.autor}">
            </div>
            <div class="noticia-content">
                <span class="noticia-text">${n.titulo}</span>
                <span class="noticia-time">${n.tiempo}</span>
            </div>
        </div>
    `).join('');

    container.innerHTML = `<h3>Últimas Noticias</h3>${html}`;
}

function renderPartidos() {
    const container = document.querySelector('.partidos-list');
    if (!container) return;

    let partidos = mockData.partidos.slice(0, 3);

    if (state.filtroActivo !== 'todos') {
        partidos = mockData.partidos.filter(p => p.categoria === state.filtroActivo).slice(0, 3);
    }

    const html = partidos.map(p => {
        const isUnido = state.partidosUnidos.includes(p.id);
        return `
            <div class="partido-card ${isUnido ? 'unido' : ''}" data-id="${p.id}">
                <div class="partido-header">
                    <span class="partido-ubicacion">${p.club} - ${p.distancia}</span>
                </div>
                <div class="partido-body">
                    <div class="partido-fecha">
                        <span class="dia">${getFechaTexto(p.fecha)}</span>
                        <span class="hora">${formatFecha(p.fecha)} @ ${p.hora}h</span>
                    </div>
                    <span class="partido-pista">${p.pista} - ${p.tipo}</span>
                    <span class="partido-jugadores">${p.jugadores.map(j => j.nombre).join(', ')} - ${p.huecos} hueco${p.huecos > 1 ? 's' : ''}</span>
                </div>
                <button class="btn ${isUnido ? 'btn-green' : 'btn-orange'}" ${isUnido ? 'disabled' : ''}>${isUnido ? 'Unido' : 'Unirse'}</button>
            </div>
        `;
    }).join('');

    container.innerHTML = html || '<p class="no-results">No hay partidos</p>';

    container.querySelectorAll('.partido-card .btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.closest('.partido-card').dataset.id);
            showUnirseModal(id);
        });
    });
}

function renderPistas(filtro = '') {
    const container = document.querySelector('.pistas-grid');
    if (!container) return;

    let pistas = mockData.pistas.slice(0, 2);
    if (filtro) {
        pistas = mockData.pistas.filter(p => p.nombre.toLowerCase().includes(filtro.toLowerCase())).slice(0, 2);
    }

    const html = pistas.map(p => `
        <div class="pista-card" data-id="${p.id}">
            <div class="pista-image">
                <img src="${p.imagen}" alt="${p.nombre}">
                <span class="pista-badge">${p.numPistas} Pistas</span>
            </div>
            <div class="pista-info">
                <span class="pista-nombre">${p.nombre}</span>
            </div>
            <button class="btn btn-orange btn-small">Reservar</button>
        </div>
    `).join('');

    container.innerHTML = html;

    container.querySelectorAll('.pista-card .btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.closest('.pista-card').dataset.id);
            showReservaModal(id);
        });
    });
}

function renderCalendario() {
    const container = document.querySelector('.card-calendario');
    if (!container) return;

    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const primerDia = new Date(state.añoActual, state.mesActual, 1);
    const ultimoDia = new Date(state.añoActual, state.mesActual + 1, 0);
    const diasEnMes = ultimoDia.getDate();
    const primerDiaSemana = (primerDia.getDay() + 6) % 7;
    const hoy = new Date();
    const diasDisponibles = [16, 17, 18, 20, 21, 22, 23, 24, 25];

    let diasHtml = '';
    const mesAnterior = new Date(state.añoActual, state.mesActual, 0);
    for (let i = primerDiaSemana - 1; i >= 0; i--) {
        diasHtml += `<span class="day other">${mesAnterior.getDate() - i}</span>`;
    }

    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fecha = new Date(state.añoActual, state.mesActual, dia);
        const esHoy = fecha.toDateString() === hoy.toDateString();
        const esDisponible = diasDisponibles.includes(dia);
        const esSeleccionado = state.diaSeleccionado === dia;
        let clase = 'day';
        if (esHoy) clase += ' today';
        if (esDisponible && !esHoy) clase += ' available';
        if (esSeleccionado) clase += ' selected';
        diasHtml += `<span class="${clase}" data-dia="${dia}">${dia}</span>`;
    }

    const diasRestantes = 42 - (primerDiaSemana + diasEnMes);
    for (let i = 1; i <= diasRestantes; i++) {
        diasHtml += `<span class="day other">${i}</span>`;
    }

    container.innerHTML = `
        <h3>Disponibilidad Hoy</h3>
        <div class="calendario">
            <div class="calendario-header">
                <button class="cal-nav" data-dir="-1">&lt;</button>
                <span class="cal-month">${meses[state.mesActual]} ${state.añoActual}</span>
                <button class="cal-nav" data-dir="1">&gt;</button>
            </div>
            <div class="calendario-weekdays"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
            <div class="calendario-days">${diasHtml}</div>
        </div>
    `;

    container.querySelectorAll('.cal-nav').forEach(btn => {
        btn.addEventListener('click', () => {
            const dir = parseInt(btn.dataset.dir);
            state.mesActual += dir;
            if (state.mesActual > 11) { state.mesActual = 0; state.añoActual++; }
            if (state.mesActual < 0) { state.mesActual = 11; state.añoActual--; }
            renderCalendario();
        });
    });

    container.querySelectorAll('.day:not(.other)').forEach(dia => {
        dia.addEventListener('click', () => {
            state.diaSeleccionado = parseInt(dia.dataset.dia);
            renderCalendario();
        });
    });
}

function renderNotificaciones() {
    const btn = document.querySelector('.notification-btn');
    if (!btn) return;

    const noLeidas = mockData.notificaciones.filter(n => !n.leida).length;
    const badge = btn.querySelector('.notification-badge');
    if (badge) badge.style.display = noLeidas > 0 ? 'block' : 'none';

    let panel = document.querySelector('.notificaciones-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'notificaciones-panel';
        btn.parentElement.appendChild(panel);
    }

    panel.innerHTML = `
        <div class="notif-header">
            <span>Notificaciones</span>
            <button class="marcar-leidas">Marcar leídas</button>
        </div>
        <div class="notif-list">
            ${mockData.notificaciones.map(n => `
                <div class="notif-item ${n.leida ? 'leida' : ''}">
                    <div class="notif-icon ${n.tipo}"></div>
                    <div class="notif-content">
                        <span class="notif-mensaje">${n.mensaje}</span>
                        <span class="notif-tiempo">${n.tiempo}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    panel.querySelector('.marcar-leidas')?.addEventListener('click', () => {
        mockData.notificaciones.forEach(n => n.leida = true);
        renderNotificaciones();
    });

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.toggle('visible');
    });

    document.addEventListener('click', () => panel.classList.remove('visible'));
}

function initDashboardListeners() {
    document.querySelectorAll('.filtro-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filtro-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const texto = tab.textContent.toLowerCase();
            if (texto === 'todos') state.filtroActivo = 'todos';
            else if (texto === 'torneo') state.filtroActivo = 'torneo';
            else state.filtroActivo = 'mi-grupo';
            renderPartidos();
        });
    });

    const searchPista = document.querySelector('.search-pista input');
    if (searchPista) {
        searchPista.addEventListener('input', (e) => renderPistas(e.target.value));
    }
}

// ===== RESERVAR PISTA =====
function renderReservar() {
    const container = document.getElementById('pistas-reservar');
    if (!container) return;

    const html = mockData.pistas.map(p => `
        <div class="pista-card-completa" data-id="${p.id}">
            <div class="pista-imagen">
                <img src="${p.imagen}" alt="${p.nombre}">
                <div class="pista-badges">
                    <span class="badge badge-green">${p.numPistas} Pistas</span>
                    <span class="badge badge-orange">${p.tipo}</span>
                </div>
            </div>
            <div class="pista-body">
                <h4 class="pista-nombre">${p.nombre}</h4>
                <p class="pista-ubicacion">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${p.direccion} (${p.distancia})
                </p>
                <div class="pista-horarios">
                    ${p.disponibles.map(h => `<span class="horario-chip" data-hora="${h.hora}" data-precio="${h.precio}">${h.hora} - ${h.precio}€</span>`).join('')}
                </div>
                <button class="btn btn-orange">Ver Disponibilidad</button>
            </div>
        </div>
    `).join('');

    container.innerHTML = html;

    container.querySelectorAll('.pista-card-completa .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.closest('.pista-card-completa').dataset.id);
            showReservaModal(id);
        });
    });

    container.querySelectorAll('.horario-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const card = chip.closest('.pista-card-completa');
            const pistaId = parseInt(card.dataset.id);
            const hora = chip.dataset.hora;
            const precio = chip.dataset.precio;
            confirmarReservaRapida(pistaId, null, hora, precio);
        });
    });
}

// ===== BUSCAR PARTIDOS =====
function renderBuscar() {
    const container = document.getElementById('partidos-buscar');
    if (!container) return;

    const html = mockData.partidos.map(p => {
        const fecha = new Date(p.fecha);
        const isUnido = state.partidosUnidos.includes(p.id);

        return `
            <div class="partido-card-completa ${isUnido ? 'unido' : ''}" data-id="${p.id}">
                <div class="partido-fecha-col">
                    <span class="dia">${fecha.getDate()}</span>
                    <span class="mes">${fecha.toLocaleDateString('es-ES', { month: 'short' })}</span>
                </div>
                <div class="partido-info-col">
                    <h4>${p.club} - ${p.pista}</h4>
                    <p class="partido-detalles">${p.hora}h | ${p.tipo} | ${p.distancia}</p>
                    <div class="partido-jugadores-lista">
                        ${p.jugadores.map(j => `<div class="jugador-mini"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${j.avatar}" alt="${j.nombre}"></div>`).join('')}
                        ${Array(p.huecos).fill('<div class="jugador-mini huecos">?</div>').join('')}
                    </div>
                </div>
                <div class="partido-action-col">
                    <span class="nivel-badge badge badge-green">Nivel ${p.nivel}</span>
                    <button class="btn ${isUnido ? 'btn-green' : 'btn-orange'}" ${isUnido ? 'disabled' : ''}>
                        ${isUnido ? 'Unido' : 'Unirse'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;

    container.querySelectorAll('.partido-card-completa .btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.closest('.partido-card-completa').dataset.id);
            showUnirseModal(id);
        });
    });
}

// ===== CREAR PARTIDO =====
function renderCrear() {
    const form = document.getElementById('form-crear-partido');
    if (!form) return;

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const fechaInput = document.getElementById('crear-fecha');
    if (fechaInput) fechaInput.value = tomorrow.toISOString().split('T')[0];

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nuevoPartido = {
            id: Date.now(),
            club: document.getElementById('crear-club').selectedOptions[0]?.text || 'Club',
            pista: `Pista ${document.getElementById('crear-pista').value}`,
            fecha: document.getElementById('crear-fecha').value,
            hora: document.getElementById('crear-hora').value,
            nivel: parseFloat(document.getElementById('crear-nivel-min').value),
            huecos: parseInt(document.getElementById('crear-huecos').value),
            categoria: document.getElementById('crear-categoria').value,
            jugadores: [{ nombre: mockData.user.name, avatar: 'carlos' }],
            tipo: 'Indoor',
            distancia: '0 km'
        };

        mockData.partidos.unshift(nuevoPartido);
        state.partidosCreados.push(nuevoPartido.id);
        showToast('Partido creado correctamente');
        form.reset();
    });
}

function resetForm() {
    document.getElementById('form-crear-partido')?.reset();
}

// ===== RANKING =====
function renderRanking() {
    const container = document.getElementById('ranking-tabla');
    if (!container) return;

    // Add more players to fill ranking
    const fullRanking = [...mockData.ranking];
    for (let i = 6; i <= 23; i++) {
        fullRanking.push({
            posicion: i,
            nombre: `Jugador ${i}`,
            club: ['Club Granada', 'Padel Center', 'Sport Club', 'Arena Padel'][i % 4],
            elo: 1700 - (i * 15),
            partidos: 40 + Math.floor(Math.random() * 30),
            victorias: 25 + Math.floor(Math.random() * 20),
            trend: ['up', 'down', 'same'][Math.floor(Math.random() * 3)],
            change: Math.floor(Math.random() * 5)
        });
    }

    const html = `
        <table class="ranking-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Jugador</th>
                    <th>ELO</th>
                    <th>P/V</th>
                    <th>Tendencia</th>
                </tr>
            </thead>
            <tbody>
                ${fullRanking.map(r => `
                    <tr class="${r.isCurrentUser ? 'current-user' : ''}">
                        <td><span class="ranking-position ${r.posicion <= 3 ? 'top-3' : ''}">${r.posicion}</span></td>
                        <td>
                            <div class="ranking-jugador">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${r.nombre.toLowerCase().replace(' ', '')}" alt="${r.nombre}">
                                <div class="ranking-jugador-info">
                                    <span class="nombre">${r.nombre}</span>
                                    <span class="club">${r.club}</span>
                                </div>
                            </div>
                        </td>
                        <td><span class="ranking-elo">${r.elo}</span></td>
                        <td class="ranking-stats">${r.partidos} / ${r.victorias}</td>
                        <td>
                            <span class="ranking-trend ${r.trend}">
                                ${r.trend === 'up' ? '↑' : r.trend === 'down' ? '↓' : '−'}
                                ${r.change > 0 ? r.change : ''}
                            </span>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}

// ===== PERFIL =====
function renderPerfil() {
    // Update stats
    document.getElementById('perfil-nombre')?.textContent && (document.getElementById('perfil-nombre').textContent = mockData.user.name);
    document.getElementById('perfil-elo')?.textContent && (document.getElementById('perfil-elo').textContent = mockData.user.elo);
    document.getElementById('perfil-partidos')?.textContent && (document.getElementById('perfil-partidos').textContent = mockData.user.partidos);
    document.getElementById('perfil-victorias')?.textContent && (document.getElementById('perfil-victorias').textContent = mockData.user.victorias);
    document.getElementById('perfil-ranking')?.textContent && (document.getElementById('perfil-ranking').textContent = `#${mockData.user.ranking}`);

    // Historial
    const historialContainer = document.getElementById('historial-partidos');
    if (historialContainer) {
        historialContainer.innerHTML = mockData.historialPartidos.map(h => `
            <div class="historial-item">
                <div class="partido-info">
                    <span class="partido-fecha">${h.fecha}</span>
                    <span class="partido-rival">vs ${h.rival}</span>
                </div>
                <span class="resultado ${h.resultado}">${h.marcador} (${h.eloChange})</span>
            </div>
        `).join('');
    }

    // ELO Chart grande
    const chartContainer = document.getElementById('elo-chart-perfil');
    if (chartContainer) {
        const history = mockData.user.eloHistory;
        const width = 400;
        const height = 180;
        const padding = 30;
        const maxElo = Math.max(...history);
        const minElo = Math.min(...history);
        const range = maxElo - minElo || 1;

        const points = history.map((elo, i) => {
            const x = padding + (i / (history.length - 1)) * (width - padding * 2);
            const y = height - padding - ((elo - minElo) / range) * (height - padding * 2);
            return `${x},${y}`;
        }).join(' ');

        chartContainer.innerHTML = `
            <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:100%">
                <defs>
                    <linearGradient id="chartGradientLarge" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color:#22c55e;stop-opacity:0.3" />
                        <stop offset="100%" style="stop-color:#22c55e;stop-opacity:0" />
                    </linearGradient>
                </defs>
                <polygon points="${padding},${height - padding} ${points} ${width - padding},${height - padding}" fill="url(#chartGradientLarge)"/>
                <polyline points="${points}" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
                ${history.map((elo, i) => {
                    const x = padding + (i / (history.length - 1)) * (width - padding * 2);
                    const y = height - padding - ((elo - minElo) / range) * (height - padding * 2);
                    return `<circle cx="${x}" cy="${y}" r="5" fill="#22c55e"/>`;
                }).join('')}
            </svg>
        `;
    }

    // Form submit
    const form = document.getElementById('form-perfil');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Perfil actualizado correctamente');
        });
    }
}

// ===== MODALS =====
function initModals() {
    if (!document.querySelector('.modal-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = '<div class="modal"></div>';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    }
}

function showModal(titulo, contenido, callback) {
    const overlay = document.querySelector('.modal-overlay');
    const modal = overlay.querySelector('.modal');
    modal.innerHTML = `
        <div class="modal-header">
            <h3>${titulo}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">${contenido}</div>
    `;
    overlay.classList.add('visible');
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    if (callback) callback();
}

function closeModal() {
    document.querySelector('.modal-overlay')?.classList.remove('visible');
}

function showUnirseModal(partidoId) {
    const partido = mockData.partidos.find(p => p.id === partidoId);
    if (!partido) return;

    showModal('Unirse al Partido', `
        <div class="unirse-info">
            <p><strong>${partido.club}</strong></p>
            <p>${partido.pista} - ${partido.tipo}</p>
            <p>${formatFecha(partido.fecha)} @ ${partido.hora}h</p>
            <p>Jugadores: ${partido.jugadores.map(j => j.nombre).join(', ')}</p>
            <p>Nivel: ${partido.nivel}</p>
        </div>
        <div class="modal-actions">
            <button class="btn btn-orange confirmar-unirse">Confirmar</button>
            <button class="btn btn-secondary cancelar">Cancelar</button>
        </div>
    `, () => {
        document.querySelector('.confirmar-unirse')?.addEventListener('click', () => {
            state.partidosUnidos.push(partidoId);
            closeModal();
            renderView(state.currentView);
            showToast('Te has unido al partido');
        });
        document.querySelector('.cancelar')?.addEventListener('click', closeModal);
    });
}

function showReservaModal(pistaId) {
    const pista = mockData.pistas.find(p => p.id === pistaId);
    if (!pista) return;

    showModal('Reservar Pista', `
        <div class="reserva-info">
            <img src="${pista.imagen}" alt="${pista.nombre}" class="reserva-imagen">
            <p><strong>${pista.nombre}</strong></p>
            <p>${pista.direccion}</p>
        </div>
        <div class="reserva-horas">
            <p>Selecciona una hora:</p>
            <div class="horas-grid">
                ${pista.disponibles.map(h => `
                    <button class="hora-opcion" data-hora="${h.hora}" data-precio="${h.precio}">
                        <span class="hora">${h.hora}</span>
                        <span class="precio">${h.precio}€</span>
                    </button>
                `).join('')}
            </div>
        </div>
        <div class="modal-actions">
            <button class="btn btn-orange confirmar-reserva" disabled>Selecciona hora</button>
            <button class="btn btn-secondary cancelar">Cancelar</button>
        </div>
    `, () => {
        let horaSeleccionada = null;
        document.querySelectorAll('.hora-opcion').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.hora-opcion').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                horaSeleccionada = btn.dataset.hora;
                const confirmar = document.querySelector('.confirmar-reserva');
                confirmar.disabled = false;
                confirmar.textContent = `Reservar ${horaSeleccionada} - ${btn.dataset.precio}€`;
            });
        });

        document.querySelector('.confirmar-reserva')?.addEventListener('click', () => {
            if (horaSeleccionada) {
                state.pistasReservadas.push({ pistaId, hora: horaSeleccionada });
                closeModal();
                showToast(`Reserva confirmada: ${pista.nombre} a las ${horaSeleccionada}`);
            }
        });
        document.querySelector('.cancelar')?.addEventListener('click', closeModal);
    });
}

function confirmarReservaRapida(pistaId, dia, hora, precio) {
    const pista = mockData.pistas.find(p => p.id === pistaId);
    state.pistasReservadas.push({ pistaId, hora });
    showToast(`Reserva: ${pista.nombre} a las ${hora} (${precio}€)`);
}

// ===== UTILITIES =====
function getFechaTexto(fechaStr) {
    const fecha = new Date(fechaStr);
    const hoy = new Date();
    const mañana = new Date(hoy); mañana.setDate(mañana.getDate() + 1);
    if (fecha.toDateString() === hoy.toDateString()) return 'HOY';
    if (fecha.toDateString() === mañana.toDateString()) return 'MAÑANA';
    return fecha.toLocaleDateString('es-ES', { weekday: 'short' }).toUpperCase();
}

function formatFecha(fechaStr) {
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).toUpperCase();
}

function showToast(mensaje) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = mensaje;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3000);
}
