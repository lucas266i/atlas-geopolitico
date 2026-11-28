const sources = [
 ['BBC News Mundo','https://www.bbc.com/mundo','Global','Diplomacia','Español','Medio','Cobertura internacional con contexto y explicaciones para lectores hispanohablantes.'],
 ['Reuters','https://www.reuters.com/world/','Global','Diplomacia','Inglés','Agencia','Últimas noticias sobre gobiernos, elecciones, conflictos y relaciones internacionales.'],
 ['El Orden Mundial','https://elordenmundial.com/','Global','Diplomacia','Español','Análisis','Mapas y explicadores para entender las relaciones internacionales.'],
 ['Associated Press','https://apnews.com/world-news','Global','Conflictos','Inglés','Agencia','Cobertura de actualidad internacional, con reportajes y noticias sobre conflictos y elecciones.'],
 ['France 24','https://www.france24.com/es/','Global','Diplomacia','Español','Medio','Noticias internacionales, entrevistas y reportajes en español.'],
 ['DW Español','https://www.dw.com/es/','Europa','Diplomacia','Español','Medio','Actualidad internacional desde Alemania, con cobertura europea y latinoamericana.'],
 ['El País Internacional','https://elpais.com/internacional/','Europa','Diplomacia','Español','Medio','Noticias y crónicas sobre política internacional y asuntos europeos.'],
 ['Euronews','https://es.euronews.com/','Europa','Economía','Español','Medio','Actualidad de la Unión Europea, política y economía.'],
 ['Real Instituto Elcano','https://www.realinstitutoelcano.org/','Europa','Seguridad','Español','Análisis','Investigación sobre política exterior, seguridad y el papel de España en el mundo.'],
 ['Americas Quarterly','https://www.americasquarterly.org/','América Latina','Economía','Inglés','Análisis','Análisis de política, economía e instituciones en América Latina.'],
 ['Agencia EFE','https://efe.com/mundo/','Global','Diplomacia','Español','Agencia','Despachos de actualidad internacional en español.'],
 ['El Espectador','https://www.elespectador.com/mundo/','América Latina','Diplomacia','Español','Medio','Cobertura internacional desde Colombia, con noticias de América y otras regiones.'],
 ['Al Jazeera English','https://www.aljazeera.com/','Oriente Medio','Conflictos','Inglés','Medio','Cobertura internacional con especial atención a Oriente Medio.'],
 ['Middle East Eye','https://www.middleeasteye.net/','Oriente Medio','Conflictos','Inglés','Medio','Noticias y análisis de política y conflictos en Oriente Medio y el norte de África.'],
 ['The Diplomat','https://thediplomat.com/','Asia-Pacífico','Seguridad','Inglés','Análisis','Relaciones internacionales, defensa y política en Asia-Pacífico.'],
 ['Nikkei Asia','https://asia.nikkei.com/','Asia-Pacífico','Economía','Inglés','Medio','Noticias y análisis sobre negocios, tecnología y política asiática.'],
 ['Africanews','https://www.africanews.com/','África','Diplomacia','Inglés','Medio','Cobertura política, económica y social de países africanos.'],
 ['RFI Afrique','https://www.rfi.fr/fr/afrique/','África','Conflictos','Francés','Medio','Noticias y entrevistas sobre política y sociedad en África.'],
 ['International Crisis Group','https://www.crisisgroup.org/','Global','Conflictos','Inglés','Análisis','Informes sobre conflictos armados y propuestas para prevenirlos o resolverlos.'],
 ['Noticias ONU','https://news.un.org/es/','Global','Ayuda humanitaria','Español','Institucional','Actualidad de Naciones Unidas sobre diplomacia, derechos humanos y crisis humanitarias.'],
 ['ReliefWeb','https://reliefweb.int/','Global','Ayuda humanitaria','Inglés','Institucional','Informes, mapas y actualizaciones de organizaciones humanitarias.'],
 ["BBC News", "https://www.bbc.com/news/world", "Global", "Diplomacia", "Inglés", "Medio", "Cobertura mundial de la BBC en inglés."],
 ["The Guardian", "https://www.theguardian.com/world", "Global", "Diplomacia", "Inglés", "Medio", "Noticias internacionales, crónicas y análisis de política mundial."],
 ["The New York Times", "https://www.nytimes.com/section/world", "Global", "Diplomacia", "Inglés", "Medio", "Reportajes y cobertura internacional de su sección World."],
 ["The Washington Post", "https://www.washingtonpost.com/world/", "Global", "Diplomacia", "Inglés", "Medio", "Periodismo internacional sobre gobiernos, conflictos y sociedad."],
 ["CNN International", "https://edition.cnn.com/world", "Global", "Diplomacia", "Inglés", "Medio", "Noticias y cobertura audiovisual de acontecimientos internacionales."],
 ["NPR", "https://www.npr.org/sections/world/", "Global", "Diplomacia", "Inglés", "Medio", "Noticias, entrevistas y reportajes internacionales en audio y texto."],
 ["PBS NewsHour", "https://www.pbs.org/newshour/world", "Global", "Diplomacia", "Inglés", "Medio", "Reportajes y entrevistas sobre asuntos internacionales."],
 ["CBC News", "https://www.cbc.ca/news/world", "Global", "Diplomacia", "Inglés", "Medio", "Actualidad internacional desde la radiodifusión pública canadiense."],
 ["ABC News Australia", "https://www.abc.net.au/news/world", "Global", "Diplomacia", "Inglés", "Medio", "Noticias mundiales de la radiodifusión pública de Australia."],
 ["Sky News", "https://news.sky.com/world", "Global", "Diplomacia", "Inglés", "Medio", "Noticias mundiales y cobertura audiovisual desde el Reino Unido."],
 ["Financial Times", "https://www.ft.com/world", "Global", "Economía", "Inglés", "Medio", "Política mundial, economía y relaciones comerciales."],
 ["The Economist", "https://www.economist.com/", "Global", "Economía", "Inglés", "Medio", "Análisis de política internacional, economía y mercados."],
 ["Bloomberg", "https://www.bloomberg.com/", "Global", "Economía", "Inglés", "Medio", "Cobertura de mercados, política económica y negocios internacionales."],
 ["CNBC", "https://www.cnbc.com/world/", "Global", "Economía", "Inglés", "Medio", "Mercados globales, empresas y decisiones de política económica."],
 ["The Wall Street Journal", "https://www.wsj.com/world", "Global", "Economía", "Inglés", "Medio", "Actualidad mundial con cobertura política, económica y empresarial."],
 ["RTVE Noticias", "https://www.rtve.es/noticias/", "Global", "Diplomacia", "Español", "Medio", "Actualidad internacional de la radiodifusión pública española."],
 ["RFI Español", "https://www.rfi.fr/es/", "Global", "Diplomacia", "Español", "Medio", "Noticias y entrevistas internacionales en español desde Francia."],
 ["CNN en Español", "https://cnnespanol.cnn.com/", "Global", "Diplomacia", "Español", "Medio", "Cobertura de noticias mundiales y latinoamericanas en español."],
 ["La Vanguardia Internacional", "https://www.lavanguardia.com/internacional", "Global", "Diplomacia", "Español", "Medio", "Crónicas y noticias internacionales desde Barcelona."],
 ["El Mundo Internacional", "https://www.elmundo.es/internacional.html", "Global", "Diplomacia", "Español", "Medio", "Actualidad política internacional y cobertura de conflictos."],
 ["El Tiempo", "https://www.eltiempo.com/mundo", "América Latina", "Diplomacia", "Español", "Medio", "Cobertura mundial y regional desde Colombia."],
 ["Infobae", "https://www.infobae.com/america/", "América Latina", "Diplomacia", "Español", "Medio", "Noticias de América y del mundo en español."],
 ["La Nación Argentina", "https://www.lanacion.com.ar/el-mundo/", "América Latina", "Diplomacia", "Español", "Medio", "Cobertura de política y sociedad internacional desde Argentina."],
 ["Clarín", "https://www.clarin.com/mundo/", "América Latina", "Diplomacia", "Español", "Medio", "Noticias internacionales y regionales desde Argentina."],
 ["El Universal México", "https://www.eluniversal.com.mx/mundo/", "América Latina", "Diplomacia", "Español", "Medio", "Actualidad internacional desde México."],
 ["La Jornada", "https://www.jornada.com.mx/", "América Latina", "Diplomacia", "Español", "Medio", "Noticias y opinión sobre México y acontecimientos internacionales."],
 ["El Comercio Perú", "https://elcomercio.pe/mundo/", "América Latina", "Diplomacia", "Español", "Medio", "Noticias mundiales con cobertura de América Latina."],
 ["La Tercera", "https://www.latercera.com/categoria/mundo/", "América Latina", "Diplomacia", "Español", "Medio", "Noticias y análisis de Estados Unidos, América Latina y otras regiones."],
 ["El Observador", "https://www.elobservador.com.uy/", "América Latina", "Diplomacia", "Español", "Medio", "Medio uruguayo con cobertura política y económica internacional."],
 ["Confidencial", "https://confidencial.digital/", "América Latina", "Diplomacia", "Español", "Medio", "Periodismo nicaragüense sobre política, derechos y migración."],
 ["Folha de S.Paulo", "https://www.folha.uol.com.br/", "América Latina", "Economía", "Portugués", "Medio", "Actualidad brasileña e internacional, con información política y económica."],
 ["Valor Econômico", "https://valor.globo.com/", "América Latina", "Economía", "Portugués", "Medio", "Economía y empresas desde Brasil, con seguimiento de mercados internacionales."],
 ["G1 Mundo", "https://g1.globo.com/mundo/", "América Latina", "Diplomacia", "Portugués", "Medio", "Noticias internacionales del portal brasileño de Globo."],
 ["InSight Crime", "https://insightcrime.org/es/", "América Latina", "Seguridad", "Español", "Análisis", "Investigación sobre crimen organizado y seguridad en América Latina y el Caribe."],
 ["CADAL", "https://www.cadal.org/", "América Latina", "Diplomacia", "Español", "Análisis", "Análisis de relaciones internacionales, democracia y derechos humanos."],
 ["CEPAL", "https://www.cepal.org/es", "América Latina", "Economía", "Español", "Institucional", "Estudios y datos sobre desarrollo y economía de América Latina y el Caribe."],
 ["OEA", "https://www.oas.org/es/", "América Latina", "Diplomacia", "Español", "Institucional", "Comunicados y documentos oficiales sobre democracia y cooperación hemisférica."],
 ["POLITICO Europe", "https://www.politico.eu/", "Europa", "Diplomacia", "Inglés", "Medio", "Política europea, instituciones de la UE y relaciones transatlánticas."],
 ["EUobserver", "https://euobserver.com/", "Europa", "Diplomacia", "Inglés", "Medio", "Periodismo sobre instituciones, políticas y debates de la Unión Europea."],
 ["Euractiv", "https://www.euractiv.com/", "Europa", "Diplomacia", "Inglés", "Medio", "Cobertura de políticas públicas y legislación de la Unión Europea."],
 ["The Kyiv Independent", "https://kyivindependent.com/", "Europa", "Diplomacia", "Inglés", "Medio", "Noticias de Ucrania y su relación con Europa y el resto del mundo."],
 ["The Moscow Times", "https://www.themoscowtimes.com/", "Europa", "Diplomacia", "Inglés", "Medio", "Actualidad política, económica y social de Rusia en inglés."],
 ["Le Monde International", "https://www.lemonde.fr/international/", "Europa", "Diplomacia", "Francés", "Medio", "Crónicas y análisis internacionales del diario francés."],
 ["Tagesschau", "https://www.tagesschau.de/ausland/", "Europa", "Diplomacia", "Alemán", "Medio", "Noticias internacionales de la radiodifusión pública alemana."],
 ["Der Spiegel", "https://www.spiegel.de/ausland/", "Europa", "Diplomacia", "Alemán", "Medio", "Reportajes y noticias sobre asuntos internacionales desde Alemania."],
 ["ANSA Mondo", "https://www.ansa.it/sito/notizie/mondo/mondo.shtml", "Europa", "Diplomacia", "Italiano", "Agencia", "Cobertura internacional en italiano de la agencia ANSA."],
 ["CIDOB", "https://www.cidob.org/", "Europa", "Diplomacia", "Español", "Análisis", "Investigación sobre política exterior, migración y gobernanza global."],
 ["ECFR", "https://ecfr.eu/", "Europa", "Seguridad", "Inglés", "Análisis", "Análisis de política exterior europea y seguridad internacional."],
 ["Al-Monitor", "https://www.al-monitor.com/", "Oriente Medio", "Diplomacia", "Inglés", "Medio", "Política, diplomacia y economía de Oriente Medio."],
 ["The National", "https://www.thenationalnews.com/", "Oriente Medio", "Diplomacia", "Inglés", "Medio", "Actualidad regional e internacional desde Emiratos Árabes Unidos."],
 ["Arab News", "https://www.arabnews.com/", "Oriente Medio", "Diplomacia", "Inglés", "Medio", "Noticias regionales e internacionales desde Arabia Saudita."],
 ["L'Orient Today", "https://today.lorientlejour.com/", "Oriente Medio", "Diplomacia", "Inglés", "Medio", "Cobertura en inglés de la política libanesa y regional."],
 ["Amwaj.media", "https://amwaj.media/", "Oriente Medio", "Diplomacia", "Inglés", "Medio", "Periodismo y análisis sobre Irán, Irak y la península arábiga."],
 ["The Times of Israel", "https://www.timesofisrael.com/", "Oriente Medio", "Conflictos", "Inglés", "Medio", "Cobertura de Israel, los territorios palestinos y la región."],
 ["Haaretz", "https://www.haaretz.com/", "Oriente Medio", "Conflictos", "Inglés", "Medio", "Periodismo y opinión sobre Israel y Oriente Medio en inglés."],
 ["+972 Magazine", "https://www.972mag.com/", "Oriente Medio", "Conflictos", "Inglés", "Medio", "Reportajes y análisis desde Israel y los territorios palestinos."],
 ["Middle East Institute", "https://www.mei.edu/", "Oriente Medio", "Seguridad", "Inglés", "Análisis", "Investigación sobre política, seguridad y economía de Oriente Medio."],
 ["NHK World-Japan", "https://www3.nhk.or.jp/nhkworld/en/news/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Noticias de Japón, Asia y el mundo en inglés."],
 ["The Japan Times", "https://www.japantimes.co.jp/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Política japonesa y actualidad internacional."],
 ["The Korea Herald", "https://www.koreaherald.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Actualidad de Corea del Sur y relaciones regionales."],
 ["CNA", "https://www.channelnewsasia.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Noticias asiáticas e internacionales desde Singapur."],
 ["The Straits Times", "https://www.straitstimes.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Cobertura de Singapur, Asia y la actualidad mundial."],
 ["South China Morning Post", "https://www.scmp.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Cobertura de China, Hong Kong y Asia en inglés."],
 ["Taipei Times", "https://www.taipeitimes.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Noticias de Taiwán y de sus relaciones internacionales."],
 ["The Hindu", "https://www.thehindu.com/news/international/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Cobertura internacional del diario indio."],
 ["Dawn", "https://www.dawn.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Noticias y análisis desde Pakistán sobre política regional e internacional."],
 ["The Jakarta Post", "https://www.thejakartapost.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Cobertura de Indonesia y el Sudeste Asiático en inglés."],
 ["Rappler", "https://www.rappler.com/", "Asia-Pacífico", "Diplomacia", "Inglés", "Medio", "Noticias sobre Filipinas, política regional y actualidad internacional."],
 ["Myanmar Now", "https://myanmar-now.org/en/", "Asia-Pacífico", "Conflictos", "Inglés", "Medio", "Periodismo sobre política, sociedad y conflicto en Myanmar."],
 ["Lowy Institute", "https://www.lowyinstitute.org/", "Asia-Pacífico", "Seguridad", "Inglés", "Análisis", "Análisis de política exterior australiana y del Indo-Pacífico."],
 ["AllAfrica", "https://allafrica.com/", "África", "Diplomacia", "Inglés", "Medio", "Selección de noticias de medios de distintos países africanos."],
 ["Nation Africa", "https://nation.africa/", "África", "Diplomacia", "Inglés", "Medio", "Noticias políticas y sociales de Kenia y África oriental."],
 ["The EastAfrican", "https://www.theeastafrican.co.ke/", "África", "Diplomacia", "Inglés", "Medio", "Política, integración regional y economía de África oriental."],
 ["Premium Times", "https://www.premiumtimesng.com/", "África", "Diplomacia", "Inglés", "Medio", "Periodismo desde Nigeria, con cobertura de política y sociedad."],
 ["Daily Maverick", "https://www.dailymaverick.co.za/", "África", "Diplomacia", "Inglés", "Medio", "Noticias, análisis e investigaciones desde Sudáfrica."],
 ["Mail & Guardian", "https://mg.co.za/", "África", "Diplomacia", "Inglés", "Medio", "Cobertura de Sudáfrica y otros países africanos."],
 ["Jeune Afrique", "https://www.jeuneafrique.com/", "África", "Diplomacia", "Francés", "Medio", "Política, economía y sociedad del continente africano."],
 ["The Africa Report", "https://www.theafricareport.com/", "África", "Economía", "Inglés", "Medio", "Cobertura de negocios, política y economía en África."],
 ["Sudan Tribune", "https://sudantribune.com/", "África", "Conflictos", "Inglés", "Medio", "Noticias de Sudán y Sudán del Sur sobre política, seguridad y conflicto."],
 ["Institute for Security Studies", "https://issafrica.org/", "África", "Seguridad", "Inglés", "Análisis", "Investigación sobre paz, crimen y seguridad en África."],
 ["Associated Press of Pakistan", "https://www.app.com.pk/", "Global", "Diplomacia", "Inglés", "Agencia", "Despachos de la agencia nacional de noticias de Pakistán."],
 ["Kyodo News", "https://english.kyodonews.net/", "Global", "Diplomacia", "Inglés", "Agencia", "Despachos en inglés de la agencia japonesa Kyodo."],
 ["Yonhap News Agency", "https://en.yna.co.kr/", "Global", "Diplomacia", "Inglés", "Agencia", "Despachos internacionales y cobertura de la península coreana."],
 ["Agence France-Presse", "https://www.afp.com/en", "Global", "Diplomacia", "Inglés", "Agencia", "Portal de la agencia internacional de noticias AFP."],
 ["Europa Press Internacional", "https://www.europapress.es/internacional/", "Global", "Diplomacia", "Español", "Agencia", "Despachos de actualidad internacional en español."],
 ["Foreign Affairs", "https://www.foreignaffairs.com/", "Global", "Diplomacia", "Inglés", "Análisis", "Ensayos y análisis de política exterior y relaciones internacionales."],
 ["Foreign Policy", "https://foreignpolicy.com/", "Global", "Diplomacia", "Inglés", "Análisis", "Reportajes, debates y análisis de política mundial."],
 ["Chatham House", "https://www.chathamhouse.org/", "Global", "Diplomacia", "Inglés", "Análisis", "Investigación sobre gobernanza y relaciones internacionales."],
 ["Carnegie Endowment", "https://carnegieendowment.org/", "Global", "Diplomacia", "Inglés", "Análisis", "Estudios de política exterior, gobernanza y tendencias regionales."],
 ["Brookings Institution", "https://www.brookings.edu/", "Global", "Diplomacia", "Inglés", "Análisis", "Investigación sobre políticas públicas, economía y asuntos globales."],
 ["Council on Foreign Relations", "https://www.cfr.org/", "Global", "Diplomacia", "Inglés", "Análisis", "Explicadores e investigación de política exterior y asuntos mundiales."],
 ["CSIS", "https://www.csis.org/", "Global", "Seguridad", "Inglés", "Análisis", "Investigación sobre defensa, tecnología, energía y seguridad internacional."],
 ["IISS", "https://www.iiss.org/", "Global", "Seguridad", "Inglés", "Análisis", "Análisis de defensa, estrategia y equilibrio militar."],
 ["SIPRI", "https://www.sipri.org/", "Global", "Seguridad", "Inglés", "Análisis", "Investigación y datos sobre armamento, gasto militar y conflictos."],
 ["Banco Mundial", "https://www.bancomundial.org/es/home", "Global", "Economía", "Español", "Institucional", "Datos e informes de desarrollo y economía internacional."],
 ["Fondo Monetario Internacional", "https://www.imf.org/es/Home", "Global", "Economía", "Español", "Institucional", "Perspectivas económicas, estadísticas e informes sobre políticas macroeconómicas."],
 ["OMC", "https://www.wto.org/indexsp.htm", "Global", "Economía", "Español", "Institucional", "Documentos, estadísticas y noticias oficiales sobre comercio mundial."],
 ["ACNUR", "https://www.acnur.org/", "Global", "Ayuda humanitaria", "Español", "Institucional", "Datos, informes y noticias sobre desplazamiento forzado y refugio."],
 ["Comité Internacional de la Cruz Roja", "https://www.icrc.org/es", "Global", "Ayuda humanitaria", "Español", "Institucional", "Información sobre conflictos, derecho humanitario y respuesta a crisis."],
 ["ACLED", "https://acleddata.com/", "Global", "Conflictos", "Inglés", "Análisis", "Datos, mapas y análisis de violencia política y protestas."]
];
const ids = ['region','topic','lang','kind'];
const filters = ids.map(id => document.getElementById(id));
const byId = id => document.getElementById(id);
const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
for (const [index, select] of filters.entries()) {
 const options = [...new Set(sources.map(source => source[index + 2]))].sort((a,b) => a.localeCompare(b,'es'));
 select.add(new Option('Todas las opciones',''));
 options.forEach(option => select.add(new Option(option,option)));
 select.addEventListener('change', render);
}
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('atlas-favoritos') || '[]')); } catch {}
let onlySaved = false;
const cards = byId('cards');
function node(tag, value, className) {
 const element = document.createElement(tag);
 element.textContent = value;
 if (className) element.className = className;
 return element;
}
function starState(button, name) {
 const has = favorites.has(name);
 button.textContent = has ? '★' : '☆';
 button.setAttribute('aria-pressed', String(has));
 button.setAttribute('aria-label', (has ? 'Quitar de favoritos: ' : 'Guardar en favoritos: ') + name);
}
function render() {
 const terms = normalize(byId('query').value).trim().split(/\s+/);
 const matching = sources.filter(source => (!onlySaved || favorites.has(source[0])) &&
   filters.every((select,index) => !select.value || select.value === source[index+2]) &&
   terms.every(term => normalize(source.join(' ')).includes(term)));
 byId('count').textContent = matching.length + (matching.length === 1 ? ' fuente' : ' fuentes') + (onlySaved ? ' en favoritos' : '');
 cards.replaceChildren();
 for (const [name,url,region,topic,lang,kind,description] of matching) {
   const card = node('article','','card');
   const head = node('div','','card-head');
   const star = node('button','','star');
   starState(star,name);
   star.addEventListener('click', () => {
     if (favorites.has(name)) favorites.delete(name);
     else favorites.add(name);
     try { localStorage.setItem('atlas-favoritos',JSON.stringify([...favorites])); } catch {}
     if (onlySaved) { render(); byId('saved').focus(); }
     else starState(star,name);
   });
   head.append(node('span',kind,'tag'),star);
   const link = node('a','Visitar fuente');
   link.href = url;
   link.target = '_blank';
   link.rel = 'noopener noreferrer';
   link.setAttribute('aria-label','Visitar ' + name + ' (nueva pestaña)');
   card.append(head,node('h3',name),node('div',[region,topic,lang].join(' · '),'meta'),node('p',description),link);
   cards.append(card);
 }
 if (!matching.length) cards.append(node('p',onlySaved && !favorites.size ? 'Guarda una fuente con la estrella para encontrarla aquí.' : 'Prueba con otra búsqueda o restablece los filtros.'));
}
byId('query').addEventListener('input',render);
byId('saved').addEventListener('click',event => {
 onlySaved = !onlySaved;
 event.currentTarget.setAttribute('aria-pressed',String(onlySaved));
 render();
 byId('directorio').scrollIntoView();
});
byId('reset').addEventListener('click',() => {
 byId('query').value = '';
 filters.forEach(select => { select.value = ''; });
 render();
});
render();
