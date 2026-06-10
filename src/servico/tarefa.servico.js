export function pegarTarefas(){
    return JSON.parse(localStorage.getItem("tarefas")) || []
}

export function adicionarTarefas(tarefa){
    const tarefasAntigas = pegarTarefas();
    const tarefasNovas = [...tarefasAntigas,tarefa]
    const tarefasAtualizadas = JSON.stringify(tarefasNovas)

    localStorage.setItem("tarefas",tarefasAtualizadas)

}

export function completaInvertida(identificacao,setTarefa){
    const tarefaAntiga = pegarTarefas();
    const tarefaCompletaAtualizada = tarefaAntiga.map(
        (tarefaDaVez) =>{
            if(tarefaDaVez.identificacao === identificacao){
                return{...tarefaDaVez,completa: !tarefaDaVez.completa}
            }
            return tarefaDaVez
        }
    )
    const tarefaAtualizada = JSON.stringify(tarefaCompletaAtualizada)
    localStorage.setItem("tarefas",tarefaAtualizada)
    setTarefa(tarefaCompletaAtualizada)
}

export function favoritaInvertida(identificacao,setTarefa){
    const tarefaAntiga = pegarTarefas();
    const tarefaFavoritaAtualizada = tarefaAntiga.map(
        (tarefaDaVez) => {
            if(tarefaDaVez.identificacao === identificacao){
                return {...tarefaDaVez,favorita: !tarefaDaVez.favorita}
            }
            return tarefaDaVez;
        }
    )
    const tarefasAtualizadas = JSON.stringify(tarefaFavoritaAtualizada);
    localStorage.setItem("tarefas",tarefasAtualizadas)
    setTarefa(tarefaFavoritaAtualizada)
}

export function deletarTarefas(identificacao,setTarefa){
    const tarefasAntigas = pegarTarefas();
    const tarefasNovas  = tarefasAntigas.filter(tarefa => tarefa.identificacao !== identificacao)
    const tarefaAtualizada = JSON.stringify(tarefasNovas)
    localStorage.setItem("tarefas",tarefaAtualizada)
    setTarefa(tarefasNovas)
}