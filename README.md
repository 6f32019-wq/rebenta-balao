# Rebenta o Balão

**Recurso digital educativo**  
UFCD 6127 – Redes – Comunicação de dados  
Tema: Características Físicas e Tipos de Transmissão de Dados

## Descrição do jogo

O jogador vê uma pergunta no topo do ecrã e quatro opções de resposta em caixas de cores diferentes (azul, verde, vermelho e amarelo).  
Quatro balões vazios das mesmas cores sobem pelo ecrã.  
O objetivo é **rebentar o balão da cor correspondente à resposta correta** antes que os balões saiam do ecrã.

## Ficheiros

| Ficheiro          | Função                                      |
|-------------------|---------------------------------------------|
| `index.html`      | Estrutura da página                         |
| `style.css`       | Estilos e animações dos balões              |
| `game.js`         | Lógica do jogo                              |
| `questions.json`  | Perguntas, opções, resposta correta e explicação |

## Como alterar as perguntas

Edita o ficheiro `questions.json`. Cada objeto tem a seguinte estrutura:

```json
{
  "id": 1,
  "pergunta": "Texto da pergunta?",
  "opcoes": ["Opção A", "Opção B", "Opção C", "Opção D"],
  "correta": 0,
  "explicacao": "Breve explicação mostrada após a resposta."
}
```

- `correta` é o **índice** (0 a 3) da opção certa no array `opcoes`.
- As cores são atribuídas automaticamente pela ordem:  
  0 = azul · 1 = verde · 2 = vermelho · 3 = amarelo

## Como publicar / testar

1. Coloca todos os ficheiros na mesma pasta.
2. Abre `index.html` num browser (ou coloca a pasta num servidor web / GitHub Pages / Netlify / etc.).
3. Para funcionar corretamente com o `fetch` do JSON, é preferível servir os ficheiros através de um servidor local (ex.: Live Server no VS Code) ou publicá-los na Web.

## Identificação

- Curso: Profissional de Técnico de Eletrónica, Automação e Computadores  
- Disciplina / Módulo: UFCD 6127 – Redes – Comunicação de dados  
- Tema: Características Físicas e Tipos de Transmissão de Dados  

Os logótipos de cofinanciamento (Pessoas 2030, Portugal 2030, União Europeia, República Portuguesa) e do Agrupamento (aert3) estão representados no cabeçalho.  
Podes substituir os textos por imagens reais dos logótipos se tiveres os ficheiros.

## Créditos

Recurso criado no âmbito da ficha de trabalho da UFCD 6127.  
Pode ser melhorado e personalizado pelos alunos.
