# Solaris Energia

Landing page comercial de portfólio para uma empresa fictícia de energia solar. O projeto é estático e usa HTML5, CSS3 e JavaScript Vanilla. As instalações são demonstrações com imagens geradas para fins ilustrativos.

## Executar

Abra `index.html` no navegador. Para testar em HTTP, execute `python -m http.server 8080` na pasta do projeto e abra `http://localhost:8080`. O site funciona sem etapa de build, bibliotecas de runtime ou serviços de formulário.

## Identidade visual

| Cor | Uso |
| --- | --- |
| `#101C18` | Fundo escuro e textos principais |
| `#F4F6F0` | Fundo principal claro |
| `#FFD43B` | Chamadas para ação e destaque de dados |
| `#387A52` | Acentos gráficos e interações |
| `#B5C4BA` | Indicadores e textos em superfícies escuras |

Sora nos títulos, DM Sans no texto e Space Mono nos indicadores. Os arquivos WOFF2 são servidos localmente. A galeria reutiliza as fotografias dos segmentos para apresentar os três cenários demonstrativos.

## Simulador

| Indicador | Fórmula |
| --- | --- |
| Consumo mensal aproximado (kWh) | Conta mensal ÷ tarifa informada |
| Economia mensal (R$) | Conta mensal × percentual de redução ÷ 100 |
| Economia anual (R$) | Economia mensal × 12 |
| Despesa mensal estimada (R$) | Conta mensal − economia mensal |
| Retorno simples (meses) | Investimento ÷ economia mensal, quando o investimento existe e a economia é positiva |

Por exemplo, uma conta de R$ 1.000,00, tarifa de R$ 1,25/kWh, redução de 50% e investimento de R$ 12.000,00 produzem consumo aproximado de 800 kWh, economia mensal de R$ 500,00, economia anual de R$ 6.000,00 e retorno simples de 24 meses.

O tipo de imóvel qualifica o pedido. As fórmulas são iguais para os três segmentos. A redução é uma hipótese ajustável. O valor inicial ilustra o funcionamento do gráfico. Nenhuma premissa constitui promessa comercial ou orçamento. Informe valores monetários com vírgula decimal e pontos opcionais de milhar.

O consumo calculado pode divergir da leitura real da fatura, que pode incluir custos fixos e outras cobranças. A avaliação técnica depende de irradiação, consumo, tarifas, custos fixos, regras de compensação, características da instalação e condições locais. O retorno simples desconsidera financiamento, manutenção, inflação, degradação e valor do dinheiro no tempo.

## Configuração comercial

Edite `js/config.js` para ajustar as premissas iniciais, o número do WhatsApp (código do país + DDD + número, em dígitos), o e-mail e as redes sociais (lista de objetos com `label` e `url` HTTPS).

Com o número em branco, os fluxos de simulação e orçamento permitem revisar e copiar o texto ou abrir o WhatsApp para escolher um destinatário. Com o número configurado, o link abre a conversa comercial correspondente. O envio é confirmado pelo visitante no WhatsApp. Os dados são tratados no navegador e a página não mantém uma base de contatos.

O formulário valida preenchimento, DDD e telefone brasileiro, valor da conta e consentimento. Os CTAs dos segmentos preenchem o tipo de imóvel. A navegação mobile fecha por seleção ou Escape. O FAQ usa elementos nativos `details`, o gráfico usa SVG, e as animações de entrada respeitam `prefers-reduced-motion`.

## Publicar no Cloudflare Pages

1. Configure o destino comercial e teste o formulário antes de disponibilizar o endereço.
2. No painel Cloudflare, abra **Workers & Pages** e selecione **Create application** e **Drag and drop your files**.
3. Envie a pasta `solaris-energia` ou o ZIP com `index.html` na raiz, preservando `css/`, `js/` e `assets/`.
4. Escolha o nome do projeto, selecione **Deploy site** e verifique a URL `.pages.dev`.

[Documentação oficial de Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Validação

Para reproduzir a verificação de desempenho, abra a página via HTTP, selecione **Lighthouse** nas ferramentas de desenvolvedor do Chromium e execute a auditoria móvel. Rode a auditoria novamente após publicar, pois a hospedagem e o cache afetam o resultado.

As três coleções foram instaladas com o npx portátil após a tentativa inicial, pois npx estava ausente do PATH. A revisão aplicou as orientações relevantes de hierarquia visual, HTML semântico, foco visível, interação por teclado, mídia local e movimento reduzido, com a identidade da Solaris definida no briefing.

Os testes em Chromium verificaram o simulador, os casos-limite, o gráfico, a validação do formulário, a montagem das mensagens, o FAQ, o menu e o layout em 1440, 390 e 320 px.

Na auditoria móvel local com Lighthouse 13.7.0, a versão com WebP e fontes pré-carregadas obteve 83 em desempenho, 100 em acessibilidade, 100 em boas práticas e 100 em SEO. O desempenho ficou abaixo da meta de 90. Os resultados se referem à execução local e podem variar com o ambiente de hospedagem.
