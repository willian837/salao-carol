# Landing page do Salão Keroline Araújo

Página única de apresentação do **Salão Keroline Araújo**, especialista em cachos, em Castanhal-PA.
O objetivo da página é levar a visitante a **agendar um horário pelo WhatsApp**.

- Visual **dark premium**: fundo preto café, bronze dourado, títulos em serifa e textos em sans-serif.
- Sem instalação, sem build: é só HTML, CSS e JavaScript puros.
- Funciona no celular e no computador.
- As fotos atuais são **provisórias** (banco de imagens gratuito). Veja [Trocar as fotos](#trocar-as-fotos).

---

## Estrutura dos arquivos

```
salao-carol/
├── index.html        ← estrutura e textos da página
├── README.md         ← esta documentação
├── CHECKLIST.md      ← acompanhamento das implementações
├── CLAUDE.md         ← regras do projeto
├── css/
│   └── style.css     ← visual: cores, fontes, layout, animações
├── js/
│   └── main.js       ← comportamento: menu do celular, animações, galeria, dúvidas
└── img/              ← todas as fotos da página
    ├── CREDITOS.md   ← origem das fotos provisórias
    ├── galeria-1.jpg
    ├── cachos.jpg
    ├── ...
```

| Quero mexer em… | Arquivo |
|-----------------|---------|
| Textos, links, legendas, perguntas | `index.html` |
| Cores, tamanhos, espaçamentos, composição das seções | `css/style.css` |
| Menu, animações, galeria (lightbox), dúvidas | `js/main.js` |
| As fotos em si | pasta `img/` |

O `style.css` está dividido em blocos com comentários (`/* Base */`, `/* Tipografia */`, `/* Cabeçalho */`, `/* Hero */`, `/* Especialidades */`, `/* Galeria */` etc.), na mesma ordem das seções da página.

## Como visualizar

Dê dois cliques em `index.html` e a página abre no navegador.
Depois de editar o arquivo, salve e aperte **F5** no navegador para ver a mudança.

No VS Code, a extensão **Live Server** atualiza a página sozinha a cada salvamento (botão direito no `index.html` → *Open with Live Server*).

---

## Seções da página

| # | Seção | Âncora (link) | O que tem |
|---|-------|---------------|-----------|
| 1 | Cabeçalho | — | Logo, menu e botão "Agendar". Fica fixo no topo e ganha fundo escuro ao rolar. No celular vira menu ☰ em tela cheia. |
| 2 | Hero | `#inicio` | Foto grande com luz lateral, título "Beleza que revela *sua essência.*", subtítulo e botão "Agendar experiência". |
| 3 | Especialidades | `#especialidades` | 4 serviços (Cachos, Cortes, Loiros, Coloração) em composição assimétrica, com foto grande, texto curto e link "Agendar". |
| 4 | Sobre | `#sobre` | Foto da Keroline, apresentação e assinatura. |
| 5 | Galeria | `#galeria` | 8 fotos em layout editorial. Ao clicar, abre a foto ampliada (lightbox) com legenda, setas e contador. |
| 6 | Experiência | `#experiencia` | 4 diferenciais, os números do Instagram (+150, +980, 100%) e os 3 passos de "Como agendar". |
| 7 | Dúvidas | `#duvidas` | Perguntas frequentes que abrem e fecham. |
| 8 | Agendamento | `#agendamento` | Chamada "Sua próxima transformação começa aqui." em fundo marrom, com botão para o WhatsApp. |
| 9 | Rodapé | — | Nome do salão, endereço, Instagram, WhatsApp e ano (atualiza sozinho). |
| — | Botão flutuante | — | Botão bronze do WhatsApp no canto inferior direito, sempre visível. |

No `index.html`, cada seção começa com um comentário no formato `<!-- Nome da seção -->`.
Use **Ctrl+F** com o nome da seção para chegar direto nela.

---

## Trocar as fotos

A página procura as fotos na pasta `img/` **pelo nome do arquivo**.
Para trocar uma foto, basta salvar a nova foto **com o mesmo nome**, substituindo a antiga. Não precisa mexer no código.

| Arquivo | Onde aparece | Formato ideal | Sugestão do que fotografar |
|---------|--------------|---------------|----------------------------|
| `galeria-1.jpg` | **Foto do topo (hero)** e primeira foto da galeria | Vertical 2:3, mín. 1000×1500 | O resultado mais bonito, com luz dramática. Também é a imagem da pré-visualização do link. |
| `cachos.jpg` | Especialidade "Cachos" | Vertical 4:5, mín. 900×1125 | Cliente com cachos finalizados. |
| `cortes.jpg` | Especialidade "Cortes" | Vertical 3:4, mín. 900×1200 | Momento do corte, tesoura em ação. |
| `loiros.jpg` | Especialidade "Loiros" | Horizontal 3:2, mín. 900×600 | Resultado de mechas/loiro. |
| `coloracao.jpg` | Especialidade "Coloração" | Vertical 4:5, mín. 900×1125 | Aplicação de cor ou resultado. |
| `keroline.jpg` | Seção "Sobre" | Vertical 4:5, mín. 900×1125 | Retrato da Keroline ou atendendo no salão. |
| `galeria-2.jpg` … `galeria-8.jpg` | Galeria | Vertical ou quadrada, mín. 700px | Antes/depois, resultados de clientes. |

Arquivos que **não aparecem mais** na página, mas continuam na pasta: `hero.jpg` e `salao.jpg`.

**Dicas:**
- Use **.jpg** e o nome **em minúsculas**, exatamente como na tabela (`Hero.JPG` não funciona).
- Fotos de celular costumam ter 3 a 5 MB. Antes de colocar na pasta, diminua para **até ~500 KB** em [squoosh.app](https://squoosh.app) ou [tinyjpg.com](https://tinyjpg.com) (largura de 1000 a 1600 px é suficiente). Assim a página carrega rápido no 4G.
- A foto é cortada automaticamente para caber no espaço. Se o rosto ficar cortado, ajuste o enquadramento como abaixo.
- **Fotos de clientes:** peça autorização da cliente antes de publicar.

### Ajustar o enquadramento de uma foto

Se a parte importante da foto ficar cortada, ajuste `object-position` no `css/style.css`.

- Topo: procure `.hero-media img` (computador) e `.hero-media img` dentro de `@media (max-width: 960px)` (celular).
- Especialidades: as fotos são `.spec-img img`. Para uma foto específica, crie uma regra com a classe da especialidade, por exemplo `.spec-a .spec-img img { object-position: 70% 30%; }`.
- Galeria: as fotos são `.shot img`, com a ordem de cada uma no `index.html`.

```css
.spec-a .spec-img img { object-position: 70% 30%; } /* 70% para a direita, 30% de cima */
```

### Mudar as legendas da galeria

Cada foto da galeria tem um `data-caption` (a legenda) e um `alt` (a descrição para leitores de tela). Procure no `index.html`:

```html
<button type="button" class="shot reveal" data-caption="Cachos definidos"><img src="img/galeria-1.jpg" ...></button>
```

Troque o texto entre aspas de `data-caption`.

### Adicionar mais fotos na galeria

1. Salve a foto em `img/` (ex.: `galeria-9.jpg`).
2. No `index.html`, copie um dos blocos `<button type="button" class="shot reveal" ...>...</button>` da galeria, cole abaixo do último e troque o `src`, o `alt` e o `data-caption`.

A galeria é uma grade de colunas: a foto nova entra sozinha no fim da grade, sem precisar mexer no CSS.

---

## Editar textos

Todos os textos estão no `index.html`. Use **Ctrl+F** para achar o trecho e troque o texto entre as tags.
Mantenha as tags (`<p>`, `<h2>` etc.) e altere só o conteúdo.

| Quero mudar… | Procure por |
|--------------|-------------|
| Título principal | `Beleza que revela` |
| Subtítulo abaixo do título | `hero-sub` |
| Números (+150, +980, 100%) | `class="numbers"` |
| Descrição de um serviço | o nome do serviço, ex.: `<h3>Loiros</h3>` |
| Diferenciais | `class="pillars"` |
| Texto "Sobre" | `Olá, eu sou a` |
| Perguntas frequentes | `<summary>` (cada pergunta) e o `<p>` dentro de `faq-answer` (a resposta) |
| Título da aba / Google | `<title>` e `<meta name="description"` no início do arquivo |

**Para adicionar uma pergunta frequente**, copie um bloco inteiro:

```html
<details>
  <summary>Pergunta aqui?</summary>
  <div class="faq-answer"><p>Resposta aqui.</p></div>
</details>
```

> ⚠️ Os textos "Sobre" e as respostas das dúvidas foram escritos como **exemplo**. Revise com a Keroline antes de publicar (tempo de atendimento, serviços oferecidos, formas de pagamento etc.).

---

## Links de contato

| Link | Valor atual | Aparece em |
|------|-------------|------------|
| WhatsApp | `https://wa.me/5591985677694` (número (91) 98567-7694) | Todos os botões "Agendar", "Falar no WhatsApp" e o botão flutuante |
| Instagram | `https://www.instagram.com/salaokerolinearaujo/` | Galeria, rodapé |

O número também aparece como texto no rodapé: `(91) 98567-7694`. Se o número mudar, troque nos dois lugares.

Para trocar o link do WhatsApp, use **Ctrl+H** (substituir tudo) no VS Code, colando o link antigo e o novo.

**Mensagem pronta no WhatsApp (opcional):** dá para incluir uma mensagem já escrita no link:

```
https://wa.me/5591985677694?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20agendar%20um%20hor%C3%A1rio
```

(`55` = Brasil, `91` = DDD, depois o número sem traço. Espaços viram `%20`.)

---

## Pendências antes de publicar

No código, os pontos a completar estão marcados com `TODO`.

- [ ] Trocar todas as fotos provisórias por fotos reais do salão (ver tabela acima)
- [ ] **Endereço completo** no rodapé (procure `TODO: trocar pelo endereço`)
- [ ] **Horário de funcionamento** (procure `TODO: confirmar horário`)
- [ ] Revisar textos "Sobre" e "Dúvidas" com a Keroline
- [ ] Conferir se os números (+150, +980) ainda batem com o Instagram
- [ ] Testar todos os botões do WhatsApp no celular

---

## Cores e fontes

As cores ficam no começo do `css/style.css`, em `:root`. Mudando ali, muda na página inteira.

| Variável | Cor | Uso |
|----------|-----|-----|
| `--ink` | `#171311` | Preto café: fundo da página |
| `--deep` | `#241c19` | Marrom profundo: seção "Sobre", "Agendamento" |
| `--bronze` | `#b99569` | Bronze dourado: botões, títulos em itálico, destaques |
| `--ivory` | `#f4efe9` | Branco quente: títulos e textos de destaque |
| `--stone` | `#b8aaa0` | Bege acinzentado: textos corridos |
| `--line` | bronze com 28% de opacidade | Linhas finas e molduras |

Fontes (Google Fonts): **Cormorant Garamond** nos títulos e **Jost** nos textos.

---

## Publicar na internet (grátis)

### Opção 1: Netlify Drop (mais fácil)
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arraste a pasta **`salao-carol`** inteira para a página (precisa ir junto `css/`, `js/` e `img/`).
3. Pronto: ele gera um link (ex.: `nome-aleatorio.netlify.app`). Crie uma conta grátis para manter o site no ar e trocar o nome.
4. Para atualizar, arraste a pasta de novo na aba *Deploys* do site.

### Opção 2: GitHub Pages
1. Use o repositório `salao-carol` e envie os arquivos (`index.html` e as pastas `css/`, `js/` e `img/`).
2. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/salao-carol/`.

### Domínio próprio (opcional)
Um domínio `.com.br` (ex.: `salaokerolinearaujo.com.br`) é registrado em [registro.br](https://registro.br) por cerca de R$ 40/ano e pode ser ligado ao Netlify ou GitHub Pages.

### Depois de publicar
- Coloque o link do site na **bio do Instagram** e no **Google Meu Negócio**.
- Teste a pré-visualização do link no WhatsApp (usa a foto `galeria-1.jpg` e o texto do `<meta property="og:...">`). Para a imagem aparecer, troque `content="img/galeria-1.jpg"` no `index.html` pelo endereço completo, ex.: `https://seusite.com.br/img/galeria-1.jpg`.

---

## Detalhes técnicos

- **Sem dependências** além das fontes do Google. Não precisa de Node, npm nem servidor.
- **HTML sem estilos embutidos:** o `index.html` não tem `style="..."` nos elementos da página. Todo o visual está em `css/style.css` e todo o comportamento em `js/main.js` (carregado com `defer`). A única exceção é o bloco de ícones SVG escondido no topo do `<body>`.
- **Única linha de script no HTML:** no `<head>` há `<script>document.documentElement.classList.add('js')</script>`. Ela marca que o JavaScript está ativo antes da página aparecer. O CSS só esconde as seções para animar (`.js .reveal`) quando essa marca existe, então **se o JavaScript falhar, todo o conteúdo continua visível**. Não remova essa linha.
- **Animações:**
  - Topo: texto e foto entram ao abrir a página (`@keyframes rise` e `fade`).
  - Seções: aparecem subindo ao rolar (classe `.reveal`, ativada pelo `IntersectionObserver` em `main.js`). Passos e diferenciais entram em sequência.
  - Topo no computador: a foto desce um pouco mais devagar que a rolagem (parallax sutil, desligado no celular e com "reduzir movimento").
  - Galeria: zoom suave na foto ao passar o mouse, com legenda.
  - Dúvidas: a resposta abre e fecha deslizando (sem JavaScript, abre normalmente, sem animação).
- **JavaScript** (`js/main.js`) faz 7 coisas: ano do rodapé, cabeçalho mudando ao rolar, menu do celular, animação de entrada das seções, parallax do topo, galeria com lightbox e abertura animada das dúvidas.
- **Galeria (lightbox):** o clique abre a foto ampliada. Dá para navegar com as setas do teclado, com os botões ‹ › ou deslizando no celular. Fecha com Esc, com o botão × ou clicando fora da foto. Sem JavaScript, as fotos aparecem na grade, mas não ampliam.
- **Acessibilidade:** respeita a preferência "reduzir movimento" do sistema (desliga todas as animações), tem link "Ir para o conteúdo" para teclado, os botões de ícone têm `aria-label`, e todas as fotos têm texto alternativo (`alt`).
- **Responsivo:** abaixo de 960px de largura vira layout de uma coluna com menu ☰ em tela cheia; abaixo de 560px os botões ocupam a largura toda e os números do topo ficam empilhados.
