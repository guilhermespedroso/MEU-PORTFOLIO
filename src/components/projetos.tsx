
import { useState } from "react";
import { projetos } from "../data/projetos";
import CardProjeto from "./cardprojeto";

function Projetos() {
  const [mostrarTodos, setMostrarTodos] = useState(false);

  return (
    <section className="projetos" id="projetos">
      <h2 className="titulo">Meus Projetos</h2>

      <div className="container-projetos">
        {projetos.map((projeto, indice) => (
          <div
            key={projeto.nome}
            className={
              mostrarTodos || indice < 4 ? "projeto-visivel" : "projeto-oculto"
            }
          >
            <CardProjeto projeto={projeto} />
          </div>
        ))}
      </div>

      <button
        className="btn-mostrar-projetos"
        onClick={() => setMostrarTodos(!mostrarTodos)}
      >
        {mostrarTodos ? "Mostrar menos" : "Mostrar mais"}
      </button>
    </section>
  );
}

export default Projetos;
