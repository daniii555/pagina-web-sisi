'use strict';
(()=>{
 const panel=document.querySelector('#serialMount');if(!panel)return;
 const box=document.createElement('div');box.className='serial-box';box.innerHTML='<button type="button" id="btnWifi">Conectar ESP32 por Wi-Fi</button><span id="wifiState" class="serial-state off">Sin conexión</span>';panel.append(box);
 const btn=box.querySelector('button'),label=box.querySelector('span');
 const id=crypto.randomUUID();let busy=false,polling=false,selected=null,queue=Promise.resolve(),enabled=false;
 window.orientaWifiActive=false;
 const status=(msg,on=false)=>{label.textContent=msg;label.className='serial-state '+(on?'on':'off');};
 function setActive(on){enabled=on;window.orientaWifiActive=on;btn.textContent=on?'Desconectar Wi-Fi':'Conectar ESP32 por Wi-Fi';const u=document.getElementById('btnSerial');if(u)u.disabled=on;if(!on)selected=null;}
 async function request(action){return fetch('/api/admin/esp32',{method:action===undefined?'GET':'POST',cache:'no-store',headers:{'X-Orienta-Controller':id,...(action===undefined?{}:{'Content-Type':'text/plain'})},...(action===undefined?{}:{body:action})});}
 function send(command){if(!enabled||!window.orientaAdmin)return;queue=queue.catch(()=>{}).then(async()=>{if(!enabled||!window.orientaAdmin)return;const r=await request(command);if(!r.ok){setActive(false);status('Control Wi-Fi perdido; vuelve a conectar');}}).catch(()=>{setActive(false);status('Conexión interrumpida');});}
 btn.onclick=async()=>{if(busy||!window.orientaAdmin)return;busy=true;btn.disabled=true;try{
 if(enabled){await queue;await request('RELEASE');setActive(false);status('Wi-Fi desconectado');return;}
 await window.orientaDisconnect?.();const r=await request('CLAIM');
 if(!r.ok){status('ESP32/Arduino sin datos o en uso por otro administrador');return;}
 setActive(true);status('ESP32 conectado · control Wi-Fi',true);
 }catch(e){setActive(false);status('No se pudo conectar');}finally{busy=false;btn.disabled=false;}};
 async function poll(){if(polling||busy)return;polling=true;try{
 if(!window.orientaAdmin){if(enabled)setActive(false);return;}
 const usb=document.getElementById('btnSerial');if(usb)usb.disabled=enabled;
 const r=await request(enabled?'POLL':undefined);if(!r.ok){if(enabled){setActive(false);status('Control Wi-Fi perdido');}return;}
 const body=await r.text();
 if(enabled){status('ESP32 conectado · control Wi-Fi',true);for(const j of body.split('\n'))if(['UP','DOWN','LEFT','RIGHT','OK'].includes(j))window.orientaJoystick?.(j);}
 else status(body==='ONLINE'?'ESP32 y Arduino disponibles':'Esperando ESP32 y datos del Arduino',body==='ONLINE');
 }catch(e){if(enabled)setActive(false);status('Sin conexión con el servidor');}finally{polling=false;}}
 setInterval(poll,1000);
 document.addEventListener('orienta:select',e=>{if(!enabled)return;selected=e.detail.found?'DEST:'+e.detail.id:'NO_ROUTE';send(selected);});
 document.addEventListener('orienta:play',e=>{if(!enabled)return;selected='DEST:'+e.detail.id;send(selected);});
 document.addEventListener('orienta:arrive',e=>{if(enabled&&selected==='DEST:'+e.detail.id)send('NAV:ARRIVED');});
 document.addEventListener('orienta:reset',()=>{selected=null;send('RESET');});
 document.addEventListener('orienta:stop',()=>{selected=null;send('RESET');});
})();
