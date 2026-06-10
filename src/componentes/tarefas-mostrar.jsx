import { Delete, RadioButtonChecked, RadioButtonUnchecked, Star, StarBorder } from "@mui/icons-material";
import * as servico from "../servico/tarefa.servico"
function TarefasMostrar({tarefa,setTarefa}){
    return(
        <>
        {
            tarefa.map(
                (tarefaDaVez) => (
                    
                        <section className="tarefas-mostrar" key={tarefaDaVez.identificacao}>
                            <div className="nome-tarefa" onClick={
                                () => {
                                    servico.completaInvertida(tarefaDaVez.identificacao,setTarefa)
                                }
                            }>
                               {
                                    tarefaDaVez.completa === true ?
                                    <RadioButtonChecked></RadioButtonChecked>
                                    :
                                    <RadioButtonUnchecked></RadioButtonUnchecked>
                               }
                                <span>{tarefaDaVez.nomeTarefa}</span>
                            </div>
                            <div className="div-emojis">
                                <div className="star" onClick={
                                    ()=>{
                                        servico.favoritaInvertida(tarefaDaVez.identificacao,setTarefa)
                                    }
                                }>
                                    {
                                        tarefaDaVez.favorita === true?
                                        <Star></Star>
                                        :
                                        <StarBorder></StarBorder>
                                    }
                                </div>
                                <Delete 
                                    onClick={
                                        () => {
                                            servico.deletarTarefas(tarefaDaVez.identificacao,setTarefa)
                                        }
                                    }
                                    sx={{color: "var(--cor-lixeira)",cursor: "pointer"}}
                                ></Delete>
                            </div>
                        </section>
                   
                )
            )
        }
        </>
    )
}

export default TarefasMostrar;