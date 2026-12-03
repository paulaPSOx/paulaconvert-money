<div align="center">

<img src="imagens-projeto/paulaconvert-home.png" alt="Tela inicial do PaulaConvert no tema escuro: título Converta moedas de forma rápida e fácil, botão Converter agora e um globo roxo com os símbolos de dólar, euro e libra" width="100%">

<br><br>

# 💱 PAULACONVERT

**Conversor de moedas com cotações online, tema claro e escuro e layout responsivo.**<br>
HTML5 · CSS3 · JavaScript puro — sem frameworks, sem build.

<p>
  <img src="https://img.shields.io/badge/PROJETO-HTML_CSS_JS-7C3AED?style=for-the-badge" alt="Projeto em HTML, CSS e JavaScript">
  <img src="https://img.shields.io/badge/VERSÃO-1.0.0-5B21B6?style=for-the-badge" alt="Versão 1.0.0">
  <img src="https://img.shields.io/badge/LICENÇA-MIT-111827?style=for-the-badge" alt="Licença MIT">
</p>

<p>
  <a href="https://paulapsox.github.io/paulaconvert-money/">
    <img src="https://img.shields.io/badge/▶_ACESSAR_AGORA-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Acessar o projeto online">
  </a>
  <a href="https://github.com/paulaPSOx/paulaconvert-money">
    <img src="https://img.shields.io/badge/VER_CÓDIGO-111827?style=for-the-badge&logo=github&logoColor=white" alt="Ver código no GitHub">
  </a>
</p>

</div>

---

## ⚡ Em 30 segundos

