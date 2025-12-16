import { useState, useEffect, useRef } from "react";
import supabase from "../../../services/supabase-cliente";
import FazerReserva from "../FazerReserva";
import "./reserva.css";

export function Reserva({ onSelecionarSpace, onVoltar }) {
  const [spaces, setSpaces] = useState([]);
  const [selectedSpace, setSelectedSpace] = useState(null);
  const containerRef = useRef(null); // referência ao container do carrossel

  const fetchSpaces = async () => {
    const { data, error } = await supabase.from("spaces").select("*");
    if (error) {
      console.error(error);
      alert("Erro ao buscar espaços.");
      return;
    }
    setSpaces(data);
  };

  useEffect(() => {
    fetchSpaces();
  }, []);

  // funções para rolar o carrossel
  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div>
      {selectedSpace ? (
        <FazerReserva
          spaceId={selectedSpace}
          onVoltar={() => {
            setSelectedSpace(null);
            if (onVoltar) onVoltar();
          }}
        />
      ) : (
        <div>
          <h1>Lista de Espaços</h1>

          <div className="carousel-wrapper">
            <button className="arrow left" onClick={scrollLeft}>
              ◀
            </button>

            <div className="card-container" ref={containerRef}>
              {spaces.map((space) => (
                <div className="card" key={space.id}>
                  <h3>{space.appellation}</h3>
                  <p>Capacidade: {space.capacity} pessoas</p>
                  <p>{space.descrição}</p>

                  <button
                    className="btn"
                    onClick={() => {
                      setSelectedSpace(space.id);
                      if (onSelecionarSpace) onSelecionarSpace(space.id);
                    }}
                  >
                    Fazer reserva
                  </button>
                </div>
              ))}
            </div>

            <button className="arrow right" onClick={scrollRight}>
              ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reserva;
