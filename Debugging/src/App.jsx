import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// In this project, we demonstrate how to debug React components.
// Basic debugging techniques are used to observe state flow, render processes, and potential errors.


function App() {
  const [vize1, setVize1] = useState("")
  const [vize2, setVize2] = useState("")
  const ortalamaBul = () => {
    debugger;
    const toplamSonuc = topla() / 2;
    yazdir(toplamSonuc)
  }
  const topla = () => {
    debugger;
    const toplam = vize1 + vize2;
    return toplam;
  }
  const yazdir = (sonuc) => {
    debugger;
    console.log("Ortalama:" + sonuc);
  }
  return (
    <div>
      <div>
        <input type="number" value={vize1}
          onChange={(e) => setVize1(Number(e.target.value))} />
      </div>
      <div>
        <input type="number" value={vize2} onChange={(e) => setVize2(Number(e.target.value))} />
      </div>
      <div>
        <button onClick={ortalamaBul}>Hesapla</button>
      </div>

    </div>

  )
}

export default App
