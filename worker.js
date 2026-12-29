const SPORTS={futbol:"soccer/eng.1",baloncesto:"basketball/nba",tenis:"tennis",nfl:"football/nfl",hockey:"hockey/nhl",beisbol:"baseball/mlb"};
const NAMES={futbol:"Fútbol",baloncesto:"Baloncesto",tenis:"Tenis",nfl:"NFL",hockey:"Hockey",beisbol:"Béisbol"};
const PAGE=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#08111f"><meta name="description" content="Calendario deportivo, resultados y análisis estadístico transparente."><title>Predict Pro · Sports Intelligence</title><style>
:root{color-scheme:dark;--bg:#08111f;--panel:#14243a;--line:#26384d;--muted:#91a2b8;--green:#42e3a2}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 75% -10%,#16334b,transparent 42%),var(--bg);color:#f2f6fb;font:15px/1.5 system-ui,sans-serif}.shell{max-width:1120px;margin:auto;padding:0 20px}header{height:72px;border-bottom:1px solid #ffffff14;display:flex;align-items:center;justify-content:space-between}.brand{font-size:20px;font-weight:900}.brand span,.green{color:var(--green)}button{border:1px solid var(--line);background:#14243a;color:white;padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:700}.hero{padding:48px 0 24px}.views{display:flex;gap:8px;margin:6px 0 14px}.views button.active{border-color:var(--green);color:var(--green)}.eyebrow{color:var(--green);font-size:11px;font-weight:850;letter-spacing:1.6px}.hero h1{font-size:clamp(34px,5vw,54px);line-height:1.05;margin:12px 0}.muted{color:var(--muted)}.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0 28px}.metric,.game{background:linear-gradient(145deg,#14243a,#101c2c);border:1px solid var(--line);border-radius:14px;padding:16px}.metric small{color:var(--muted)}.metric b{display:block;font-size:20px}.sports{display:flex;gap:8px;overflow:auto;padding:10px 0 14px}.sport.active{border-color:var(--green);color:var(--green)}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:10px 0}.search{background:#0e1b2b;border:1px solid var(--line);border-radius:10px;padding:10px;color:white;width:260px}.games{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.gamehead,.gamefoot{display:flex;justify-content:space-between;color:var(--muted);font-size:11px}.teams{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin:20px 0}.team{text-align:center;font-weight:750}.initial{width:38px;height:38px;margin:0 auto 7px;display:grid;place-items:center;border-radius:12px;background:#20344b}.score{font-size:17px}.prediction{margin-top:12px;padding:12px;border-radius:10px;background:#0b1725;border:1px solid #26384d;font-size:12px}.probbar{height:7px;background:#d66b6b;border-radius:8px;overflow:hidden;margin:9px 0}.probbar span{display:block;height:100%;background:var(--green)}.probnums{display:flex;justify-content:space-between;font-weight:800;margin-bottom:5px}.prediction small{color:var(--muted)}.gamefoot{border-top:1px solid #ffffff14;padding-top:12px}.status{color:var(--green)}.empty,.loading{grid-column:1/-1;padding:30px;text-align:center;border:1px dashed #34465c;border-radius:14px;color:var(--muted)}.disclaimer,footer{font-size:12px;color:var(--muted)}footer{border-top:1px solid #ffffff14;padding:24px 0;margin-top:28px}@media(max-width:700px){.hero{padding-top:32px}.metrics{gap:7px}.metric{padding:10px}.games{grid-template-columns:1fr}.toolbar{align-items:flex-start;flex-direction:column}.search{width:100%}}
</style><body><header class="shell"><div class="brand">◈ PREDICT <span>PRO</span></div><button id="refresh">↻ Actualizar</button></header><main class="shell"><section class="hero"><div class="eyebrow">SPORTS INTELLIGENCE PLATFORM</div><h1>Decisiones deportivas<br><span class="green">con más contexto.</span></h1><p class="muted">Partidos, datos y análisis en un solo lugar. Información deportiva verificable, con transparencia en cada resultado.</p></section><section class="metrics"><div class="metric"><small>Eventos disponibles</small><b id="count">—</b></div><div class="metric"><small>Pronósticos calculables</small><b id="modelCount">—</b></div><div class="metric"><small>Eventos históricos</small><b id="historyCount">—</b></div></section><h2>Explora los deportes <small class="muted" id="updated"></small></h2><nav class="sports" id="sports"><button class="sport active" data-sport="futbol">⚽ Fútbol</button><button class="sport" data-sport="baloncesto">🏀 Baloncesto</button><button class="sport" data-sport="tenis">🎾 Tenis</button><button class="sport" data-sport="nfl">🏈 NFL</button><button class="sport" data-sport="hockey">🏒 Hockey</button><button class="sport" data-sport="beisbol">⚾ Béisbol</button></nav><nav class="views" id="views"><button class="active" data-view="today">Partidos</button><button data-view="history">Histórico</button><button data-view="stats">Estadísticas</button></nav><div class="toolbar"><b id="sportTitle">Fútbol · calendario y resultados</b><input id="search" class="search" type="search" aria-label="Buscar equipo o competición" placeholder="Buscar equipo o competición…"><input id="historyDate" class="search" type="date" aria-label="Filtrar histórico por fecha" style="max-width:180px" hidden></div><section id="games" class="games"><div class="loading">Consultando fuentes deportivas…</div></section><section class="metric" style="margin:22px 0"><div class="eyebrow">DATOS Y METODOLOGÍA</div><h3>Información antes que promesas.</h3><p class="muted">Calendarios y resultados proceden de ESPN. Las estimaciones solo se muestran antes del inicio y cuando existen registros comparables. Los modelos están en fase experimental y no garantizan resultados.</p><p class="muted" id="sourceStatus">Comprobando estado de las fuentes…</p></section><section class="metric" style="margin:22px 0"><div class="eyebrow">TRANSPARENCIA DEL MODELO</div><h3 id="modelStatus">Reuniendo datos históricos</h3><p class="muted" id="modelSummary">Las métricas aparecerán cuando existan pronósticos registrados antes de los partidos y resultados confirmados. No se mostrarán estadísticas sin muestra.</p><div id="modelMetrics" class="muted"></div></section><p class="disclaimer">Información deportiva con fines informativos. No garantiza resultados ni beneficios. Solo para mayores de 18 años. Practica el juego responsable.</p></main><footer class="shell">© 2026 Predict Pro · Fuente de eventos: ESPN Scoreboard API · Datos sujetos a disponibilidad.</footer><script>
const names={futbol:"Fútbol",baloncesto:"Baloncesto",tenis:"Tenis",nfl:"NFL",hockey:"Hockey",beisbol:"Béisbol"};let current="futbol",events=[],viewMode="today";const $=s=>document.querySelector(s);const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));function initials(s){return(s||"?").split(/\\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}function render(){const q=$("#search").value.toLowerCase(),list=events.filter(x=>(x.home+" "+x.away+" "+x.competition).toLowerCase().includes(q));$("#count").textContent=events.length;$("#modelCount").textContent=list.filter(x=>x.prediction?.available).length+" / "+list.length;$("#games").innerHTML=list.length?list.map(x=>'<article class="game"><div class="gamehead"><span>'+esc(x.competition)+'</span><span class="'+(x.live?"status":"")+'">'+(x.completed?"FINAL":x.live?"EN DIRECTO":"PRÓXIMO")+'</span></div><div class="teams"><div class="team"><div class="initial">'+esc(initials(x.home))+'</div>'+esc(x.home)+'</div><div class="score">'+(x.completed||x.live?esc(x.homeScore??"–")+" : "+esc(x.awayScore??"–"):"VS")+'</div><div class="team"><div class="initial">'+esc(initials(x.away))+'</div>'+esc(x.away)+'</div></div><div class="gamefoot"><span>'+new Date(x.date).toLocaleString("es-ES",{weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})+'</span><span>'+(x.prediction?.available?"MODELO EXPERIMENTAL":"SIN DATOS SUFICIENTES")+'</span></div>'+(x.prediction?.available?'<div class="prediction"><b>Probabilidad estimada · modelo base</b><div class="probbar"><span style="width:'+x.prediction.home+'%"></span></div><div class="probnums"><span>'+x.prediction.home+'% '+esc(x.home)+'</span><span>'+x.prediction.away+'% '+esc(x.away)+'</span></div><small>Muestra mínima: '+x.prediction.sampleSize+' partidos · Confianza: '+esc(x.prediction.confidence||"experimental")+' · Registros: '+esc(x.prediction.homeRecord)+' / '+esc(x.prediction.awayRecord)+'</small>'+(x.prediction.draw>0?'<div class="probnums"><span>Empate '+x.prediction.draw+'%</span><span>Esperado: '+(x.prediction.expectedHomeScore??"—")+' - '+(x.prediction.expectedAwayScore??"—")+'</span></div>':'')+'<p class="muted">'+esc(x.prediction.disclaimer)+'</p></div>':'<div class="prediction muted">'+esc(x.prediction?.reason||"Modelo no disponible.")+'</div>')+'</article>').join(""):'<div class="empty">No hay eventos disponibles para este filtro ahora mismo.</div>'}async function load(s=current){
 current=s;$("#historyDate").hidden=viewMode!=="history";document.querySelectorAll(".sport").forEach(b=>b.classList.toggle("active",b.dataset.sport===s));document.querySelectorAll("#views button").forEach(b=>b.classList.toggle("active",b.dataset.view===viewMode));$("#games").innerHTML='<div class="loading">Cargando datos…</div>';
 try{
  let r,j;
  if(viewMode==="today"){r=await fetch("/api/events?sport="+s);j=await r.json();if(!r.ok)throw Error(j.error);events=j.events||[];$("#sportTitle").textContent=names[s]+" · partidos y predicciones";render();}
  else if(viewMode==="history"){const selectedDate=$("#historyDate").value;r=await fetch("/api/history?"+(selectedDate?"date="+encodeURIComponent(selectedDate):"days=3650")+"&sport="+s);j=await r.json();if(!r.ok)throw Error(j.error);const list=j.events||[];$("#sportTitle").textContent=names[s]+" · histórico de resultados";$("#games").innerHTML=list.length?list.map(x=>'<article class="game"><div class="gamehead"><span>'+esc(x.competition||names[s])+'</span><span>FINAL</span></div><div class="teams"><div class="team">'+esc(x.home_name)+'</div><div class="score">'+esc(x.home_score)+' : '+esc(x.away_score)+'</div><div class="team">'+esc(x.away_name)+'</div></div><div class="gamefoot"><span>'+new Date(x.start_at).toLocaleDateString("es-ES")+'</span><span>'+(x.model_version?"Pronóstico registrado":"Sin pronóstico previo")+'</span></div></article>').join(""):'<div class="empty">Todavía no hay resultados históricos importados para este deporte. La importación se realiza progresivamente.</div>';}
  else{r=await fetch("/api/team-stats?sport="+s);j=await r.json();if(!r.ok)throw Error(j.error);$("#sportTitle").textContent=names[s]+" · estadísticas históricas por equipo";const list=j.teams||[];$("#games").innerHTML=list.length?'<article class="game"><div class="eyebrow">RANKING DE RENDIMIENTO</div><h3>'+esc(names[s])+'</h3><div style="overflow:auto"><table style="width:100%;border-collapse:collapse;text-align:left"><thead><tr><th>Equipo / jugador</th><th>PJ</th><th>V</th><th>D</th><th>E</th><th>PF</th><th>PC</th></tr></thead><tbody>'+list.slice(0,30).map(x=>'<tr><td>'+esc(x.team)+'</td><td>'+x.matches+'</td><td>'+x.wins+'</td><td>'+x.losses+'</td><td>'+x.draws+'</td><td>'+x.avg_for+'</td><td>'+x.avg_against+'</td></tr>').join('')+'</tbody></table></div><p class="muted">PF/PC: media de puntos o goles a favor y en contra por partido. Los datos se irán ampliando con la importación histórica.</p></article>':'<div class="empty">Aún no hay una muestra histórica suficiente. La importación está en curso.</div>';}
 $("#updated").textContent="Consultado "+new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});
 }catch(e){events=[];$("#games").innerHTML='<div class="empty">No se pudieron cargar los datos. Inténtalo más tarde.</div>';}
}$("#sports").onclick=e=>{const b=e.target.closest("[data-sport]");if(b)load(b.dataset.sport)};$("#views").onclick=e=>{const b=e.target.closest("[data-view]");if(b){viewMode=b.dataset.view;load(current)}};$("#refresh").onclick=()=>{load();loadStats()};$("#historyDate").onchange=()=>{if(viewMode==="history")load(current)};$("#search").oninput=()=>{if(viewMode==="today"){render();return;}const q=$("#search").value.toLowerCase();document.querySelectorAll("#games .game").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(q);});};async function loadStats(){try{const [r,sr]=await Promise.all([fetch("/api/performance"),fetch("/api/status")]),j=await r.json(),st=await sr.json();$("#historyCount").textContent=j.historicalEvents??"—";const rows=j.metrics||[],evaluated=rows.reduce((n,x)=>n+Number(x.evaluated||0),0);$("#historyCount").title=evaluated+" partidos evaluados";if(evaluated){$("#modelStatus").textContent=evaluated+" partidos evaluados";$("#modelSummary").textContent="Métricas calculadas sobre pronósticos guardados antes del inicio. Brier Score: menor es mejor." ;$("#modelMetrics").textContent=rows.map(x=>names[x.sport]+": "+x.evaluated+" evaluaciones · Brier "+x.brier_score+" · acierto "+(x.accuracy*100)+"%").join(" | ")}else{$("#modelStatus").textContent="Aún sin muestra evaluable";$("#modelSummary").textContent="No se publican porcentajes de acierto hasta disponer de suficientes pronósticos previos y resultados verificados."}const runs=st.ingestion||[];const bf=st.backfill||[];const progress=bf.map(x=>names[x.sport]+": "+Number(x.historical_finals||0)+" finales · siguiente mes "+String(x.next_month||"pendiente")).join(" | ");$("#sourceStatus").textContent=(runs.length?"Última ingesta registrada: "+runs.map(x=>names[x.sport]+(x.last_completed?" · "+new Date(x.last_completed+"Z").toLocaleString("es-ES"):" · pendiente")).join(" | "):"La primera ejecución automática aún no ha dejado registros.")+(runs.some(x=>x.latest_error)?" · Incidencias: "+runs.filter(x=>x.latest_error).map(x=>names[x.sport]+": "+x.latest_error).join(" | "):"")+" · Backfill: "+(progress||"pendiente")+" · Frecuencia programada: cada 30 minutos."}catch(e){$("#historyCount").textContent="—";$("#modelStatus").textContent="Métricas temporalmente no disponibles";$("#sourceStatus").textContent="Estado de ingesta no disponible"}}load();loadStats();
</script></body></html>`;
async function fetchSportEvents(sport,month=null){
  if(sport==="futbol"){
    const leagues=["soccer/eng.1","soccer/esp.1","soccer/ger.1","soccer/ita.1","soccer/fra.1","soccer/uefa.champions"];
    const results=await Promise.allSettled(leagues.map(async path=>{
      const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/"+path+"/scoreboard"+(month?"?dates="+month+"&limit=500":"?limit=500"),{headers:{Accept:"application/json","User-Agent":"PredictPro/1.0"},cf:{cacheTtl:month?86400:90,cacheEverything:true},signal:AbortSignal.timeout(15000)});
      if(!r.ok)throw Error(path+" ESPN "+r.status);
      const data=await r.json(),leagueName=data.leagues?.[0]?.name||path.split("/")[1];
      return (data.events||[]).map(e=>({...e,leagueName,leaguePath:path}));
    }));
    const events=results.flatMap(x=>x.status==="fulfilled"?x.value:[]);
    const failed=results.filter(x=>x.status==="rejected").length;
    // En el backfill mensual no avanzar si falta una competición: se reintenta
    // el mismo mes en el siguiente ciclo y no se pierde cobertura silenciosamente.
    if(!events.length||month&&failed)throw Error("Fútbol: "+failed+" competiciones no disponibles; se reintentará el mismo mes.");
    return {events,leagueName:"Fútbol · Premier League, LaLiga, Bundesliga, Serie A, Ligue 1 y Champions League",failedLeagues:failed};
  }
  if(sport==="tenis"){
    const tours=["atp","wta"];
    const results=await Promise.allSettled(tours.map(async tour=>{
      const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/tennis/"+tour+"/scoreboard"+(month?"?dates="+month+"&limit=500":"?limit=500"),{headers:{Accept:"application/json","User-Agent":"PredictPro/1.0"},cf:{cacheTtl:month?86400:90,cacheEverything:true},signal:AbortSignal.timeout(15000)});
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
  const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/"+SPORTS[sport]+"/scoreboard"+(month?"?dates="+month+"&limit=500":"?limit=500"),{headers:{Accept:"application/json","User-Agent":"PredictPro/1.0"},cf:{cacheTtl:month?86400:90,cacheEverything:true},signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error("ESPN "+r.status);
  const data=await r.json();
  return {events:data.events||[],leagueName:data.leagues?.[0]?.name||NAMES[sport]};
}

async function smartPrediction(env,sport,event,home,away){
  const hn=home.team?.displayName||home.team?.name||home.athlete?.displayName||home.displayName||"",an=away.team?.displayName||away.team?.name||away.athlete?.displayName||away.displayName||"";
  if(!hn||!an||!env.DB)return {available:false,reason:"No se han podido identificar ambos participantes para el análisis."};
  const [hr,ar]=await Promise.all([env.DB.prepare("SELECT home_name,away_name,home_score,away_score FROM events WHERE sport=? AND status='final' AND (home_name=? OR away_name=?) ORDER BY start_at DESC LIMIT 20").bind(sport,hn,hn).all(),env.DB.prepare("SELECT home_name,away_name,home_score,away_score FROM events WHERE sport=? AND status='final' AND (home_name=? OR away_name=?) ORDER BY start_at DESC LIMIT 20").bind(sport,an,an).all()]);
  const summarize=(rows,name)=>{let w=0,l=0,d=0,gf=0,ga=0,n=0;for(const x of rows.results||[]){if(x.home_score==null||x.away_score==null)continue;const isHome=x.home_name===name,forScore=Number(isHome?x.home_score:x.away_score),against=Number(isHome?x.away_score:x.home_score);if(!Number.isFinite(forScore)||!Number.isFinite(against))continue;gf+=forScore;ga+=against;n++;if(forScore>against)w++;else if(forScore<against)l++;else d++;}return{n,w,l,d,gf:n?gf/n:0,ga:n?ga/n:0,rate:n?(w+.5*d+3)/(n+6):.5};};
  const h=summarize(hr,hn),a=summarize(ar,an);if(h.n<3||a.n<3)return {available:false,method:"predictive-context-v2",reason:"Historial insuficiente: se necesitan al menos 3 resultados por participante para publicar una probabilidad fiable."};
  const clamp=x=>Math.max(0,Math.min(1,x));let ph,pa,pd=0,eh=null,ea=null;
  if(sport==="futbol"){
    eh=Math.max(.15,Math.min(4,(h.gf+a.ga)/2));ea=Math.max(.15,Math.min(4,(a.gf+h.ga)/2));const pois=(lam,k)=>Math.exp(-lam)*Math.pow(lam,k)/fact(k);let hw=0,dr=0,aw=0;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const p=pois(eh,i)*pois(ea,j);if(i>j)hw+=p;else if(i===j)dr+=p;else aw+=p;}const z=hw+dr+aw;ph=hw/z;pd=dr/z;pa=aw/z;
  }else{const form=(h.rate-a.rate)*1.25,scoring=((h.gf-h.ga)-(a.gf-a.ga))*.045;const diff=Math.max(-2.2,Math.min(2.2,form+scoring+(sport==="tenis"?0:.18)));ph=clamp(1/(1+Math.exp(-diff)));pa=1-ph;}
  const confidence=h.n>=12&&a.n>=12?"media-alta":h.n>=6&&a.n>=6?"media":"baja";
  return{available:true,method:"predictive-context-v2",home:Math.round(ph*1000)/10,away:Math.round(pa*1000)/10,draw:Math.round(pd*1000)/10,expectedHomeScore:eh==null?null:Math.round(eh*100)/100,expectedAwayScore:ea==null?null:Math.round(ea*100)/100,sampleSize:Math.min(h.n,a.n),confidence,homeRecord:h.w+"V-"+h.d+"E-"+h.l+"D",awayRecord:a.w+"V-"+a.d+"E-"+a.l+"D",rationale:"Forma reciente (hasta 20 partidos), balance ofensivo/defensivo y suavizado estadístico. No se incorporan alineaciones, lesiones ni contexto externo en tiempo real.",disclaimer:"Estimación experimental propia de Predict Pro, no una respuesta directa de ChatGPT ni una garantía de resultado."};
}
function fact(n){let x=1;for(let i=2;i<=n;i++)x*=i;return x;}
async function storeEventSummary(env,sport,eventId){try{let path=SPORTS[sport],sourceEventId=String(eventId);if(sport==="tenis"){const tour=sourceEventId.startsWith("wta-")?"wta":"atp";path="tennis/"+tour;sourceEventId=sourceEventId.replace(/^(atp|wta)-/,"");}if(sport==="futbol"){const row=await env.DB.prepare("SELECT competition FROM events WHERE sport=? AND event_id=?").bind(sport,String(eventId)).first();const name=String(row?.competition||"").toLowerCase();path=name.includes("premier")?"soccer/eng.1":name.includes("laliga")||name.includes("la liga")?"soccer/esp.1":name.includes("bundesliga")?"soccer/ger.1":name.includes("serie a")?"soccer/ita.1":name.includes("ligue 1")?"soccer/fra.1":name.includes("champions")?"soccer/uefa.champions":null;}if(!path)return;const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/"+path+"/summary?event="+encodeURIComponent(sourceEventId),{headers:{Accept:"application/json"},cf:{cacheTtl:3600,cacheEverything:true},signal:AbortSignal.timeout(12000)});if(!r.ok)return;const data=await r.json();const payload={boxscore:data.boxscore||null,leaders:data.leaders||null,playsCount:Array.isArray(data.plays)?data.plays.length:0,scoringPlays:data.scoringPlays||null,gameInfo:data.gameInfo||null,standings:data.standings||null,keyEvents:data.keyEvents||null};await env.DB.prepare("INSERT INTO event_stats(sport,event_id,stats_json,fetched_at) VALUES(?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(sport,event_id) DO UPDATE SET stats_json=excluded.stats_json,fetched_at=CURRENT_TIMESTAMP").bind(sport,String(eventId),JSON.stringify(payload)).run();if(sport==="tenis"){const comp=data.header?.competitions?.[0]||data.competitions?.[0]||{},players=comp.competitors||[];if(players.length>=2){const h=players.find(p=>p.homeAway==="home")||players[0],a=players.find(p=>p.homeAway==="away")||players[1];let hs=Number(h.score),as=Number(a.score);if(!Number.isFinite(hs)||!Number.isFinite(as)){const hl=h.linescores||[],al=a.linescores||[];hs=0;as=0;for(let i=0;i<Math.min(hl.length,al.length);i++){const x=Number(hl[i].value??hl[i].displayValue),y=Number(al[i].value??al[i].displayValue);if(Number.isFinite(x)&&Number.isFinite(y)){if(x>y)hs++;else if(y>x)as++;}}}if((h.winner===true||a.winner===true)&&hs===0&&as===0){hs=h.winner?1:0;as=a.winner?1:0;}if(Number.isFinite(hs)&&Number.isFinite(as)&&(hs!==0||as!==0))await env.DB.prepare("UPDATE events SET home_score=?,away_score=?,updated_at=CURRENT_TIMESTAMP WHERE sport='tenis' AND event_id=?").bind(hs,as,String(eventId)).run();}}}catch(e){console.warn("Predict Pro summary fetch failed",sport,String(e?.message||e));}}

async function persistEvent(env,sport,e){
  if(!env.DB)return;
  const c=e.competitions?.[0]||{},a=c.competitors||[],h=a.find(x=>x.homeAway==="home")||a[0]||{},v=a.find(x=>x.homeAway==="away")||a[1]||{},st=c.status?.type||e.status?.type||{};
  const home=h.team?.displayName||h.team?.name||"Por determinar",away=v.team?.displayName||v.team?.name||"Por determinar";
  const status=st.completed?"final":st.state==="in"?"live":"scheduled";
  let homeScore=h.score==null?null:Number(h.score),awayScore=v.score==null?null:Number(v.score);
  // ESPN Tennis puede publicar ganador y parciales por set en vez de score numérico.
  // Normalizamos a sets ganados para que el histórico y el rendimiento no queden vacíos.
  if(sport==="tenis" && status==="final" && (homeScore==null||awayScore==null)){
    const hs=h.linescores||[],as=v.linescores||[];
    let homeSets=0,awaySets=0;
    for(let i=0;i<Math.min(hs.length,as.length);i++){
      const x=Number(hs[i].value??hs[i].displayValue),y=Number(as[i].value??as[i].displayValue);
      if(Number.isFinite(x)&&Number.isFinite(y)){if(x>y)homeSets++;else if(y>x)awaySets++;}
    }
    if(h.winner===true||v.winner===true){homeScore=h.winner===true?1:0;awayScore=v.winner===true?1:0;}
    else if(hs.length&&as.length&&(homeSets||awaySets)){homeScore=homeSets;awayScore=awaySets;}
  }
  await env.DB.prepare("INSERT INTO events(sport,event_id,competition,start_at,home_name,away_name,home_score,away_score,status,source,updated_at) VALUES(?,?,?,?,?,?,?,?,?,'ESPN',CURRENT_TIMESTAMP) ON CONFLICT(sport,event_id) DO UPDATE SET competition=excluded.competition,start_at=excluded.start_at,home_name=excluded.home_name,away_name=excluded.away_name,home_score=excluded.home_score,away_score=excluded.away_score,status=excluded.status,updated_at=CURRENT_TIMESTAMP")
    .bind(sport,String(e.id),e.leagueName||e.name||null,e.date,home,away,homeScore,awayScore,status).run();
  // Guardar una única predicción previa al inicio. Nunca recalcular con datos posteriores al partido.
  const startsAt=Date.parse(e.date||"");
  const isFuture=status==="scheduled" && Number.isFinite(startsAt) && startsAt>Date.now();
  if(isFuture){
    const p=await smartPrediction(env,sport,e,h,v);
    if(p.available){
      await env.DB.prepare("INSERT OR IGNORE INTO predictions(sport,event_id,model_version,home_probability,away_probability,sample_size,home_record,away_record,draw_probability,expected_home_score,expected_away_score,confidence,rationale,features_json) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(sport,String(e.id),p.method,p.home/100,p.away/100,p.sampleSize,p.homeRecord,p.awayRecord,(p.draw||0)/100,p.expectedHomeScore,p.expectedAwayScore,p.confidence||"baja",p.rationale||p.disclaimer||"",JSON.stringify(p)).run();
    }
  }
  // Solo evaluar predicciones que ya existían antes del resultado final.
  if(st.completed && h.score!=null && v.score!=null){
    const hs=Number(h.score),as=Number(v.score);
    if(Number.isFinite(hs)&&Number.isFinite(as)){
      const actualHome=hs>as?1:0,actualDraw=hs===as?1:0,actualAway=hs<as?1:0;
      const outcome=actualHome?"home":actualDraw?"draw":"away";
      await env.DB.prepare("INSERT OR IGNORE INTO model_evaluations(sport,event_id,model_version,predicted_home_probability,actual_home_win,brier_score,predicted_draw_probability,predicted_away_probability,actual_outcome) SELECT sport,event_id,model_version,home_probability,?,CASE WHEN sport='futbol' THEN ((home_probability-?)*(home_probability-?)+(COALESCE(draw_probability,0)-?)*(COALESCE(draw_probability,0)-?)+(away_probability-?)*(away_probability-?)) ELSE (home_probability-?)*(home_probability-?) END,draw_probability,away_probability,? FROM predictions WHERE sport=? AND event_id=?")
        .bind(actualHome,actualHome,actualHome,actualDraw,actualDraw,actualAway,actualAway,actualHome,actualHome,outcome,sport,String(e.id)).run();
    }
  }
}
async function ingestSport(env,sport){
  await env.DB.prepare("UPDATE ingestion_runs SET completed_at=CURRENT_TIMESTAMP,error=COALESCE(error,'Ejecución interrumpida: se superó el tiempo máximo de espera.') WHERE sport=? AND completed_at IS NULL AND datetime(started_at)<datetime('now','-10 minutes')").bind(sport).run();
  const run=await env.DB.prepare("INSERT INTO ingestion_runs(sport) VALUES(?)").bind(sport).run();
  const runId=run.meta?.last_row_id; let count=0,monthsProcessed=0;
  try{
    const current=new Date(),currentMonth=current.getUTCFullYear()+String(current.getUTCMonth()+1).padStart(2,"0");
    await env.DB.prepare("INSERT OR IGNORE INTO backfill_state(sport,next_month) VALUES(?,'202401')").bind(sport).run();
    const state=await env.DB.prepare("SELECT next_month FROM backfill_state WHERE sport=?").bind(sport).first();
    let month=state?.next_month||"202401";
    for(let i=0;i<2 && month<=currentMonth;i++){
      const board=await fetchSportEvents(sport,month);
      for(const e of board.events){await persistEvent(env,sport,e);count++;}
      const nextDate=new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(4,6)),1));
      month=nextDate.getUTCFullYear()+String(nextDate.getUTCMonth()+1).padStart(2,"0");
      await env.DB.prepare("UPDATE backfill_state SET next_month=?,updated_at=CURRENT_TIMESTAMP WHERE sport=?").bind(month,sport).run();
      monthsProcessed++;
    }
    const live=await fetchSportEvents(sport);
    for(const e of live.events){await persistEvent(env,sport,e);count++;}
    // Reconciliación diaria: vuelve a consultar los últimos 3 días para recuperar
    // partidos que ESPN publicó tarde o que no llegaron en la ejecución anterior.
    for(let offset=1;offset<=3;offset++){
      const day=new Date(Date.UTC(current.getUTCFullYear(),current.getUTCMonth(),current.getUTCDate()-offset));
      const dateKey=day.getUTCFullYear()+String(day.getUTCMonth()+1).padStart(2,"0")+String(day.getUTCDate()).padStart(2,"0");
      const daily=await fetchSportEvents(sport,dateKey);
      for(const e of daily.events){await persistEvent(env,sport,e);count++;}
    }
    const pending=await env.DB.prepare("SELECT event_id FROM events WHERE sport=? AND status='final' AND ((sport='tenis' AND (home_score IS NULL OR away_score IS NULL)) OR event_id NOT IN (SELECT event_id FROM event_stats WHERE sport=?)) ORDER BY start_at DESC LIMIT 2").bind(sport,sport).all();
    for(const row of pending.results||[])await storeEventSummary(env,sport,row.event_id);
    await env.DB.prepare("UPDATE ingestion_runs SET completed_at=CURRENT_TIMESTAMP,events_seen=?,predictions_saved=(SELECT COUNT(*) FROM predictions WHERE created_at >= (SELECT started_at FROM ingestion_runs WHERE id=?) AND sport=?) WHERE id=?").bind(count,runId,sport,runId).run();
    return {events:count,months:monthsProcessed,nextMonth:month};
  }catch(e){
    await env.DB.prepare("UPDATE ingestion_runs SET completed_at=CURRENT_TIMESTAMP,error=? WHERE id=?").bind(String(e.message||e).slice(0,500),runId).run();
    throw e;
  }
}
export default {
 async fetch(request,env,ctx){
  const u=new URL(request.url);
  if(u.pathname==="/api/model-info")return Response.json({version:"predictive-context-v2",method:"Forma reciente (hasta 20 partidos), balance ofensivo/defensivo, suavizado estadístico y Poisson 1X2 para fútbol",limitations:["No incluye lesiones ni alineaciones en tiempo real","No incluye cuotas ni movimientos de mercado","No genera pronóstico sin al menos 3 resultados por participante","El tenis requiere un modelo específico de superficie y ranking para ganar precisión"],disclaimer:"Modelo experimental, no validado como sistema de apuestas."});
  if(u.pathname==="/api/health")return Response.json({ok:true,app:"Predict Pro",database:!!env.DB,sports:Object.keys(SPORTS),timestamp:new Date().toISOString()});
  if(u.pathname==="/api/status"){
    if(!env.DB)return Response.json({database:false,ingestion:[]},{status:503});
    const rows=await env.DB.prepare("SELECT sport,MAX(started_at) AS last_started,MAX(completed_at) AS last_completed,SUM(events_seen) AS events_seen,SUM(CASE WHEN error IS NOT NULL THEN 1 ELSE 0 END) AS errors,(SELECT r2.error FROM ingestion_runs r2 WHERE r2.sport=ingestion_runs.sport AND r2.error IS NOT NULL ORDER BY r2.started_at DESC LIMIT 1) AS latest_error FROM ingestion_runs GROUP BY sport ORDER BY sport").all();
    const backfill=await env.DB.prepare("SELECT b.sport,b.next_month,b.updated_at,(SELECT COUNT(*) FROM events e WHERE e.sport=b.sport AND e.status='final' AND e.home_score IS NOT NULL AND e.away_score IS NOT NULL) AS historical_finals,(SELECT COUNT(*) FROM events e WHERE e.sport=b.sport) AS total_events FROM backfill_state b ORDER BY b.sport").all();return Response.json({database:true,ingestion:rows.results||[],backfill:backfill.results||[],schedule:"*/30 * * * *",backfillMonthsPerRun:2});
  }
  if(u.pathname==="/api/performance"){
    if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});
    const rows=await env.DB.prepare("SELECT sport,model_version,COUNT(*) AS evaluated,ROUND(AVG(brier_score),4) AS brier_score,ROUND(AVG(CASE WHEN actual_outcome=(CASE WHEN predicted_home_probability>=COALESCE(predicted_draw_probability,0) AND predicted_home_probability>=COALESCE(predicted_away_probability,1-predicted_home_probability) THEN 'home' WHEN COALESCE(predicted_draw_probability,0)>=COALESCE(predicted_away_probability,1-predicted_home_probability) THEN 'draw' ELSE 'away' END) THEN 1.0 ELSE 0.0 END),4) AS accuracy FROM model_evaluations GROUP BY sport,model_version ORDER BY sport").all();
    const total=await env.DB.prepare("SELECT COUNT(*) AS events FROM events WHERE status='final' AND home_score IS NOT NULL AND away_score IS NOT NULL").first();
    return Response.json({historicalEvents:total?.events||0,metrics:rows.results||[],note:"Las métricas solo se calculan con partidos finalizados y resultados confirmados. Brier score: menor es mejor."});
  }
  if(u.pathname==="/api/team-stats"){
   if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});const sport=u.searchParams.get("sport"),team=u.searchParams.get("team");if(sport&&!SPORTS[sport])return Response.json({error:"Deporte no válido"},{status:400});
   const sql="SELECT sport,team,COUNT(*) AS matches,SUM(CASE WHEN points_for>points_against THEN 1 ELSE 0 END) AS wins,SUM(CASE WHEN points_for<points_against THEN 1 ELSE 0 END) AS losses,SUM(CASE WHEN points_for=points_against THEN 1 ELSE 0 END) AS draws,ROUND(AVG(points_for),2) AS avg_for,ROUND(AVG(points_against),2) AS avg_against FROM (SELECT sport,home_name AS team,home_score AS points_for,away_score AS points_against FROM events WHERE status='final' AND home_score IS NOT NULL AND away_score IS NOT NULL UNION ALL SELECT sport,away_name AS team,away_score AS points_for,home_score AS points_against FROM events WHERE status='final' AND home_score IS NOT NULL AND away_score IS NOT NULL) WHERE (? IS NULL OR sport=?) AND (? IS NULL OR team LIKE ?) GROUP BY sport,team ORDER BY matches DESC,team LIMIT 200";const rows=await env.DB.prepare(sql).bind(sport,sport,team,team?"%"+team+"%":null).all();return Response.json({teams:rows.results||[],note:"Rendimiento por participante calculado a partir de resultados históricos importados."});
  }
  if(u.pathname==="/api/stats"){
   if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});
   const sport=u.searchParams.get("sport"),team=u.searchParams.get("team");if(sport&&!SPORTS[sport])return Response.json({error:"Deporte no válido"},{status:400});
   let sql="SELECT sport,COUNT(*) AS matches,SUM(CASE WHEN home_score>away_score THEN 1 ELSE 0 END) AS home_wins,SUM(CASE WHEN home_score<away_score THEN 1 ELSE 0 END) AS away_wins,SUM(CASE WHEN home_score=away_score THEN 1 ELSE 0 END) AS draws,ROUND(AVG(home_score),2) AS avg_home_score,ROUND(AVG(away_score),2) AS avg_away_score FROM events WHERE status='final' AND home_score IS NOT NULL AND away_score IS NOT NULL";const params=[];if(sport){sql+=" AND sport=?";params.push(sport);}if(team){sql+=" AND (home_name LIKE ? OR away_name LIKE ?)";params.push("%"+team+"%","%"+team+"%");}sql+=" GROUP BY sport";const result=await env.DB.prepare(sql).bind(...params).all();const counts=await env.DB.prepare("SELECT sport,COUNT(*) AS enriched FROM event_stats GROUP BY sport").all();return Response.json({scope:team||"all",statistics:result.results||[],enrichedEvents:counts.results||[],note:"Estadísticas calculadas sobre resultados históricos importados. Cobertura depende de ESPN y del avance de la importación."});
  }
  if(u.pathname==="/api/event"){
   const sport=u.searchParams.get("sport"),id=u.searchParams.get("id");if(!SPORTS[sport]||!id)return Response.json({error:"Indica sport e id"},{status:400});const event=await env.DB.prepare("SELECT * FROM events WHERE sport=? AND event_id=?").bind(sport,id).first();const stats=await env.DB.prepare("SELECT stats_json,fetched_at FROM event_stats WHERE sport=? AND event_id=?").bind(sport,id).first();const pred=await env.DB.prepare("SELECT * FROM predictions WHERE sport=? AND event_id=? ORDER BY created_at DESC LIMIT 1").bind(sport,id).first();return Response.json({event,statistics:stats?JSON.parse(stats.stats_json):null,statisticsFetchedAt:stats?.fetched_at||null,prediction:pred});
  }
  if(u.pathname==="/api/history"){
    if(!env.DB)return Response.json({error:"Base de datos no conectada"},{status:503});
    const days=Math.max(1,Math.min(3650,Number(u.searchParams.get("days")||30))),sport=u.searchParams.get("sport"),date=u.searchParams.get("date");
    if(sport&&!SPORTS[sport])return Response.json({error:"Deporte no válido"},{status:400});
    if(date&&!/^\\d{4}-\\d{2}-\\d{2}$/.test(date))return Response.json({error:"Fecha no válida. Usa YYYY-MM-DD."},{status:400});
    const base="SELECT e.sport,e.event_id,e.competition,e.start_at,e.home_name,e.away_name,e.home_score,e.away_score,e.status,p.model_version,p.home_probability,p.away_probability,p.sample_size,m.brier_score,m.actual_home_win FROM events e LEFT JOIN predictions p ON p.sport=e.sport AND p.event_id=e.event_id LEFT JOIN model_evaluations m ON m.sport=e.sport AND m.event_id=e.event_id AND m.model_version=p.model_version WHERE e.status='final' AND e.home_score IS NOT NULL AND e.away_score IS NOT NULL";
    const rows=date
      ? await env.DB.prepare(base+" AND date(e.start_at)=date(?) AND (? IS NULL OR e.sport=?) ORDER BY e.start_at DESC LIMIT 500").bind(date,sport,sport).all()
      : await env.DB.prepare(base+" AND datetime(e.start_at)>=datetime('now',?) AND datetime(e.start_at)<=CURRENT_TIMESTAMP AND (? IS NULL OR e.sport=?) ORDER BY e.start_at DESC LIMIT 500").bind("-"+days+" days",sport,sport).all();
    return Response.json({days,date:date||null,events:rows.results||[],note:"El histórico se alimenta con backfill mensual y reconciliación diaria de los últimos 3 días."});
  }
  if(u.pathname==="/api/events"){
    const sport=u.searchParams.get("sport")||"futbol";
    if(!SPORTS[sport])return Response.json({error:"Deporte no válido"},{status:400});
    try{
      const board=await fetchSportEvents(sport),raw=board.events;
      if(env.DB)for(const e of raw)await persistEvent(env,sport,e);
      const events=await Promise.all(raw.map(async e=>{const c=e.competitions?.[0]||{},a=c.competitors||[],h=a.find(x=>x.homeAway==="home")||a[0]||{},v=a.find(x=>x.homeAway==="away")||a[1]||{},st=c.status?.type||e.status?.type||{},future=Date.parse(e.date||"")>Date.now()&&st.state!=="in"&&!st.completed;return{id:e.id,competition:e.leagueName||e.name||board.leagueName||NAMES[sport],date:e.date,home:h.team?.displayName||h.team?.name||h.athlete?.displayName||h.displayName||"Por determinar",away:v.team?.displayName||v.team?.name||v.athlete?.displayName||v.displayName||"Por determinar",homeScore:h.score??h.linescores?.map(x=>x.displayValue||x.value).join(" ")??null,awayScore:v.score??v.linescores?.map(x=>x.displayValue||x.value).join(" ")??null,live:st.state==="in",completed:st.completed===true,prediction:future?await smartPrediction(env,sport,e,h,v):{available:false,reason:"Los pronósticos solo se publican antes del inicio del evento."}}}));
      return Response.json({sport,events,source:"ESPN",updatedAt:new Date().toISOString()},{headers:{"Cache-Control":"public, max-age=60"}});
    }catch(e){return Response.json({error:"No se pudieron cargar los eventos",detail:e.message},{status:502})}
  }
  if(u.pathname==="/")return new Response(PAGE,{headers:{"Content-Type":"text/html;charset=UTF-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()"}});
  return new Response("No encontrado",{status:404});
 },
 async scheduled(event,env,ctx){
  if(!env.DB)throw Error("D1 binding DB missing");
  const results=[];
  for(const sport of Object.keys(SPORTS)){
    try{const events=await ingestSport(env,sport);results.push({sport,status:"fulfilled",...events});}
    catch(error){console.error("Predict Pro ingestion failed",sport,String(error?.stack||error));results.push({sport,status:"rejected",error:String(error?.message||error)});}
  }
  const failed=results.filter(x=>x.status==="rejected").length;
  const completed=results.filter(x=>x.status==="fulfilled").length;
  console.log("Predict Pro scheduled ingestion finished",JSON.stringify({cron:event?.cron,completed,failed,events:results.filter(x=>x.status==="fulfilled").reduce((n,x)=>n+Number(x.events||0),0),months:results.filter(x=>x.status==="fulfilled").reduce((n,x)=>n+Number(x.months||0),0),results}));
 }
};