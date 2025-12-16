import { useState } from 'react';
import { MaskInPhone } from '../../../mascara/telefone';
import {addUser, getUsers} from "../../../services/users/index";
import { Link } from 'react-router-dom';

import "./index.css"

export function Cadastro() {
  const [userList, setUserList] = useState([]);
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [gmail, setGmail] = useState("");
  const [numero, setNumero] = useState("");

  const handleAddUser = async () => {
    const erro = await tratarDados();
    if (erro) return alert(erro);

    const newUserData = {
      name: nome,
      key: senha,
      email: gmail,
      phone: numero || null
    };

    const result = await addUser(newUserData);
    if (result) {
      setNome("");
      setSenha("");
      setGmail("");
      setNumero("");
      alert("Cadastro realizado com sucesso!");
    } else {
      alert("Erro ao cadastrar usuário.");
    }
  };

  const tratarDados = async () => {

    const { data: users } = await getUsers();

    if (!nome || !senha || !gmail){
      return "Todos os dados devem ser preenchidos"
    }
    if (senha.length < 6){
      return "A senha deve conter pelo menos  6 (seis) numeros"
    }

    const emailExiste = users.some(u => u.email === gmail);

    if (emailExiste) {
    return "Esse Gmail já está cadastrado";
  }    

    if (!gmail.includes ("@")){
      return"O gmail deve conter '@'";
    }

  }

  return (
  <div className="cadastro-page">
    <div className="cadastro-container">
      <h1>Cadastro de Usuários</h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className="cadastro-input"
      />

      <input
        type="password"
        placeholder="Crie uma senha (Apenas numeros)"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        className="cadastro-input"
      />

      <input
        type="text"
        placeholder="Digite aqui seu gmail (obrigatorio)"
        value={gmail}
        onChange={(e) => setGmail(e.target.value)}
        className="cadastro-input"
      />

      <input
        type="text"
        placeholder="Digite seu número (opcional)"
        value={numero}
        onChange={(e) => setNumero(MaskInPhone(e.target.value))}
        className="cadastro-input"
      />

      <button className="cadastro-btn" onClick={handleAddUser}>
        Salvar valores
      </button>
    </div>

    <div className="cadastro-voltar">
      <Link to="/">Voltar</Link>
    </div>
  </div>
);


}

export default Cadastro;
