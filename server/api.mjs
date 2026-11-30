import {newRoom,roomCode,join,apply,view,RuleError} from './engine.mjs';
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'}});
function fail(error,status){return json({error},status)}
export async function api(request,store,config={}){const url=new URL(request.url),parts=url.pathname.split('/').filter(Boolean),method=request.method;try{
 if(parts[1]==='config'&&method==='GET')return json(config);
 if(parts[1]!=='rooms')return fail('Endpoint sconosciuto.',404);
 if(parts.length===2&&method==='POST'){for(let n=0;n<10;n++){const r=newRoom(roomCode());if(await store.create(r))return json(view(r),201)}return fail('Riprova fra poco.',503)}
 const code=String(parts[2]||'').toUpperCase();if(!/^[A-Z2-9]{6}$/.test(code))return fail('Codice stanza non valido.',400);
 const auth=request.headers.get('Authorization')?.replace(/^Bearer /,'')||null;
 if(method==='GET'&&parts.length===3){const r=await store.get(code);return r?json(view(r,auth)):fail('Stanza non trovata.',404)}
 if(method==='POST'&&parts.length===4){let input;try{input=await request.json()}catch{return fail('Richiesta non valida.',400)}if(!input||typeof input!=='object')return fail('Richiesta non valida.',400);
   for(let n=0;n<5;n++){const r=await store.get(code);if(!r)return fail('Stanza non trovata.',404);const rev=r.revision;let token=auth;if(parts[3]==='join'){token=join(r,input.name,input.color)}else if(parts[3]==='action'){const flexible=['ready','color','start','keep'];if(!flexible.includes(input.action)&&Number.isInteger(input.revision)&&input.revision!==rev)return fail('La partita è cambiata. Riprova.',409);apply(r,auth,input)}else return fail('Endpoint sconosciuto.',404);r.revision++;r.updatedAt=Date.now();if(await store.put(r,rev))return json({...view(r,token),...(parts[3]==='join'?{token}:{})});}return fail('Partita aggiornata da un altro giocatore. Riprova.',409);
 }
 return fail('Endpoint sconosciuto.',404);
}catch(e){if(e instanceof RuleError)return fail(e.message,e.status);console.error(e);return fail('Errore del server. Riprova.',500)}}
