
import type { Projeto } from "../data/projetos";

interface CardProjetoProps {
  projeto: Projeto;
}

function CardProjeto({ projeto }: CardProjetoProps) {
  return (
    <a
      href={projeto.link}
      target="_blank"
      rel="noreferrer"
      className="projeto ativo"
    >
      <img src={projeto.imagem} alt={projeto.nome} />

      <h3>{projeto.nome}</h3>

      <div className="informacoes-projeto">
        <p>{projeto.descricao}</p>
      </div>
    </a>
  );
}

export default CardProjeto;
