# Vocab Trail English

App pessoal de estudo de inglês em trilha gamificada, com frases do dia a dia sempre em contexto. Usa a mesma base do [Ciné Français](https://github.com/JeanSilvaSants/Cine-french), mas o conteúdo segue o vocabulário e os temas do livro **English Vocabulary in Use Pre-intermediate and Intermediate (4ª edição, Cambridge)**. Cada unidade indica em quais units do livro se baseia, então dá para estudar os dois juntos.

As frases, diálogos, histórias e dicas foram escritos do zero: nenhum texto ou exercício do livro foi copiado. A protagonista é a mesma Bia do Ciné Français, agora morando em Londres.

## Conteúdo

48 unidades em 6 seções, todas no nível intermediário (B1 a B2), como o livro. Não há unidades de inglês básico: a trilha já começa com vocabulário e estruturas de nível intermediário.

- **Seção 1 · Pessoas e sentimentos (B1):** pedidos de desculpa e situações sociais, família e relacionamentos, amor e casamento, aparência, personalidade, sentimentos, gostos e opiniões.
- **Seção 2 · Casa e vida diária (B1):** rotina e tarefas, casa e mobília, dinheiro, compras, roupas e moda, comida e culinária, saúde e tempo.
- **Seção 3 · Cidade, natureza e viagens (B1):** vida na cidade e no campo, transporte e avisos, estradas e acidentes, clima e geografia, animais e mudança climática, reservas e viagens de avião, hotéis e cafés.
- **Seção 4 · Estudo, trabalho e tecnologia (B1+):** escola, aprendizado e universidade, profissões, carreira, escritório, negócios e finanças, telefone e mensagens, computador e internet.
- **Seção 5 · Lazer, mídia e sociedade (B1+):** esportes e competições, livros, filmes e música, festivais, passeios e praia, jornais e TV, crime e justiça, política e conflitos, escrita formal e informal.
- **Seção 6 · Construindo frases (B2):** pedidos educados, colocações e expressões fixas, make/do/give/keep/miss, get e go, phrasal verbs, preposições, conectivos e formação de palavras.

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
