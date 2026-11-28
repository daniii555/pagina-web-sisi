'use strict';
// Red ilustrativa trazada sobre la captura facilitada (1052 × 538 px).
// No corresponde a un levantamiento GPS ni a una red peatonal verificada.
(()=>{
 const nodes={
  entrada:[432,416],medicina:[241,111],empresariales:[959,238],sociales:[762,95],civil:[821,511],laboratorio:[945,150],plaza:[550,332],
  bienestar:[326,50],quimicas:[546,134],auditorio_antiguo:[271,169],auditorio_principal:[406,339],sistemas:[773,501],
  acceso:[434,400],bajoOeste:[344,357],cruceOeste:[366,252],oeste:[259,228],aulas:[245,178],aulasNorte:[252,137],bienestarPasillo:[328,91],
  centralOeste:[428,234],centralQuimica:[475,235],quimicaAcceso:[471,181],quimicaPasillo:[522,157],centralCruce:[655,238],centralEste:[832,241],esteEntrada:[850,231],
  socialesSur:[656,171],socialesNorte:[656,78],socialesAcceso:[731,79],
  norteEste:[843,78],laboratorioNorte:[912,94],laboratorioEste:[969,128],esteNorte:[1015,167],esteMedio:[1018,239],
  empAcceso:[983,247],esteSur:[1018,381],abajoEste:[971,405],abajoCruce:[739,409],abajoCentro:[653,417],abajoPlaza:[563,408],
  plazaAcceso:[551,389],auditorioPasillo:[410,377],sistemasAcceso:[749,482],civilAcceso:[813,477]
 };
 const edges=[
 ['entrada','acceso'],['acceso','bajoOeste'],['acceso','abajoPlaza'],['bajoOeste','cruceOeste'],['cruceOeste','oeste'],['oeste','aulas'],['aulas','auditorio_antiguo'],['aulas','aulasNorte'],['aulasNorte','medicina'],['aulasNorte','bienestarPasillo'],['bienestarPasillo','bienestar'],
 ['cruceOeste','centralOeste'],['centralOeste','centralQuimica'],['centralQuimica','quimicaAcceso'],['quimicaAcceso','quimicaPasillo'],['quimicaPasillo','quimicas'],['centralQuimica','centralCruce'],['centralCruce','centralEste'],['centralEste','esteEntrada'],
 ['centralCruce','socialesSur'],['socialesSur','socialesNorte'],['socialesNorte','socialesAcceso'],['socialesAcceso','sociales'],['socialesAcceso','norteEste'],['norteEste','laboratorioNorte'],['laboratorioNorte','laboratorioEste'],['laboratorioEste','laboratorio'],['laboratorioEste','esteNorte'],['esteNorte','esteMedio'],['esteMedio','empAcceso'],['empAcceso','empresariales'],['esteMedio','esteSur'],['esteSur','abajoEste'],['abajoEste','abajoCruce'],['esteEntrada','centralEste'],
 ['abajoCruce','abajoCentro'],['abajoCentro','abajoPlaza'],['abajoCentro','centralCruce'],['abajoPlaza','plazaAcceso'],['plazaAcceso','plaza'],['bajoOeste','auditorioPasillo'],['auditorioPasillo','auditorio_principal'],['auditorioPasillo','acceso'],['abajoCruce','sistemasAcceso'],['sistemasAcceso','sistemas'],['sistemasAcceso','civilAcceso'],['civilAcceso','civil']
 ];
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function nearest(p){let best=null;for(const [a,b] of edges){const A=nodes[a],B=nodes[b],dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/(dx*dx+dy*dy)));const point=[A[0]+t*dx,A[1]+t*dy],d=distance(p,point);if(!best||d<best.distance)best={a,b,point,distance:d};}return best;}
 function route(start,end){const n={...nodes},e=edges.map(x=>x.slice());let from=start;if(Array.isArray(start)){const s=nearest(start);if(!s||s.distance>45)return null;n.gps=s.point;from='gps';e.push(['gps',s.a],['gps',s.b]);}if(!n[from]||!n[end])return null;const d={[from]:0},prev={},todo=new Set(Object.keys(n));while(todo.size){const a=[...todo].reduce((x,y)=>(d[x]??Infinity)<=(d[y]??Infinity)?x:y);if(!Number.isFinite(d[a]))break;todo.delete(a);if(a===end)break;for(const [x,y] of e){const b=x===a?y:y===a?x:null;if(!b||!todo.has(b))continue;const v=d[a]+distance(n[a],n[b]);if(v<(d[b]??Infinity)){d[b]=v;prev[b]=a;}}}if(!Number.isFinite(d[end]))return null;const path=[];for(let k=end;k;k=prev[k]){path.unshift(n[k]);if(k===from)break;}return path;}
 // No se publica conversión latitud/longitud: la referencia no tiene escala geográfica validada.
 window.CAMPUS_GPS={nodes,edges,route,nearest,distance};
})();
