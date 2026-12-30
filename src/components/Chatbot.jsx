import { useEffect, useRef, useState } from 'react';
import { perfil } from '../perfil.js';

const normalize = value => value
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

export default function Chatbot({ t, proyectos }) {
  const chat = t.chatbot;
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState(() => [{
    rol: 'bot',
    texto: chat.bienvenida
  }]);
  const finalChat = useRef(null);

  useEffect(() => {
    setMensajes(actuales => {
      if (actuales.length !== 1 || actuales[0].rol !== 'bot') return actuales;
      return [{ rol: 'bot', texto: chat.bienvenida }];
    });
  }, [chat.bienvenida]);

  useEffect(() => {
    finalChat.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensajes]);

  const responder = texto => {
    const consulta = normalize(texto);

    if (/hola|buenas|hey|hi|hello|bonjour|salut|ciao|buongiorno|buonasera|hallo|guten tag|guten morgen/.test(consulta)) {
      return chat.saludo;
    }

    if (/proyecto|trabajo|portafolio|portfolio|mecatix|nass|timecheck|projet|travail|progetti|progetto|lavoro|projekt|arbeit/.test(consulta)) {
      const nombres = proyectos.slice(0, 8).map(proyecto => proyecto.nombre).join(', ');
      return chat.proyectos(nombres);
    }

    if (/habilidad|abilit|tecnolog|stack|react|php|mysql|javascript|html|css|git|competenc|technologie|competen|kenntnis|fahigkeit/.test(consulta)) {
      return chat.habilidades;
    }

    if (/quien|perfil|sobre|estudiante|formacion|educacion|universidad|carrera|who|about|student|formation|education|profil|etudiant|universite|studium|bildung|chi|qui|studente|formazione|wer|uber|ausbildung/.test(consulta)) {
      return chat.perfil;
    }

    if (/cv|curriculum|hoja de vida|resume|lebenslauf/.test(consulta)) {
      return perfil.curriculum ? chat.cvDisponible : chat.cvPendiente;
    }

    if (/contact|correo|email|linkedin|github|hablar|oportunidad|kontakt|contacter|contatt|parlare/.test(consulta)) {
      return chat.contacto({ correo: perfil.correo, github: perfil.github });
    }

    return chat.respuestaPredeterminada;
  };

  const enviar = (event, textoDirecto) => {
    event?.preventDefault();
    const texto = (textoDirecto ?? mensaje).trim();
    if (!texto) return;

    setMensajes(actuales => [
      ...actuales,
      { rol: 'usuario', texto },
      { rol: 'bot', texto: responder(texto) }
    ]);
    setMensaje('');
  };

  return (
    <div className="chatbot">
      {abierto && (
        <section className="chat-panel" aria-label={chat.ariaLabel}>
          <header className="chat-header">
            <div className="chat-agent">
              <img className="chat-avatar" src={`${import.meta.env.BASE_URL}robot-assistant.svg`} alt="" />
              <div className="chat-agent-copy">
                <strong>{chat.asistente}</strong>
                <span><i className="chat-status" aria-hidden="true"/>{chat.disponible}</span>
              </div>
            </div>
            <button className="chat-close" type="button" onClick={() => setAbierto(false)} aria-label={chat.cerrar}>×</button>
          </header>
          <div className="chat-messages" aria-live="polite">
            <div className="chat-date">{chat.hoy}</div>
            {mensajes.map((item, indice) => (
              <div className={`chat-row ${item.rol}`} key={`${item.rol}-${indice}`}>
                {item.rol === 'bot' && <img className="chat-mini-avatar" src={`${import.meta.env.BASE_URL}robot-assistant.svg`} alt="" />}
                <div className={`chat-message ${item.rol}`}>{item.texto}</div>
              </div>
            ))}
            <div ref={finalChat}/>
          </div>
          {mensajes.length === 1 && (
            <div className="chat-suggestions">
              {chat.sugerencias.map(sugerencia => (
                <button type="button" key={sugerencia} onClick={event => enviar(event, sugerencia)}>{sugerencia}<span aria-hidden="true">↗</span></button>
              ))}
            </div>
          )}
          <form className="chat-form" onSubmit={enviar}>
            <label className="sr-only" htmlFor="chat-message">{chat.escribir}</label>
            <input
              id="chat-message"
              value={mensaje}
              onChange={event => setMensaje(event.target.value)}
              placeholder={chat.placeholder}
            />
            <button type="submit" aria-label={chat.enviar}>↑</button>
          </form>
        </section>
      )}
      <button
        className="chat-toggle"
        type="button"
        onClick={() => setAbierto(actual => !actual)}
        aria-expanded={abierto}
        aria-label={chat.abrir}
      >
        {abierto ? '×' : (
          <img src={`${import.meta.env.BASE_URL}robot-assistant.svg`} alt="" />
        )}
      </button>
    </div>
  );
}
