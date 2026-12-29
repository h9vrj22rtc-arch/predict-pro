# Predict Pro

Plataforma deportiva con calendario y resultados para fútbol, baloncesto, tenis, NFL, hockey y béisbol. Desplegada en Cloudflare Workers.

## Funcionalidades
- Interfaz responsive y búsqueda por deporte/equipo.
- Eventos y resultados desde ESPN Scoreboard API.
- Almacenamiento histórico en Cloudflare D1 (región UE).
- Ingesta programada cada 30 minutos de eventos de los seis deportes.
- Registro de predicciones cuando hay datos comparables.
- Evaluación automática del modelo cuando ESPN confirma el ganador.
- API de histórico y métricas de evaluación.
- Estado del servicio y documentación del modelo.

## Endpoints
- `GET /api/health`
- `GET /api/events?sport=futbol` (futbol, baloncesto, tenis, nfl, hockey, beisbol)
- `GET /api/model-info`
- `GET /api/history?days=30` (1–90 días, máximo 500 eventos)
- `GET /api/performance` (Brier score y error absoluto medio, solo partidos evaluados)

## Datos y evaluación
La base D1 `predict-pro-data` contiene:
- `events`: eventos, equipos, resultados y estado.
- `predictions`: predicciones versionadas por evento.
- `model_evaluations`: Brier score y resultado real.
- `ingestion_runs`: auditoría de ejecuciones de ingesta.

La ingesta programada se ejecuta cada 30 minutos. Las consultas en vivo también actualizan el histórico. La primera evaluación aparecerá cuando existan pronósticos almacenados antes de que finalicen los partidos y ESPN publique el ganador.

## Modelo actual: baseline-records-v1
Usa registros globales de victorias/derrotas suavizados hacia 50 %, una transformación logística tipo Elo y una ventaja local fija. No calcula fútbol 1X2.

**Limitaciones:** modelo experimental, no validado ni apto para prometer rentabilidad. No incorpora lesiones, alineaciones, descanso, viajes, superficie, forma reciente, fuerza de calendario, cuotas ni movimientos de mercado. La muestra no equivale a confianza estadística. Brier score requiere suficientes eventos y no sustituye una validación independiente.

## Pendiente antes de comercializar
- Modelos específicos por deporte y competición, calibración y backtesting con dataset suficiente.
- Proveedor de datos alternativo/contrato de licencia y monitorización de calidad.
- Cuentas, autenticación, recuperación de cuenta y controles de privacidad.
- Pagos, webhooks, facturación e impuestos.
- Anuncios, consentimiento y cumplimiento normativo.
- Revisión legal, seguridad y pruebas de carga.

No hay actualmente cobros, cuentas de usuario ni anuncios activos. No se debe presentar la plataforma como servicio de apuestas ni garantizar resultados.

## Despliegue
Cloudflare Worker `predict-pro`, con D1 binding `DB` (región UE), Cron Trigger cada 30 minutos y observabilidad de logs/trazas activada.
