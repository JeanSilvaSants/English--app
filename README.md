# Vocab Trail English

App pessoal de estudo de inglês em trilha gamificada, com frases do dia a dia sempre em contexto. Usa a mesma base do [Ciné Français](https://github.com/JeanSilvaSants/Cine-french), mas o conteúdo segue o vocabulário e os temas do livro **English Vocabulary in Use Pre-intermediate and Intermediate (4ª edição, Cambridge)**. Cada unidade indica em quais units do livro se baseia, então dá para estudar os dois juntos.

As frases, diálogos, histórias e dicas foram escritos do zero: nenhum texto ou exercício do livro foi copiado. A protagonista é a mesma Bia do Ciné Français, agora morando em Londres.

## Conteúdo

48 unidades em 6 seções, cobrindo as 100 units do livro:

- **Seção 1 · Primeiros passos (A2):** cumprimentos e desculpas, países e idiomas, família, aparência e personalidade, sentimentos e gostos, rotina e tempo, casa, comida e culinária.
- **Seção 2 · Dia a dia (A2):** compras e dinheiro, roupas e moda, saúde e corpo, cidade x campo, transporte e avisos, trânsito e direções, clima e geografia, animais e mudança climática.
- **Seção 3 · Estudo e trabalho (B1):** sala de aula e escola, provas e universidade, profissões, carreira, escritório, negócios e finanças, telefone e mensagens, computador e internet.
- **Seção 4 · Lazer e viagens (B1):** esportes, livros, filmes e música, festas e casamento, reservas, aeroporto, hotel, restaurante e café, passeios e praia, jornais e TV.
- **Seção 5 · Sociedade e conceitos (B1):** crime, política e guerra, números e medidas, materiais e quantidades, pedidos e sugestões, opiniões, inglês formal e informal, formulários, currículo e redação.
- **Seção 6 · Construindo frases (B1+):** make/do/take, give/keep/miss, get, go e os sentidos, phrasal verbs, expressões fixas, preposições e conectivos.

Cada unidade traz 12 frases com dica de uso, 8 palavras-chave, 4 trocas de diálogo, 3 notas de gramática, uma nota "Na vida real" (cultura britânica, diferenças entre inglês britânico e americano) e uma história interativa. São 576 frases e 384 palavras no total.

## Recursos

Ofensiva diária, XP, meta diária com três missões, central de prática (erros, frases fracas, escuta, vocabulário), guia da unidade e desafio lendário. O áudio usa a síntese de voz do navegador em inglês britânico (en-GB).

### Melhorias em relação ao Ciné Français

- **Contrações aceitas:** nos exercícios de escrever, "I'm" e "I am", "don't" e "do not", "can't" e "cannot" contam como a mesma resposta. A lista fica em `config.json` (`contractions`).
- **Configuração em um lugar só:** o app usa a versão genérica do template (idioma, voz, textos de comemoração, seções e nomes próprios em `config.json`), sem nada preso ao francês.
- **Referência ao livro:** cada faixa de unidade mostra as units do livro correspondentes.
- **Ícones novos:** Big Ben, avião, globo, coração, bola, notebook e livro.
- **Validador de conteúdo:** `node tools/check.js` confere se todas as unidades têm o formato certo (12 frases, 8 palavras, perguntas com resposta válida, ícones existentes, frases repetidas etc.).

## Estrutura

- `src/app.html`: interface e lógica, com os marcadores `/*CONFIG*/` e `/*CONTENT*/`
- `config.json`: título, idioma, voz, chave de salvamento, seções, nomes próprios e contrações
- `src/content1.js` a `src/content6.js`: uma seção por arquivo (`UNITS`, `NEXT` no primeiro, `UNITS.push(...)` nos outros)
- `build.py`: gera `index.html`, uma página única e autossuficiente
- `tools/check.js`: validador do conteúdo

```
node tools/check.js
python3 build.py
```

## Progresso

O progresso fica salvo no `localStorage` (chave `vocabtrail_en_v1`). Quando o app roda como artifact do Claude, ele também é sincronizado com a conta do usuário. Unidades novas devem ser **acrescentadas ao fim** de `UNITS`, porque os ids das frases dependem da posição (`u{unidade}p{frase}`).
