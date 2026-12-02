import express from "express";

import db from "./repository/index.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// Rota Buscar
app.get("/api/movimentacao ", (req, res) => {
    res.json({movimentacoes: db});
});

// Rota criar
app.post("/api/movimentacao", (req, res) => {
    const{ id, produto, tipo, quantidade, responsavel} = req.body;

    if(!id || !produto || !tipo || !quantidade || !responsavel){
        return res.status(400).json({error: "Todos os campos são obrigatórios"});
    }

    db.push({id, produto, tipo, quantidade, responsavel});
    res.status(201).json({message: "Movimentação criada com sucesso"});
});

// Rota Alterar

app.put ("/api/movimentacao/:id"), (req, res) => {
    const { id } = req.params;
    const { produto, tipo, quantidade, responsavel } = req.body;    
    const movimentacao = db.find((m) => m.id === id);

    if (!movimentacao) {
        return res.status(404).json({ error: "Movimentação não encontrada" });
    }

    db[posicao] = { id, produto, tipo, quantidade, responsavel };

    res.status(200).json({ message: "Movimentação atualizada com sucesso" });
}

    // Rota Deletar

    app.delete("/api/movimentacao/:id", (req, res) => {
        const { id } = req.params;

        const posicao = db.findIndex((m) => m.id === id);

        if (posicao === -1) {
            return res.status(404).json({ error: "Movimentação não encontrada" });
        }

        db.splice(posicao, 1);
        res.send({ message: "Movimentação deletada com sucesso" });
    });

    app.listen(3000, () => {
        console.log("Servidor rodando na porta 3000");
    });