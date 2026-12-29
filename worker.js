const SPORTS={futbol:"soccer/eng.1",baloncesto:"basketball/nba",tenis:"tennis",nfl:"football/nfl",hockey:"hockey/nhl",beisbol:"baseball/mlb"};
const NAMES={futbol:"Fútbol",baloncesto:"Baloncesto",tenis:"Tenis",nfl:"NFL",hockey:"Hockey",beisbol:"Béisbol"};
function parseRecord(competitor,sport){const record=competitor.records?.find(x=>x.type==="total")||competitor.records?.[0];const summary=record?.summary||"";const parts=summary.split(/[-–]/).map(x=>Number(x.trim()));if(parts.length<2||!Number.isFinite(parts[0])||!Number.isFinite(parts[1]))return null;const wins=parts[0],losses=parts[1],draws=parts[2]||0,games=wins+losses+draws;if(!games)return null;return{summary,wins,losses,draws,games,rate:(wins+(sport==="nfl"?draws*0.5:0)+4)/(games+8)}}
function prediction(home,away,sport){if(sport==="tenis")return{available:false,reason:"El tenis requiere modelos específicos por superficie, ranking y formato; no se estiman probabilidades con registros globales."};const h=parseRecord(home,sport),a=parseRecord(away,sport);if(!h||!a)return{available:false,reason:"ESPN no ofrece registros comparables para ambos participantes."};if(sport==="futbol")return{available:false,reason:"El modelo 1X2 de fútbol requiere métricas específicas de goles y empates; no se fuerza una probabilidad binaria."};const rating=r=>1500+400*Math.log10(r.rate/(1-r.rate));const homeAdvantage=sport==="tenis"?0:35;const diff=rating(h)-rating(a)+homeAdvantage;const p=1/(1+Math.pow(10,-diff/400));const n=Math.min(h.games,a.games);return{available:true,method:"baseline-records-v1",home:Math.round(p*100),away:Math.round((1-p)*100),sampleSize:n,homeRecord:h.summary,awayRecord:a.summary,disclaimer:sport==="tenis"?"Modelo experimental basado en registros globales suavizados. No aplica ventaja local al tenis ni incorpora superficie, lesiones o calendario.":"Modelo experimental basado en registros globales suavizados y una ventaja local fija. No incorpora lesiones, alineaciones, calendario ni cuotas."}}
const PAGE=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#08111f"><meta name="description" content="Calendario deportivo, resultados y análisis estadístico transparente."><title>Predict Pro · Sports Intelligence</title><style>
:root{color-scheme:dark;--bg:#08111f;--panel:#14243a;--line:#26384d;--muted:#91a2b8;--green:#42e3a2}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 75% -10%,#16334b,transparent 42%),var(--bg);color:#f2f6fb;font:15px/1.5 system-ui,sans-serif}.shell{max-width:1120px;margin:auto;padding:0 20px}header{height:72px;border-bottom:1px solid #ffffff14;display:flex;align-items:center;justify-content:space-between}.brand{font-size:20px;font-weight:900}.brand span,.green{color:var(--green)}button{border:1px solid var(--line);background:#14243a;color:white;padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:700}.hero{padding:48px 0 24px}.eyebrow{color:var(--green);font-size:11px;font-weight:850;letter-spacing:1.6px}.hero h1{font-size:clamp(34px,5vw,54px);line-height:1.05;margin:12px 0}.muted{color:var(--muted)}.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0 28px}.metric,.game{background:linear-gradient(145deg,#14243a,#101c2c);border:1px solid var(--line);border-radius:14px;padding:16px}.metric small{color:var(--muted)}.metric b{display:block;font-size:20px}.sports{display:flex;gap:8px;overflow:auto;padding:10px 0 14px}.sport.active{border-color:var(--green);color:var(--green)}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:10px 0}.search{background:#0e1b2b;border:1px solid var(--line);border-radius:10px;padding:10px;color:white;width:260px}.games{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.gamehead,.gamefoot{display:flex;justify-content:space-between;color:var(--muted);font-size:11px}.teams{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin:20px 0}.team{text-align:center;font-weight:750}.initial{width:38px;height:38px;margin:0 auto 7px;display:grid;place-items:center;border-radius:12px;background:#20344b}.score{font-size:17px}.prediction{margin-top:12px;padding:12px;border-radius:10px;background:#0b1725;border:1px solid #26384d;font-size:12px}.probbar{height:7px;background:#d66b6b;border-radius:8px;overflow:hidden;margin:9px 0}.probbar span{display:block;height:100%;background:var(--green)}.probnums{display:flex;justify-content:space-between;font-weight:800;margin-bottom:5px}.prediction small{color:var(--muted)}.gamefoot{border-top:1px solid #ffffff14;padding-top:12px}.status{color:var(--green)}.empty,.loading{grid-column:1/-1;padding:30px;text-align:center;border:1px dashed #34465c;border-radius:14px;color:var(--muted)}.ad{margin:24px 0;padding:14px;text-align:center;border:1px dashed #34465c;border-radius:12px;color:#71849a;font-size:11px}.premium{margin:32px 0;padding:24px;border:1px solid #42e3a244;border-radius:16px;background:#102c2b;display:flex;justify-content:space-between;align-items:center;gap:15px}.premium button{background:var(--green);color:#06251b;border:0}.disclaimer,footer{font-size:12px;color:var(--muted)}footer{border-top:1px solid #ffffff14;padding:24px 0;margin-top:28px}@media(max-width:700px){.hero{padding-top:32px}.metrics{gap:7px}.metric{padding:10px}.games{grid-template-columns:1fr}.toolbar{align-items:flex-start;flex-direction:column}.search{width:100%}.premium{align-items:flex-start;flex-direction:column}}
</style><body><header class="shell"><div class="brand">◈ PREDICT <span>PRO</span></div><button id="refresh">↻ Actualizar</button></header><main class="shell"><section class="hero"><div class="eyebrow">SPORTS INTELLIGENCE PLATFORM</div><h1>Decisiones deportivas<br><span class="green">con más contexto.</span></h1><p class="muted">Partidos, datos y análisis en un solo lugar. Información deportiva verificable, con transparencia en cada resultado.</p></section><section class="metrics"><div class="metric"><small>Eventos disponibles</small><b id="count">—</b></div><div class="metric"><small>Pronósticos calculables</small><b id="modelCount">—</b></div><div class="metric"><small>Eventos históricos</small><b id="historyCount">—</b></div></section><h2>Explora los deportes <small class="muted" id="updated"></small></h2><nav class="sports" id="sports"><button class="sport active" data-sport="futbol">⚽ Fútbol</button><button class="sport" data-sport="baloncesto">🏀 Baloncesto</button><button class="sport" data-sport="tenis">🎾 Tenis</button><button class="sport" data-sport="nfl">🏈 NFL</button><button class="sport" data-sport="hockey">🏒 Hockey</button><button class="sport" data-sport="beisbol">⚾ Béisbol</button></nav><div class="toolbar"><b id="sportTitle">Fútbol · calendario y resultados</b><input id="search" class="search" placeholder="Buscar equipo o competición…"></div><section id="games" class="games"><div class="loading">Consultando fuentes deportivas…</div></section><section class="metric" style="margin:22px 0"><div class="eyebrow">DATOS Y METODOLOGÍA</div><h3>Información antes que promesas.</h3><p class="muted">Calendarios y resultados proceden de ESPN. Las estimaciones solo se muestran antes del inicio y cuando existen registros comparables. Los modelos están en fase experimental y no garantizan resultados.</p><p class="muted" id="sourceStatus">Comprobando estado de las fuentes…</p></section><section class="metric" style="margin:22px 0"><div class="eyebrow">TRANSPARENCIA DEL MODELO</div><h3 id="modelStatus">Reuniendo datos históricos</h3><p class="muted" id="modelSummary">Las métricas aparecerán cuando existan pronósticos registrados antes de los partidos y resultados confirmados. No se mostrarán estadísticas sin muestra.</p><div id="modelMetrics" class="muted"></div></section><p class="disclaimer">Información deportiva con fines informativos. No garantiza resultados ni beneficios. Solo para mayores de 18 años. Practica el juego responsable.</p></main><footer class="shell">© 2026 Predict Pro · Fuente de eventos: ESPN Scoreboard API · Datos sujetos a disponibilidad.</footer><script>
const names={futbol:"Fútbol",baloncesto:"Baloncesto",tenis:"Tenis",nfl:"NFL",hockey:"Hockey",beisbol:"Béisbol"};let current="futbol",events=[];const $=s=>document.querySelector(s);const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));function initials(s){return(s||"?").split(/\\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}function render(){const q=$("#search").value.toLowerCase(),list=events.filter(x=>(x.home+" "+x.away+" "+x.competition).toLowerCase().includes(q));$("#count").textContent=events.length;$("#modelCount").textContent=list.filter(x=>x.prediction?.available).length+" / "+list.length;$("#games").innerHTML=list.length?list.map(x=>'<article class="game"><div class="gamehead"><span>'+esc(x.competition)+'</span><span class="'+(x.live?"status":"")+'">'+(x.completed?"FINAL":x.live?"EN DIRECTO":"PRÓXIMO")+'</span></div><div class="teams"><div class="team"><div class="initial">'+esc(initials(x.home))+'</div>'+esc(x.home)+'</div><div class="score">'+(x.completed||x.live?esc(x.homeScore??"–")+" : "+esc(x.awayScore??"–"):"VS")+'</div><div class="team"><div class="initial">'+esc(initials(x.away))+'</div>'+esc(x.away)+'</div></div><div class="gamefoot"><span>'+new Date(x.date).toLocaleString("es-ES",{weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})+'</span><span>'+(x.prediction?.available?"MODELO EXPERIMENTAL":"SIN DATOS SUFICIENTES")+'</span></div>'+(x.prediction?.available?'<div class="prediction"><b>Probabilidad estimada · modelo base</b><div class="probbar"><span style="width:'+x.prediction.home+'%"></span></div><div class="probnums"><span>'+x.prediction.home+'% '+esc(x.home)+'</span><span>'+x.prediction.away+'% '+esc(x.away)+'</span></div><small>Muestra mínima: '+x.prediction.sampleSize+' partidos · Registros: '+esc(x.prediction.homeRecord)+' / '+esc(x.prediction.awayRecord)+'</small><p class="muted">'+esc(x.prediction.disclaimer)+'</p></div>':'<div class="prediction muted">'+esc(x.prediction?.reason||"Modelo no disponible.")+'</div>')+'</article>').join(""):'<div class="empty">No hay eventos disponibles para este filtro ahora mismo.</div>'}async function load(s=current){current=s;$("#sportTitle").textContent=names[s]+" · calendario y resultados";document.querySelectorAll(".sport").forEach(b=>b.classList.toggle("active",b.dataset.sport===s));$("#games").innerHTML='<div class="loading">Cargando eventos…</div>';try{const r=await fetch("/api/events?sport="+s),j=await r.json();if(!r.ok)throw Error(j.error);events=j.events||[];$("#updated").textContent="Actualizado "+new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});render()}catch(e){events=[];$("#count").textContent="—";$("#updated").textContent="Fuente no disponible";$("#games").innerHTML='<div class="empty">No se pudo consultar la fuente deportiva. Inténtalo más tarde.</div>'}}$("#sports").onclick=e=>{const b=e.target.closest("[data-sport]");if(b)load(b.dataset.sport)};$("#refresh").onclick=()=>load();$("#search").oninput=render;async function loadStats(){try{const [r,sr]=await Promise.all([fetch("/api/performance"),fetch("/api/status")]),j=await r.json(),st=await sr.json();$("#historyCount").textContent=j.historicalEvents??"—";const rows=j.metrics||[],evaluated=rows.reduce((n,x)=>n+Number(x.evaluated||0),0);$("#historyCount").title=evaluated+" partidos evaluados";if(evaluated){$("#modelStatus").textContent=evaluated+" partidos evaluados";$("#modelSummary").textContent="Métricas calculadas sobre pronósticos guardados antes del inicio. Brier Score: menor es mejor." ;$("#modelMetrics").textContent=rows.map(x=>names[x.sport]+": "+x.evaluated+" evaluaciones · Brier "+x.brier_score+" · MAE "+x.mean_absolute_error).join(" | ")}else{$("#modelStatus").textContent="Aún sin muestra evaluable";$("#modelSummary").textContent="No se publican porcentajes de acierto hasta disponer de suficientes pronósticos previos y resultados verificados."}const runs=st.ingestion||[];$("#sourceStatus").textContent=runs.length?"Última ingesta registrada: "+runs.map(x=>names[x.sport]+(x.last_completed?" · "+new Date(x.last_completed+"Z").toLocaleString("es-ES"):" · pendiente")).join(" | "):"La primera ejecución automática aún no ha dejado registros. Frecuencia programada: cada 30 minutos."}catch(e){$("#historyCount").textContent="—";$("#modelStatus").textContent="Métricas temporalmente no disponibles";$("#sourceStatus").textContent="Estado de ingesta no disponible"}}load();loadStats();
</script></body></html>`;
async function fetchSportEvents(sport){
  if(sport==="tenis"){
    const tours=["atp","wta"];
    const results=await Promise.allSettled(tours.map(async tour=>{
      const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/tennis/"+tour+"/scoreboard",{headers:{Accept:"application/json","User-Agent":"PredictPro/1.0"},cf:{cacheTtl:90,cacheEverything:true}});
      if(!r.ok)throw Error(tour.toUpperCase()+" ESPN "+r.status);
      const data=await r.json(),matches=[];
      for(const tournament of data.events||[]){
        const groups=tournament.groupings?.length?tournament.groupings:[{competitions:tournament.competitions||[]}];
        for(const group of groups)for(const match of group.competitions||[]){
          const competitors=match.competitors||[];
          if(competitors.length<2)continue;
          const normalized=competitors.slice(0,2).map((p,i)=>({...p,homeAway:i===0?"home":"away",team:{displayName:p.athlete?.displayName||p.athlete?.fullName||p.displayName||p.name||"Jugador",name:p.athlete?.shortName||p.displayName||p.name||"Jugador"}}));
          matches.push({id:tour+"-"+(match.id||tournament.id+"-"+matches.length),name:tournament.name||tour.toUpperCase(),date:match.date||tournament.date,competitions:[{...match,competitors:normalized}],status:match.status});
        }
      }
      return matches;
    }));
    const events=results.flatMap(x=>x.status==="fulfilled"?x.value:[]);
    if(!events.length && results.every(x=>x.status==="rejected"))throw Error("No se pudo consultar ATP ni WTA");
    return {events,leagueName:"Tenis ATP / WTA"};
  }
  const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/"+SPORTS[sport]+"/scoreboard",{headers:{Accept:"application/json","User-Agent":"PredictPro/1.0"},cf:{cacheTtl:90,cacheEverything:true}});
  if(!r.ok)throw Error("ESPN "+r.status);
  const data=await r.json();
  return {events:data.events||[],leagueName:data.leagues?.[0]?.name||NAMES[sport]};
}
async function persistEvent(env,sport,e){
  if(!env.DB)return;
  const c=e.competitions?.[0]||{},a=c.competitors||[],h=a.find(x=>x.homeAway==="home")||a[0]||{},v=a.find(x=>x.homeAway==="away")||a[1]||{},st=c.status?.type||e.status?.type||{};
  const home=h.team?.displayName||h.team?.name||"Por determinar",away=v.team?.displayName||v.team?.name||"Por determinar";
  const status=st.completed?"final":st.state==="in"?"live":"scheduled";
  await env.DB.prepare("INSERT INTO events(sport,event_id,competition,start_at,home_name,away_name,home_score,away_score,status,source,updated_at) VALUES(?,?,?,?,?,?,?,?,?,'ESPN',CURRENT_TIMESTAMP) ON CONFLICT(sport,event_id) DO UPDATE SET competition=excluded.competition,start_at=excluded.start_at,home_name=excluded.home_name,away_name=excluded.away_name,home_score=excluded.home_score,away_score=excluded.away_score,status=excluded.status,updated_at=CURRENT_TIMESTAMP")
    .bind(sport,String(e.id),e.name||null,e.date,home,away,h.score==null?null:Number(h.score),v.score==null?null:Number(v.score),status).run();
  // Guardar una única predicción previa al inicio. Nunca recalcular con datos posteriores al partido.
  const startsAt=Date.parse(e.date||"");
  const isFuture=status==="scheduled" && Number.isFinite(startsAt) && startsAt>Date.now();
  if(isFuture){
    const p=prediction(h,v,sport);
    if(p.available){
      await env.DB.prepare("INSERT OR IGNORE INTO predictions(sport,event_id,model_version,home_probability,away_probability,sample_size,home_record,away_record) VALUES(?,?,?,?,?,?,?,?)")
        .bind(sport,String(e.id),p.method,p.home/100,p.away/100,p.sampleSize,p.homeRecord,p.awayRecord).run();
    }
  }
  // Solo evaluar predicciones que ya existían antes del resultado final.
  if(st.completed && (h.winner===true||v.winner===true)){
    const actual=h.winner===true?1:0;
    await env.DB.prepare("INSERT OR IGNORE INTO model_evaluations(sport,event_id,model_version,predicted_home_probability,actual_home_win,brier_score) SELECT sport,event_id,model_version,home_probability,?,(home_probability-?)*(home_probability-?) FROM predictions WHERE sport=? AND event_id=?")
      .bind(actual,actual,actual,sport,String(e.id)).run();
  }
}
async function ingestSport(env,sport){
  const run=await env.DB.prepare("INSERT INTO ingestion_runs(sport) VALUES(?)").bind(sport).run();
  const runId=run.meta?.last_row_id;
  try{
    const board=await fetchSportEvents(sport),events=board.events;
    for(const e of events)await persistEvent(env,sport,e);
    await env.DB.prepare("UPDATE ingestion_runs SET completed_at=CURRENT_TIMESTAMP,events_seen=? WHERE id=?").bind(events.length,runId).run();
    return events.length;
  }catch(e){
    await env.DB.prepare("UPDATE ingestion_runs SET completed_at=CURRENT_TIMESTAMP,error=? WHERE id=?").bind(String(e.message||e).slice(0,500),runId).run();
    throw e;
  }
}
export default {
 async fetch(request,env,ctx){
  const u=new URL(request.url);
  if(u.pathname==="/api/model-info")return Response.json({version:"baseline-records-v1",method:"Smoothed win/loss records + Elo-style logistic conversion + home advantage",limitations:["No incluye lesiones ni alineaciones","No incluye cuotas ni movimientos de mercado","No predice empate en fútbol","No estima tenis sin modelo por superficie y ranking","Solo calcula cuando hay registros comparables"],disclaimer:"Modelo experimental, no validado como sistema de apuestas."});
  if(u.pathname==="/api/health")return Response.json({ok:true,app:"Predict Pro",database:!!env.DB,sports:Object.keys(SPORTS),timestamp:new Date().toISOString()});
  if(u.pathname==="/api/status"){
    if(!env.DB)return Response.json({database:false,ingestion:[]},{status:503});
    const rows=await env.DB.prepare("SELECT sport,MAX(started_at) AS last_started,MAX(completed_at) AS last_completed,SUM(events_seen) AS events_seen,SUM(CASE WHEN error IS NOT NULL THEN 1 ELSE 0 END) AS errors FROM ingestion_runs GROUP BY sport ORDER BY sport").all();
    return Response.json({database:true,ingestion:rows.results||[],schedule:"*/30 * * * *"});
  }
  if(u.pathname==="/api/performance"){
    if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});
    const rows=await env.DB.prepare("SELECT sport,model_version,COUNT(*) AS evaluated,ROUND(AVG(brier_score),4) AS brier_score,ROUND(AVG(ABS(predicted_home_probability-actual_home_win)),4) AS mean_absolute_error FROM model_evaluations GROUP BY sport,model_version ORDER BY sport").all();
    const total=await env.DB.prepare("SELECT COUNT(*) AS events FROM events").first();
    return Response.json({historicalEvents:total?.events||0,metrics:rows.results||[],note:"Las métricas solo se calculan con partidos finalizados y resultados confirmados. Brier score: menor es mejor."});
  }
  if(u.pathname==="/api/history"){
    if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});
    const days=Math.max(1,Math.min(90,Number(u.searchParams.get("days")||30)));
    const rows=await env.DB.prepare("SELECT e.sport,e.event_id,e.competition,e.start_at,e.home_name,e.away_name,e.home_score,e.away_score,e.status,p.model_version,p.home_probability,p.away_probability,p.sample_size,m.brier_score,m.actual_home_win FROM events e LEFT JOIN predictions p ON p.sport=e.sport AND p.event_id=e.event_id LEFT JOIN model_evaluations m ON m.sport=e.sport AND m.event_id=e.event_id AND m.model_version=p.model_version WHERE e.start_at>=datetime('now',?) AND e.start_at<=CURRENT_TIMESTAMP ORDER BY e.start_at DESC LIMIT 500").bind("-"+days+" days").all();
    return Response.json({days,events:rows.results||[]});
  }
  if(u.pathname==="/api/events"){
    const sport=u.searchParams.get("sport")||"futbol";
    if(!SPORTS[sport])return Response.json({error:"Deporte no válido"},{status:400});
    try{
      const board=await fetchSportEvents(sport),raw=board.events;
      if(env.DB)for(const e of raw)await persistEvent(env,sport,e);
      const events=raw.map(e=>{const c=e.competitions?.[0]||{},a=c.competitors||[],h=a.find(x=>x.homeAway==="home")||a[0]||{},v=a.find(x=>x.homeAway==="away")||a[1]||{},st=c.status?.type||e.status?.type||{},future=Date.parse(e.date||"")>Date.now()&&st.state!=="in"&&!st.completed;return{id:e.id,competition:e.name||board.leagueName||NAMES[sport],date:e.date,home:h.team?.displayName||h.team?.name||h.athlete?.displayName||h.displayName||"Por determinar",away:v.team?.displayName||v.team?.name||v.athlete?.displayName||v.displayName||"Por determinar",homeScore:h.score??h.linescores?.map(x=>x.displayValue||x.value).join(" ")??null,awayScore:v.score??v.linescores?.map(x=>x.displayValue||x.value).join(" ")??null,live:st.state==="in",completed:st.completed===true,prediction:future?prediction(h,v,sport):{available:false,reason:"Los pronósticos solo se publican antes del inicio del evento."}}});
      return Response.json({sport,events,source:"ESPN",updatedAt:new Date().toISOString()},{headers:{"Cache-Control":"public, max-age=60"}});
    }catch(e){return Response.json({error:"No se pudieron cargar los eventos",detail:e.message},{status:502})}
  }
  if(u.pathname==="/")return new Response(PAGE,{headers:{"Content-Type":"text/html;charset=UTF-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()"}});
  return new Response("No encontrado",{status:404});
 },
 async scheduled(event,env,ctx){
  if(!env.DB)throw Error("D1 binding DB missing");
  ctx.waitUntil(Promise.allSettled(Object.keys(SPORTS).map(s=>ingestSport(env,s))));
 }
};