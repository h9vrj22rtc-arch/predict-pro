# Predict Pro

Plataforma deportiva responsive con calendarios, resultados, histórico, estadísticas y predicciones experimentales. Desplegada en Cloudflare Workers con almacenamiento D1 en la UE.

## Funcionalidades
- Calendario seleccionable por fecha, filtros de competición y estado (directo, próximo, finalizado), favoritos persistentes en el navegador y actualización manual.\n- Calendario y resultados de fútbol (Premier League, LaLiga, Bundesliga, Serie A, Ligue 1, Champions League, Europa League, Eredivisie, Primeira Liga, MLS, Liga MX, Saudi Pro League, Brasileirao, Liga Argentina y Libertadores), NBA, tenis ATP/WTA, NFL, NHL y MLB.
- Búsqueda por equipos y competición, con filtros interactivos por competición y estado (en directo, próximos y finalizados).
- Actualización automática del marcador cada 180 segundos en primer plano; se pausa en segundo plano y se reanuda al volver.\n- Recopilación histórica programada cada 30 minutos.\n- Estado de directo enriquecido con periodo, reloj y descripción cuando ESPN los proporciona.\n- Clasificaciones de liga en tiempo real para fútbol (15 competiciones), NBA, NFL, NHL y MLB; agrupadas por conferencia/división cuando la fuente lo devuelve.
- Importación histórica progresiva desde enero de 2024, con dos meses por deporte en cada ciclo automático.
- Resúmenes de partidos y estadísticas detalladas cuando ESPN los proporciona; el enriquecimiento de tenis reintenta recuperar marcadores finales y parciales.
- Predicciones experimentales guardadas una sola vez antes del comienzo; no se generan pronósticos retrospectivos.
- Evaluación retrospectiva únicamente contra resultados confirmados y predicciones previas, con Brier Score multiclase en fútbol y precisión por resultado.
- Panel de estado de ingestas, histórico, estadísticas y metodología.
- Observabilidad de logs y trazas activada.

## API
- `GET /api/sources` (fuentes configuradas y disponibilidad de la fuente secundaria)
- `GET /api/health`
- `GET /api/events?sport=futbol` (futbol, baloncesto, tenis, nfl, hockey, beisbol)\n- `GET /api/events?sport=futbol&date=YYYYMMDD`\n- `GET /api/standings?sport=futbol` (clasificaciones ESPN; tenis no disponible en esta integración)
- `GET /api/event?sport=futbol&id=EVENT_ID`
- `GET /api/model-info`
- `GET /api/status`
- `GET /api/history?days=30&sport=futbol` (1–3650 días, máximo 500 eventos)
- `GET /api/stats?sport=futbol&team=...`
- `GET /api/team-stats?sport=futbol&team=...`
- `GET /api/match-insight?sport=futbol&id=EVENT_ID` (acumulados de equipo sobre todo el histórico importado, últimos 10 para tendencia, hasta 100 H2H y hasta 500 boxscores para estadísticas individuales)
- `GET /api/performance`
- `GET /api/live-detail?sport=futbol&id=EVENT_ID` (estado, estadísticas, jugadas y eventos destacados cuando ESPN los proporciona)

## Fuentes
ESPN es la fuente principal de calendarios, marcadores y resúmenes. Se ha añadido un adaptador secundario opcional para football-data.org en fútbol: cuando se configura el secreto `FOOTBALL_DATA_TOKEN` en Cloudflare, sus partidos se agregan al calendario y cada tarjeta identifica el proveedor. Sin ese secreto, el adaptador permanece desactivado; la disponibilidad depende de las competiciones incluidas en el plan del proveedor. El endpoint `/api/sources` informa de la configuración. Los deportes de equipo utilizan los marcadores públicos de ESPN. Fútbol agrega seis competiciones europeas principales (Premier League, LaLiga, Bundesliga, Serie A, Ligue 1 y Champions League). El tenis combina los marcadores ATP y WTA de ESPN y normaliza los partidos agrupados dentro de torneos. Los acumulados de equipo usan todos los partidos finalizados importados con marcador. Las estadísticas individuales dependen de los boxscores realmente importados y no equivalen a una carrera completa; el H2H se limita a los últimos 100 cruces consultados y los boxscores a 500 registros por ficha. La API pública no ofrece SLA; su disponibilidad, cobertura y estructura pueden cambiar. Las peticiones de ingesta tienen tiempos máximos y los errores se registran para diagnóstico.

## Almacenamiento
La base D1 `predict-pro-data` contiene:
- `events`: eventos, participantes, resultados y estado.
- `predictions`: predicciones versionadas por evento.
- `event_stats`: resúmenes de partido recuperados de ESPN.
- `model_evaluations`: probabilidades pronosticadas, resultado real, Brier Score y precisión retrospectiva.
- `ingestion_runs`: auditoría de ejecuciones y errores.
- `backfill_state`: avance mensual de la importación histórica.

La ingesta programada se ejecuta cada 30 minutos y procesa los deportes de forma secuencial para reducir presión sobre ESPN y D1. Cada petición externa tiene un tiempo máximo de espera; las ejecuciones interrumpidas se cierran y se reintentan en el siguiente ciclo. Las consultas de calendario también actualizan el histórico. El backfill procesa hasta dos meses por deporte en cada ejecución, inicializa automáticamente el estado de todos los deportes y conserva el último mes confirmado para reanudar sin saltos. Los resultados se evalúan solo contra predicciones que ya existían antes del comienzo. El contador de histórico considera partidos finalizados con marcador disponible, no eventos futuros.

## Modelo actual: predictive-context-v2
- Fútbol: estimación 1X2 con distribución de Poisson a partir de promedios ofensivos y defensivos recientes.
- Otros deportes de equipo: estimación binaria suavizada a partir de forma, balance de anotación y ventaja local fija.
- Mínimo de tres resultados finalizados por participante para publicar una estimación.
- Tenis: no se publica todavía un pronóstico; necesita un modelo validado que incorpore ranking, superficie y formato.

**Limitaciones:** modelo experimental, no validado como sistema de apuestas ni apto para prometer rentabilidad. No incorpora lesiones, alineaciones, descanso, viajes, superficie, fuerza del calendario ni cuotas en tiempo real. Las probabilidades no equivalen a confianza estadística. Brier Score y accuracy son métricas descriptivas y necesitan una muestra amplia, calibración y evaluación independiente.

## Estado comercial
No hay cuentas de usuario, pagos ni anuncios activos. Se mantienen fuera del alcance hasta completar primero fiabilidad, datos y validación.

## Despliegue
Cloudflare Worker `predict-pro`, D1 binding `DB` (jurisdicción UE), Cron Trigger cada 30 minutos y observabilidad de logs/trazas activada.
