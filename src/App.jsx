
import './App.css'
import Titulo from './components/Title'
import Button from './components/Button'
import Profile from './components/Profile'
import MyData from './components/MyData'
import { useState } from "react";
import { PerfilProvider } from './context/PerfilContext'
import BotonRollPersonaje from './components/BotonRollPersonaje'



function App() {

  const logueado = true;

  
    const [count, setCount] = useState(0);

    function handleClick(){
        console.log("¡Me hiciste Clic!");
        setCount(count + 1);
    }

  let content;


  return (
    <>
    <PerfilProvider>
      <div>
      <Titulo />
      <Profile />
      <Button count={count} onClic={handleClick} />
      <Button count={count} onClic={handleClick} />
      <br />
      <BotonRollPersonaje></BotonRollPersonaje>
      <br />
      <div>
        {logueado ? <MyData />:<p>No estoy logueado</p>}
      </div>
      </div>
    </PerfilProvider>
    </>
    
  )
}

export default App
