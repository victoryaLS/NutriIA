
require("dotenv").config();

const rateLimit = require("express-rate-limit");
const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const path = require("path");

const app = express();
app.set("trust proxy", 1);

const limiteAPI = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        erro: "Limite de solicitações atingido. Tente novamente em 15 minutos."
    }
});

app.use("/api/cardapio", limiteAPI);
const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Rota para gerar o cardápio
app.post("/api/cardapio", async (req, res) => {
    try {
        const {
            objetivo,
            preferencias,
            restricoes,
            orcamento,
            refeicoes,
            alimentos
        } = req.body;

        if (!objetivo || !refeicoes) {
            return res.status(400).json({
                erro: "Preencha os campos obrigatórios."
            });
        }

        const prompt = `
Você é o NutriIA, um assistente inteligente
de planejamento alimentar.

Analise as seguintes informações:

Objetivo: ${objetivo}
Preferências: ${preferencias || "Não informado"}
Restrições: ${restricoes || "Não informado"}
Orçamento: ${orcamento || "Não informado"}
Refeições diárias: ${refeicoes}
Alimentos disponíveis: ${alimentos || "Não informado"}

Elabore sugestões de alimentação contendo:

1. Cardápio diário personalizado.
2. Sugestões para cada refeição.
3. Modo de preparo das refeições.
4. Lista de compras.
5. Alternativas econômicas.
6. Dicas de organização alimentar.

Respeite as restrições informadas.
Não recomende alimentos que contenham alérgenos
declarados pelo usuário.
Não invente preços exatos.
Não prescreva dietas clínicas ou tratamentos.
Em casos de restrições médicas, oriente a consulta
com um nutricionista.
Informe que as sugestões são educativas e não
substituem acompanhamento profissional.

Responda em português do Brasil, de maneira
organizada, clara e objetiva.
        `;

        const resposta = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        res.json({
            cardapio: resposta.text
        });

    } catch (erro) {
        console.error("Erro:", erro.message);

        res.status(500).json({
            erro: "Não foi possível gerar o cardápio."
        });
    }
});

// Rota para verificar o servidor
app.get("/api/health", (req, res) => {
    res.json({
        status: "online",
        sistema: "NutriIA"
    });
});

app.listen(PORT, () => {
    console.log("================================");
    console.log("NutriIA iniciado com sucesso!");
    console.log(`http://localhost:${PORT}`);
    console.log("================================");
});
