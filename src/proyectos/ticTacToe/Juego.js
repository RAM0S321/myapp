import { useState } from "react"
import "./Game.css"

function Cuadro({ valor, alHacerClick }) {
  return (
    <button className="square" onClick={alHacerClick}>
      {valor}
    </button>
  )
}

function Tablero({ turnoX, casillas, alJugar }) {
  const ganador = calcularGanador(casillas)
  const hayEspacios = casillas.some((c) => c === null)

  const estado = ganador
    ? "Ganador: " + ganador
    : hayEspacios
    ? "Siguiente turno: " + (turnoX ? "X" : "O")
    : "Empate"

  function manejarClick(i) {
    if (calcularGanador(casillas) || casillas[i]) {
      return
    }
    const siguientes = casillas.slice()
    siguientes[i] = turnoX ? "X" : "O"
    alJugar(siguientes)
    console.log(i + " maneje un click" + calcularGanador(casillas))
  }

  return (
    <>
      <div className="status">{estado}</div>

      <div className="board-row">
        <Cuadro valor={casillas[0]} alHacerClick={() => manejarClick(0)} />
        <Cuadro valor={casillas[1]} alHacerClick={() => manejarClick(1)} />
        <Cuadro valor={casillas[2]} alHacerClick={() => manejarClick(2)} />
      </div>
      <div className="board-row">
        <Cuadro valor={casillas[3]} alHacerClick={() => manejarClick(3)} />
        <Cuadro valor={casillas[4]} alHacerClick={() => manejarClick(4)} />
        <Cuadro valor={casillas[5]} alHacerClick={() => manejarClick(5)} />
      </div>
      <div className="board-row">
        <Cuadro valor={casillas[6]} alHacerClick={() => manejarClick(6)} />
        <Cuadro valor={casillas[7]} alHacerClick={() => manejarClick(7)} />
        <Cuadro valor={casillas[8]} alHacerClick={() => manejarClick(8)} />
      </div>
    </>
  )
}

export default function Juego() {
  const [historial, setHistorial] = useState([Array(9).fill(null)])
  const [movimientoActual, setMovimientoActual] = useState(0)
  const turnoX = movimientoActual % 2 === 0
  const casillasActuales = historial[movimientoActual]

  function manejarJugada(siguientesCasillas) {
    const nuevoHistorial = [
      ...historial.slice(0, movimientoActual + 1),
      siguientesCasillas,
    ]
    setHistorial(nuevoHistorial)
    setMovimientoActual(nuevoHistorial.length - 1)
  }

  function saltarA(movimiento) {
    setMovimientoActual(movimiento)
  }

  function reiniciar() {
    setHistorial([Array(9).fill(null)])
    setMovimientoActual(0)
  }

  const movimientos = historial.map((tablero, mov) => {
    const descripcion = mov
      ? "Ir al movimiento #" + mov
      : "Ir al inicio del juego"
    return (
      <li key={mov}>
        <button onClick={() => saltarA(mov)}>{descripcion}</button>
      </li>
    )
  })

  return (
    <div className="game">
      <div className="game-board">
        <Tablero
          turnoX={turnoX}
          casillas={casillasActuales}
          alJugar={manejarJugada}
        />
      </div>
      <div className="game-info">
        <ol>{movimientos}</ol>
        <button className="reset-button" onClick={reiniciar}>
          Reiniciar
        </button>
      </div>
    </div>
  )
}

function calcularGanador(casillas) {
  const lineas = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (let i = 0; i < lineas.length; i++) {
    const [a, b, c] = lineas[i]
    if (
      casillas[a] &&
      casillas[a] === casillas[b] &&
      casillas[a] === casillas[c]
    ) {
      return casillas[a]
    }
  }
  return null
}
