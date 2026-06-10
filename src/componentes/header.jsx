import TarefasPegar from "./tarefas-pegar";
import MenuIcon from "@mui/icons-material/Menu";

function Header({ tarefa, setTarefa, setSidebarAberta }) {
  return (
    <header className="header">
      <h1>Tarefas</h1>
      <TarefasPegar tarefa={tarefa} setTarefa={setTarefa}></TarefasPegar>
      <MenuIcon
        className="menu-icon"
        sx={{
          color: "white",
          cursor: "pointer",
          display: { xs: "block", sm: "none" },
        }}
        onClick={() => setSidebarAberta((a) => !a)}
      />
    </header>
  );
}

export default Header;
