export function calcularKpis(users, spaces, reservas) {
  // Total de usuários
  const totalUsers = users.length;

  // Usuários com telefone
 const usuariosComTelefone = users.filter(
    usuario => usuario.phone != null
).length;


  // Reservas pendentes
  const totalReservasPendentes = reservas.filter(
    r => r.status === "pendente"
  ).length;

  // Inicializa uso dos spaces
  const usoPorSpace = spaces.reduce((acc, space) => {
    acc[space.id] = 0;
    return acc;
  }, {});

  // Conta reservas ativas
  reservas.forEach(r => {
    if (r.status === "ativa" && usoPorSpace[r.space_id] !== undefined) {
      usoPorSpace[r.space_id]++;
    }
  });

  // Space mais usado
  let spaceMaisUsadoId = null;
  let maiorUso = -1;

  for (const id in usoPorSpace) {
    if (usoPorSpace[id] > maiorUso) {
      maiorUso = usoPorSpace[id];
      spaceMaisUsadoId = id;
    }
  }

  const spaceMaisUsado = spaces.find(s => s.id === spaceMaisUsadoId);

  // Space menos usado
  let spaceMenosUsadoId = null;
  let menorUso = Infinity;

  for (const id in usoPorSpace) {
    if (usoPorSpace[id] < menorUso) {
      menorUso = usoPorSpace[id];
      spaceMenosUsadoId = id;
    }
  }

  const spaceMenosUsado = spaces.find(s => s.id === spaceMenosUsadoId);

  return {
    totalUsers,
    usuariosComTelefone,
    totalReservasPendentes,
    spaceMaisUsado: {
      nome: spaceMaisUsado?.nome || "—",
      total: maiorUso
    },
    spaceMenosUsado: {
      nome: spaceMenosUsado?.nome || "—",
      total: menorUso
    }
  };
}
