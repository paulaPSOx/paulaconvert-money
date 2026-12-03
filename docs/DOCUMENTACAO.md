# Documentação técnica — PaulaConvert

## 1. Visão geral

O PaulaConvert é uma aplicação web de conversão de moedas com uma landing page própria. Foi construído com HTML5, CSS3 e JavaScript, sem framework, para manter a implementação direta e permitir estudar os fundamentos utilizados.

A aplicação oferece conversões entre Real brasileiro (BRL), Dólar americano (USD), Euro (EUR) e Libra esterlina (GBP). As taxas são consultadas em uma API externa e a interface apresenta o horário informado pelo provedor.

## 2. Objetivos do projeto

- Praticar a construção de uma página completa e responsiva.
- Trabalhar com elementos semânticos e formulários HTML.
- Criar uma identidade visual consistente nos temas claro e escuro.
- Manipular elementos da página com JavaScript.
- Consumir uma API usando `fetch` e funções assíncronas.
- Tratar entradas inválidas, falhas de rede e respostas inesperadas.
- Organizar o código em arquivos separados e documentar decisões técnicas.

## 3. Identidade visual

### Conceito

O nome PaulaConvert une a identidade do projeto à sua finalidade. O símbolo próprio em SVG combina a inicial P com setas circulares: a letra representa a autoria e as setas representam troca, movimento e conversão.

### Paleta

| Aplicação | Cor | Motivo |
|---|---|---|
| Roxo principal | `#7C3AED` | Cor de destaque para ações e elementos de marca |
| Roxo claro | `#A855F7` | Realces, detalhes e estados ativos |
| Roxo escuro | `#5B21B6` | Profundidade e contraste |
| Fundo escuro | `#090910` | Aparência grafite para o tema escuro |
| Fundo claro | `#F5F3FA` | Superfície suave para leitura no tema claro |
| Texto claro | `#F8FAFC` | Contraste no tema escuro |
| Texto escuro | `#211A31` | Contraste no tema claro |
| Verde de status | `#42D392` | Indicação visual de conexão ativa |

### Por que o roxo?

O roxo cria uma identidade tecnológica sem recorrer à combinação visual mais comum de azul corporativo. Ele permite destacar botões, estados e elementos de marca. Nos dois temas, a cor é usada com moderação para preservar a leitura e não competir com os valores da conversão.

### Tipografia

A interface utiliza Inter, uma fonte sem serifa de leitura clara em telas. Há uma pilha de fontes alternativas no CSS para manter a legibilidade caso a fonte externa não carregue.

## 4. Estrutura do projeto

```text
PaulaConvert/
├── assets/
│   ├── favicon.svg
│   └── paulaconvert-mark.svg
├── docs/
│   └── DOCUMENTACAO.md
├── index.html
├── script.js
├── style.css
└── README.md
```

- `index.html`: conteúdo, navegação, formulário e áreas de resultado.
- `style.css`: identidade visual, componentes, temas e responsividade.
- `script.js`: eventos, validações, consulta da API e conversão.
- `assets/`: marca e favicon em SVG.
- `README.md`: apresentação do projeto no GitHub.

## 5. HTML — estrutura e semântica

A página é dividida em cabeçalho, conteúdo principal e rodapé. Dentro do conteúdo principal há quatro áreas: apresentação, conversor, funcionalidades e sobre o projeto.

Os pontos principais são:

- `header` e `nav` para a navegação principal.
- `main` para o conteúdo central.
- `section` para separar áreas temáticas.
- `form`, `label`, `select` e `input` para os controles do conversor.
- `button` para ações como inverter moedas, alternar tema e abrir o menu.
- `aria-label`, `aria-live` e `aria-expanded` para melhorar a experiência com tecnologias assistivas.

Os campos têm `label` associado por `for` e `id`. O resultado utiliza `aria-live="polite"` para que leitores de tela possam anunciar mudanças sem interromper a leitura atual.

## 6. CSS — layout e responsividade

A folha de estilos utiliza variáveis CSS para manter cores e superfícies consistentes. O layout usa Grid nas áreas de apresentação e cartões, e Flexbox para alinhamentos menores.

As media queries reorganizam a página em larguras menores:

- Desktop: apresentação em duas colunas e cartões de funcionalidades lado a lado.
- Tablet: apresentação centralizada e elementos com espaçamento reduzido.
- Celular: navegação recolhida em menu, campos empilhados e cartões em uma coluna.

O CSS também define estados de foco visíveis para navegação por teclado e respeita `prefers-reduced-motion` para reduzir animações quando essa preferência está ativa no sistema.

### Tema claro e escuro

O tema escuro é o padrão visual da marca. O tema claro utiliza fundos claros, superfícies brancas, texto escuro e roxo com contraste reforçado. A classe `light-theme` no `body` altera as variáveis e os componentes correspondentes.

A preferência é salva em `localStorage` com a chave `paulaconvert-theme`. Na primeira visita, a aplicação considera a preferência de aparência do sistema operacional.

## 7. JavaScript — funcionamento

### 7.1 Seleção dos elementos

O objeto `elements` reúne as referências aos elementos HTML utilizados pelo script. Isso evita repetir seletores em várias funções e deixa mais fácil localizar quais partes da interface são atualizadas.

### 7.2 Leitura do valor digitado

A função `parseAmount()` normaliza o texto digitado e converte o resultado para número. Ela aceita formatos usuais, como `150`, `150,50`, `1.500,50` e `1,500.50`. Valores vazios ou inválidos são tratados sem executar uma conversão incorreta.

### 7.3 Formatação monetária

A função `formatMoney()` utiliza `Intl.NumberFormat`, informando a localidade e o código ISO da moeda. Assim, cada resultado é apresentado com símbolo, separadores e casas decimais adequados.

