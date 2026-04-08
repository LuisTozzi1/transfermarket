const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// GET / - teste
app.get("/", (req, res) => {
  res.json({ message: "API Transfermarket funcionando!", autor: "Luís Tozzi" });
});

// GET /players - listar todos (com busca opcional)
app.get("/players", (req, res) => {
  const { search } = req.query;

  let sql = "SELECT * FROM players";
  const params = [];

  if (search) {
    sql += " WHERE nome LIKE ? OR clube LIKE ? OR nacionalidade LIKE ?";
    const term = `%${search}%`;
    params.push(term, term, term);
  }

  sql += " ORDER BY valor_mercado DESC";

  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("Erro ao buscar jogadores:", err);
      return res.status(500).json({ error: "Erro ao buscar jogadores." });
    }
    res.json(result);
  });
});

// GET /players/:id - buscar por ID
app.get("/players/:id", (req, res) => {
  const { id } = req.params;

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido." });
  }

  db.query("SELECT * FROM players WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Erro ao buscar jogador:", err);
      return res.status(500).json({ error: "Erro ao buscar jogador." });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Jogador não encontrado." });
    }
    res.json(result[0]);
  });
});


// POst /players - criar jogador
app.post("/players", (req, res) => {
  const { nome, idade, nacionalidade, clube, valor_mercado, posicao, foto_url, carreira } = req.body;

  // Validações
  if (!nome || nome.trim() === "") {
    return res.status(400).json({ error: "O campo 'nome' é obrigatório." });
  }
  if (!idade || isNaN(idade) || idade < 15 || idade > 50) {
    return res.status(400).json({ error: "Idade inválida. Deve ser um número entre 15 e 50." });
  }
  if (!nacionalidade || nacionalidade.trim() === "") {
    return res.status(400).json({ error: "O campo 'nacionalidade' é obrigatório." });
  }
  if (!clube || clube.trim() === "") {
    return res.status(400).json({ error: "O campo 'clube' é obrigatório." });
  }
  if (!valor_mercado || isNaN(valor_mercado) || valor_mercado < 0) {
    return res.status(400).json({ error: "Valor de mercado inválido. Deve ser um número positivo." });
  }
  if (!posicao || posicao.trim() === "") {
    return res.status(400).json({ error: "O campo 'posição' é obrigatório." });
  }

  const sql = `
    INSERT INTO players (nome, idade, nacionalidade, clube, valor_mercado, posicao, foto_url, carreira)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nome.trim(), Number(idade), nacionalidade.trim(), clube.trim(), Number(valor_mercado), posicao.trim(), foto_url || null, carreira || null],
    (err, result) => {
      if (err) {
        console.error("Erro ao inserir jogador:", err);
        return res.status(500).json({ error: "Erro ao criar jogador." });
      }
      res.status(201).json({ message: "Jogador criado com sucesso!", id: result.insertId });
    }
  );
});

// PUT /players/:id - atualizar jogador
app.put("/players/:id", (req, res) => {
  const { id } = req.params;

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido." });
  }

  const { nome, idade, nacionalidade, clube, valor_mercado, posicao, foto_url, carreira } = req.body;

  // Validações
  if (!nome || nome.trim() === "") {
    return res.status(400).json({ error: "O campo 'nome' é obrigatório." });
  }
  if (!idade || isNaN(idade) || idade < 15 || idade > 50) {
    return res.status(400).json({ error: "Idade inválida. Deve ser um número entre 15 e 50." });
  }
  if (!nacionalidade || nacionalidade.trim() === "") {
    return res.status(400).json({ error: "O campo 'nacionalidade' é obrigatório." });
  }
  if (!clube || clube.trim() === "") {
    return res.status(400).json({ error: "O campo 'clube' é obrigatório." });
  }
  if (!valor_mercado || isNaN(valor_mercado) || valor_mercado < 0) {
    return res.status(400).json({ error: "Valor de mercado inválido. Deve ser um número positivo." });
  }
  if (!posicao || posicao.trim() === "") {
    return res.status(400).json({ error: "O campo 'posição' é obrigatório." });
  }

  // Verificar se existe antes de atualizar
  db.query("SELECT id FROM players WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao verificar jogador." });
    if (rows.length === 0) return res.status(404).json({ error: "Jogador não encontrado." });

    const sql = `
      UPDATE players SET
        nome = ?, idade = ?, nacionalidade = ?, clube = ?,
        valor_mercado = ?, posicao = ?, foto_url = ?, carreira = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [nome.trim(), Number(idade), nacionalidade.trim(), clube.trim(), Number(valor_mercado), posicao.trim(), foto_url || null, carreira || null, id],
      (err2) => {
        if (err2) {
          console.error("Erro ao atualizar jogador:", err2);
          return res.status(500).json({ error: "Erro ao atualizar jogador." });
        }
        res.json({ message: "Jogador atualizado com sucesso!" });
      }
    );
  });
});

// DELETE /players/:id - remover jogador

app.delete("/players/:id", (req, res) => {
  const { id } = req.params;

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido." });
  }

  db.query("SELECT id FROM players WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao verificar jogador." });
    if (rows.length === 0) return res.status(404).json({ error: "Jogador não encontrado." });

    db.query("DELETE FROM players WHERE id = ?", [id], (err2) => {
      if (err2) {
        console.error("Erro ao deletar jogador:", err2);
        return res.status(500).json({ error: "Erro ao remover jogador." });
      }
      res.json({ message: "Jogador removido com sucesso!" });
    });
  });
});

// Iniciar servidor
app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
  console.log("Desenvolvido por: Luís Tozzi");
});
