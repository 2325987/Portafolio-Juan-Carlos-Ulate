import { useState } from 'react';

export default function Header({ t, idioma, cambiarIdioma, oscuro, cambiarTema }) {
  const [menu, setMenu] = useState(false);
  const secciones = ['inicio', 'proyectos', 'sobre-mi', 'contacto'];
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="Juan Carlos Ulate"><span>JC<span className="brand-dot">.</span></span><span className="brand-name">Juan Carlos Ulate</span></a>
        <nav className={menu ? 'nav open' : 'nav'} aria-label={t.menu}>
          {secciones.map((seccion, i) => <a key={seccion} href={'#' + seccion} onClick={() => setMenu(false)}>{t.nav[i]}</a>)}
        </nav>
        <div className="header-actions">
          <select className="language" value={idioma} onChange={event => cambiarIdioma(event.target.value)} aria-label={t.idioma}>
            <option value="es">Español</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="it">Italiano</option>
            <option value="de">Deutsch</option>
          </select>
          <button className="theme-button" onClick={cambiarTema} aria-label={t.tema} title={t.tema}>{oscuro ? '☀' : '☾'}</button>
          <button className="menu-button" aria-expanded={menu} aria-label={t.menu} onClick={() => setMenu(!menu)}>{menu ? '×' : '☰'}</button>
        </div>
      </div>
    </header>
  );
}
