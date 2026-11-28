(() => {
'use strict';
// Ampliación editorial exclusivamente: no crea portada, navegación ni datos de ejemplo.
const section=id=>document.getElementById(id);
const cards=items=>items.map(([title,body])=>`<article><h3>${title}</h3><p>${body}</p></article>`).join('');
const insert=(id,title,items,before=null)=>{
  const root=section(id); if(!root||root.querySelector('.guia-info'))return;
  const block=document.createElement('div');block.className='guia-info';
  if(title){const h=document.createElement('h3');h.className='guia-info-title';h.textContent=title;block.append(h);}
  const grid=document.createElement('div');grid.className='guia-info-grid';grid.innerHTML=cards(items);block.append(grid);
  const anchor=before&&root.querySelector(before);if(anchor)anchor.before(block);else root.append(block);
};
const about=section('nosotros');
if(about){const values=about.querySelector('.about-values');if(values){values.classList.add('guia-about-values');values.innerHTML=cards([
['¿Cómo surgió la idea?','La idea nació al identificar las dificultades de estudiantes y visitantes para encontrar facultades, laboratorios y servicios en un campus que aún no conocen.'],
['Problemática','La desorientación puede provocar pérdida de tiempo, confusión y dependencia de las indicaciones de otras personas.'],
['Propósito del proyecto','Facilitar la orientación dentro del campus mediante una plataforma interactiva que integra un mapa digital, acceso móvil y señalización electrónica.'],
['Necesidad que motivó su desarrollo','Brindar información centralizada, sencilla y accesible, especialmente para estudiantes de nuevo ingreso y visitantes.'],
['Objetivo general','Diseñar un prototipo de mapa digital 2D del campus principal de la UTMACH para facilitar la identificación de instalaciones y la consulta de recorridos de referencia.'],
['Nuestra visión','Impulsar una experiencia de orientación universitaria más clara y accesible mediante la integración de programación, electrónica y diseño.']]);}else insert('nosotros','Nuestra motivación',[
['Origen de la idea','Dificultad para localizar facultades, laboratorios y servicios en un campus desconocido.'],['Problemática','Desorientación, pérdida de tiempo y dependencia de indicaciones verbales.'],['Propósito del proyecto','Facilitar la orientación mediante un mapa digital interactivo y señalización electrónica.'],['Necesidad identificada','Información centralizada y accesible para estudiantes y visitantes.']]);}
insert('producto','Conoce las ventajas de UTMACH Orienta',[
['Características principales','Mapa interactivo de referencia, interfaz adaptable a computadoras y celulares, códigos QR y un sistema electrónico de señalización.'],
['Funcionalidades','Buscar destinos, seleccionar un punto de partida, consultar recorridos, trasladar la información al celular y visualizar el estado del prototipo.'],
['Beneficios para el usuario','Permite identificar instalaciones con mayor facilidad, consultar información de manera autónoma y comprender los estados del recorrido mediante señales visuales y sonoras.'],
['Ventajas frente a soluciones convencionales','A diferencia de un plano impreso, permite seleccionar destinos y consultar el recorrido en el celular. Complementa las indicaciones verbales y la señalización del campus.'],
['Público objetivo','Estudiantes, docentes y visitantes que necesitan consultar ubicaciones dentro del campus universitario.']
],'.materials-heading');
insert('funciona','Del destino a la respuesta electrónica',[
['1. Selección','El usuario elige el origen y el destino en el mapa. El joystick permite interactuar con el puesto de orientación cuando el dispositivo está conectado.'],
['2. Procesamiento','La plataforma presenta un recorrido ilustrativo y se comunica con Arduino mediante el enlace USB de la sesión del administrador.'],
['3. Respuesta del sistema','Arduino controla la pantalla LCD, los LED y los zumbadores. Los estados reflejan el progreso de la demostración del recorrido.'],
['4. Consulta móvil','El usuario puede trasladar la información del destino a su teléfono mediante el código QR.']]);
insert('simulacion','Acerca de la simulación',[
['Objetivo','La simulación en Wokwi representa la lógica electrónica del producto antes de su integración física, utilizando Arduino Uno R3, joystick, LCD I2C, LED y zumbadores.'],
['Conexiones del circuito','El joystick proporciona las entradas de control; la pantalla LCD utiliza la comunicación I2C y los LED y zumbadores se conectan a las salidas del Arduino.'],
['Comportamiento','La simulación permite observar la respuesta del circuito y comprender la señalización de los estados del recorrido virtual.']
],'#wokwi-original');
insert('monitoreo','Interpretación de los estados',[
['Comunicación del prototipo','Arduino transmite mensajes por USB al navegador del administrador. El servidor Java recibe y valida los datos para que los visitantes consulten el monitoreo público.'],
['Señalización','Los LED amarillos representan el recorrido virtual, los verdes su finalización y los rojos una ruta no disponible. Los zumbadores y la LCD acompañan estos estados.'],
['Historial y actualización','El panel muestra la última actualización, el estado de conexión y hasta 100 registros recientes mientras el servidor permanece activo. Los datos proceden del dispositivo conectado.']]);
insert('desarrollo','Etapas del desarrollo',[
['Planificación y diseño','Identificación de la necesidad de orientación, elaboración de referencias del campus y diseño del algoritmo en PSeInt.'],
['Programación e integración','Traducción de la lógica académica a Java, desarrollo de la interfaz web y programación del circuito electrónico.'],
['Construcción del prototipo','Simulación del circuito, montaje de los componentes y elaboración de una maqueta que representa los edificios y recorridos del campus.']
],'#avance-maqueta');
// La sección de código conserva sus tarjetas, descargas y enlace originales. Sin tablas de commits ni aportes individuales.
const results=section('resultados');
if(results){const p=results.querySelector('p');if(p)p.textContent='UTMACH Orienta integra la consulta de destinos con un prototipo electrónico y el acceso móvil, como alternativa de orientación visual dentro del campus universitario.';}
insert('resultados','Alcance y proyección del producto',[
['Resultados obtenidos','Se integraron el mapa interactivo, los códigos QR y la señalización electrónica. La plataforma permite consultar recorridos de referencia y visualizar estados del dispositivo.'],
['Funcionamiento observado','El prototipo ha mostrado el destino y la finalización de una demostración en la LCD y los LED, junto con la consulta de estados en la plataforma.'],
['Aplicaciones prácticas','Puestos de información universitaria, jornadas de bienvenida y orientación para estudiantes y visitantes.'],
['Limitaciones actuales','Cobertura parcial del campus, rutas aproximadas y selección manual del origen. El monitoreo depende de la conexión activa del prototipo.'],
['Mejoras futuras','Ampliar la cobertura del mapa, verificar recorridos, mejorar la accesibilidad e incorporar una posible comunicación inalámbrica.']]);
const contact=section('contacto');if(contact){const h=contact.querySelector('h2');if(h)h.textContent='Contacto · Orienta Campus';const p=document.createElement('p');p.className='guia-contact-line';p.textContent='UTMACH Orienta — Encuentra tu camino, conecta con tu universidad.';if(h)h.after(p);}
})();
