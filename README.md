# Copa do Mundo Feminina 2027

Site informativo e **não oficial** sobre a Copa do Mundo Feminina 2027, que acontece no Brasil de 24 de junho a 25 de julho de 2027. Projeto da UC de Desenvolvimento Web (Senac), feito com HTML5 semântico, CSS3 responsivo e um pouco de JavaScript.

## Identificação

- **Estudante:** _(escreva aqui o seu nome completo)_ · GitHub: [JoseRafaelDeveloper](https://github.com/JoseRafaelDeveloper)
- **Instituição / UC:** Senac · Desenvolvimento Web
- **Referência:** [lidymonteiro/tutorial-site-copa-feminina](https://github.com/lidymonteiro/tutorial-site-copa-feminina)

## Páginas

| Página | Arquivo | O que tem |
|---|---|---|
| Início | `index.html` | Destaque, contagem regressiva, ingressos e cards para explorar |
| Seleções | `selecoes.html` | 29 seleções classificadas, filtro por confederação e busca por nome |
| Sedes | `sedes.html` | As 8 cidades-sede e seus estádios |
| Jogos | `jogos.html` | Jogos do Brasil na fase de grupos e formulário de palpites |

## Estrutura do projeto

```
projeto-copa-feminina-2027/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── arena-pernambuco.jpg
│   │   └── arena-pernambuco-pequena.jpg
│   └── js/
│       └── script.js
├── index.html
├── selecoes.html
├── sedes.html
├── jogos.html
└── README.md
```

## O que foi aplicado

- **HTML5 semântico:** `header`, `nav`, `main`, `section`, `article`, `figure` e `footer`; um único `h1` por página, seguido de `h2` e `h3`; `alt` em todas as imagens; `label` ligado a cada `input`; `fieldset` e `legend` nos palpites; `aria-current` no menu; link "Pular para o conteúdo".
- **CSS3:** variáveis em `:root` (cores, fontes, medidas), Flexbox e CSS Grid, layout responsivo para celular e desktop, estados `:hover` e `:focus-visible`, e respeito a `prefers-reduced-motion`.
- **JavaScript (diferenciais):** contagem regressiva até a abertura, filtro de seleções por confederação com busca (ignora acentos) e validação dos palpites.
- **Identidade visual própria:** verde, amarelo e azul-noite, com as fontes Sora e Inter. Para voltar ao wireframe em preto e branco, basta trocar as variáveis do `:root` em `assets/css/style.css`.

## Como abrir

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Fontes utilizadas

- Dados do torneio (datas, sedes, jogos do Brasil e seleções classificadas): [FIFA](https://www.fifa.com), [CBF](https://www.cbf.com.br) e imprensa esportiva. A lista de seleções estava em 29 de 32 vagas em 9 de dezembro de 2026; as 3 últimas saem da repescagem de fevereiro e março de 2027.
- Estrutura e roteiro: [tutorial-site-copa-feminina](https://github.com/lidymonteiro/tutorial-site-copa-feminina), de lidymonteiro, usado como roteiro da atividade.
- Fontes tipográficas: [Google Fonts](https://fonts.google.com) (Inter e Sora).
- Foto da Arena de Pernambuco: arquivo fornecido pelo estudante, otimizado para a web. **Preencher aqui o autor e a origem da foto.**

Projeto educacional, sem ligação com a FIFA ou a CBF.
