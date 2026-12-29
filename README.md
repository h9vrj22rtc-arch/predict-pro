# Predict Pro

Plataforma deportiva responsive con calendarios, resultados, historial y transparencia estadística. Desplegada en Cloudflare Workers.

## Funcionalidades
- Calendario y resultados para fútbol, baloncesto, tenis ATP/WTA, NFL, hockey NHL y béisbol MLB. El tenis combina los marcadores ATP y WTA y muestra el nombre de cada torneo.
- Búsqueda por equipos, jugadores y competición.
- Actualización manual y recopilación programada cada 30 minutos.
- Historial propio en Cloudflare D1 (jurisdicción UE).
- Predicciones experimentales guardadas una sola vez antes del comienzo.
- Evaluación retrospectiva con Brier Score y error absoluto medio, únicamente cuando hay resultado confirmado.
- Panel de estado de ingestas, histórico y metodología.
- Observabilidad de logs y trazas activada.

## API
- `GET /api/health`
- `GET /api/events?sport=futbol` (futbol, baloncesto, tenis, nfl, hockey, beisbol)
- `GET /api/model-info`
- `GET /api/status`
- `GET /api/history?days=30` (1–90 días, máximo 500 eventos)
- `GET /api/performance`

## Fuentes
Los deportes de equipo utilizan ESPN Scoreboard API. El tenis combina los marcadores ATP y WTA de ESPN y normaliza los partidos que vienen agrupados dentro de torneos. La disponibilidad, cobertura y estructura de la fuente pueden cambiar; no existe SLA de la API pública.

## Almacenamiento y evaluación
La base D1 `predict-pro-data` contiene:
- `events`: eventos, participantes, resultados y estado.
- `predictions`: predicciones versionadas por evento.
- `model_evaluations`: Brier score y resultado real.
- `ingestion_runs`: auditoría de ejecuciones de ingesta.

La ingesta programada se ejecuta cada 30 minutos. Las consultas en vivo también actualizan el histórico. Una predicción se almacena de forma inmutable solo si el evento aún no ha comenzado. Los resultados se evalúan contra predicciones previas; no se crean pronósticos retrospectivos para eventos terminados.

## Modelo actual: baseline-records-v1
En baloncesto, NFL, hockey y béisbol usa registros de victorias/derrotas suavizados hacia 50 %, transformación logística tipo Elo y una ventaja local fija. En NFL los empates cuentan como media victoria. No se genera un modelo de tenis hasta disponer de rankings y variables de superficie; tampoco se fuerza un 1X2 simplista en fútbol.

**Limitaciones:** modelo experimental, no validado ni apto para prometer rentabilidad. No incorpora lesiones, alineaciones, descanso, viajes, superficie, forma reciente, fuerza de calendario, cuotas ni movimientos de mercado. La muestra no equivale a confianza estadística. Brier Score y MAE son métricas descriptivas; necesitan una muestra amplia y evaluación independiente.

## Estado comercial
No hay cuentas de usuario, pagos ni anuncios activos. Se mantienen fuera del alcance hasta completar primero fiabilidad, datos y validación.

## Despliegue
Cloudflare Worker `predict-pro`, D1 binding `DB` (jurisdicción UE), Cron Trigger cada 30 minutos y observabilidad de logs/trazas activada.
