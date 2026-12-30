import { useRef, useState } from 'react';

const traducir = (valores, idioma) => valores[idioma] ?? valores.en ?? valores.es ?? '';

function ProjectVisual({ proyecto, idioma, t }) {
  const { id } = proyecto;
  return (
    <div className={'project-visual ' + id}>
      {proyecto.imagen ? (
        <img
          className={`project-image${proyecto.imagen.ajuste === 'contain' ? ' contain' : ''}`}
          src={proyecto.imagen.src}
          alt={traducir(proyecto.imagen.alt, idioma)}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="visual-placeholder" role="img" aria-label={t.concepto}>
          <div className="visual-window">
            <div className="window-bar"><i/><i/><i/><span>{id === 'nass' ? 'NASS / SPACE' : proyecto.nombre.toUpperCase()}</span></div>
            {id === 'mecatix' ? <div className="dashboard"><div className="dash-nav"><b>M.</b><i/><i/><i/><i/></div><div className="dash-body"><div className="mock-title">Mecatix</div><div className="mock-stats"><span/><span/><span/></div><div className="mock-chart">{[30, 58, 43, 82, 65, 92, 70].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div><div className="mock-lines"><i/><i/></div></div></div> :
            id === 'nass' ? <div className="space-scene"><div className="planet"/><div className="orbit"/><div className="space-text"><small>EXPLORE</small><strong>Beyond<br/>Earth.</strong><span/></div></div> :
            <div className="time-scene"><div className="mock-title">TimeCheck</div><div className="calendar-header"><span/><span/></div><div className="calendar">{Array.from({length:21},(_,i)=><i key={i} className={[2,6,9,12,17].includes(i)?'active':''}/>)}</div><div className="mock-lines"><i/><i/></div></div>}
          </div>
        </div>
      )}
      <span className={`visual-caption${proyecto.imagen ? ' image-caption' : ''}`}>
        {proyecto.imagen ? t.vistaProyecto : t.concepto}
      </span>
    </div>
  );
}

export default function ProjectCard({ proyecto, idioma, t }) {
  const dialogo = useRef(null);
  const [ampliado, setAmpliado] = useState(false);
  const textoEnlace = proyecto.tipoEnlace === 'repositorio' ? t.verRepositorio : t.verProyecto;
  const tipo = traducir(proyecto.tipo, idioma);
  const descripcion = traducir(proyecto.descripcion, idioma);
  const detalles = traducir(proyecto.detalles, idioma);
  return (
    <article className={`project-card${ampliado ? ' expanded' : ''}`}>
      <button
        className="project-preview-toggle"
        type="button"
        aria-expanded={ampliado}
        aria-label={ampliado ? t.reducirProyecto : t.ampliarProyecto}
        onClick={() => setAmpliado(actual => !actual)}
      >
        <ProjectVisual proyecto={proyecto} idioma={idioma} t={t} />
        <span className="project-preview-hint" aria-hidden="true">
          {ampliado ? t.reducirProyecto : t.ampliarProyecto}
        </span>
      </button>
      <div
        className="project-content"
        onClick={event => {
          if (event.target.closest('button, a')) return;
          setAmpliado(actual => !actual);
        }}
      >
        <p className="project-type">{tipo}</p>
        <h3>{proyecto.nombre}</h3>
        <p className="project-description">{descripcion}</p>
        <ul className="tags">{proyecto.tecnologias.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <div className="project-links">
          <button className="text-link" onClick={() => dialogo.current.showModal()}>{t.detalles} <span aria-hidden="true">↗</span></button>
          {proyecto.enlace && <a className="text-link secondary-link" href={proyecto.enlace} target="_blank" rel="noreferrer">{textoEnlace} ↗</a>}
        </div>
      </div>
      <dialog ref={dialogo} aria-labelledby={'titulo-' + proyecto.id} onClick={e => { if(e.target === dialogo.current) dialogo.current.close(); }}>
        <div className="dialog-inner">
          <button className="dialog-close" aria-label={t.cerrar} onClick={() => dialogo.current.close()}>×</button>
          <p className="project-type">{tipo}</p>
          <h2 id={'titulo-' + proyecto.id}>{proyecto.nombre}</h2>
          <p>{descripcion}</p>
          <ul className="detail-list">{detalles.map(item => <li key={item}>{item}</li>)}</ul>
          {proyecto.enlace && <a className="btn primary" href={proyecto.enlace} target="_blank" rel="noreferrer">{textoEnlace} ↗</a>}
        </div>
      </dialog>
    </article>
  );
}
