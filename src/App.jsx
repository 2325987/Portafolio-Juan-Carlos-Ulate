import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Chatbot from './components/Chatbot.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectRequest from './components/ProjectRequest.jsx';
import { fetchGitHubProjects } from './githubProjects.js';
import { perfil } from './perfil.js';
import { textos } from './textos.js';

export default function App() {
  const [idioma, setIdioma] = useState(() => {
    const guardado = localStorage.getItem('portafolio-idioma');
    return Object.prototype.hasOwnProperty.call(textos, guardado) ? guardado : 'es';
  });
  const [solicitudAbierta, setSolicitudAbierta] = useState(() => window.location.hash === '#solicitud');
  const [oscuro, setOscuro] = useState(() => localStorage.getItem('portafolio-tema') === 'oscuro');
  const [fotoCargada, setFotoCargada] = useState(true);
  const [proyectos, setProyectos] = useState(perfil.proyectos);
  const [cargandoProyectos, setCargandoProyectos] = useState(true);
  const [errorProyectos, setErrorProyectos] = useState('');
  const [intentoProyectos, setIntentoProyectos] = useState(0);
  const carruselProyectos = useRef(null);
  const [reproduccionCarrusel, setReproduccionCarrusel] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [interaccionCarrusel, setInteraccionCarrusel] = useState(false);
  const t = textos[idioma];

  useEffect(() => {
    document.documentElement.lang = idioma;
    document.documentElement.dataset.theme = oscuro ? 'dark' : 'light';
    localStorage.setItem('portafolio-idioma', idioma);
    localStorage.setItem('portafolio-tema', oscuro ? 'oscuro' : 'claro');
  }, [idioma, oscuro]);

  useEffect(() => {
    const sincronizarPantalla = () => setSolicitudAbierta(window.location.hash === '#solicitud');
    window.addEventListener('hashchange', sincronizarPantalla);
    return () => window.removeEventListener('hashchange', sincronizarPantalla);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setCargandoProyectos(true);
    setErrorProyectos('');

    fetchGitHubProjects('2325987', perfil.proyectos, controller.signal)
      .then(proyectosActualizados => {
        setProyectos(proyectosActualizados);
        setCargandoProyectos(false);
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        setErrorProyectos(error instanceof Error ? error.message : 'Unexpected error.');
        setCargandoProyectos(false);
      });

    return () => controller.abort();
  }, [intentoProyectos]);

  const moverCarrusel = useCallback(direccion => {
    const carrusel = carruselProyectos.current;
    const tarjeta = carrusel?.firstElementChild;
    if (!carrusel || !tarjeta) return;

    const espacio = parseFloat(window.getComputedStyle(carrusel).columnGap) || 0;
    const paso = tarjeta.getBoundingClientRect().width + espacio;
    const maximo = carrusel.scrollWidth - carrusel.clientWidth;
    const destino = carrusel.scrollLeft + paso * direccion;
    const izquierda = destino > maximo
      ? (carrusel.scrollLeft < maximo - 1 ? maximo : 0)
      : destino < 0
        ? (carrusel.scrollLeft > 1 ? 0 : maximo)
        : destino;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    carrusel.scrollTo({ left: izquierda, behavior: reducido ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    if (!reproduccionCarrusel || interaccionCarrusel) return undefined;
    const temporizador = window.setInterval(() => moverCarrusel(1), 5000);
    return () => window.clearInterval(temporizador);
  }, [moverCarrusel, reproduccionCarrusel, interaccionCarrusel]);

  const abrirSolicitud = () => {
    window.location.hash = 'solicitud';
    setSolicitudAbierta(true);
    window.scrollTo(0, 0);
  };
  const volverAlPortafolio = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setSolicitudAbierta(false);
    window.scrollTo(0, 0);
  };

  if (solicitudAbierta) {
    return <ProjectRequest t={t} perfil={perfil} onVolver={volverAlPortafolio}/>;
  }

  const recurso = archivo => import.meta.env.BASE_URL + archivo;
  return (
    <>
      <Header t={t} idioma={idioma} cambiarIdioma={setIdioma} oscuro={oscuro} cambiarTema={() => setOscuro(o => !o)}/>
      <main>
        <section className="hero container" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"/>{t.etiqueta}</p>
            <p className="greeting">{t.saludo}</p>
            <h1>{t.titular}</h1>
            <p className="hero-description">{t.presentacion}</p>
            <div className="hero-actions">
              <a className="btn primary" href="#proyectos">{t.verProyectos} <span aria-hidden="true">↘</span></a>
              <a className="btn outline" href="#contacto">{t.contacto}</a>
              {perfil.curriculum && <a className="btn outline" href={recurso(perfil.curriculum)} download>{t.cv}</a>}
            </div>
          </div>
          <div className="hero-profile">
            <div className="profile-art">
              <div className="art-grid"/>
              <div className="art-ring ring-one"/><div className="art-ring ring-two"/>
              {perfil.foto && fotoCargada ? <img className="portrait" src={recurso(perfil.foto)} alt={perfil.nombre} onError={() => setFotoCargada(false)}/> : <div className="monogram" aria-hidden="true">JC<span>.</span></div>}
              <span className="art-mark" aria-hidden="true">/ /</span>
              <span className="art-bottom" aria-hidden="true">&lt; / &gt;</span>
            </div>
            <div className="profile-caption"><div><h2>{perfil.nombre}</h2><p>{t.tarjeta}</p></div><span>{t.ubicacion}</span></div>
          </div>
        </section>
        <section
          className="projects-section container"
          id="proyectos"
          onMouseEnter={() => setInteraccionCarrusel(true)}
          onMouseLeave={event => {
            if (!event.currentTarget.contains(document.activeElement)) setInteraccionCarrusel(false);
          }}
          onFocus={() => setInteraccionCarrusel(true)}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
              setInteraccionCarrusel(false);
            }
          }}
        >
          <div className="section-heading">
            <div><h2>{t.proyectos}</h2><p>{t.proyectosIntro}</p></div>
            <span className="section-line"/>
            <div className="project-carousel-controls">
              <button type="button" aria-label={t.proyectosAnterior} onClick={() => moverCarrusel(-1)}>←</button>
              <button type="button" aria-label={t.proyectosSiguiente} onClick={() => moverCarrusel(1)}>→</button>
              <button
                type="button"
                aria-label={reproduccionCarrusel ? t.carruselPausar : t.carruselReanudar}
                aria-pressed={!reproduccionCarrusel}
                onClick={() => setReproduccionCarrusel(actual => !actual)}
              >
                {reproduccionCarrusel ? 'Ⅱ' : '▶'}
              </button>
            </div>
          </div>
          {cargandoProyectos && <p className="project-status" role="status">{t.proyectosCargando}</p>}
          {errorProyectos && (
            <div className="project-load-error" role="alert">
              <span>{t.proyectosError}: {errorProyectos}</span>
              <button type="button" onClick={() => setIntentoProyectos(intento => intento + 1)}>{t.proyectosReintentar}</button>
            </div>
          )}
          <div className="project-grid" ref={carruselProyectos} role="region" aria-label={t.proyectos} tabIndex="0">
            {proyectos.map(p => <ProjectCard key={p.id} proyecto={p} idioma={idioma} t={t}/>)}
          </div>
        </section>
        <section id="sobre-mi" className="about-section">
          <div className="container about-grid">
            <div><h2>{t.sobre}</h2><p className="about-copy">{t.sobreTexto}</p><div className="education"><span className="education-mark" aria-hidden="true">↗</span><div><h3>{t.educacion}</h3><div className="education-records"><div><strong>{t.bachiller}</strong></div><div><strong>{t.carrera}</strong><p>{t.universidad} · {t.estado}</p></div></div></div></div></div>
            <div className="skills"><h2>{t.habilidades}</h2>{[[t.frontend,['React','JavaScript','HTML5','CSS3']],[t.backend,['PHP','MySQL','SQL Server']],[t.herramientas,['Git','GitHub','Vite','UML','Azure']]].map(([grupo, etiquetas]) => <div className="skill-group" key={grupo}><h3>{grupo}</h3><ul className="tags">{etiquetas.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
          </div>
        </section>
        <section className="container contact-section" id="contacto">
          <div className="contact-card"><div><h2>{t.contactoTitulo}</h2><p>{t.contactoTexto}</p></div><div className="contact-actions">
            <button className="btn contact-btn" type="button" onClick={abrirSolicitud}>{t.solicitud.boton} ↗</button>
            {perfil.github && <a className="contact-github" href={perfil.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {perfil.linkedin && <a className="btn contact-btn" href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            {perfil.correo && (
              <button className="btn contact-btn" type="button" onClick={abrirSolicitud}>
                {t.correo} ↗
              </button>
            )}
          </div></div>
        </section>
      </main>
      <footer className="container footer"><span>© {new Date().getFullYear()} {perfil.nombre}. {t.derechos}</span><a href="#inicio">{t.arriba} ↑</a></footer>
      <Chatbot t={t} proyectos={proyectos}/>
    </>
  );
}
