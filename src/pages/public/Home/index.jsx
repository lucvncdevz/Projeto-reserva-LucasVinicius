import { useState } from "react";

import Reserva from "../reservas";
import Navbar from "../../../components/layout/navbar/index.jsx";
import Footer from "../../../components/layout/footer/footer.jsx";

import "../Home/index.css"
import "../../../assets/styles/index.css"
import "../../../assets/styles/banner.css";


export default function Home() {
  const [selectedSpaceHome, setSelectedSpaceHome] = useState(null);

  return (
    <div className="home">
      {/* Navbar, banner e intro só aparecem se não estiver fazendo reserva */}
      {!selectedSpaceHome && (
        <>
          <Navbar />

          <section className="hero-banner">
            <div className="hero-content">
              <h1>CajuHub</h1>
              <p>Reserve espaços com rapidez e organização</p>
              <a href="#cards" className="hero-btn">Ver espaços</a>
            </div>
          </section>

          <section className="intro">
            <h2>Encontre o espaço ideal para seu evento</h2>
            <p>Salas, auditórios e espaços preparados para reuniões, eventos e treinamentos.</p>
          </section>
        </>
      )}

      {/* Reserva sempre aparece */}
      <section className="content" id="cards">
        <Reserva
          onSelecionarSpace={(id) => setSelectedSpaceHome(id)}
          onVoltar={() => setSelectedSpaceHome(null)}
        />
      </section>

      {/* Footer só aparece se não estiver fazendo reserva */}
      {!selectedSpaceHome && <Footer />}
    </div>
  );
}