| | |
| :-- | :-- |
| **O que é** | Landing page com um conversor entre Real (BRL), Dólar (USD), Euro (EUR) e Libra esterlina (GBP). O resultado muda enquanto você digita. |
| **Para quê** | Praticar consumo de API com `fetch` e `async/await`, validação de entrada, manipulação do DOM, temas claro e escuro e acessibilidade. |
| **Destaque** | Se a API falhar, a última cotação válida continua em uso e a pessoa é avisada. Uma resposta inválida nunca substitui as taxas anteriores. |
| **Stack** | HTML5, CSS3 e JavaScript puro, com a AwesomeAPI como fonte das cotações. |
| **Online** | [paulapsox.github.io/paulaconvert-money](https://paulapsox.github.io/paulaconvert-money/) |

---

## 🖼️ As telas

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://paulapsox.github.io/paulaconvert-money/">
        <img src="imagens-projeto/paulaconvert-home.png" alt="Início: apresentação com o botão Converter agora e o globo roxo" width="100%">
      </a>
      <p align="center"><strong>1 · Início</strong><br>Apresentação e chamada para converter.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://paulapsox.github.io/paulaconvert-money/#conversor">
        <img src="imagens-projeto/paulaconvert-conversor.png" alt="Conversor com a seleção de moedas, o valor digitado e o resultado de 100 reais em dólares" width="100%">
      </a>
      <p align="center"><strong>2 · Conversor</strong><br>Moedas, valor, resultado e horário da cotação.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://paulapsox.github.io/paulaconvert-money/#funcionalidades">
        <img src="imagens-projeto/paulaconvert-funcionalidades.png" alt="Seção Funcionalidades com três cartões: prático e rápido, cotações online e visual responsivo" width="100%">
      </a>
      <p align="center"><strong>3 · Funcionalidades</strong><br>Três cartões com os pontos principais.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://paulapsox.github.io/paulaconvert-money/#sobre">
        <img src="imagens-projeto/paulaconvert-sobre.png" alt="Seção Sobre o projeto com texto de apresentação e o rodapé com links do GitHub e do LinkedIn" width="100%">
      </a>
      <p align="center"><strong>4 · Sobre</strong><br>Objetivo do projeto e rodapé com contatos.</p>
    </td>
  </tr>
</table>

---

## 🎨 Identidade visual

<div align="center">
  <img src="assets/paulaconvert-mark.svg" alt="Símbolo do PaulaConvert: a letra P com setas circulares sobre fundo roxo escuro" width="80">
</div>

O símbolo combina a inicial **P** com setas circulares: a letra representa a autoria e as setas representam troca e conversão. O roxo é a cor principal, usado com moderação para não competir com os valores da conversão. A fonte é a **Inter**, com Arial como alternativa caso a fonte externa não carregue.

| Uso | Tema escuro | Tema claro |
| :-- | :-: | :-: |
| Fundo | `#090910` | `#f4f6fb` |
| Superfície | `#151522` | `#ffffff` |
| Texto | `#f8fafc` | `#172033` |
| Roxo principal | `#7c3aed` | `#6d28d9` |
| Roxo claro | `#a855f7` | `#7c3aed` |
| Roxo escuro | `#5b21b6` | `#5b21b6` |
| Status online | `#42d392` | `#42d392` |

> 💡 **Dica para quem for testar:** digite `1.500,50`, troque as moedas com o botão ⇄, alterne o tema no topo e, no celular, abra o menu. Depois desligue a internet e veja a mensagem de indisponibilidade.

---

## ⭐ Funcionalidades

### 💱 Conversor
- Conversão entre BRL, USD, EUR e GBP, com resultado atualizado enquanto você digita.
- Botão para inverter as moedas de origem e de destino.
- Aceita `150`, `150,50`, `1.500,50` e `1,500.50`. Campo vazio, texto inválido e valor negativo mostram uma mensagem de orientação.
- Valores formatados com `Intl.NumberFormat`, com o símbolo e a localidade de cada moeda.

### 📡 Cotações
- Consulta ao abrir a página e uma nova consulta a cada 60 segundos, enquanto a aba estiver visível.
- Ao voltar para a aba ou para a janela, consulta de novo se já passou mais de um minuto.
- Indicador "Online" ou "Indisponível" e o horário informado pela própria API.
- Tempo máximo de 12 segundos por requisição.

### 🖥️ Página
- Landing page com apresentação, conversor, funcionalidades e sobre o projeto.
- Tema claro e escuro, salvo no navegador. Na primeira visita, segue a preferência do sistema.
- Menu responsivo no celular, que fecha com `Esc`, ao clicar fora e ao escolher uma seção.
- Item do menu marcado conforme a seção que está na tela.
- Acessibilidade: link "Pular para o conteúdo", `label` em todos os campos, regiões `aria-live` para o resultado, foco visível no teclado e respeito a `prefers-reduced-motion`.

> **Observação:** o projeto é demonstrativo e não realiza transações. Os valores são de referência e não incluem tarifas, impostos ou spread de instituições financeiras.

---

## 🔧 Por dentro do código

Algumas decisões que tomei durante o desenvolvimento:

| Tema | Como foi resolvido |
| :-- | :-- |
| **Conversão** | O Real é a referência. `ratesInBRL` guarda a taxa de cada moeda em BRL. Para converter, `convert()` multiplica o valor pela taxa da moeda de origem e divide pela taxa da moeda de destino. Se as duas moedas forem iguais, não há cálculo. |
| **Taxa de referência** | `getReferenceRate()` usa a média entre compra (`bid`) e venda (`ask`). Se só o `bid` for válido, usa o `bid`. Se nenhum for válido, devolve `NaN` e a resposta é rejeitada. |
| **Leitura do valor** | `parseAmount()` remove espaços e símbolos (`R$`, `€`, `£`). Quando há vírgula e ponto, o último separador é o decimal. Quando há só vírgula, ela é o decimal. |
| **Consulta resiliente** | `fetchRates()` usa `async/await`, `AbortController` (12 s) e confere `response.ok`. Só substitui as taxas se as quatro forem números finitos maiores que zero. A flag `isFetchingRates` evita requisições simultâneas e o `finally` limpa o timeout. |
| **Atualização periódica** | `setInterval` a cada 60 s só consulta com a aba visível. Os eventos `visibilitychange` e `focus` comparam `lastFetchedAt` com o intervalo antes de consultar. |
| **Temas** | A classe `light-theme` no `body` redefine as variáveis CSS. A leitura e a gravação em `localStorage` ficam dentro de `try/catch`, então o tema funciona mesmo se o navegador bloquear o armazenamento. |
| **Navegação** | Um `IntersectionObserver` com `rootMargin: "-30% 0px -55% 0px"` marca o link da seção atual com a classe `active` e `aria-current="location"`. |
| **Responsividade** | Media queries em 820 px, 760 px, 600 px e 380 px, mais `hover: none` para telas sensíveis ao toque. O menu recolhido vale a partir de 760 px, o mesmo valor usado no JavaScript. |

### 🎯 Destaque: estado da consulta de cotações

| Variável ou função | Papel no projeto |
| :-- | :-- |
| `ratesInBRL` | Taxas em BRL de cada moeda (`BRL` vale sempre 1). |
| `hasValidRates` | Indica se já chegou ao menos uma cotação válida. Antes disso, o resultado mostra "—". |
| `isFetchingRates` | Impede duas consultas ao mesmo tempo. |
| `lastFetchedAt` | Momento da última cotação válida, usado para decidir se é hora de consultar de novo. |
| `UPDATE_INTERVAL` e `REQUEST_TIMEOUT` | Intervalo de 60 s entre consultas e limite de 12 s por requisição. |
| `parseAmount()` e `formatMoney()` | Entrada: texto digitado vira número. Saída: número vira valor monetário formatado. |

---

## 📡 Sobre as cotações

As taxas vêm da **AwesomeAPI**, no endpoint `https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL`, sem chave de API. Segundo a [documentação da AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas), requisições sem chave são armazenadas em cache por 1 minuto no servidor. Por isso o projeto consulta a cada 60 segundos. Isso não é cotação tick a tick, e a atualização real depende do provedor.

Os valores são de referência e podem ter atraso. Não são oferta de compra ou venda e não devem ser usados como garantia em transações.

---

## 🧱 Tecnologias

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="48" alt="HTML5"><br>
      <strong>HTML5</strong><br>
      <sub>Estrutura semântica, formulário, <code>aria-live</code> e link de pular conteúdo.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="48" alt="CSS3"><br>
      <strong>CSS3</strong><br>
      <sub>Variáveis, Grid, Flexbox, temas, animações e media queries.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" alt="JavaScript"><br>
      <strong>JavaScript</strong><br>
      <sub><code>fetch</code>, <code>async/await</code>, <code>AbortController</code> e <code>IntersectionObserver</code>.</sub>
    </td>
  </tr>
</table>

**Complementos:** AwesomeAPI (cotações), Google Fonts (Inter), `Intl.NumberFormat`, `localStorage` e hospedagem no GitHub Pages.

---

## 🗂️ Estrutura do projeto

```text
paulaconvert-money/
├── assets/
│   ├── favicon.svg              # Ícone da aba do navegador
│   └── paulaconvert-mark.svg    # Símbolo do projeto
├── docs/
│   └── DOCUMENTACAO.md          # Documentação técnica detalhada
├── imagens-projeto/             # Prints usados neste README
├── index.html                   # Conteúdo, navegação, formulário e resultado
├── script.js                    # Eventos, validação, consulta da API e conversão
├── style.css                    # Identidade visual, temas e responsividade
├── CHANGELOG.md                 # Histórico de versões
├── LICENSE
└── README.md
```

Quer entender cada função em detalhe? Leia a [documentação técnica](docs/DOCUMENTACAO.md).

---

## 🚀 Como rodar

Não há dependências nem etapa de build. Escolha uma das opções:

**Opção 1 — Acessar online:** [abrir no GitHub Pages](https://paulapsox.github.io/paulaconvert-money/).

**Opção 2 — Baixar o ZIP:** clique em **Code → Download ZIP** neste repositório e extraia.

**Opção 3 — Clonar com Git:**

```bash
git clone https://github.com/paulaPSOx/paulaconvert-money.git
cd paulaconvert-money
```

Depois, abra a pasta no VS Code e inicie o `index.html` com a extensão **Live Server**.

> Precisa de internet para consultar as cotações e carregar a fonte Inter. Sem conexão, o conversor mostra "Indisponível" e o resultado fica em "—".

---

## 📚 O que este projeto me ensinou

- Consumir uma API com `fetch`, `async/await`, timeout e `try/catch`.
- Validar a entrada e nunca trocar dados bons por dados inválidos.
- Fazer o resultado acompanhar a digitação sem recarregar a página.
- Criar temas claro e escuro com variáveis CSS e salvar a preferência com segurança.
- Pensar em acessibilidade desde o HTML: rótulos, regiões `aria-live`, foco visível e movimento reduzido.

---

## 🏁 Próximas fases

Melhorias que quero fazer, e que **ainda não estão implementadas**:

- [ ] Ler `1.500` (milhar sem decimais) como mil e quinhentos. Hoje esse valor é lido como 1,5.
- [ ] Criar testes automatizados para `parseAmount()` e para a conversão.
- [ ] Diminuir a quantidade de anúncios do leitor de tela enquanto a pessoa digita (por exemplo, com um pequeno atraso na região `aria-live`).
- [ ] Adicionar mais moedas.
- [ ] Mostrar o histórico de variação em um gráfico, se houver uma fonte adequada.
- [ ] Permitir escolher o intervalo de consulta e usar uma segunda fonte de dados como contingência.

---

## 🎨 Inspiração e créditos

O PaulaConvert nasceu como evolução de um exercício de conversão de moedas estudado durante a formação em desenvolvimento web. Eu ampliei a ideia com identidade visual própria, landing page, temas, tratamento de erros e acessibilidade. As cotações vêm da [AwesomeAPI](https://awesomeapi.com.br/).

---

## 📄 Licença e aviso

Código disponibilizado sob a licença **MIT**. Veja o arquivo [`LICENSE`](LICENSE).

Projeto independente, feito para estudo e portfólio. Não é um serviço financeiro, não realiza transações e não oferece aconselhamento financeiro.

---

<div align="center">

## 👩‍💻 Feito por Paula Oliveira

Desenvolvedora front-end em formação.<br>
Este projeto marca minha prática com consumo de API, tratamento de erros e acessibilidade.

<p>
  <a href="https://github.com/paulaPSOx">
    <img src="https://img.shields.io/badge/GitHub-paulaPSOx-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub de Paula Oliveira">
  </a>
  <a href="https://www.linkedin.com/in/oliveiraspaula/">
    <img src="https://img.shields.io/badge/LinkedIn-Paula_Oliveira-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn de Paula Oliveira">
  </a>
</p>

**Gostou? Deixe uma ⭐ no repositório.** 💱

</div>
