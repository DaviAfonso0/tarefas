import TarefasMostrar from "./tarefas-mostrar";
import { Routes,Route} from "react-router-dom"

function Main({tarefa,setTarefa}){
    return(
        <main className="main">
            <Routes>
                <Route index path="/" element={<TarefasMostrar tarefa={tarefa} setTarefa={setTarefa}></TarefasMostrar>}></Route>
                <Route path="/completas" element={<TarefasMostrar tarefa={tarefa.filter(t => t.completa)} setTarefa={setTarefa}></TarefasMostrar>}></Route>
                <Route path="/favoritas" element={<TarefasMostrar tarefa={tarefa.filter(t => t.favorita)} setTarefa={setTarefa}></TarefasMostrar>}></Route>
            </Routes>
        </main>
    )
}

export default Main;