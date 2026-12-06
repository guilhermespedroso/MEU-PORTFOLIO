
const categorias = [
  {
    nome: "Front-end",
    tecnologias: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    nome: "Back-end",
    tecnologias: ["Java", "Node.js", "Express", "API REST"],
  },
  {
    nome: "Banco de dados",
    tecnologias: ["MySQL", "PostgreSQL", "Firebase", "Prisma"],
  },
  {
    nome: "Ferramentas e IDEs",
    tecnologias: [
      "Git",
      "GitHub",
      "VS Code",
      "Eclipse IDE",
      "IntelliJ IDEA",
      "Docker",
    ],
  },
  {
    nome: "Automação",
    tecnologias: ["n8n"],
  },
];

function Tecnologias() {
  return (
    <section className="tecnologias" id="tecnologias">
      <h2 className="titulo">Tecnologias</h2>

      <div className="container-tecnologias">
        {categorias.map((categoria) => (
          <div className="categoria-tecnologia" key={categoria.nome}>
            <h3>{categoria.nome}</h3>

            <div className="lista-tecnologias">
              {categoria.tecnologias.map((tecnologia) => (
                <span key={tecnologia}>{tecnologia}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tecnologias;
