import { Link } from "react-router-dom";

function Botao({icone,texto,rota,onClick}){
    return (
            <Link to={rota} className="botao-sidebar" onClick={onClick}>
                {icone}
                {texto}
            </Link>
            
    )
}

export default Botao;