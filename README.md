# Predict Pro

Plataforma web deportiva con calendario y resultados para fútbol, baloncesto, tenis, NFL, hockey y béisbol.

## Incluye
- Frontend responsive servido desde Cloudflare Workers.
- API propia: `/api/health` y `/api/events?sport=futbol`.
- Fuente de eventos: ESPN Scoreboard API pública.
- Espacios visuales para publicidad y plan premium.

## Estado y limitaciones
Todavía no están implementados el motor de pronósticos, cuotas, cuentas, pagos ni anuncios reales. Los pronósticos e históricos aparecen como "en preparación" para no mostrar estadísticas inventadas.

## Despliegue
No requiere dependencias. Despliega `worker.js` como módulo de Cloudflare Worker. Configuración de Wrangler en `wrangler.toml`.

Deportes admitidos: `futbol`, `baloncesto`, `tenis`, `nfl`, `hockey`, `beisbol`.
