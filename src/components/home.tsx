
function Home() {
  return (
    <main className="home">
      <div className="informacoes">
        <h1>Opa! Sou Guilherme Pedroso</h1>

        <p>
          Um desenvolvedor Full-Stack em formação apaixonado por tecnologia.
        </p>

        <p>
          Estou sempre me desafiando com novos projetos e buscando feedbacks
          na comunidade de programação, além de compartilhar meus conhecimentos. 😁
        </p>

        <p>
          Sou apaixonado pelo meio rural, pela vida no interior, por carros
          antigos e por tudo aquilo que carrega história, personalidade e
          tradição. Gosto da simplicidade da vida no campo, do ronco de um
          motor antigo e da sensação de liberdade que só a estrada proporciona. 🌾🚜🛻
        </p>

        <p>
          Acredito que a tecnologia olha para o futuro, mas não precisamos
          deixar nossas raízes para trás. 🌱💻
        </p>

        <div className="redes-sociais">
          <a
            href="https://www.linkedin.com/in/guilherme-pedroso-6ba4231b8"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a
            href="https://wa.me/5564993094431"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-whatsapp"></i>
          </a>

          <a
            href="https://github.com/guilhermespedroso"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>

          <a
            href="https://www.instagram.com/guilhermepedroso__/"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      <div className="container-foto">
        <div className="foto sombra-interna">
          <img
            src="/images/foto-perfil.png"
            alt="Foto de Guilherme Pedroso"
          />
        </div>
      </div>
    </main>
  );
}

export default Home;
