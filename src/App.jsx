import { useState } from 'react'
import './App.css'
import Header from './componentes/header'
import Sidebar from './componentes/sidebar'
import Main from './componentes/Conteudo'
import * as servico from "./servico/tarefa.servico"

function App() {
  const [sidebarAberta, setSidebarAberta] = useState(false)
  const [tarefa,setTarefa] = useState(
          servico.pegarTarefas()
      )
  return (
    <div className='container-principal'>
        <Header tarefa={tarefa} setTarefa={setTarefa} setSidebarAberta={setSidebarAberta}></Header>
        <Sidebar sidebarAberta={sidebarAberta} setSidebarAberta={setSidebarAberta} ></Sidebar>
        <Main tarefa={tarefa} setTarefa={setTarefa}></Main>
    </div>
  )
}

export default App

