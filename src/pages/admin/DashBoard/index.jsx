import useReservations from "../../../hooks/reservations/index";
import useUsers from "../../../hooks/users/index";
import useSpaces from "../../../hooks/spaces/index";
import { calcularKpis } from "../KPIs.jsx/kpis";

import Space from "../Spaces/tabelaSpaces";
import Reservation from "../Reservetion/tabelaReservetion";
import Users from "../Users/users";

import "./index.css"
import { Link } from "react-router-dom";


export default function Dashboard() {
  const {
    reservations,
    loading: loadingReservations,
    error: errorReservations
  } = useReservations();

  const {
    users,
    loading: loadingUsers,
    error: errorUsers
  } = useUsers();

  const {
    spaces,
    loading: loadingSpaces,
    error: errorSpaces
  } = useSpaces();

  if (loadingReservations || loadingUsers || loadingSpaces) {
    return <p>Carregando dashboard...</p>;
  }

  if (errorReservations || errorUsers || errorSpaces) {
    return <p>Erro ao carregar dados</p>;
  }

  const kpis = calcularKpis(users, spaces, reservations);

  return (
    <div> 
    <div className="dashboard">
      <div className="kpi-card">
        <h4>Total de Usuários</h4>
        <strong>{kpis.totalUsers}</strong>
      </div>

      <div className="kpi-card">
        <h4>Usuários com Telefone</h4>
        <strong>{kpis.usuariosComTelefone}</strong>
      </div>

      <div className="kpi-card">
        <h4>Reservas Pendentes</h4>
        <strong>{kpis.totalReservasPendentes}</strong>
      </div>

      <div className="kpi-card">
        <h4>Space Mais Usado</h4>
        <strong>{kpis.spaceMaisUsado.nome}</strong>
        <p>{kpis.spaceMaisUsado.total} reservas</p>
      </div>

      <div className="kpi-card">
        <h4>Space Menos Usado</h4>
        <strong>{kpis.spaceMenosUsado.nome}</strong>
        <p>{kpis.spaceMenosUsado.total} reservas</p>
      </div>

    </div>
    <div>
        <h4> Tabela Espaços </h4>
        <Space/>
    </div>

    <div>
        <h4> Tabela Reservas </h4>
        <Reservation/>
    </div>

    <div>
        <h4> Tabela Usuarios </h4>
        <Users/>
    </div>
<Link to="/">
        <button style={{ marginTop: "10px" }}>Voltar</button>
      </Link>
    </div>
  );
}
