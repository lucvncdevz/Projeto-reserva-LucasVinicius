// PageProtegida.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashBoard from "./DashBoard";

export default function PageProtegida() {
  const [liberado, setLiberado] = useState(false);
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function verificar() {
    if (senha === "1234") {
      setLiberado(true);
      alert("Seja bem-vindo ADM");
    } else {
      alert("Senha incorreta");
      navigate("/");
    }
  }

  if (!liberado) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: "15px",
          background: "#f5f5f5",
        }}
      >
       <input
          type="password"
          placeholder="Digite a senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "200px",
            textAlign: "center",
          }}
        />
        <button
          onClick={verificar}
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#2697f3",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Entrar
        </button>
      </div>
    );
  }

  return <DashBoard />;
}
