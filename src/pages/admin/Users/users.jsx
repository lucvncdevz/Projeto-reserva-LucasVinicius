import { Table, TableHead, TableRow, TableCell, TableBody, TextField } from "@mui/material";
import { Link } from "react-router-dom";
import supabase from "../../../services/supabase-cliente";
import { useState, useEffect } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  // Carrega usuários do banco
  const loadUsersFromDatabase = async () => {
    const { data, error } = await supabase.from("users").select("*");
    if (error) {
      console.error(error);
      return;
    }
    setUsers(data);
  };

  useEffect(() => {
    loadUsersFromDatabase();
  }, []);

  // Atualiza estado local ao editar
  const updateUserInState = (userId, fieldName, newValue) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === userId ? { ...user, [fieldName]: newValue } : user))
    );
  };

  // Salva alterações no banco
  const saveUserFieldToDatabase = async (userId, fieldName, newValue) => {
    const { error } = await supabase
      .from("users")
      .update({ [fieldName]: newValue })
      .eq("id", userId);
    if (error) console.error(error);
  };

  return (
    <div style={{ maxHeight: "500px", overflow: "auto", border: "1px solid #ccc", padding: "10px" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell>Nome</TableCell>
            <TableCell>Senha</TableCell>
            <TableCell>Gmail</TableCell>
            <TableCell>Telefone</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.id}</TableCell>

              <TableCell>
                <TextField
                  value={user.name ?? ""}
                  onChange={(e) => updateUserInState(user.id, "name", e.target.value)}
                  onBlur={(e) => saveUserFieldToDatabase(user.id, "name", e.target.value)}
                  variant="standard"
                />
              </TableCell>

              <TableCell>
                <TextField
                  type="text"
                  value={user.key ?? ""}
                  onChange={(e) => updateUserInState(user.id, "key", e.target.value)}
                  onBlur={(e) => saveUserFieldToDatabase(user.id, "key", e.target.value)}
                  variant="standard"
                />
              </TableCell>

              <TableCell>
                <TextField
                  type="email"
                  value={user.email ?? ""}
                  onChange={(e) => updateUserInState(user.id, "email", e.target.value)}
                  onBlur={(e) => saveUserFieldToDatabase(user.id, "email", e.target.value)}
                  variant="standard"
                />
              </TableCell>

              <TableCell>
                <TextField
                  type="text"
                  value={user.phone ?? ""}
                  onChange={(e) => updateUserInState(user.id, "phone", e.target.value)}
                  onBlur={(e) => saveUserFieldToDatabase(user.id, "phone", e.target.value)}
                  variant="standard"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </div>
  );
}
