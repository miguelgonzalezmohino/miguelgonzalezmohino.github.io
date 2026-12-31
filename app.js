const $=s=>document.querySelector(s), A='media-', L=(es,en)=>lang==='en'?en:es;
let lang=localStorage.getItem('mg-language')||'es';
let dark=localStorage.getItem('mg-theme')==='dark';
const navItems=[['inicio','Inicio','Home'],['trayectoria','Trayectoria','Career'],['investigacion','Investigación','Research'],['docencia','Docencia','Teaching'],['transferencia','Transferencia','Knowledge transfer'],['actualidad','Actualidad','News'],['contacto','Contacto','Contact']];
const profiles=[['Google Scholar','https://scholar.google.com/citations?user=CI6yY9gAAAAJ&hl=es'],['ORCID','https://orcid.org/0000-0003-0849-276X'],['ResearchGate','https://www.researchgate.net/profile/Miguel-Gonzalez-Mohino'],['UCO CRIS','https://ucocris.uco.es/entities/person/2c93d309-556a-40c1-978f-d0e2e775469e'],['Scopus','https://www.scopus.com/authid/detail.uri?authorId=57450703000'],['Dialnet','https://dialnet.unirioja.es/servlet/autor?codigo=4476057'],['OpenAlex','https://openalex.org/authors/A5091116366'],['LinkedIn','https://es.linkedin.com/in/miguel-gonz%C3%A1lez-moh%C3%ADno-0b9741315']];
const external=(url,label,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const profileLinks=()=>`<div class="links">${profiles.map(([n,u])=>external(u,n)).join('')}</div>`;
const section=(body,white=false)=>`<section class="section ${white?'white':''}"><div class="wrap">${body}</div></section>`;
const title=(t,p='')=>`<div class="section-head"><h2>${t}</h2>${p?'<p>'+p+'</p>':''}</div>`;
const head=(t,p)=>`<div class="page-head"><div class="wrap"><div class="eyebrow">Miguel González-Mohíno Sánchez</div><h1>${t}</h1><p>${p}</p></div></div>`;
const btn=(h,t,secondary=false)=>`<a class="btn ${secondary?'secondary':''}" href="${h}">${t}</a>`;
const image=(f,t)=>`<img src="${A+f}" alt="${t}" loading="lazy">`;
const card=(f,t,d,href,label,date='')=>`<article class="card">${f?`<img class="cover" src="${A+f}" alt="${t}" loading="lazy">`:''}<div class="inside">${date?'<div class="date">'+date+'</div>':''}<h3>${t}</h3><p>${d}</p>${href?(href.startsWith('http')?external(href,label,'textlink'):`<a class="textlink" href="${href}">${label}</a>`):''}</div></article>`;
const gallery=(items)=>`<div class="gallery">${items.map(([f,es,en])=>`<button data-photo="${f}" data-caption="${L(es,en)}">${image(f,L(es,en))}<span>${L(es,en)}</span></button>`).join('')}</div>`;
const stats=()=>`<div class="stats"><div class="wrap"><div class="stat"><strong>536 h</strong><span>${L('Docencia documentada','Documented teaching')}</span><small>${L('479 UCO · 28 US · 24 Centro Intergeneracional · 5 UCLM','479 UCO · 28 US · 24 intergenerational centre · 5 UCLM')}</small></div><div class="stat"><strong>1</strong><span>${L('Sexenio de investigación','Research assessment period')}</span><small>2017–2025</small></div><div class="stat"><strong>2024</strong><span>${L('Primer Premio CEF','CEF First Prize')}</span><small>${L('Recursos Humanos','Human Resources')}</small></div><div class="stat"><strong>2026</strong><span>${L('Acreditación a Titular','Accreditation for Associate Professorship')}</span><small>${L('ANECA · 27 de octubre','ANECA · 27 October')}</small></div></div></div>`;
const career=[
['2011','Diplomatura en Ciencias Empresariales','Diploma in Business Studies','Universidad de Castilla-La Mancha.','University of Castilla-La Mancha.'],
['2013','Grado en Administración y Dirección de Empresas','Degree in Business Administration and Management','Universidad de Castilla-La Mancha.','University of Castilla-La Mancha.'],
['2014','Máster Universitario en Estrategia y Marketing de Empresa','Master’s in Business Strategy and Marketing','Universidad de Castilla-La Mancha · título expedido el 24/07/2014.','University of Castilla-La Mancha · degree issued on 24 July 2014.'],
['2014','Máster Universitario en Profesor de Educación Secundaria Obligatoria y Bachillerato, Formación Profesional y Enseñanza de Idiomas','Master’s in Secondary, Upper Secondary, Vocational and Language Education','Universidad de Castilla-La Mancha · título expedido el 24/07/2014.','University of Castilla-La Mancha · degree issued on 24 July 2014.'],
['01/03/2015–24/09/2017','Ayuntamiento de Almagro','Almagro Town Council','Doce periodos de contratación discontinuos entre 2015 y 2017.','Twelve separate periods of employment between 2015 and 2017.'],
['01/12/2016–16/10/2019','IMPEFE · Ciudad Real','IMPEFE · Ciudad Real','Prácticas formativas remuneradas (01/12/2016–30/11/2018), incluyendo el estudio de indicadores socioeconómicos de 2017; técnico de Administración y Dirección (07/12/2018–16/10/2019).','Paid training placement (1 December 2016–30 November 2018), including the 2017 socioeconomic indicators study; Administration and Management Technician (7 December 2018–16 October 2019).'],
['21/10/2019–06/03/2020','Fundación Centro Europeo de Empresas e Innovación (CEEI)','European Business and Innovation Centre Foundation (CEEI)','Dos contratos consecutivos: 21/10/2019–27/01/2020 y 28/01/2020–06/03/2020.','Two consecutive contracts: 21 October 2019–27 January 2020 and 28 January–6 March 2020.'],
['07/09/2020–30/06/2021','Profesor de Enseñanza Secundaria (interino)','Secondary Education Teacher','Junta de Comunidades de Castilla-La Mancha.','Regional Government of Castilla-La Mancha.'],
['2021','Doctor en Economía y Empresa','PhD in Economics and Business','Universidad de Castilla-La Mancha · defensa en febrero de 2021.','University of Castilla-La Mancha · defended in February 2021.'],
['01/01/2022–10/06/2024','Investigador posdoctoral Margarita Salas','Margarita Salas postdoctoral researcher','UCLM, con actividad docente en la Universidad de Córdoba.','UCLM, with teaching at the University of Córdoba.'],
['04/10/2022','Acreditación a Profesor Ayudante Doctor','Accreditation for Assistant Professorship','ANECA.','ANECA.'],
['2023','Diploma de Experto en Docencia Universitaria','Expert Diploma in University Teaching','Universidad de Córdoba · 180 horas.','University of Córdoba · 180 hours.'],
['11/06/2024–28/10/2024','Profesor Ayudante Doctor · Universidad de Sevilla','Assistant Professor · University of Seville','Área de Organización de Empresas.','Business Organization.'],
['20/12/2024','Acreditación a Profesor Contratado Doctor','Accreditation for permanent university teaching','ANECA.','ANECA.'],
['18/12/2024','Miembro de la Comisión de Reconocimiento de Créditos','Member of the Credit Recognition Committee','Facultad de Derecho y Ciencias Económicas y Empresariales · UCO.','Faculty of Law, Economics and Business · UCO.'],
['21/01/2026','Associate Editor','Associate Editor','Cogent Business & Management · Management.','Cogent Business & Management · Management.'],
['19/02/2026','Director de Cátedra','Chair Director','Cátedra Industria de la Madera y el Mueble Francisco Javier Torrero Mejías · UCO.','Francisco Javier Torrero Mejías Wood and Furniture Industry Chair · UCO.'],
['16/03/2026','Coordinador adjunto de infraestructuras','Deputy infrastructure coordinator','Facultad de Derecho y Ciencias Económicas y Empresariales.','Faculty of Law and Economics and Business.'],
['2026','Sexenio de investigación reconocido','Recognised research assessment period','Periodo evaluado 2017–2025, efectos desde el 1 de enero de 2026.','Assessment period 2017–2025, effective 1 January 2026.'],
['01/10/2026','Ponente PAU · Empresa y Diseño de Modelos de Negocio','University entrance examination (PAU) subject coordinator','Curso 2026/27 · Universidad de Córdoba. Declaración responsable a efectos del nombramiento firmada el 07/10/2026.','2026/27 academic year · University of Córdoba. Appointment-related declaration signed on 7 October 2026.'],
['27/10/2026','Acreditación a Profesor Titular','Accreditation for Associate Professorship','ANECA.','ANECA.'],
['Actualidad','Miembro de la Unidad de Garantía de Calidad (UGC) del MUPES','Member of the MUPES Quality Assurance Unit','Máster Universitario en Profesorado · Universidad de Córdoba.','Master’s in Secondary Education Teaching · University of Córdoba.'],
['29/10/2024–actualidad','Universidad de Córdoba · Profesor Permanente Laboral','University of Córdoba · Permanent Lecturer','Área de Organización de Empresas. Profesor Ayudante Doctor (29/10/2024–22/11/2026); Profesor Permanente Laboral desde 23/11/2026.','Business Organization. Assistant Professor (29 October 2024–22 November 2026); Permanent Lecturer since 23 November 2026.']];
const timeline=()=>interactiveTimeline();
const research=[
['Gestión del conocimiento y liderazgo','Knowledge management and leadership','Estudio del liderazgo orientado al conocimiento, la coordinación, los sistemas de memoria transactiva y su relación con el conflicto y la innovación.','Research on knowledge-oriented leadership, coordination, transactive memory systems, conflict and innovation.'],
['Estrategia, emprendimiento y empresa familiar','Strategy, entrepreneurship and family business','Orientación emprendedora, renovación estratégica, internacionalización y adaptación de las empresas a entornos cambiantes.','Entrepreneurial orientation, strategic renewal, internationalisation and business adaptation.'],
['Personas, recursos humanos e innovación','People, human resources and innovation','Análisis de los entornos de trabajo, la creatividad, el intercambio de conocimiento y las capacidades de innovación.','Work environments, creativity, knowledge exchange and innovation capabilities.'],
['Sostenibilidad y turismo','Sustainability and tourism','Decisiones empresariales, turismo sostenible, agricultura ecológica y objetivos de desarrollo sostenible.','Business decisions, sustainable tourism, organic farming and sustainable development goals.'],
['Innovación docente e inteligencia artificial','Teaching innovation and artificial intelligence','Metodologías activas, transformación digital y aplicación de la IA a la enseñanza y la toma de decisiones.','Active learning, digital transformation and AI in education and decision-making.']];
const pubs=[
 [
  2026,
  "An integrated model to assess the psychosocial determinants of the intention to adopt organic farming practices",
  "Journal of Environmental Management",
  "Sostenibilidad",
  "https://doi.org/10.1016/j.jenvman.2026.129321",
  3
 ],
 [
  2026,
  "The impact of SDG information on equality, sustainability behaviors, and sustainable entrepreneurial intention: A hybrid SEM–ANN approach",
  "The International Journal of Management Education",
  "Sostenibilidad",
  "https://doi.org/10.1016/j.ijme.2026.101474",
  1
 ],
 [
  2025,
  "Unveiling the nexus of teacher commitment and job satisfaction: insights from Ecuador's educational landscape",
  "BMC Psychology",
  "Personas",
  "https://doi.org/10.1186/s40359-025-02471-z",
  46
 ],
 [
  2025,
  "Understanding Customer Loyalty in Fast-Food Restaurants: Exploring the Moderating Effect of Relational Benefits in the United Arab Emirates",
  "SAGE Open",
  "Marketing",
  "https://doi.org/10.1177/21582440251339805",
  14
 ],
 [
  2025,
  "Bridging Cultural Capital: Youth-Driven Communication as a Catalyst for Well-Being in Film Festival Participation",
  "Social Sciences",
  "Marketing",
  "https://doi.org/10.3390/socsci14010026",
  13
 ],
 [
  2025,
  "Teacher Commitment and Job Satisfaction: Implications for Education Policy in Manabí, Ecuador",
  "SAGE Open",
  "Personas",
  "https://doi.org/10.1177/21582440251390863",
  13
 ],
 [
  2025,
  "Factors influencing sustainable tourism choices in World Heritage Sites",
  "Discover Sustainability",
  "Sostenibilidad",
  "https://doi.org/10.1007/s43621-025-02301-7",
  11
 ],
 [
  2025,
  "Understanding influence from the influencer’s perspective: examining leadership, attributes and dedication in social media influencers",
  "Global Knowledge, Memory and Communication",
  "Marketing",
  "https://doi.org/10.1108/GKMC-07-2024-0433",
  5
 ],
 [
  2025,
  "Leadership, Knowledge Management, and Transactive Memory System in International Technical Assistance: Policy Insights for Entrepreneurial Resilience in Emerging Markets",
  "Administrative Sciences",
  "Conocimiento",
  "https://doi.org/10.3390/admsci15120487",
  2
 ],
 [
  2025,
  "Entrepreneurial Orientation as a Renewal Strategy in Family Businesses: The Case of Dulces Sanchidrián and Its Adaptation to the Rural Environment",
  "UCJC Business & Society Review, 22(86), 108–153",
  "Estrategia",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057"
 ],
 [
  2024,
  "Maximizing student satisfaction in education: Instagram's role in motivation, communication, and participation",
  "The International Journal of Management Education",
  "Educación",
  "https://doi.org/10.1016/j.ijme.2024.101045",
  53
 ],
 [
  2024,
  "Knowledge-oriented leadership for improved coordination as a solution to relationship conflict: effects on innovation capabilities",
  "Knowledge Management Research & Practice",
  "Conocimiento",
  "https://doi.org/10.1080/14778238.2024.2306338",
  42
 ],
 [
  2024,
  "Empowering tomorrow's entrepreneurs: unraveling the connections between SDG knowledge, attitudes towards sustainability and sustainable entrepreneurship on sustainable behaviors",
  "Discover Sustainability",
  "Sostenibilidad",
  "https://doi.org/10.1007/s43621-024-00652-1",
  24
 ],
 [
  2024,
  "Robotic Digitalization and Business Success: The Central Role of Trust and Leadership in Operational Efficiency - A Hybrid Approach Using PLS-SEM and fsQCA",
  "IEEE Access",
  "Conocimiento",
  "https://doi.org/10.1109/ACCESS.2024.3509623",
  13
 ],
 [
  2024,
  "Transactive Memory Systems for Improving the Innovation Capability of Hotel Establishments and Their Online Reputation",
  "Journal of the Knowledge Economy",
  "Conocimiento",
  "https://doi.org/10.1007/s13132-024-02494-8",
  8
 ],
 [
  2024,
  "Innovative Strategies and Transformations in the Montilla–Moriles Wine-Production Area: Adaptation and Success in the Global Market",
  "Businesses",
  "Estrategia",
  "https://doi.org/10.3390/businesses4040032",
  6
 ],
 [
  2024,
  "Optimización del entorno laboral: potenciando la utilización de los terceros espacios",
  "Revista de Trabajo y Seguridad Social · CEF, 483, 153–183",
  "Personas",
  "https://doi.org/10.51302/rtss.2024.22195"
 ],
 [
  2023,
  "Empowering Critical Thinking: The Role of Digital Tools in Citizen Participation",
  "Journal of New Approaches in Educational Research",
  "Educación",
  "https://doi.org/10.7821/naer.2023.7.1385",
  132
 ],
 [
  2023,
  "Solving task management conflict in hotel establishments through knowledge management tools: effects on innovation capabilities",
  "Journal of Knowledge Management",
  "Conocimiento",
  "https://doi.org/10.1108/JKM-10-2022-0852",
  35
 ],
 [
  2023,
  "The Importance of Technological Innovation for Occupational Safety and Emergency Evacuation: the Case of the ElectroZemper Company",
  "UCJC Business & Society Review",
  "Personas",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057",
  2
 ],
 [
  2022,
  "Dealing with knowledge hiding to improve innovation capabilities in the hotel industry: The unconventional role of knowledge-oriented leadership",
  "Journal of Business Research",
  "Conocimiento",
  "https://doi.org/10.1016/j.jbusres.2022.02.001",
  193
 ],
 [
  2022,
  "How Generation X and Millennials Perceive Influencers’ Recommendations: Perceived Trustworthiness, Product Involvement, and Perceived Risk",
  "Journal of Theoretical and Applied Electronic Commerce Research",
  "Marketing",
  "https://doi.org/10.3390/jtaer17040072",
  134
 ],
 [
  2021,
  "El conflicto en la gestión hotelera: soluciones basadas en la gestión del conocimiento",
  "Revista de Trabajo y Seguridad Social · CEF, 465, 155–198",
  "Conocimiento",
  "https://www.tecnologia-ciencia-educacion.com/index.php/rtss/article/download/2572/2190"
 ],
 [
  2020,
  "Patterns of School Preference about the Local Heritage in Medium-Size Cities of Castilla-La Mancha (Spain). The Case of Ciudad Real",
  "ISPRS International Journal of Geo-Information",
  "Educación",
  "https://doi.org/10.3390/ijgi9010022",
  5
 ],
 [
  2020,
  "La orientación emprendedora y el liderazgo orientado al conocimiento como factores clave en el emprendimiento",
  "Revista de Gestión Pública y Privada, 24–25, 5–25",
  "Estrategia",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057"
 ],
 [
  2020,
  "Patrones de conocimiento escolar sobre el patrimonio local en ciudades de mediano tamaño de Castilla-La Mancha: El caso de Ciudad Real",
  "Revista de Estudios Regionales, 119, 79–112",
  "Educación",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057"
 ],
 [
  2019,
  "Gestión del conocimiento e innovación empresarial: el caso del Grupo Parrós",
  "UCJC Business & Society Review, 16(4), 18–67",
  "Conocimiento",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057",
  1
 ],
 [
  2018,
  "El liderazgo orientado al conocimiento y su relación con los sistemas de memoria transactiva en la organización",
  "Revista de Contabilidad y Tributación · CEF, 421, 175–198",
  "Conocimiento",
  "https://dialnet.unirioja.es/servlet/autor?codigo=4476057"
 ]
];
const journalQ1={"Journal of Theoretical and Applied Electronic Commerce Research":["6300153121","Business, Management and Accounting (miscellaneous)"],"Journal of Business Research": ["20550", "Business and International Management"], "Journal of New Approaches in Educational Research": ["21100847441", "Education"], "The International Journal of Management Education": ["21100206607", "Education"], "BMC Psychology": ["21100464683", "Medicine (miscellaneous)"], "Knowledge Management Research & Practice": ["4700152908", "Library and Information Sciences"], "Journal of Knowledge Management": ["144668", "Strategy and Management"], "Discover Sustainability": ["21101138720", "Geography, Planning and Development"], "SAGE Open": ["21100255401", "Arts and Humanities (miscellaneous)"], "IEEE Access": ["21100374601", "Engineering (miscellaneous)"], "Global Knowledge, Memory and Communication": ["21100895684", "Library and Information Sciences"], "ISPRS International Journal of Geo-Information": ["21100427639", "Earth and Planetary Sciences (miscellaneous)"], "Journal of Environmental Management": ["23371", "Medicine (miscellaneous)"]};
const jcr2025={
"Journal of Environmental Management":["Q1","https://www.iit.comillas.edu/publicacion/info_revista/es/860/Journal_of_Environmental_Management"],
"The International Journal of Management Education":["Q1","https://akaturk.com/journals/21100206607?lang=en"],
"BMC Psychology":["Q1","https://dizin.docent.com.tr/en/dergiler/20507283"],
"SAGE Open":["Q1","https://www.iit.comillas.edu/publicacion/info_revista/en/669/SAGE_Open"],
"Social Sciences":["Q1","https://www.mdpi.com/about/journals/wos"],
"Discover Sustainability":["Q1","https://akaturk.com/journals/21101138720?lang=en"],
"Knowledge Management Research & Practice":["Q1","https://www.sci365.cn/journals/knowledge-management-research-practice-14778238/"],
"Journal of New Approaches in Educational Research":["Q1","https://journalcompass.com/en/journals/journal-of-new-approaches-in-educational-research-22547339.html"],
"Journal of Knowledge Management":["Q1","https://dizin.docent.com.tr/tr/dergiler/13673270"],
"Journal of Business Research":["Q1","https://akaturk.com/journals/20550?lang=en"],
"Global Knowledge, Memory and Communication":["Q2","https://www.sci365.cn/journals/global-knowledge-memory-and-communication-25149342/"],
"Administrative Sciences":["Q2","https://www.mdpi.com/journal/admsci"],
"IEEE Access":["Q2","https://dizin.docent.com.tr/en/dergiler/21693536"],
"Journal of Theoretical and Applied Electronic Commerce Research":["Q2","https://www.mdpi.com/about/journals/wos"],
"ISPRS International Journal of Geo-Information":["Q2","https://www.mdpi.com/about/journals/wos"],
"UCJC Business & Society Review":["Q4","https://utd24ft50.com/en/journals/E0805"],
"Revista de Estudios Regionales":["Q4","https://researchcloud.net/journal/0213-7585"]
};
const ajgList='https://phdscanner.s3.eu-west-2.amazonaws.com/blogs/attachments/bace4e81-811b-46ac-a842-442ad5e70d8f_20250722.pdf';
const ajg2024={
"Journal of Business Research":["3","https://www.sciencedirect.com/journal/journal-of-business-research/about/announcements/ajg-2024-ranking-update-journal-of-business-research"],
"Journal of Environmental Management":["3",ajgList],
"Journal of Knowledge Management":["2",ajgList],
"Knowledge Management Research & Practice":["1",ajgList],
"Journal of Theoretical and Applied Electronic Commerce Research":["1",ajgList],
"The International Journal of Management Education":["1",ajgList],
"Journal of the Knowledge Economy":["1",ajgList]
};
const rankKey=j=>j.startsWith('UCJC Business & Society Review')?'UCJC Business & Society Review':j.startsWith('Revista de Estudios Regionales')?'Revista de Estudios Regionales':j;
const jcrRank=j=>jcr2025[rankKey(j)];
const ajgRank=j=>ajg2024[rankKey(j)];
const rankGroups=[
 ['jcr','JCR · JIF 2025',['Q1','Q2','Q3','Q4'],jcrRank],
 ['ajg','AJG · 2024',['4*','4','3','2','1'],ajgRank]
];
const rankCount=(fn,r)=>pubs.filter(p=>(fn(p[2])?.[0]||'unknown')===r).length;
const rankSummary=()=>`<div class="rank-overview"><div class="rank-head"><h3>${L('Impacto y clasificación de las revistas','Journal impact and rankings')}</h3><span>${pubs.length} ${L('artículos','articles')}</span></div><div class="rank-panels">${rankGroups.map(([type,name,ranks,fn])=>`<div class="rank-panel"><h4>${name}</h4><p class="note">${type==='jcr'?L('Journal Citation Reports · mejor cuartil JIF localizado','Journal Citation Reports · best JIF quartile found'):L('Academic Journal Guide · Chartered ABS','Academic Journal Guide · Chartered ABS')}</p><div class="rank-cells">${[...ranks,'unknown'].map(r=>`<button type="button" class="rank-cell" data-rank="${type}-${r}"><strong>${rankCount(fn,r)}</strong><span>${r==='unknown'?L('Sin verificar','Unverified'):r}</span></button>`).join('')}</div></div>`).join('')}</div><p class="note">${L('Clasificación de la revista con los datos JCR 2025 y AJG 2024 localizados en fuentes públicas, no necesariamente en el año de publicación del artículo. Cada artículo se cuenta una sola vez por clasificación. Sin verificar no equivale a no indexado. En Knowledge Management Research & Practice, JCR Q1 en Information Science & Library Science y Q2 en Management. AJG utiliza categorías de 1 a 4*, no cuartiles.','Journal rankings use JCR 2025 and AJG 2024 data located in public sources, not necessarily the year of publication. Each article is counted once per classification. Unverified does not mean unindexed. Knowledge Management Research & Practice is JCR Q1 in Information Science & Library Science and Q2 in Management. AJG uses grades 1 to 4*, not quartiles.')} ${external('https://assets.charteredabs.org/ajg-2024-methodology.pdf',L('Metodología AJG','AJG methodology'))}</p></div>`;
const rankOptions=()=>rankGroups.map(([type,name,ranks])=>`<optgroup label="${name}">${[...ranks,'unknown'].map(r=>`<option value="${type}-${r}">${type.toUpperCase()} · ${r==='unknown'?L('Sin verificar','Unverified'):r}</option>`).join('')}</optgroup>`).join('');
const matchesRank=(j,r)=>{if(!r)return true;const [type,value]=r.split('-');return ((type==='jcr'?jcrRank(j):ajgRank(j))?.[0]||'unknown')===value};

const oaProfile='https://openalex.org/authors/A5091116366';
const filters={Conocimiento:'Knowledge',Estrategia:'Strategy',Personas:'People',Educación:'Education',Sostenibilidad:'Sustainability',Marketing:'Marketing'};
const impactPubs=pubs.slice().sort((a,b)=>(b[5]??-1)-(a[5]??-1));
const pubList=(items)=>items.map(([year,t,j,c,u,cites])=>{const q=journalQ1[j],jc=jcrRank(j),aj=ajgRank(j);return `<article class="pub"><time>${year}</time><div><h3>${t}</h3><p>${j} · ${L(c,filters[c])}</p><div class="pub-metrics">${jc?external(jc[1],'JCR '+jc[0]+' · 2025','pub-jcr pub-jcr-'+jc[0]):''}${aj?external(aj[1],'AJG '+aj[0]+' · 2024','pub-ajg'):''}${q?external('https://www.scimagojr.com/journalsearch.php?q='+q[0]+'&tip=sid','Q1 · SJR 2025','pub-q1')+'<span class="pub-category">'+q[1]+'</span>':''}${Number.isFinite(cites)?external(oaProfile,cites+' '+L('citas','citations'),'pub-cites'):''}</div>${publicationTools(year,t,j,c,u)}</div>${external(u,u.includes('doi.org')?'DOI':u.includes('dialnet')?L('Perfil Dialnet','Dialnet profile'):L('Consultar','View source'))}</article>`}).join('');
const news=[
['catedra.webp','La UCO impulsa la industria de la madera y el mueble','UCO launches a wood and furniture industry chair','ABC Córdoba','15/07/2026','https://www.abc.es/espana/andalucia/cordoba/universidad-cordoba-crea-nueva-catedra-impulsar-industria-20260715200526-nts.html'],
['ecologico.webp','Cultivar en ecológico: convicción y rentabilidad','Organic farming: conviction and profitability','Córdoba Buenas Noticias','02/06/2026','https://www.cordobabn.com/andalucia/andalucia-cultiva-mas-ecologico-tanto-conviccion-moral-como-rentabilidad-economica/20260602111315259486.html'],
['retrato-prensa.webp','Cultivar en ecológico: conciencia ambiental y rentabilidad económica','Organic farming: environmental awareness and profitability','Universidad de Córdoba','','https://www.uco.es/servicios/actualidad/ciencia/item/166233-video-cultivar-en-ecologico-entre-la-conciencia-ambiental-y-la-rentabilidad-economica'],
['ods.webp','La familiaridad con los Objetivos de Desarrollo Sostenible','Familiarity with the Sustainable Development Goals','El Día de Córdoba','','https://www.eldiadecordoba.es/cordoba/estudio-uco-destaca-familiaridad-ods_0_2002883478.html'],
['claustro.webp','Claves para mejorar la gestión del sector hotelero','How to improve hotel sector management','El Día de Córdoba · Lanza Digital','12/06/2023','https://www.eldiadecordoba.es/cordoba/investigacion-mejorar-gestion-sector-hotelero_0_1801620316.html','https://www.lanzadigital.com/castilla-la-mancha/un-investigador-de-la-uco-procedente-de-la-uclm-revela-claves-para-mejorar-la-gestion-en-el-sector-hotelero/'],
['radio-entrevista.webp','Indicadores estadísticos de Ciudad Real','Statistical indicators in Ciudad Real','Onda Cero','06/11/2017','https://www.ondacero.es/podcast/emisoras/ciudad-real/mas-de-uno-ciudad-real/miguel-gonzalezmohino-becado-impefe-nos-cuenta-onda-cero-estudio-que-realizado-indicadores-estadisticos-ciudad-real_201711065a0054db986b2817e9b4e574.html'],
['radio-azul.webp','Entrevista radiofónica y actividad de IMPEFE','Radio interview and IMPEFE activity','IMPEFE · LinkedIn','','https://es.linkedin.com/posts/impefe-ayto-ciudad-real-44906a112_buscandoempleo-entrevista-radio-activity-6541291097828671488-Gmmv']];
const newsCards=(n,groupOrganic=false)=>`<div class="grid">${news.slice(0,n).map(([f,t,e,m,d,u,second],i)=>{if(groupOrganic&&i===2)return '';const c=card(f,L(t,e),m,u,L('Leer noticia','Read article'),d);if(groupOrganic&&i===1){const other=news[2];return c.replace('</div></article>',`<div class="related-source"><p><strong>${L('También en la Universidad de Córdoba','Also at the University of Córdoba')}</strong></p><p>${L(other[1],other[2])}</p>${external(other[5],L('Ver noticia y vídeo UCO','Read UCO article and watch video'),'textlink')}</div></div></article>`)}return second?c.replace('</div></article>',`<div class="related-source">${external(second,L('También en Lanza Digital','Also in Lanza Digital'),'textlink')}</div></div></article>`):c}).join('')}</div>`;
const tribunas=[
['27/12/2026','¿Qué se exige para ser político?','What should be expected of politicians?','Reflexión sobre la preparación, la competencia profesional y la rendición de cuentas en el servicio público.','Reflections on preparation, professional competence and accountability in public service.','https://www.eldiadecordoba.es/cordoba/exige-politico_0_2008734645.html'],
['01/11/2026','El precio de empezar a vivir','The price of starting an independent life','Análisis del acceso a la vivienda, la emancipación juvenil y las desigualdades económicas en Córdoba.','An analysis of housing access, young adults’ independence and economic inequalities in Córdoba.','https://www.eldiadecordoba.es/cordoba/precio-empezar-vivir_0_2008350872.html']
];
const tribunaCards=()=>`<div class="grid tribuna-grid">${tribunas.map(([d,t,e,es,en,u])=>card(null,L(t,e),L('El Día de Córdoba · Tribuna Universitaria. ','El Día de Córdoba · University opinion column. ')+L(es,en),u,L('Leer artículo','Read column'),d)).join('')}</div>`;

const graduationUrl='https://www.uco.es/servicios/actualidad/vida-academica/item/165933-graduacion-de-administracion-y-direccion-de-empresas-2022-2026-y-del-doble-grado-en-ingenieria-civil-y-ade-2021-2026';
const ximenezUrl='https://www.uco.es/servicios/actualidad/institucional/item/163751-la-uco-y-ximenez-iluminacion-firman-un-acuerdo-para-mejorar-la-eficiencia-energetica-del-alumbrado-festivo';
const graduationCard=()=>card('graduacion-ade-2026.webp',L('Padrino de la promoción de ADE y Doble Grado en Ingeniería Civil y ADE','Graduation sponsor · Business Administration and Civil Engineering & Business Administration'),L('14 de mayo de 2026 · Campus de Rabanales, Universidad de Córdoba. Padrino de las promociones 2022–2026 y 2021–2026 junto a Luis Javier Cabeza Ramírez.','14 May 2026 · Rabanales Campus, University of Córdoba. Graduation sponsor alongside Luis Javier Cabeza Ramírez.'),graduationUrl,L('Noticia oficial de la UCO','Official UCO news'),'14/05/2026');
const ximenezCard=()=>card('convenio-ximenez-2026.webp',L('Convenio de colaboración UCO–Ximenez Iluminación','UCO–Ximenez Iluminación collaboration agreement'),L('Integrante del equipo investigador SEJ063. Investigación aplicada a la sostenibilidad y eficiencia energética del alumbrado festivo, con énfasis en economía circular, digitalización y modelos predictivos.','Member of the SEJ063 research team. Applied research into sustainability and energy efficiency in festive lighting, focusing on circular economy, digitalisation and predictive models.'),ximenezUrl,L('Noticia oficial de la UCO','Official UCO news'),'28/01/2026');
const aceGallery=[['acede-mesa.webp','Mesa inaugural','Opening panel'],['acede-auditorio.webp','Sesión del workshop','Workshop session'],['acede-grupo.webp','Participantes','Participants'],['silbon.webp','Visita a Silbon','Silbon visit'],['acede-debate.webp','Mesa de trabajo','Discussion panel'],['acede-publico.webp','Debate académico','Academic discussion'],['acede-cartel.webp','Programa del workshop','Workshop programme'],['acede-logo.webp','Identidad del evento','Event identity']];
const symGallery=[['simposio-grupo.webp','Participantes del simposio','Symposium participants'],['simposio-mesa.webp','Mesa de ponentes','Panel of speakers'],['simposio-auditorio.webp','Sesión con asistentes','Session with attendees'],['simposio-clausura.webp','Clausura y colaboradores','Closing session and collaborators']];
const awardCards=()=>`<div class="grid">${card('premio-cef.webp',L('Primer Premio CEF 2024','CEF First Prize 2024'),L('Premio Estudios Financieros · modalidad Recursos Humanos. Investigación sobre terceros espacios y entornos laborales.','Financial Studies Award · Human Resources. Research on third spaces and work environments.'),'https://doi.org/10.51302/rtss.2024.22195',L('Artículo premiado','Award-winning article'),'2024')}${card('accesit-cef.webp',L('Accésit CEF 2021','CEF Runner-up 2021'),L('Reconocimiento por la investigación sobre el conflicto en la gestión hotelera y la gestión del conocimiento.','Award for research on hotel management conflict and knowledge management.'),'https://www.tecnologia-ciencia-educacion.com/index.php/rtss/article/download/2572/2190',L('Artículo premiado','Award-winning article'),'2021')}${card('cited.webp',L('Premio de transferencia CITED','CITED Knowledge Transfer Award'),L('Reconocimiento a la transferencia de conocimiento y el acercamiento entre investigación y sociedad.','Recognition for knowledge transfer and connecting research and society.'),'#transferencia',L('Transferencia','Knowledge transfer'))}</div>`;
function home(){return `<section class="hero"><div class="wrap"><div><div class="eyebrow">${L('Organización de Empresas · Universidad de Córdoba','Business Organization · University of Córdoba')}</div><h1>Miguel González-Mohíno <span>Sánchez</span></h1><p class="role">${L('Profesor Permanente Laboral · Doctor en Economía y Empresa','Permanent Lecturer · PhD in Economics and Business')}</p><p class="lead">${L('Investigo cómo el conocimiento, las personas y la estrategia transforman las organizaciones. Conecto investigación aplicada, docencia universitaria y colaboración con el tejido empresarial.','I explore how knowledge, people and strategy transform organisations, connecting applied research, university teaching and business collaboration.')}</p><div class="actions">${btn('#investigacion',L('Explorar investigación','Explore research'))}${btn('#trayectoria',L('Trayectoria académica','Academic career'),true)}${btn('#contacto',L('Contacto','Contact'),true)}</div>${profileLinks()}</div><div class="hero-photo"><img src="media-retrato-profesional.png" alt="Retrato profesional de Miguel González-Mohíno Sánchez"><div class="photo-label"><strong>${L('Docencia · Investigación · Transferencia','Teaching · Research · Knowledge transfer')}</strong><span>UCO</span></div></div></div></section>${stats()}${section(title(L('Ámbitos de actividad','Areas of activity'),L('Una trayectoria que conecta conocimientos científicos, aprendizaje y problemas reales de las organizaciones.','A career connecting scientific knowledge, learning and real organisational challenges.'))+`<div class="grid">${card('ponencia-cadiz.webp',L('Investigación','Research'),L('Gestión del conocimiento, liderazgo, estrategia, recursos humanos y sostenibilidad.','Knowledge management, leadership, strategy, human resources and sustainability.'),'#investigacion',L('Líneas y publicaciones','Research and publications'))}${card('docencia-internacionalizacion.webp',L('Docencia','Teaching'),L('Formación universitaria en estrategia, organización, emprendimiento e innovación docente.','University education in strategy, organisation, entrepreneurship and teaching innovation.'),'#docencia',L('Experiencia docente','Teaching experience'))}${card('catedra.webp',L('Transferencia','Knowledge transfer'),L('Dirección de la Cátedra de la Industria de la Madera y el Mueble y colaboración universidad-empresa.','Director of the Wood and Furniture Industry Chair and university-business collaboration.'),'#transferencia',L('Proyectos y colaboraciones','Projects and collaborations'))}</div>`)}${section(title(L('Publicaciones más citadas','Most cited publications'))+`<div class="publication-list">${pubList(impactPubs.slice(0,3))}</div><div class="actions">${btn('#investigacion?tab=publicaciones',L('Ver producción científica','View research output'),true)}</div>`,true)}${section(title(L('Premios y reconocimientos','Awards and recognition'))+awardCards())}${section(`<div class="banner"><div><div class="eyebrow">${L('Transferencia y colaboración','Knowledge transfer and collaboration')}</div><h2>${L('Universidad, industria y territorio','University, industry and territory')}</h2><p>${L('Impulsar el conocimiento aplicado al desarrollo del sector de la madera y el mueble y fortalecer los vínculos entre formación, empresa e investigación.','Promoting applied knowledge in the wood and furniture industry and strengthening links between education, industry and research.')}</p>${btn('#transferencia',L('Conocer la Cátedra','Explore the Chair'))}</div>${image('simposio-grupo.webp',L('Simposio nacional','National symposium'))}</div>`,true)}${section(title(L('Actualidad y divulgación','News and outreach'))+newsCards(3)+`<div class="actions">${btn('#actualidad?tab=prensa',L('Todas las noticias','All news'),true)}</div>`)}`+homepageExplore();}
function careerPage(){return head(L('Trayectoria académica','Academic career'),L('Formación, experiencia universitaria, acreditaciones y responsabilidades de gestión.','Education, academic appointments, accreditation and leadership responsibilities.'))+section(`<div class="split"><div>${timeline()}</div><div><figure class="photo-wide portrait-wide">${image('retrato-patio.webp','Miguel González-Mohíno · UCO')}<figcaption>${L('Universidad de Córdoba','University of Córdoba')}</figcaption></figure><div class="panel headingline"><h3>${L('Perfil académico','Academic profile')}</h3><p>${L('Doctor en Economía y Empresa por la Universidad de Castilla-La Mancha. Profesor Permanente Laboral de Organización de Empresas en la Universidad de Córdoba.','PhD in Economics and Business, University of Castilla-La Mancha. Permanent Lecturer in Business Organization at the University of Córdoba.')}</p><p>${L('Acreditado a Profesor Titular y con un sexenio de investigación reconocido. Hoja de servicios de 15/12/2026: 6 años, 7 meses y 18 días de servicios reconocidos.','Accredited for Associate Professorship with one recognised research assessment period. Service record dated 15 December 2026: 6 years, 7 months and 18 days of recognised service.')}</p><div class="actions"><a class="btn secondary" href="cv.html" target="_blank">${L('CV académico imprimible','Printable academic CV')}</a></div></div><div class="panel headingline"><h3>${L('Formación especializada','Specialised training')}</h3><ul class="list"><li>${L('Diploma de Experto en Docencia Universitaria (UCO, 2023 · 180 h)','Expert Diploma in University Teaching (UCO, 2023 · 180 h)')}</li><li>${L('Diploma de Experto en Investigación Universitaria','Expert Diploma in University Research')}</li></ul></div><div class="panel"><h3>${L('Perfiles académicos','Academic profiles')}</h3>${profileLinks()}</div></div></div>`)+section(title(L('Padrino de promoción · Graduación 2026','Graduation sponsor · Class of 2026'))+`<div class="institutional-photo graduation-feature">${graduationCard()}</div>`)+section(title(L('Tradición académica · Corpus de Toledo','Academic tradition · Corpus Christi in Toledo'),L('Con el traje académico de Doctor en Economía y Empresa de la UCLM, antes del desfile del Corpus de Toledo de 2022.','Wearing the academic dress of a Doctor in Economics and Business from UCLM, before the 2022 Corpus Christi procession in Toledo.'))+`<div class="doctoral-gallery">${gallery([['doctor-corpus-toledo-retrato.webp','Retrato con traje académico y birrete doctoral','Portrait in academic dress with doctoral cap'],['doctor-corpus-toledo.webp','Antes del desfile del Corpus de Toledo','Before the Corpus Christi procession in Toledo']])}</div>`,true)+mobilitySection()+filteredGallery();}
function researchPage(){return head(L('Investigación','Research'),L('Conocimiento, innovación y dirección empresarial: comprender los procesos que permiten a las organizaciones aprender, adaptarse y crear valor.','Knowledge, innovation and business management: understanding the processes enabling organisations to learn, adapt and create value.'))+section(title(L('Líneas de investigación','Research interests'))+`<div class="grid research-grid">${research.map(([t,e,d,f])=>`<article class="card"><h3>${L(t,e)}</h3><p>${L(d,f)}</p></article>`).join('')}</div>`)+researchDashboard()+section(title(L('Producción científica','Research output'),L('Artículos científicos localizados en fuentes bibliográficas y editoriales. Primero se muestran los más citados; consulta también los trabajos recientes y las revistas Q1.','Research articles verified in bibliographic and publisher sources. Most cited first; filter for recent works and Q1 journals.'))+rankSummary()+`<div class="searchbar"><input id="pubSearch" type="search" placeholder="${L('Buscar por título, año o revista','Search title, year or journal')}" aria-label="${L('Buscar publicaciones','Search publications')}"><select id="pubFilter" aria-label="${L('Filtrar por tema','Filter by topic')}"><option value="">${L('Todos los temas','All topics')}</option>${Object.keys(filters).map(c=>`<option value="${c}">${L(c,filters[c])}</option>`).join('')}</select><select id="pubOrder" aria-label="${L('Ordenar y filtrar por impacto','Sort and filter by impact')}"><option value="impact">${L('Más citados','Most cited')}</option><option value="recent">${L('Más recientes','Most recent')}</option><option value="q1">${L('Revistas Q1 (SJR 2025)','Q1 journals (SJR 2025)')}</option></select><select id="pubRank" aria-label="${L('Filtrar por clasificación','Filter by ranking')}"><option value="">${L('Todas las clasificaciones','All rankings')}</option>${rankOptions()}</select></div><p id="pubCount" class="note" aria-live="polite">${pubs.length} ${L('artículos','articles')}</p><div id="pubList" class="publication-list">${pubList(impactPubs)}</div>${profileLinks()}<p class="note">${L('Citas: OpenAlex, perfil vinculado al ORCID, consulta del 30/12/2026. Q1: SCImago SJR 2025, en la categoría indicada (no equivale al cuartil JCR ni necesariamente al del año de publicación). Si no hay cifra o cuartil verificado, se omite. Los indicadores pueden variar entre bases de datos.','Citations: OpenAlex, ORCID-linked profile, accessed 30 Dec 2026. Q1: SCImago SJR 2025 in the category shown (not necessarily the JCR quartile or quartile at publication). Unverified figures or quartiles are omitted. Metrics vary across databases.')}</p>`,true)+section(`<div class="split"><div class="panel"><h3>${L('Actividad editorial','Editorial activity')}</h3><p>Associate Editor · Cogent Business & Management (Management) · ${L('desde enero de 2026','since January 2026')}.</p><p>${L('Evaluación de manuscritos y colaboración editorial en publicaciones científicas.','Manuscript peer review and editorial service for academic journals.')}</p><h3 class="headingline">${L('Formación investigadora','Research training')}</h3><p>${L('Diploma de Experto en Investigación Universitaria.','Expert Diploma in University Research.')}</p></div><div class="panel"><h3>${L('Reconocimiento de investigación','Research recognition')}</h3><p>${L('Sexenio reconocido para el periodo 2017–2025, con efectos desde el 1 de enero de 2026.','Recognised research assessment period 2017–2025, effective 1 January 2026.')}</p>${btn('#premios',L('Premios científicos','Research awards'),true)}</div></div>`)+extraResearch();}
const teaching=[['2021',60],['2022',68],['2023',57.5],['2024',167.5],['2025',126]];
const docentiaProjects=[
 ['2025/26','Video-Storytelling para el aprendizaje mediático en asignaturas de empresa','Video storytelling for media learning in business courses'],
 ['2024/25','Economía y empresa en tu feed y newsletter interactivos a través de Instagram','Economics and business in interactive feeds and newsletters through Instagram'],
 ['2023/24','La inteligencia artificial aplicada en el aula. Aprendizaje y evaluación inteligente','Artificial intelligence in the classroom: intelligent learning and assessment'],
 ['2022/23','Youtube, Twitch y Tik Tok en tu aula: la videodifusión en redes como instrumento potenciador de competencias digitales','YouTube, Twitch and TikTok in the classroom: video streaming to enhance digital skills']
];
const docGuides=[
 ['2026/27','100101','Economía de la Empresa','Business Economics','https://www.uco.es/eguiado/guias/2026-27/100101es_2026-27.pdf'],
 ['2026/27','100107','Habilidades de Dirección','Management Skills','https://www.uco.es/eguiado/guias/2026-27/100107es_2026-27.pdf'],
 ['2026/27','16754','Innovación Docente e Iniciación a la Investigación Educativa en Economía, Empresa y Comercio','Teaching Innovation and Educational Research in Economics, Business and Commerce','https://www.uco.es/eguiado/guias/2026-27/16754es_2026-27.pdf'],
 ['2026/27','671011','Casos de uso en el Sector Industrial','Industrial Use Cases','https://www.uco.es/eguiado/guias/2026-27/671011es_2026-27_NP.pdf'],
 ['2025/26','100125','Creación de Empresas','Entrepreneurship','https://www.uco.es/eguiado/guias/2025-26/100125es_2025-26.pdf'],
 ['2024/25','100137','Internacionalización de Empresas','Business Internationalisation','https://www.uco.es/eguiado/guias/2024-25/100137es_2024-25.pdf'],
 ['2024/25','100099','Introducción a la Organización de Empresas','Introduction to Business Organization','https://www.uco.es/eguiado/guias/2024-25/100099es_2024-25.pdf'],
 ['2022/23','100128','Marketing Estratégico','Strategic Marketing','https://www.uco.es/eguiado/guias/2022-23/100128es_2022-23.pdf'],
 ['2021/22','100885','Organización del Trabajo','Work Organization','https://www.uco.es/eguiado/guias/2021-22/100885es_2021-22.pdf'],
 ['2021/22','100888','Dirección Estratégica','Strategic Management','https://www.uco.es/eguiado/guias/2021-22/100888es_2021-22.pdf']
];
function docentiaMerits(){return section(title(L('Tutela académica','Academic supervision'),L('Expediente DOCENTIA · Universidad de Córdoba · registros 2021–2026.','DOCENTIA record · University of Córdoba · 2021–2026 records.'))+`<div class="grid merit-numbers">${[[26,'TFG tutelados','Undergraduate projects supervised'],[10,'TFM tutelados','Master’s projects supervised'],[9,'Tutelas de prácticas en empresas','Work placements supervised']].map(([n,t,e])=>`<article class="panel"><strong>${n}</strong><h3>${L(t,e)}</h3></article>`).join('')}</div><p class="note">${L('45 tutelas registradas. El recuento refleja el número de alumnos tutelados en las entradas del expediente, no necesariamente trabajos ya defendidos ni estudiantes únicos.','45 supervision records. The count reflects students supervised across record entries, not necessarily completed projects or unique students.')}</p><div class="panel headingline"><h3>${L('Titulaciones y programas','Degrees and programmes')}</h3><div class="chips">${[['Grado en ADE','Business Administration'],['Doble grado Derecho + ADE','Law and Business double degree'],['Máster en Comercio Exterior e Internacionalización de Empresas','Master’s in International Trade and Business Internationalisation'],['Máster en Inteligencia Artificial Aplicada a Entornos Empresariales y Financieros','Master’s in AI for Business and Finance'],['Máster Universitario en Profesorado','Master’s in Secondary Education Teaching']].map(([a,b])=>`<span class="tag">${L(a,b)}</span>`).join('')}</div></div>`,true)+section(title(L('Innovación docente','Teaching innovation'),L('Cuatro proyectos de innovación de la Universidad de Córdoba como colaborador.','Four University of Córdoba teaching innovation projects as a collaborator.'))+`<div class="grid research-grid">${docentiaProjects.map(([y,t,e])=>`<article class="card"><div class="eyebrow">${y} · UCO</div><h3>${L(t,e)}</h3><p>${L('Proyecto de innovación docente · Rol: colaborador.','Teaching innovation project · Role: collaborator.')}</p></article>`).join('')}</div>`)+section(title(L('Coordinación y formación docente','Teaching coordination and training'))+`<div class="split"><div class="panel"><div class="eyebrow">2026/27 · UCO</div><h3>${L('Coordinación de dos asignaturas de máster','Coordination of two master’s courses')}</h3><ul class="list"><li>${L('Casos de uso en el Sector Industrial · Máster en Inteligencia Artificial Aplicada a Entornos Empresariales y Financieros.','Industrial Use Cases · Master’s in AI for Business and Finance.')}</li><li>${L('Innovación Docente e Iniciación a la Investigación Educativa en Economía, Empresa y Comercio · Máster Universitario en Profesorado.','Teaching Innovation and Educational Research in Economics, Business and Commerce · Master’s in Secondary Education Teaching.')}</li></ul><h3 class="headingline">${L('Unidad de Garantía de Calidad (UGC)','Quality Assurance Unit')}</h3><p>${L('Miembro de la UGC del Máster Universitario en Profesorado (MUPES).','Member of the Quality Assurance Unit of the Master’s in Secondary Education Teaching (MUPES).')}</p></div><div class="panel"><div class="eyebrow">2023 · UCO</div><h3>${L('Diploma de Experto en Docencia Universitaria','Expert Diploma in University Teaching')}</h3><div class="merit-numbers"><strong>180 h</strong></div><p>${L('Formación del profesorado universitario registrada en el expediente DOCENTIA.','University teaching training recorded in DOCENTIA.')}</p></div></div>`,true)+section(title(L('Guías docentes','Course guides'),L('Acceso a una selección de las guías oficiales de las asignaturas registradas en DOCENTIA.','Access selected official course guides from subjects listed in DOCENTIA.'))+`<div class="publication-list">${docGuides.map(([y,c,t,e,u])=>`<article class="pub"><time>${y}</time><div><h3>${L(t,e)}</h3><p>${c} · UCO</p></div>${external(u,L('Guía docente','Course guide'))}</article>`).join('')}</div><p class="note">${L('Fuente: expediente DOCENTIA-UCO consultado el 30/12/2026. No se incluyen datos personales del alumnado ni calificaciones individuales.','Source: DOCENTIA-UCO record consulted on 30 December 2026. Student identities and individual grades are not included.')}</p>`);}
function extraTeaching(){return section(title(L('Evaluación de la labor docente','Teaching evaluation'),L('Encuestas de alumnado del Servicio de Calidad de la UCO, cursos 2021/22 a 2024/25.','University of Córdoba student surveys, 2021/22 to 2024/25.'))+`<div class="grid merit-numbers"><article class="panel"><strong>4,77 / 5</strong><h3>${L('Media ponderada de encuestas','Weighted survey average')}</h3></article><article class="panel"><strong>262</strong><h3>${L('Encuestas contabilizadas','Survey responses counted')}</h3></article><article class="panel"><strong>4,99 / 5</strong><h3>${L('Habilidades de Dirección · 2024/25','Management Skills · 2024/25')}</h3><p>${L('25 encuestas','25 responses')}</p></article></div><p class="note">${L('Media calculada ponderando las 17 calificaciones de asignatura y grupo por el número de encuestas del certificado. No es una calificación global del programa DOCENTIA.','Average calculated by weighting 17 course and group ratings by their survey response counts. This is not an overall DOCENTIA programme rating.')}</p>`,true)+section(title(L('Movilidad y orientación universitaria','Mobility and university guidance'))+`<div class="split">${card('',L('Erasmus+ · University of Leeds','Erasmus+ · University of Leeds'),L('Movilidad de PDI de formación (20–24 de julio de 2026). CPD English Immersion Programme, 21 horas a tiempo completo.','Staff training mobility (20–24 July 2026). CPD English Immersion Programme, 21 full-time hours.'),'','','2026')}${card('',L('OrientaUCO 2026','OrientaUCO 2026'),L('Participación en las Mesas de Orientación Vocacional el 10 de marzo de 2026, XII Plan Anual de Captación de Estudiantes.','Participation in vocational guidance panels on 10 March 2026, 12th Annual Student Recruitment Plan.'))}</div>`)+section(title(L('Visitas a empresas · Máster de Comercio Exterior','Company visits · Master’s in International Trade'),L('Actividades de aprendizaje aplicado que acercan al alumnado a la realidad empresarial y a distintos sectores productivos.','Applied learning activities connecting students with business practice across different industries.'))+`<div class="company-visits">${gallery([['visita-nistics.webp','Nistics','Nistics'],['visita-castillo-canena.webp','Castillo de Canena','Castillo de Canena'],['visita-bodegas-robles.webp','Bodegas Robles · octubre de 2022','Bodegas Robles · October 2022'],['visita-carrier.webp','Carrier · octubre de 2022','Carrier · October 2022'],['visita-covap.webp','COVAP · octubre de 2022','COVAP · October 2022'],['visita-monteoliva.webp','Monteoliva · noviembre de 2023','Monteoliva · November 2023'],['visita-genaq.webp','GENAQ · enero de 2024','GENAQ · January 2024']])}</div>`,true)+section(title(L('Grupos docentes y tribunales','Teaching groups and examination panels'))+`<div class="split"><div class="panel"><h3>${L('Grupos de innovación docente','Teaching innovation groups')}</h3><ul class="list"><li>${L('Grupo Docente 59 · participante, 2022/23–2023/24.','Teaching Group 59 · participant, 2022/23–2023/24.')}</li><li>${L('Grupo de Innovación Docente 190 · participante desde 2023/24 (certificado de enero de 2026).','Teaching Innovation Group 190 · participant since 2023/24 (January 2026 certificate).')}</li></ul></div><div class="panel"><h3>${L('Tribunales de TFG','Undergraduate examination panels')}</h3><p>${L('Certificado de 23/01/2026: 19 direcciones de TFG y 34 intervenciones en tribunales (28 como secretario, 5 como vocal y 1 como presidente). Las direcciones no se suman a las tutelas de DOCENTIA.','Certificate dated 23 January 2026: 19 project supervisions and 34 examination panel roles (28 as secretary, 5 as member, 1 as chair). Supervisions are not added to the DOCENTIA totals.')}</p></div></div>`,true);}
const projects=[
 ['2024–2027','Estrategias de digitalización a partir de la gestión del conocimiento y la capacidad de absorción','Digitalisation strategies based on knowledge management and absorptive capacity','PID2023-149102OB-I00 · MICIU/AEI/FEDER','Miembro del equipo de trabajo','Work team member'],
 ['01/04/2023–31/03/2025','Innovación y digitalización en industrias intensivas en conocimiento','Innovation and digitalisation in knowledge-intensive industries','2022-GRIN-34053 · UCLM','Investigador colaborador · Plan propio de I+D (Grupos I+D). Financiación del proyecto: 21.464,67 €. IP: Fátima Guadamillas Gómez.','Research collaborator · UCLM internal R&D programme (R&D groups). Project funding: €21,464.67. PI: Fátima Guadamillas Gómez.'],
 ['2019–2021','¡Nosotros proponemos! Ciudadanía, sostenibilidad e innovación en la educación','We propose! Citizenship, sustainability and innovation in education','CONV190290 · UCLM / Ayuntamiento de Ciudad Real','Miembro del equipo de investigación · Proyecto de transferencia e innovación educativa.','Research team member · Education innovation and knowledge transfer project.']
];
function extraResearch(){return section(title(L('Tesis doctoral','Doctoral thesis'))+`<article class="panel thesis-feature"><img src="media-defensa-tesis.webp" alt="Defensa de la tesis doctoral de Miguel González-Mohíno" loading="lazy"><div><div class="eyebrow">UCLM · 2021</div><h3>${L('El liderazgo orientado al conocimiento y el sistema de memoria transactiva como solución del conflicto de gestión de tareas: influencia en la innovación de hoteles del interior de España','Knowledge-oriented leadership and transactive memory systems as a solution to task-management conflict: effects on innovation in inland Spanish hotels')}</h3><p>${L('Doctorado en Economía y Empresa. Director: Dr. Mario Javier Donate Manzanares. Defensa: febrero de 2021.','PhD in Economics and Business. Supervisor: Dr Mario Javier Donate Manzanares. Defence: February 2021.')}</p>${external('https://ruidera.uclm.es/items/b187a0e8-089a-48b3-a216-86f8b3255013',L('Consultar tesis completa en RUIdeRA (UCLM)','Read full thesis in RUIdeRA (UCLM)'),'btn secondary')}</div></article><div class="split headingline"><figure class="photo-wide"><div class="thesis-photo-crop"><img src="media-tesis-grupo.webp" alt="Fotografía de la jornada de defensa doctoral" loading="lazy"></div><figcaption>${L('Jornada de defensa doctoral · UCLM, 2021','Doctoral defence day · UCLM, 2021')}</figcaption></figure><figure class="photo-wide">${image('retrato-despacho.webp',L('Actividad investigadora','Research activity'))}<figcaption>${L('Miguel González-Mohíno en su despacho','Miguel González-Mohíno in his office')}</figcaption></figure></div>`,true)+section(title(L('Proyectos de investigación','Research projects'))+`<div class="grid research-grid">${projects.map(([y,t,e,r,rol,role])=>`<article class="card"><div class="eyebrow">${y}</div><h3>${L(t,e)}</h3><p>${r}</p><p>${L(rol,role)}</p></article>`).join('')}</div><div class="panel headingline"><div class="eyebrow">UCLM · 2021-MS-20569</div><h3>${L('Ayuda posdoctoral Margarita Salas','Margarita Salas postdoctoral fellowship')}</h3><p>${L('Beneficiario de la convocatoria nacional de recualificación del sistema universitario español. Periodo acreditado: 01/01/2022–10/06/2024.','Fellowship recipient under the national Spanish university system requalification programme. Certified period: 1 January 2022–10 June 2024.')}</p></div><div class="panel headingline"><h3>${L('Actividad científica y evaluación','Scientific service and evaluation')}</h3><ul class="list"><li>${L('Socio de ACEDE desde el 11 de mayo de 2022.','ACEDE member since 11 May 2022.')}</li><li>${L('Vocal del tribunal de tesis doctoral «La lealtad de las empresas de comercio internacional hacia las autoridades portuarias en Ecuador», UCO, 31/10/2024.','Member of doctoral thesis examination panel: “La lealtad de las empresas de comercio internacional hacia las autoridades portuarias en Ecuador”, UCO, 31 October 2024.')}</li><li>Group for Research in Organizational Knowledge, Innovation & Strategy · UCLM. ${L('Pertenencia al grupo acreditada por el Vicerrectorado de Política Científica.','Group membership certified by the Vice-Rectorate for Scientific Policy.')}</li></ul></div>`);}
const contracts=[
 ['2026–2028','Cátedra de la Industria de la Madera y el Mueble Francisco Javier Torrero Mejías','Francisco Javier Torrero Mejías Wood and Furniture Industry Chair','UNIEMA–UCO','Investigador principal · Director','Principal investigator · Director'],
 ['2026','Simposium Nacional de FP y Empleabilidad y actividad Forma Circular','National vocational training and employability symposium and Forma Circular','OTC 12026180','Investigador principal','Principal investigator'],
 ['2025–2027','Globalización del modelo cooperativo agroalimentario: estrategias de implantación y crecimiento empresarial','Globalisation of the agri-food cooperative model: establishment and business growth strategies','Cooperativa Olivarera Virgen de la Sierra de Cabra · OTC 12025076','Investigador participante · Contrato y prórroga','Participating researcher · Contract and extension'],
 ['2025–2026','Asesoramiento y capacitación en Economía Internacional','International economics advice and training','Integlobal Business Services · OTC 12024205','Investigador participante','Participating researcher'],
 ['2023','Impacto socioeconómico de AJE y sus empresas asociadas en el tejido productivo de Córdoba','Socioeconomic impact of AJE and its member companies in Córdoba','Asociación Jóvenes Empresarios · OTC 12023023','Investigador participante','Participating researcher'],
 ['05/10/2026 · Curso 2026/27','Convenio docente y de transferencia UCO–IES La Fuensanta','UCO–IES La Fuensanta teaching and knowledge transfer agreement','Restauración de mobiliario y elementos de madera · Formación Profesional','Responsable de coordinación y seguimiento de las actuaciones (Coordinador Adjunto de Infraestructuras)','Responsible for coordinating and monitoring activities (Deputy Infrastructure Coordinator)'],
 ['2026','Convenio de investigación y transferencia UCO–Iluminaciones Ximénez','UCO–Iluminaciones Ximénez research and knowledge transfer agreement','Iluminaciones Ximénez','Miembro del equipo responsable del desarrollo del proyecto','Member of the team responsible for project development']
];
function extraTransfer(){return section(title(L('Contratos y convenios de transferencia','Knowledge transfer contracts and agreements'),L('Participación acreditada, distinguiendo dirección de proyectos y colaboración.','Certified participation, distinguishing project leadership and collaboration.'))+`<div class="grid research-grid">${contracts.map(([y,t,e,r,a,b])=>r.includes('Ximénez')?`<div class="institutional-photo ximenez-contract">${ximenezCard()}</div>`:`<article class="card"><div class="eyebrow">${y}</div><h3>${L(t,e)}</h3><p>${r}</p><p><strong>${L(a,b)}</strong></p></article>`).join('')}</div><p class="note">${L('La prórroga del contrato agroalimentario se incluye en el mismo proyecto para evitar duplicidades.','The agri-food contract extension is grouped under the same project to avoid duplication.')}</p>`,true);}
function extraConferences(){return section(title(L('Congresos científicos y organización','Scientific conferences and organisation'))+`<div class="split"><article class="panel"><div class="eyebrow">ACEDE · 5–6/02/2026</div><h3>${L('Presidente del Comité Organizador','Chair of the Organising Committee')}</h3><p>${L('XVIII Workshop de Estrategia Empresarial, Universidad de Córdoba.','18th Business Strategy Workshop, University of Córdoba.')}</p><div class="aedem-photo">${gallery([['acede-mesa.webp','Presidencia del Comité Organizador · XVIII Workshop de Estrategia ACEDE','Chair of the Organising Committee · 18th ACEDE Strategy Workshop']])}</div></article><article class="panel"><div class="eyebrow">AEDEM · 10–12/06/2026</div><h3>${L('Vocal del Comité Organizador','Organising Committee member')}</h3><p>${L('XL AEDEM International Annual Meeting, Córdoba. Asistencia y coautoría de tres comunicaciones.','XL AEDEM International Annual Meeting, Córdoba. Attendance and co-authorship of three conference papers.')}</p><ul class="list"><li>Innovación, coste y conocimiento en la lealtad a servicios de streaming.</li><li>Gestión del tiempo y digitalización en la empresa: efectos sobre las rutinas organizativas y el desempeño laboral.</li><li>Logística sostenible y competitividad global: el caso de Amazon.</li></ul><div class="aedem-photo">${gallery([['aedem-cordoba-2026.webp','Fotografía de grupo · XL Congreso Internacional AEDEM, Córdoba 2026','Group photograph · 40th AEDEM International Annual Meeting, Córdoba 2026']])}</div></article></div><div class="grid headingline conference-presentations">${card('ponencia-moda-flamenca.webp',L('Internacionalización de la moda flamenca','Internationalisation of flamenco fashion'),L('Ponencia: Internacionalización de la moda flamenca: análisis y proyección · UCA Emprende.','Presentation: Internationalisation of flamenco fashion: analysis and outlook · UCA Emprende.'))}${card('ponencia-turismo-melilla.webp',L('V Foro Internacional de Turismo Ciudad de Melilla','5th International Tourism Forum, Melilla'),L('Contribución: ¿Turismo o postureo? Análisis del fenómeno en la Feria de Abril de Sevilla a través de Instagram.','Contribution: Tourism or posing? Analysis of the phenomenon at Seville’s April Fair via Instagram.'))}</div>`,true);}

function teachingPage(){return head(L('Docencia universitaria','University teaching'),L('Formación orientada a la aplicación práctica del conocimiento, la dirección empresarial y el desarrollo de competencias.','Education focused on applied knowledge, business management and skills development.'))+section(`<div class="split"><div class="panel"><div class="eyebrow">${L('Universidad de Córdoba','University of Córdoba')}</div><h2>479 ${L('horas','hours')}</h2><p>${L('Docencia acreditada por certificado oficial de 10 de julio de 2026.','Teaching certified on 10 July 2026.')}</p>${teaching.map(([y,h])=>`<div class="barrow"><strong>${y}</strong><div class="track"><div class="fill" style="width:${h/167.5*100}%"></div></div><strong>${h.toLocaleString(lang==='es'?'es-ES':'en-GB')} h</strong></div>`).join('')}</div><div class="panel"><h3>${L('Áreas y titulaciones','Areas and degrees')}</h3><ul class="list"><li>${L('Grado en Administración y Dirección de Empresas','Business Administration and Management')}</li><li>${L('Doble grado en Derecho y ADE','Double degree in Law and Business')}</li><li>${L('Grado en Relaciones Laborales y Recursos Humanos','Labour Relations and Human Resources')}</li><li>${L('Máster Universitario en Profesorado (MUPES)','Master’s in Secondary Education Teaching (MUPES)')}</li></ul></div></div>`)+section(title(L('Curso académico 2026/27','Academic year 2026/27'))+`<div class="grid research-grid">${[['Economía de la Empresa','Business Economics','100101'],['Habilidades de Dirección','Management Skills','100107'],['Creación de Empresas','Entrepreneurship','100125'],['Innovación Docente','Teaching Innovation','16754 · MUPES'],['Casos de uso industrial','Industrial Use Cases','671011 · Máster IA']].map(([t,e,c])=>`<article class="card"><div class="eyebrow">${c}</div><h3>${L(t,e)}</h3></article>`).join('')}</div>`,true)+section(title(L('Experiencia adicional','Additional teaching experience'))+`<div class="grid">${card('','Universidad de Sevilla',L('28 horas acreditadas · Dirección de Recursos Humanos I · Grado en ADE, curso 2024/25. Certificado oficial de 31/12/2026.','28 certified hours · Human Resource Management I · Business Administration degree, 2024/25. Official certificate dated 31 December 2026.'))}${card('',L('Máster en Estrategia y Marketing','Master’s in Strategy and Marketing'),L('Universidad de Castilla-La Mancha · 5 horas presenciales (0,5 ECTS) · Responsabilidad Social Corporativa y Estrategia. Sesión del 25/02/2026: De la IA a la Estrategia: Aplicaciones prácticas, ética y sostenibilidad.','University of Castilla-La Mancha · 5 contact hours (0.5 ECTS) · Corporate Social Responsibility and Strategy. Session on 25 February 2026: From AI to Strategy: practical applications, ethics and sustainability.'))}${card('',L('Centro Intergeneracional','Intergenerational Education Centre'),L('Universidad de Córdoba · 24 horas en cuatro cursos académicos (6 horas por curso). Centro Intergeneracional Francisco Santisteban.','University of Córdoba · 24 hours over four academic years (6 hours per year). Francisco Santisteban Intergenerational Education Centre.'))}</div>`)+docentiaMerits()+extraTeaching()+section(title(L('Recursos y herramientas interactivas','Interactive resources and tools'))+btn('#recursos',L('Ir al laboratorio docente','Open teaching lab')),true);}
function transferPage(){return head(L('Transferencia y colaboración','Knowledge transfer and collaboration'),L('Investigación aplicada, desarrollo del tejido empresarial y colaboración entre universidad, administraciones y sociedad.','Applied research, business development and collaboration between universities, public institutions and society.'))+section(`<div class="banner"><div><div class="eyebrow">${L('Dirección de cátedra · UCO','Chair director · UCO')}</div><h2>${L('Industria de la Madera y el Mueble','Wood and Furniture Industry')}</h2><p>Francisco Javier Torrero Mejías · ${L('Director desde febrero de 2026.','Director since February 2026.')}</p>${external(news[0][5],L('Noticia de presentación','Launch announcement'),'btn')}</div>${image('catedra.webp',L('Presentación de la Cátedra','Chair launch'))}</div>`)+section(title(L('Líneas de trabajo de la Cátedra','Chair activities'))+`<div class="grid research-grid">${[['Análisis sectorial','Industry analysis','Informes y conocimiento de la industria.','Industry reports and knowledge.'],['Formación y empleabilidad','Training and employability','Colaboración con el CRN, FP y universidad.','Collaboration with the CRN, vocational and higher education.'],['Innovación aplicada','Applied innovation','Vínculos con empresas, investigación y proyectos de colaboración.','Links with businesses, research and collaborative projects.']].map(([t,e,d,f])=>`<article class="card"><h3>${L(t,e)}</h3><p>${L(d,f)}</p></article>`).join('')}</div>`,true)+section(title(L('Simposio nacional: Madera, FP y futuro','National symposium: Wood, vocational training and the future'),L('25 de noviembre de 2026 · Analizando la FP y la empleabilidad del sector madera, mueble y corcho.','25 November 2026 · Vocational training and employability in the wood, furniture and cork industry.'))+gallery(symGallery))+section(title(L('XVIII Workshop Estrategia ACEDE','18th ACEDE Strategy Workshop'),L('5–6 de febrero de 2026 · Universidad de Córdoba. Presidente del Comité Organizador. Nuevas tendencias en estrategia empresarial y docencia con IA.','5–6 February 2026 · University of Córdoba. Chair of the Organising Committee. New trends in business strategy and teaching with AI.'))+gallery(aceGallery),true)+section(title(L('Colaboración y divulgación','Collaboration and outreach'))+gallery([['cited.webp','Premio CITED','CITED award'],['ponencia-cadiz.webp','Ponencia en la Universidad de Cádiz','Presentation at University of Cádiz'],['grupo-uco.webp','Actividad universitaria','University activity']])+ `<div class="actions">${btn('#actualidad',L('Ver presencia en medios','See media coverage'),true)}</div>`)+extraTransfer()+projectSection();}
function awardsPage(){return head(L('Premios y reconocimientos','Awards and recognition'),L('Reconocimiento a la investigación y la transferencia del conocimiento.','Recognition for research and knowledge transfer.'))+section(awardCards()+`<div class="panel headingline"><h3>${L('Segundo Premio · I Congreso Iberoamericano AJICEDE','Second Prize · 1st Ibero-American AJICEDE Conference')}</h3><p>${L('Reconocimiento académico en el ámbito de la economía y dirección de empresas.','Academic recognition in economics and business management.')}</p></div>`)+section(title(L('Galería · Accésit CEF 2021','Gallery · CEF Runner-up 2021'),L('XXXI Premio Estudios Financieros · recogida del accésit en Recursos Humanos.','31st Financial Studies Award · Human Resources runner-up award ceremony.'))+gallery([['cef2021-diplomas.webp','Entrega del accésit','Runner-up award presentation'],['cef2021-premiados.webp','Fotografía de los premiados','Award recipients'],['cef2021-acto.webp','Durante la ceremonia','During the ceremony'],['cef2021-grupo.webp','Fotografía de grupo de la XXXI edición','31st edition group photograph']]),true);}
function newsPage(){return head(L('Actualidad y presencia en medios','News and media coverage'),L('Artículos de opinión, investigación en la prensa, entrevistas y acontecimientos académicos.','Opinion columns, research in the press, interviews and academic events.'))+section(title(L('Tribuna Universitaria · Artículos de opinión','University opinion columns'))+tribunaCards())+section(title(L('Prensa y radio','Press and radio'))+newsCards(news.length,true))+section(title(L('Vida académica y colaboración institucional','Academic life and institutional collaboration'))+`<div class="grid institutional-photo">${graduationCard()}${ximenezCard()}</div>`)+section(title(L('Congresos y encuentros','Conferences and meetings'))+`<div class="grid">${card('acede-grupo.webp',L('Workshop Estrategia ACEDE','ACEDE Strategy Workshop'),L('Córdoba, 5 y 6 de febrero de 2026.','Córdoba, 5 and 6 February 2026.'),'#transferencia',L('Galería','Gallery'))}${card('simposio-mesa.webp',L('Simposio Nacional Madera, FP y Futuro','National wood industry symposium'),L('Córdoba, 25 de noviembre de 2026.','Córdoba, 25 November 2026.'),'#transferencia',L('Galería','Gallery'))}${card('ponencia-cadiz.webp',L('Ponencia académica','Academic presentation'),L('Universidad de Cádiz. Estrategia e internacionalización empresarial.','University of Cádiz. Business strategy and internationalisation.'))}${card('congreso-nosotros-proponemos.webp',L('III Congreso «¡Nosotros proponemos!»','3rd “We Propose!” Congress'),L('Almagro · 17–20 de abril de 2024. Ciudadanía, sostenibilidad e innovación en la educación.','Almagro · 17–20 April 2024. Citizenship, sustainability and innovation in education.'))}${card('congreso-acede-barcelona.webp',L('Congreso ACEDE · Barcelona','ACEDE Conference · Barcelona'),L('Asistencia al congreso de ACEDE en Barcelona, junio de 2022. Encuentro con colegas académicos.','Attendance at the ACEDE conference in Barcelona, June 2022. Meeting with academic colleagues.'))}</div>`,true)+extraConferences()+section(title(L('Workshop de Valencia','Valencia Workshop'),L('Asistencia a un encuentro académico y fotografías con otros participantes.','Attendance at an academic meeting and photographs with fellow participants.'))+`<div class="grid">${card('workshop-valencia-grupo.webp',L('Encuentro académico en Valencia','Academic meeting in Valencia'),L('Fotografía con participantes del workshop.','Photograph with workshop participants.'))}${card('workshop-valencia.webp',L('Workshop de Valencia','Valencia Workshop'),L('Encuentro con colegas académicos.','Meeting with academic colleagues.'))}</div>`,true)+agendaOnly();}
function contactPage(){return head(L('Contacto y colaboración','Contact and collaboration'),L('Abierto a colaboraciones científicas, proyectos de transferencia y actividad académica.','Open to research collaborations, knowledge transfer projects and academic activity.'))+section(`<div class="split"><div class="panel"><img class="contact-portrait" src="media-retrato-claustro.webp" alt="Miguel González-Mohíno en la Universidad de Córdoba" loading="lazy"><h3>Miguel González-Mohíno Sánchez</h3><p>${L('Área de Organización de Empresas','Business Organization')}</p><p>${L('Facultad de Derecho y Ciencias Económicas y Empresariales · Universidad de Córdoba','Faculty of Law and Economics and Business · University of Córdoba')}</p><p><a href="mailto:td2gosam@uco.es">td2gosam@uco.es</a></p><div class="actions">${btn('mailto:td2gosam@uco.es',L('Enviar correo','Send email'))}${btn('cv.html',L('CV académico','Academic CV'),true)}</div></div><div class="panel"><h3>${L('Perfiles académicos y profesionales','Academic and professional profiles')}</h3>${profiles.map(([n,u])=>`<p>${external(u,n,'textlink')}</p>`).join('')}<p>ORCID: 0000-0003-0849-276X</p></div></div>`)+contactInteractive();}
const pages={inicio:home,trayectoria:careerPage,investigacion:researchPage,docencia:teachingPage,transferencia:transferPage,premios:awardsPage,actualidad:newsPage,recursos:resourcesPage,contacto:contactPage};
function render(){let [route,query]=location.hash.slice(1).split('?');let sub=new URLSearchParams(query||'').get('tab');if(legacyTabs[route]){[route,sub]=legacyTabs[route];history.replaceState(null,'','#'+route+'?tab='+sub)}if(route==='trayectoria'&&sub==='contacto'){route='contacto';sub=null;history.replaceState(null,'','#contacto')}if(!pages[route])route='inicio';document.documentElement.lang=lang;document.body.classList.toggle('dark',dark);$('#language').textContent=lang==='es'?'EN':'ES';$('#theme').textContent=dark?'☀':'☾';$('#nav').innerHTML=navItems.map(([k,a,b])=>`<a href="#${k}" ${k===route?'class="active" aria-current="page"':''}>${L(a,b)}</a>`).join('');$('#nav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');$('#main').innerHTML=sectionPage(route);buildSubtabs(route,sub);$('#footer').innerHTML=`<div class="wrap"><div><strong>Miguel González-Mohíno Sánchez</strong><p>${L('Universidad de Córdoba · Organización de Empresas','University of Córdoba · Business Organization')}</p><p>© 2026 · ${L('Web académica personal','Personal academic website')}</p></div>${profileLinks()}<a class="footer-contact" href="#contacto">${L('Contacto','Contact')}</a></div>`;document.title=navItems.find(n=>n[0]===route)[lang==='es'?1:2]+' | Miguel González-Mohíno Sánchez';if(route==='investigacion'){let update=()=>{let q=$('#pubSearch').value.toLowerCase(),f=$('#pubFilter').value;let order=$('#pubOrder').value,r=$('#pubRank').value;let matches=(order==='recent'?pubs:impactPubs).filter(p=>(!f||p[3]===f)&&(order!=='q1'||journalQ1[p[2]])&&matchesRank(p[2],r)&&p.join(' ').toLowerCase().includes(q));$('#pubCount').textContent=matches.length+' '+L('artículos','articles');$('#pubList').innerHTML=matches.length?pubList(matches):`<p>${L('No se encontraron publicaciones.','No publications found.')}</p>`};$('#pubSearch').oninput=update;$('#pubFilter').onchange=update;$('#pubOrder').onchange=update;$('#pubRank').onchange=update;document.querySelectorAll('.rank-cell').forEach(b=>b.onclick=()=>{$('#pubRank').value=b.dataset.rank;update();$('#pubRank').scrollIntoView({block:'center',behavior:'smooth'})});}initExplore(route);window.scrollTo(0,0)}
$('#language').onclick=()=>{lang=lang==='es'?'en':'es';localStorage.setItem('mg-language',lang);render()};$('#theme').onclick=()=>{dark=!dark;localStorage.setItem('mg-theme',dark?'dark':'light');document.body.classList.toggle('dark',dark);$('#theme').textContent=dark?'☀':'☾'};$('#menuToggle').onclick=()=>{let open=$('#nav').classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open))};document.addEventListener('click',e=>{let b=e.target.closest('[data-photo]');if(b){$('#largeImg').src=A+b.dataset.photo;$('#largeImg').alt=b.dataset.caption;$('#caption').textContent=b.dataset.caption;$('#lightbox').showModal()}});$('#close').onclick=()=>$('#lightbox').close();$('#lightbox').onclick=e=>{if(e.target===$('#lightbox'))$('#lightbox').close()};window.addEventListener('hashchange',render);render();
