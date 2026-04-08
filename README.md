# ⚽ Transfermarket — Luís Tozzi

Sistema web de gerenciamento de jogadores de futebol, inspirado no Transfermarkt.
Desenvolvido como trabalho de Desenvolvimento Web.

**Aluno:** Luís Tozzi

---

## 🗂 Estrutura do Projeto

```
transfermarket/
├── backend/
│   ├── server.js
│   ├── db.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   └── PlayerForm.js
│   │   ├── pages/
│   │   │   ├── ListaJogadores.js
│   │   │   ├── DetalheJogador.js
│   │   │   ├── NovoJogador.js
│   │   │   └── Sobre.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css
│   │   └── utils.js
│   └── package.json
└── transfermarket_db.sql
```

---

## ⚙️ Como rodar o projeto

### 1. Banco de Dados (MySQL)

Abra o MySQL Workbench (ou qualquer cliente MySQL) e importe o arquivo:

```
transfermarket_db.sql
```

Ou execute via terminal:

```bash
mysql -u root -p < transfermarket_db.sql
```

Isso criará o banco `transfermarket_db` com a tabela `players` e 8 jogadores de exemplo.

> **Credenciais padrão:** usuário `root`, senha `TOZZI@1234`  
> Se necessário, altere em `backend/db.js`

---

### 2. Backend

```bash
cd backend
npm install
npm start
```

O servidor irá rodar em: **http://localhost:3001**

---

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

O frontend irá abrir em: **http://localhost:3000**

---

## 🔌 Endpoints da API

| Método | Rota            | Descrição                        |
|--------|-----------------|----------------------------------|
| GET    | /players        | Listar todos (aceita ?search=)   |
| GET    | /players/:id    | Buscar jogador por ID            |
| POST   | /players        | Criar novo jogador               |
| PUT    | /players/:id    | Atualizar jogador existente      |
| DELETE | /players/:id    | Remover jogador                  |

---

## 📋 Campos da tabela `players`

| Campo         | Tipo           | Descrição                  |
|---------------|----------------|----------------------------|
| id            | INT (PK)       | Identificador único        |
| nome          | VARCHAR(100)   | Nome completo              |
| idade         | INT            | Idade do jogador           |
| nacionalidade | VARCHAR(80)    | Nacionalidade              |
| clube         | VARCHAR(100)   | Clube atual                |
| valor_mercado | DECIMAL(15,2)  | Valor em euros             |
| posicao       | VARCHAR(50)    | Posição em campo           |
| foto_url      | VARCHAR(500)   | URL da foto                |
| carreira      | TEXT           | Histórico de carreira      |
| criado_em     | TIMESTAMP      | Data de cadastro           |

---

## 🧰 Tecnologias

- **Frontend:** React 18, React Router v6, Axios
- **Backend:** Node.js, Express 4, CORS
- **Banco:** MySQL com mysql2
