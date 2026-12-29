# Predict Pro

Plataforma web deportiva con calendario y resultados para fútbol, baloncesto, tenis, NFL, hockey y béisbol.

## Funcionalidades actuales
- Interfaz responsive servida desde Cloudflare Workers.
- Calendario/resultados desde ESPN Scoreboard API pública.
- Filtro por deporte y búsqueda de equipos/competición.
- Estimaciones experimentales para eventos con registros comparables de ambos participantes.
- Endpoint `/api/health` para estado del servicio.
- Endpoint `/api/model-info` para describir la metodología y sus límites.

## Modelo experimental
`baseline-records-v1` usa los registros globales de victorias/derrotas que devuelve ESPN, los suaviza hacia 50 % para evitar sobrevalorar muestras pequeñas, los transforma a una escala tipo Elo y añade una ventaja local fija. Solo calcula en deportes distintos del fútbol cuando ambos participantes tienen registros comparables.

No es un modelo validado ni un sistema de apuestas. No incorpora lesiones, alineaciones, descanso, viajes, superficie, forma reciente, fuerza de calendario, cuotas ni cambios de mercado. La cifra de muestra se muestra para contextualizar; no equivale a confianza estadística. En fútbol no se calcula un 1X2 simplista porque se necesitan modelos de goles y empates.

## API
- `GET /api/health`
- `GET /api/events?sport=futbol` (deportes: futbol, baloncesto, tenis, nfl, hockey, beisbol)
- `GET /api/model-info`

## Pendiente antes de producción comercial
- Validación retrospectiva y calibración por deporte/competición.
- Ingesta histórica y almacenamiento de resultados para métricas de rendimiento verificables.
- Autenticación y perfiles de usuario en un backend dedicado a Predict Pro.
- Suscripciones y cobros reales mediante proveedor de pagos, con webhooks y comprobación server-side.
- Integración de anuncios real y consentimiento/cumplimiento aplicable.

## Despliegue
No requiere dependencias. Despliega `worker.js` como módulo de Cloudflare Worker. Configuración de Wrangler en `wrangler.toml`.
