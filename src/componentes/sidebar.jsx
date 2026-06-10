import { CheckCircle, RadioButtonChecked, Star } from "@mui/icons-material";
import Botao from "./botao";

function Sidebar({sidebarAberta, setSidebarAberta}){
    return(
        <div className={`sidebar ${sidebarAberta ? "aberta" : ""}`}>
            <Botao icone={<CheckCircle />} texto="Todas" rota="/" onClick={() => setSidebarAberta(false)} />
            <Botao icone={<RadioButtonChecked />} texto="Completas" rota="/completas" onClick={() => setSidebarAberta(false)} />
            <Botao icone={<Star />} texto="Favoritas" rota="/favoritas" onClick={() => setSidebarAberta(false)} />
        </div>
    )
}

export default Sidebar;