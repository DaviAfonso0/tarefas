import { useState } from "react";
import * as servico from "../servico/tarefa.servico"

function TarefasPegar({tarefa,setTarefa}){
    const [tarefas,setTarefas] = useState(
        {
            nomeTarefa: "",
            completa: false,
            favorita: false,
            identificacao: crypto.randomUUID()
        }
    )

    function enviarForm(e){
        e.preventDefault();
        if(!tarefas.nomeTarefa){
            alert("Nenhuma tarefa foi digitada! Digite algo para cadastrar!")
            return
        }
        servico.adicionarTarefas(tarefas)
        setTarefa([...tarefa,tarefas])
        setTarefas({nomeTarefa:"",completa:false,favorita:false,identificacao: crypto.randomUUID()})
    }
    return(
        <div>
            <form className="formulario" onSubmit={enviarForm}>
                <div>
                    <input 
                        type="text" 
                        value={tarefas.nomeTarefa}
                        placeholder="Nova Tarefa" 
                        className="tarefa-texto" 
                        onChange={(e) => setTarefas({...tarefas,nomeTarefa: e.target.value})}
                    />
                    </div>
                <div className="div-enviar">
                    <input type="submit" value="Enviar" className="enviar"/>
                    </div>
                
            </form>
        </div>
    )
}
export default TarefasPegar;