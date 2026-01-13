import { useState } from "react"
import './App.css'


function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [imc, setImc] = useState(null)
  const [classificacao, setClassificacao] = useState('')

  function calcularIMC (event) {
    event.preventDefault()

    const alturaNumero = Number(altura)
    const pesoNumero = Number(peso)

    const resultado = pesoNumero / (alturaNumero * alturaNumero)

    let classificacaoImc = ''

    if (resultado < 18.5) {
      classificacaoImc = 'Abaixo do peso'
    } else if (resultado < 25) {
      classificacaoImc = 'Peso normal'
    } else if (resultado < 30) {
      classificacaoImc = 'Acima do peso'
    } else if (resultado < 35) {
      classificacaoImc = 'Obesidade Grau I'
    } else if (resultado < 40) {
      classificacaoImc = 'Obesidade Grau II'
    } else {
      classificacaoImc = 'Obesidade Grau III'
    }

    setImc (resultado)
    setClassificacao(classificacaoImc)
  }

return (
  <div className="container">
    <h1>Calculadora de IMC</h1>

    <form onSubmit={calcularIMC}>
      <div>
        <label >Altura (m):</label>
        <input type="number" step="0.01" value={altura} onChange={(e) => setAltura(e.target.value)} />
      </div>
      <div>
        <label >Peso (kg):</label>
        <input type="number" step="0.1" value={peso} onChange={(e) => setPeso(e.target.value)} />
      </div>
      <button>Calcular</button>
    </form>
    {imc && (
        <div className="resultado">
          <p>Seu IMC é: {imc.toFixed(2)}</p>
          <p>Classificação: {classificacao}</p>
        </div>
      )}
  </div>
)
}

export default App
