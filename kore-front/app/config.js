/**
 * Configuração central da SPA LeanApp Suprimentos (Kore Framework).
 * Define rotas hash e itens do menu lateral renderizados no LeanAppRenderer.
 */
const KoreConfig = {
    API_URL: 'http://localhost:8000/',
    APP_NAME: 'LeanApp Suprimentos',

    ROUTES: [
        { url: '', controller: 'DashboardController' },
        { url: 'dashboard', controller: 'DashboardController' },
        { url: 'obras', controller: 'ObrasController' }
    ],

    MENU: [
        { title: 'Visão Geral', url: '#/dashboard', icon: 'bi-speedometer2' },
        { title: 'Bases e Obras', url: '#/obras', icon: 'bi-building' }
    ]
};
