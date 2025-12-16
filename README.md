# Sistema de Reservas de Espaços

## Visão Geral
Sistema para gerenciamento de reservas de espaços, com cadastro de usuários, controle de reservas, dashboards com KPIs e interface responsiva. Desenvolvido com React no frontend e Supabase no backend.  

## Tecnologias
- Frontend: React, React Router, Material UI, CSS 
- Backend: Supabase (PostgreSQL)  


## Funcionalidades
- Cadastro e gerenciamento de usuários  
- Criação de reservas e verificação de conflitos  
- Controle de status das reservas (`pendente`, `em andamento`, `concluída`)  
- Dashboard com KPIs e tabelas 
- Páginas protegidas por senha  
- Navegação fixa (Navbar) e Footer responsivo  

## Regras de Negócio
1. Campos obrigatórios: nome, senha e e-mail  
2. Senha mínima de 6 caracteres  
3. E-mail deve conter `@` e ser único  
4. Não permitir reservas com conflito de horários  
5. Status das reservas calculado automaticamente  

## ADMIN
Para acessar o Admin você deverá digitar a senha  `1234`


## Instalação e Execução

### Pré-requisitos
- Node.js instalado  
- Conta e projeto no Supabase configurado (No caso, esse projeto já usa o meu, então você não precisa instalar) 

### Passos
1. Clonar o repositório  
2. Instalar dependências do frontend: `npm install` ou `yarn install`  
3. Configurar variáveis de ambiente para conexão com Supabase  
4. Executar o projeto localmente: `npm start` ou `yarn start`  
5. Abrir o navegador em `http://localhost:3000` (ou porta configurada)  

## Agradecimentos
1. Professor Cleverton, mais conhecido como "The best".
2. Professor Roger, ajudou bastante com o front slk.
3. Professor Wallace, sempre dando aquelas dicas salvadoras
4. Professor Jailson, sempre DANDO DURO pelos alunos.
5. Ao meu pai por ter me abandonado e gerado traumas em mim...

#### Nota: 
Eu coloquei um StarEgg no meio do meu codigo, dou (la ele ) 50 centavos pra quem achar 



