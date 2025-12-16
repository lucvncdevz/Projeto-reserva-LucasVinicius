import { Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import { Link } from "react-router-dom";
import supabase from "../../../services/supabase-cliente";
import { useState, useEffect } from "react";

export default function Reservation() {
  const [reservations, setReservations] = useState([]);

  const loadReservationsFromDatabase = async () => {
    const { data, error } = await supabase.from("reservations").select("*");
    if (error) {
      console.error(error);
      return;
    }
    setReservations(data);
  };

  useEffect(() => {
    loadReservationsFromDatabase();
  }, []);

  const formatDateTimeLocal = (isoDate) => {
    if (!isoDate) return "";
    const dt = new Date(isoDate);
    const offset = dt.getTimezoneOffset();
    const localDate = new Date(dt.getTime() - offset * 60 * 1000);
    return localDate.toISOString().slice(0, 16).replace("T", " ");
  };

  const calculateStatus = (startDate, endDate) => {
    if (!startDate || !endDate) return "pendente";

    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) return "pendente";
    if (now >= start && now <= end) return "em_andamento";
    return "concluida";
  };

  return (
    <div style={{ maxHeight: "500px", overflow: "auto", border: "1px solid #ccc" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell>User id</TableCell>
            <TableCell>Início</TableCell>
            <TableCell>Fim</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {reservations.map((reservation) => (
            <TableRow key={reservation.id}>
              <TableCell>{reservation.id}</TableCell>
              <TableCell>{reservation.user_id ?? "-"}</TableCell>
              <TableCell>{formatDateTimeLocal(reservation.start)}</TableCell>
              <TableCell>{formatDateTimeLocal(reservation.end)}</TableCell>
              <TableCell>{calculateStatus(reservation.start_date, reservation.end)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </div>
  );
}
