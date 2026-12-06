
function Cabecalho() {
  return (
    <header className="cabecalho">
      <a href="#">
        <h1 className="logo">GP</h1>
      </a>

      <nav className="menu">
        <ul>
          <li>
            <a href="#tecnologias">Tecnologias</a>
          </li>

          <li>
            <a href="#projetos">Meus Projetos</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Cabecalho;
