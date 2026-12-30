
/* Accessible subsection navigation. All existing contents are retained, and old URLs still work. */
const subTabs={
 trayectoria:[
  ['perfil','Perfil y CV','Profile & CV',[0]],
  ['movilidad','Movilidad internacional','International mobility',[3]],
  ['galeria','Galería y vida académica','Gallery & university life',[1,2,4]],
  ['premios','Premios y reconocimientos','Awards & recognition',[5,6]]
 ],
 investigacion:[
  ['lineas','Líneas de investigación','Research interests',[0,7]],
  ['publicaciones','Publicaciones e impacto','Publications & impact',[1,2]],
  ['tesis','Tesis doctoral','Doctoral thesis',[4]],
  ['proyectos','Proyectos y actividad científica','Projects & research activity',[5]],
  ['editorial','Actividad editorial','Editorial activity',[3]],
  ['videos','Divulgación científica','Research outreach',[6]]
 ],
 docencia:[
  ['experiencia','Experiencia y asignaturas','Teaching & courses',[0,1,2]],
  ['guias','Guías y tutorización','Course guides & supervision',[3,5,6,10]],
  ['innovacion','Innovación y evaluación','Innovation & assessment',[4,7,8]],
  ['visitas','Visitas a empresas','Company visits',[9]],
  ['recursos','Recursos y herramientas','Resources & tools',[11,12,13]],
  ['videos','Vídeos docentes','Teaching videos',[14]]
 ],
 transferencia:[
  ['catedra','Cátedra','Chair',[0,1]],
  ['contratos','Contratos y proyectos','Contracts & projects',[5,6]],
  ['eventos','Jornadas y colaboración','Events & collaboration',[2,3,4]],
  ['videos','Vídeos de transferencia','Knowledge transfer videos',[7]]
 ],
 actualidad:[
  ['prensa','Prensa y opinión','Media & opinion',[0,1]],
  ['vida','Vida académica','University life',[2]],
  ['congresos','Congresos y encuentros','Conferences & meetings',[3,4,5]],
  ['agenda','Agenda','Agenda',[6]],
  ['videos','Vídeos y entrevistas','Videos & interviews',[7]]
 ]
};
const legacyTabs={premios:['trayectoria','premios'],recursos:['docencia','recursos']};
const academicVideos=[
 ['MTxB7Dbz5QA','Edpuzzle como instrumento de evaluación','Edpuzzle as an assessment tool','INNDOC 2023','docencia','Aplicación del vídeo interactivo a la evaluación del aprendizaje.','Interactive video applied to learning assessment.'],
 ['B6GcryRSJjw','Instagram como herramienta educativa','Instagram as an educational tool','INNDOC 2023','docencia','Redes sociales y metodologías de aprendizaje en la educación universitaria.','Social media and learning methodologies in higher education.'],
 ['BrzQ6UDBFEE','Bodegas Robles · Cátedra de Internacionalización UCO','Bodegas Robles · UCO Internationalisation Chair','Universidad de Córdoba','transferencia','Internacionalización y actividad empresarial: el caso de Bodegas Robles.','Internationalisation and business activity: the Bodegas Robles case.'],
 ['v0j6dBb_Hdw','Explorando la inteligencia artificial con Synthesia: aprendizaje basado en avatares','Exploring AI with Synthesia: avatar-based learning','Innovación docente','docencia','Uso de avatares y herramientas de IA para potenciar el aprendizaje.','Using avatars and AI tools to support learning.'],
 ['8lfwjG5RvtM','Cine y economía','Cinema and economics','INNDOC 2024','docencia','El cine como recurso educativo para la enseñanza de economía.','Cinema as an educational resource for economics teaching.'],
 ['o7aARWqeIzs','Instagram y newsletter','Instagram and newsletter','INNDOC 2024','docencia','Innovación docente mediante Instagram y contenidos informativos en formato newsletter.','Teaching innovation through Instagram and newsletter content.'],
 ['NPwswHkeO20','Redes sociales en el aula: videodifusión y competencias digitales','Social media in the classroom: video communication and digital skills','Innovación docente','docencia','Videodifusión en redes sociales para el desarrollo de competencias digitales.','Video communication on social media to develop digital skills.'],
 ['_XBQFiTUggE','Cultivar en ecológico: conciencia ambiental y rentabilidad económica','Organic farming: environmental awareness and economic profitability','UCONEWS · 2026','investigacion','Divulgación de la investigación sobre las motivaciones de los agricultores para adoptar prácticas ecológicas.','Research outreach on farmers’ motivations to adopt organic farming practices.']
];
function videoCollection(kind='all'){
 const items=academicVideos.filter(v=>kind==='all'||v[4]===kind);
 return section(title(kind==='docencia'?L('Vídeos de innovación docente','Teaching innovation videos'):kind==='transferencia'?L('Vídeos de transferencia','Knowledge transfer videos'):kind==='investigacion'?L('Vídeos de divulgación científica','Research outreach videos'):L('Vídeos y entrevistas','Videos & interviews'),L('Consulta las publicaciones audiovisuales en su plataforma original.','Watch the audiovisual publications on their original platform.'))+`<div class="video-grid">${items.map(([id,t,en,source,cat,d,de])=>`<article class="video-card"><a class="video-thumb" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" aria-label="${L('Ver vídeo: ','Watch video: ')+L(t,en)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="video-play" aria-hidden="true">▶</span></a><div class="video-copy"><p class="video-source">${source==='Innovación docente'?L(source,'Teaching innovation'):source}</p><h3>${L(t,en)}</h3><p>${L(d,de)}</p><a class="btn secondary" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">${L('Ver en YouTube','Watch on YouTube')}</a>${id==='_XBQFiTUggE'?external(news[2][5],L('Noticia científica UCO','UCO research news'),'textlink'):''}</div></article>`).join('')}</div>${kind==='all'?`<div class="panel audio-card"><h3>${L('Entrevista en Onda Cero','Onda Cero radio interview')}</h3><p>${L('Indicadores estadísticos de Ciudad Real · 6 de noviembre de 2017.','Statistical indicators in Ciudad Real · 6 November 2017.')}</p>${external(news[5][5],L('Escuchar entrevista','Listen to interview'),'textlink')}</div>`:''}`,true)
}
function researchGroupSection(){return section(title(L('Grupo de investigación','Research group'))+`<div class="panel"><div class="eyebrow">Universidad de Córdoba · SEJ-063</div><h3>ECODIR · ${L('Dirección de Empresas y Economía Aplicada','Business Management and Applied Economics')}</h3><p>${L('Consulta las líneas, integrantes y actividad del grupo de investigación.','Explore the research group’s interests, members and activities.')}</p>${external('https://www.uco.es/investiga/grupos/ecodir/',L('Web oficial del grupo SEJ-063','SEJ-063 official website'),'btn secondary')}</div>`)}
function agendaOnly(){return section(title(L('Agenda académica','Academic agenda'))+`<div class="panel"><label for="agendaFilter">${L('Ver','Show')}</label><select id="agendaFilter"><option value="future">${L('Próximas actividades','Upcoming activities')}</option><option value="past">${L('Hitos de 2026','2026 milestones')}</option></select><div id="agendaContent"></div></div><div class="actions"><a class="btn secondary" href="feed.xml">RSS · ${L('Seguir novedades','Follow updates')}</a></div><div class="headingline">${title(L('Enlaces de interés','Useful links'))}<div class="split"><div class="panel"><h3>BOUCO</h3><p>${L('Boletín Oficial de la Universidad de Córdoba: convocatorias, resoluciones y anuncios universitarios.','Official Bulletin of the University of Córdoba: calls, resolutions and university announcements.')}</p>${external('https://sede.uco.es/bouco/bandejaAnuncios.htm',L('Consultar BOUCO','Browse BOUCO'),'btn secondary')}</div><div class="panel"><h3>BOJA</h3><p>${L('Boletín Oficial de la Junta de Andalucía: normativa, ayudas y convocatorias autonómicas.','Official Gazette of the Regional Government of Andalusia: regulations, grants and regional calls.')}</p>${external('https://www.juntadeandalucia.es/eboja.html',L('Consultar BOJA','Browse BOJA'),'btn secondary')}</div></div></div>`,true)}
function sectionsOnly(html){return html.replace(/^<div class="page-head">[\s\S]*?<\/div><\/div>/,'')}
function sectionPage(route){
 let html=pages[route]();
 if(route==='trayectoria')html+=sectionsOnly(awardsPage());
 if(route==='investigacion')html+=videoCollection('investigacion')+researchGroupSection();
 if(route==='docencia'){
  // Replace the former resources teaser with the complete three resource sections.
  html=html.replace(/<section class="section white"><div class="wrap"><div class="section-head"><h2>(?:Recursos y herramientas interactivas|Interactive resources and tools)<\/h2><\/div>[\s\S]*?<\/section>$/,'');
  html+=sectionsOnly(resourcesPage())+videoCollection('docencia');
 }
 if(route==='transferencia')html+=videoCollection('transferencia');
 if(route==='actualidad')html+=videoCollection('all');
 return html;
}
function buildSubtabs(route,sub){
 let tabs=subTabs[route];if(!tabs)return;
 let main=$('#main'),sections=Array.from(main.children).filter(el=>el.tagName==='SECTION');
 let nav=document.createElement('div');nav.className='subnav-wrap';
 nav.innerHTML=`<div class="wrap"><nav class="subnav" aria-label="${L('Subapartados','Subsections')}">${tabs.map(([k,a,b])=>`<a href="#${route}?tab=${k}" data-subtab="${k}">${L(a,b)}</a>`).join('')}</nav></div>`;
 let pageHead=main.querySelector('.page-head');pageHead.after(nav);
 let holder=document.createElement('div');holder.className='subpanels';nav.after(holder);
 for(let [key,a,b,indices] of tabs){
   let panel=document.createElement('div');panel.className='subpanel';panel.dataset.panel=key;panel.id='panel-'+key;
   for(let n of indices){if(sections[n])panel.append(sections[n]);}
   holder.append(panel);
 }
 // Any future sections not assigned to a subtab remain available in the first tab.
 sections.filter(s=>s.parentElement===main).forEach(s=>holder.firstElementChild.append(s));
 activateSubtab(route,sub,false);
}
function activateSubtab(route,sub,updateHash=false){
 const tabs=subTabs[route];if(!tabs)return;let key=tabs.some(t=>t[0]===sub)?sub:tabs[0][0];
 document.querySelectorAll('.subpanel').forEach(p=>p.hidden=p.dataset.panel!==key);
 document.querySelectorAll('[data-subtab]').forEach(a=>{let selected=a.dataset.subtab===key;a.classList.toggle('selected',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(updateHash)history.replaceState(null,'','#'+route+'?tab='+key);
}

