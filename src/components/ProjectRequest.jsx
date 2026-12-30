import { useRef, useState } from 'react';

const formularioInicial = {
  nombre: '',
  correo: '',
  whatsapp: '',
  tipo: '',
  idea: '',
  objetivo: '',
  funcionalidades: '',
  usuarios: '',
  estilo: '',
  plazo: '0',
  presupuesto: ''
};

export default function ProjectRequest({ t, perfil, onVolver }) {
  const solicitud = t.solicitud;
  const formularioRef = useRef(null);
  const [formulario, setFormulario] = useState(formularioInicial);
  const [estadoEnvio, setEstadoEnvio] = useState('idle');
  const tipoProyecto = formulario.tipo || solicitud.noIndicado;
  const plazoProyecto = solicitud.plazoOpciones[Number(formulario.plazo)];
  const lineas = [
    `${solicitud.nombre}: ${formulario.nombre}`,
    `${solicitud.email}: ${formulario.correo}`,
    `${solicitud.whatsapp}: ${formulario.whatsapp || solicitud.noIndicado}`,
    `${solicitud.tipoProyecto}: ${tipoProyecto}`,
    `${solicitud.idea}: ${formulario.idea}`,
    `${solicitud.objetivo}: ${formulario.objetivo}`,
    `${solicitud.funcionalidades}: ${formulario.funcionalidades}`,
    `${solicitud.usuarios}: ${formulario.usuarios || solicitud.noIndicado}`,
    `${solicitud.estilo}: ${formulario.estilo || solicitud.noIndicado}`,
    `${solicitud.plazo}: ${plazoProyecto}`,
    `${solicitud.presupuesto}: ${formulario.presupuesto || solicitud.noIndicado}`
  ];
  const mensaje = `${solicitud.detalleSolicitud}\n\n${lineas.join('\n')}`;
  const whatsappUrl = `https://wa.me/${perfil.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;

  const actualizarCampo = event => {
    const { name, value } = event.target;
    setFormulario(actual => ({ ...actual, [name]: value }));
  };

  const enviarCorreo = async event => {
    event.preventDefault();
    if (!formularioRef.current?.reportValidity()) return;

    setEstadoEnvio('sending');
    try {
      const respuesta = await fetch(`https://formsubmit.co/ajax/${perfil.correo}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: solicitud.asunto,
          _template: 'table',
          _captcha: false,
          _replyto: formulario.correo,
          nombre: formulario.nombre,
          correo: formulario.correo,
          whatsapp: formulario.whatsapp || solicitud.noIndicado,
          tipo: tipoProyecto,
          idea: formulario.idea,
          objetivo: formulario.objetivo,
          funcionalidades: formulario.funcionalidades,
          usuarios: formulario.usuarios || solicitud.noIndicado,
          estilo: formulario.estilo || solicitud.noIndicado,
          plazo: plazoProyecto,
          presupuesto: formulario.presupuesto || solicitud.noIndicado,
          mensaje
        })
      });

      const datos = await respuesta.json().catch(() => null);
      if (!respuesta.ok || datos?.success === false) throw new Error('No se pudo enviar.');

      setEstadoEnvio('success');
      setFormulario(formularioInicial);
    } catch {
      setEstadoEnvio('error');
    }
  };

  return (
    <main className="request-page">
      <div className="request-shell">
        <button className="btn outline request-back" type="button" onClick={onVolver}>
          <span aria-hidden="true">←</span> {solicitud.volver}
        </button>
        <header className="request-heading">
          <p className="eyebrow">{solicitud.etiqueta}</p>
          <h1>{solicitud.titulo}</h1>
          <p>{solicitud.introduccion}</p>
        </header>
        <form className="request-form" ref={formularioRef} onSubmit={enviarCorreo}>
          <div className="request-grid">
            <label className="request-field">
              <span>{solicitud.nombre} *</span>
              <input name="nombre" autoComplete="name" maxLength="80" required value={formulario.nombre} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.email} *</span>
              <input name="correo" type="email" autoComplete="email" maxLength="120" required value={formulario.correo} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.whatsapp}</span>
              <input name="whatsapp" type="tel" autoComplete="tel" maxLength="30" value={formulario.whatsapp} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.tipoProyecto} *</span>
              <select name="tipo" value={formulario.tipo} required onChange={actualizarCampo}>
                <option value="" disabled>{solicitud.tipoPlaceholder}</option>
                {solicitud.tipoOpciones.map(opcion => <option value={opcion} key={opcion}>{opcion}</option>)}
              </select>
            </label>
            <label className="request-field request-field-wide">
              <span>{solicitud.idea} *</span>
              <textarea name="idea" placeholder={solicitud.ideaPlaceholder} maxLength="700" required value={formulario.idea} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.objetivo} *</span>
              <textarea name="objetivo" placeholder={solicitud.objetivoPlaceholder} maxLength="400" required value={formulario.objetivo} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.funcionalidades} *</span>
              <textarea name="funcionalidades" placeholder={solicitud.funcionalidadesPlaceholder} maxLength="600" required value={formulario.funcionalidades} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.usuarios}</span>
              <textarea name="usuarios" placeholder={solicitud.usuariosPlaceholder} maxLength="300" value={formulario.usuarios} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.estilo}</span>
              <textarea name="estilo" placeholder={solicitud.estiloPlaceholder} maxLength="300" value={formulario.estilo} onChange={actualizarCampo} />
            </label>
            <label className="request-field">
              <span>{solicitud.plazo}</span>
              <select name="plazo" value={formulario.plazo} onChange={actualizarCampo}>
                {solicitud.plazoOpciones.map((opcion, indice) => <option value={indice} key={opcion}>{opcion}</option>)}
              </select>
            </label>
            <label className="request-field">
              <span>{solicitud.presupuesto}</span>
              <input name="presupuesto" placeholder={solicitud.presupuestoPlaceholder} maxLength="100" value={formulario.presupuesto} onChange={actualizarCampo} />
            </label>
          </div>
          <div className="request-actions">
            <p>{solicitud.avisoEnvio}</p>
            <div>
              <button className="btn primary" type="submit" disabled={estadoEnvio === 'sending'}>
                {estadoEnvio === 'sending' ? solicitud.enviando : solicitud.enviarCorreo}
              </button>
              <a className="btn outline" href={whatsappUrl} target="_blank" rel="noreferrer">{solicitud.enviarWhatsApp}</a>
            </div>
            {estadoEnvio === 'success' && <p className="request-status success" role="status">{solicitud.envioExito}</p>}
            {estadoEnvio === 'error' && <p className="request-status error" role="alert">{solicitud.envioError}</p>}
          </div>
        </form>
      </div>
    </main>
  );
}
