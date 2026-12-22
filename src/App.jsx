import { useEffect, useState } from 'react'
import { semana, calentamientoGeneral, calentamientoPorDia } from './rutina.js'

const CLAVE = 'rutina-hechos'
const lunesActual = () => {
  const d = new Date()
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d.toDateString()
}
const leer = () => {
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE))
    return g?.semana === lunesActual() ? g.hechos : {}
  } catch { return {} }
}

export default function App() {
  const [activo, setActivo] = useState((new Date().getDay() + 6) % 7)
  const [hechos, setHechos] = useState(leer)
  const hoy = semana[activo]

  useEffect(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify({ semana: lunesActual(), hechos })) } catch {}
  }, [hechos])

  const total = hoy.ejercicios.length
  const listos = hoy.ejercicios.filter((item) => hechos[hoy.dia + item.Ejercicio]).length

  return (
    <main>
      <h1>Mi semana de entrenamiento</h1>
      <nav aria-label="Días">
        {semana.map((d, i) => (
          <button key={d.dia} aria-pressed={i === activo} onClick={() => setActivo(i)}>
            <span className="barra" style={{ height: 6 + d.carga * 18 }} />
            {d.corto}
          </button>
        ))}
      </nav>
      <section>
        <h2>{hoy.dia}: {hoy.foco}</h2>
        {total === 0 ? <p>Día libre. Duerme bien, el domingo juegas.</p> : (
          <>
            <h3>Calentamiento (15 min)</h3>
            <ol>
              {[...calentamientoGeneral, ...(calentamientoPorDia[hoy.dia] ?? [])].map(([nombre, series]) => (
                <li key={nombre}>{nombre}: <strong>{series}</strong></li>
              ))}
            </ol>
            <h3>Rutina</h3>
            <p>{listos} de {total} completados. Empieza por el calentamiento.</p>
            <ul className="lista-ejercicios">
              {hoy.ejercicios.map((item) => {
                const id = hoy.dia + item.Ejercicio
                return (
                  <li className={`tarjeta-ejercicio${hechos[id] ? ' hecho' : ''}`} key={id}>
                    <div className="cabecera-ejercicio">
                      <h4>{item.Ejercicio}</h4>
                      <div className="controles-ejercicio">
                        <span className="series">{item.Series}</span>
                        <label className="control-realizado">
                      <input type="checkbox" checked={!!hechos[id]}
                        onChange={() => setHechos({ ...hechos, [id]: !hechos[id] })} />
                          <span>Realizado</span>
                        </label>
                      </div>
                    </div>
                    <div className="imagen-ejercicio">
                      {item.Imagen
                        ? <img src={item.Imagen} alt={`Demostración de ${item.Ejercicio}`} />
                        : <span>Imagen del ejercicio</span>}
                    </div>
                    <p className="descripcion-ejercicio"><strong>Descripción:</strong> {item.Descripción}</p>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </section>
    </main>
  )
}
