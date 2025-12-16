import Navbar from "../../../components/layout/navbar/index.jsx";
import Footer from "../../../components/layout/footer/footer.jsx";
import "./index.css";

export default function SobreNos() {
  return (
    <div className="sobre">
      <Navbar />

      <header className="hero">
        <h1>Sobre o CajuHub</h1>
        <p>
          O CajuHub é um espaço de inovação tecnológica e desenvolvimento de
          habilidades digitais, criado para transformar a educação e o
          empreendedorismo em Aracaju e região.
        </p>
      </header>

      <section className="secao">
        <h2>Nossa Missão</h2>
        <p>
          Fomentar capacitação em tecnologia e empreendedorismo, oferecendo
          cursos, eventos e espaços colaborativos para jovens, startups e
          profissionais do setor tecnológico.
        </p>
      </section>

      <section className="secao">
        <h2>O que fazemos</h2>
        <p>
          O CajuHub atua como um centro de formação técnica e hub de inovação,
          apoiando jovens na aprendizagem de linguagens de programação e
          desenvolvimento de projetos tecnológicos, estimulando a criação de
          negócios e a inserção no mercado de trabalho. 
        </p>
        <p>
          Também abriga iniciativas de coworking, capacitação e serviços de
          empreendedorismo, promovendo um ambiente colaborativo onde ideias
          ganham vida. 
        </p>
      </section>

      <section className="secao">
        <h2>O Espaço</h2>
        <p>
          Localizado na Orla da Atalaia, o CajuHub é um espaço físico dedicado
          à inovação, com áreas de coworking, eventos e formação profissional,
          fruto de parcerias entre poder público e iniciativa privada. 
        </p>
      </section>

      <section className="secao">
        <h2>Quer saber mais?</h2>
        <p>
          Entre em contato conosco ou visite o CajuHub para descobrir como
          podemos ajudar você a desenvolver suas habilidades e projetos.
        </p>
      </section>

      <Footer />
    </div>
  );
}