### 7.4 Conversão

As taxas são mantidas em `ratesInBRL`, usando o Real como referência. Para converter de uma moeda para outra:

1. Multiplica o valor de origem pela taxa dessa moeda em BRL.
2. Divide o resultado pela taxa da moeda de destino em BRL.
3. Formata o valor convertido com `Intl.NumberFormat`.

Exemplo conceitual: para converter USD em EUR, primeiro calcula-se o equivalente em BRL e depois divide-se pela taxa EUR/BRL. Se a moeda de origem e destino forem iguais, o valor é apresentado sem cálculo cambial.

### 7.5 Consulta de cotações

A função `fetchRates()` faz uma requisição para a AwesomeAPI usando `fetch()` e `async/await`. A resposta é verificada antes de ser utilizada. O `AbortController` limita o tempo de espera da requisição.

A aplicação:

- consulta as taxas quando a página inicia;
- atualiza a cada 60 segundos enquanto a aba está visível;
- verifica se precisa atualizar quando a pessoa retorna à aba ou à janela;
- preserva a última taxa válida se uma nova consulta falhar;
- informa quando não foi possível obter dados.

A frequência de 60 segundos é a frequência de consulta do projeto, não uma promessa de que a fonte de dados muda a cada minuto. A atualização real depende da disponibilidade e da frequência de publicação da AwesomeAPI.

### 7.6 Troca de moedas

A função `swapCurrencies()` guarda temporariamente a moeda de origem, troca os valores dos dois seletores e chama a atualização dos rótulos. O resultado é recalculado com a nova direção.

### 7.7 Tema

`loadTheme()` recupera a preferência salva ou considera `prefers-color-scheme`. `toggleTheme()` alterna a classe `light-theme`, atualiza os atributos acessíveis do botão e salva a escolha.

### 7.8 Menu e navegação

O botão mobile alterna a classe `open` no menu e atualiza `aria-expanded`. Ao escolher um link, o menu fecha. O `IntersectionObserver` acompanha as seções visíveis e atualiza o link ativo conforme a navegação avança pela página.

## 8. API e limites dos dados

A aplicação utiliza o endpoint público da AwesomeAPI:

`https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL`

Os pares retornados contêm, entre outros campos, `bid`, `ask` e `timestamp`. Quando compra e venda estão disponíveis, o projeto calcula uma média simples para obter uma taxa de referência. Se apenas `bid` estiver válido, utiliza esse valor.

As taxas podem variar e sofrer atraso. Não são uma oferta de compra ou venda, não incluem necessariamente tarifas, impostos ou spreads aplicados por instituições financeiras e não devem ser usadas como garantia para transações.

## 9. Tratamento de erros e validação

- Campo vazio: não tenta converter um valor inexistente.
- Texto inválido: mostra uma mensagem de orientação.
- Resposta HTTP malsucedida: informa falha na consulta.
- Dados de cotação incompletos ou inválidos: não substitui as taxas válidas anteriores.
- Timeout ou falha de rede: informa indisponibilidade e preserva a última cotação carregada, quando existir.
- Preferência local indisponível: o tema continua funcionando mesmo se o navegador bloquear `localStorage`.

## 10. Como testar manualmente

1. Abrir a página com internet e confirmar que o status de conexão muda após a resposta da API.
2. Digitar `100` e conferir o resultado.
3. Testar `100,50` e `1.500,50`.
4. Digitar letras e conferir a mensagem de validação.
5. Selecionar outra moeda de origem ou destino.
6. Clicar em inverter moedas.
7. Alternar tema, atualizar a página e confirmar que a preferência foi mantida.
8. Redimensionar a janela e testar o menu mobile.
9. Manter a página aberta por mais de um minuto e observar a atualização periódica.
10. Desconectar a internet e conferir a mensagem de indisponibilidade.

## 11. Perguntas que podem aparecer em uma entrevista

**Por que foi usado JavaScript puro?**

Para praticar e demonstrar os fundamentos da linguagem sem adicionar uma camada de abstração de um framework. O tamanho do projeto permite trabalhar diretamente com DOM, eventos e funções.

**Por que a função de consulta é assíncrona?**

Porque a requisição depende da rede e não deve bloquear a execução da interface enquanto aguarda a resposta. `await` permite escrever esse fluxo de forma mais legível.

**Qual é a função de `try/catch`?**

Permitir tratar erros que podem ocorrer durante a requisição ou leitura da resposta, em vez de deixar a falha interromper o fluxo sem uma mensagem para a pessoa usuária.

**Por que usar `Intl.NumberFormat`?**

Para formatar valores conforme a localidade e o código da moeda, sem precisar montar manualmente símbolos e separadores.

**Como funciona a conversão entre duas moedas estrangeiras?**

O projeto usa o BRL como moeda de referência. Converte o valor de origem para BRL e depois calcula o valor equivalente na moeda de destino.

**A cotação é atualizada em tempo real?**

O projeto consulta a API ao iniciar e repete a consulta a cada 60 segundos. A frequência de publicação dos dados depende da API; por isso, a aplicação não promete atualização instantânea de mercado.

## 12. Evoluções futuras

- Adicionar outras moedas.
- Criar gráfico de histórico, caso uma fonte adequada esteja disponível.
- Implementar testes automatizados para funções de parsing e conversão.
- Adicionar uma segunda fonte de dados para contingência.
- Permitir configurar o intervalo de consulta.

## 13. Como apresentar o projeto

Uma apresentação honesta pode explicar que o projeto partiu de um exercício de conversão de moedas estudado durante a formação e foi ampliado com identidade visual própria, landing page, consulta de API, temas, responsividade e tratamento de erros. Em uma entrevista, o mais importante é conseguir explicar as funções, as decisões e também os limites conhecidos da aplicação.
