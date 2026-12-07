# EXPER — Especificação preliminar de projeto (Fábrica de Sites)

**Status:** pré-produção; Blueprint conceitual, não aprovado pelo fabricante. **Data:** 04/12/2026. **Complexidade estimada:** A, institucional comercial com três configurações e contato, ou B se houver catálogo configurável, checkout ou gestão dinâmica.

## 1. Fonte, proveniência e níveis de confiança

**Confirmado pelo cliente, conforme mensagem transmitida:** Exper é uma segunda linha de produtos, distinta da Kasco, com tecnologias e usos diferentes; público relacionado à aviação experimental; capacetes com três configurações de fonia e diversas cores. Configuração 1: conexão de fonia somente com rádios HT. Configuração 2: rádio HT + Bluetooth, com sistema Bluetooth integrado dentro da concha, sem módulo preso externamente. Configuração 3: rádio HT + Bluetooth + intercomunicação entre capacetes full-duplex, com conversação simultânea sem necessidade de acionar PTT para a comunicação entre capacetes.

**Referência contextual inspecionada:** repositório privado `dborgesdev/kascoaeronautical` e site `kasco.com.br`; **não** são referências de identidade, layout, promessa ou código reutilizável. Site da Kasco refere-se a comunicação Mesh e operações críticas. Dados técnicos/comerciais da Kasco, inclusive telefone, não são automaticamente transferíveis à Exper.

**Fonte não inspecionável:** compartilhamento ChatGPT `https://chatgpt.com/share/6b12b868-c8d4-83e9-bbbc-ed4fcf56149d` retornou erro de acesso. Logo Exper, imagens de capacetes e suas combinações específicas **não foram validados visualmente**. Mockups em `docs/visual` são estudos de composição com silhueta genérica e logotipo tipográfico temporário; NÃO são imagens do capacete real e NÃO devem virar assets finais. Solicitar exportação dos renders já criados e logo original.

**Recomendações / hipóteses:** marca posicionada como linha própria de soluções de comunicação para aviação experimental; site de apresentação comercial com foco na escolha da configuração e orçamento assistido. Não publicar hipóteses como fatos empresariais.

## 2. Objetivo, público e conversão

**Objetivo recomendado:** explicar as três opções, evidenciar a integração interna do Bluetooth e converter interesse em atendimento qualificado.

**Público preliminar:** pilotos e interessados em aviação experimental. Segmentar mais precisamente após confirmação de modalidades efetivamente atendidas (experimental, ultraleve, paramotor, trike, girocóptero etc.); não prometer adequação a modalidades sem validação.

**Conversão proposta:** solicitar orientação/ orçamento por WhatsApp com configuração e cor de interesse; telefone Exper pendente. Uma loja com checkout não está no escopo presumido.

## 3. Oferta e arquitetura de produto

Tratar como **três configurações funcionais**, não necessariamente três capacetes/modelos físicos. Verificar se há tamanhos, casco, viseira, microfone, acessórios, conectores e cores iguais ou diferentes entre versões.

| Configuração | Fonia com HT | Bluetooth | Intercom entre capacetes full-duplex |
| --- | --- | --- | --- |
| 01 — essencial (nome editorial provisório) | Sim | Não informado (não oferecer) | Não informado (não oferecer) |
| 02 — híbrida (nome editorial provisório) | Sim | Sim, integrado na concha | Não informado (não oferecer) |
| 03 — intercom (nome editorial provisório) | Sim | Sim | Sim, sem pressionar PTT entre capacetes |

**Cuidado técnico:** não equiparar full-duplex entre capacetes a transmissão sem PTT pelo rádio HT. Não assumir Mesh, alcance, número de usuários, prioridade/mixagem de áudio, simultaneidade de entradas, autonomia, ANR, certificações, proteção, impermeabilidade ou compatibilidade universal.

## 4. Sitemap e experiência recomendada

**V1 proposta:** página inicial institucional comercial (`/`), com âncoras para configurações, tecnologia, opções de cores, dúvidas e contato; páginas legais apropriadas. A criação de URLs individuais para modelos/configurações fica dependente de catálogo, termos de busca e densidade real de conteúdo.

1. Header conciso: logo real, Configurações, Tecnologia, Cores, Dúvidas, CTA.
2. Hero: produto verdadeiro em destaque + headline provisória **“A comunicação acompanha o seu voo.”**; apoio provisório **“Três configurações de fonia para diferentes necessidades de comunicação.”**; CTA “Conhecer configurações”. Estas duas frases são sugestões editoriais, não claims aprovados.
3. Seção de seleção: 3 opções com diferenças objetivas, foco na conexão HT / Bluetooth integrado / full-duplex.
4. Destaque 02: close real da concha; microcopy mostrando ausência de módulo Bluetooth externo. Sem corte técnico fictício.
5. Destaque 03: comunicação entre capacetes; diagrama abstrato com 2 pilotos e fluxo bidirecional, sem especificar alcance, aeronave ou protocolo.
6. Personalização: galeria de cores reais confirmadas; não inventar disponibilidade nem combinar acessórios arbitrariamente.
7. Perguntas úteis e compatibilidade: conteúdo só após respostas do fabricante.
8. CTA final: solicitar orientação de configuração e orçamento, destino confirmado.
9. Footer: dados Exper verificados, políticas aplicáveis e crédito exato “Desenvolvido por Douglas Borges - Smart Local”, link https://smartlocal.com.br em nova aba com rel="noopener noreferrer".

**Não incluir automaticamente:** depoimentos, logotipos de clientes, certificações, índices de proteção, preços, reviews, números de vendas, fabricantes parceiros, comparações de superioridade, tabela detalhada de especificações inexistentes.

## 5. Visual Blueprint — nível ESSENCIAL (conceitual)

**Arquivos inspecionáveis:** `docs/visual/hero-desktop-conceito.png`, `docs/visual/hero-mobile-conceito.png`. Foram gerados apenas para demonstrar composição e hierarquia; **não demonstram identidade final** nem fiel produto. Disponibilizar os renders reais antes da V1.

**Conceito autoral:** editorial aeronáutico contemporâneo, centrado no produto, com foco na concha e na relação capacete/comunicação. Atmosfera técnica e aspiracional sem linguagem militar/operacional da Kasco. Paleta exploratória (não aprovada): fundo azul petróleo escuro `#101B24`, superfície `#172630`, texto claro `#EFF3F2`, texto secundário `#A9B8BD`, acento cobre/areia `#DBAC6E`. Ajustar após inspecionar o logotipo Exper original; não deduzir identidade definitiva dessas cores.

**Composição desktop:** header leve, hero em duas colunas; texto/escalas fortes à esquerda (~45%), render real recortado à direita (~55%) com espaço de respiro, enquadramento 3/4 real e luz de estúdio. Uma textura fina de linhas/curvas técnicas, sem excesso de painéis translúcidos. CTA primário alinhado ao texto. Seção seguinte varia ritmo: comparação textual em linhas horizontais, depois enquadramento macro da concha. Não empilhar três cards genéricos idênticos.

**Mobile:** prioridade ao H1 curto e à proposta, render abaixo, CTA de largura confortável sem ocultar a imagem; cards em sequência vertical e tabela comparativa transformada em blocos legíveis. Manter a seleção por benefícios clara sem scroll horizontal obrigatório.

**Tipografia provisória:** família sans moderna com ótima legibilidade (Inter ou outra licenciada); títulos fortes sem exagerar espaçamento, microtipografia técnica parcimoniosa; manter a marca real como imagem vetorial/raster, sem reconstruí-la por fonte.

**Motion:** hero com entrada única de conteúdo (~400–550 ms) e produto (~600 ms), curvas de easing suaves; transições discretas nas opções; linha de sinal entre dois capacetes no bloco de intercomunicação com loop sutil e pausado, não animação de radares; hover/focus claros nas cores e CTAs. Sem rotação ilusória de produto se não houver assets multiângulo. `prefers-reduced-motion`: remover entradas e loop, preservando conteúdo integralmente.

**Referências de categoria, não de estética a copiar:** Icaro Solar X / MicroAvionics, Bonehead PilotX e Lightspeed H-Mod demonstram o padrão de mercado para capacetes com comunicação, Bluetooth e compatibilidade; não importar visuais, imagens de terceiros ou afirmações técnicas. Fontes: `https://microavionics.com/products/ga-icaro-solar-x-with-anr-bluetooth-headset`; `https://boneheadcomposites.com/products/pilotx-flight-helmet-with-comms`; `https://www.lightspeedaviation.com/product/lsa-56-gentex-hgu-56p-helmet/`.

## 6. Assets requeridos antes da V1

- Logo Exper original, preferencialmente SVG ou PNG transparente, variantes apenas se existentes; derivar favicon do símbolo real.
- Renders reais de cada configuração e de cada cor ofertada, com relação inequívoca entre arquivo e combinação; idealmente frente, lateral e 3/4. Não alterar produto nem marca em imagens geradas.
- Macro da concha e controle Bluetooth embutido real, ou foto que permita demonstrar a característica. Não gerar componentes internos que não existem.
- Foto real de uso (piloto/cenário específico confirmado) ou cena conceitual identificável como ilustrativa, sem atribuir uso real a pessoas inventadas.
- OG 1200×630 baseado no material aprovado. Imagens finalizadas por slot com recorte desktop/mobile e tamanho otimizado.

## 7. Copy/SEO preliminares — ainda não aprovados

- Tema: capacete para aviação experimental, capacete com comunicação para rádio HT, capacete com Bluetooth integrado, capacete com intercomunicador full-duplex.
- H1 provisório: “A comunicação acompanha o seu voo.”
- Title provisório: “Exper | Capacetes para Aviação Experimental e Comunicação”.
- Description provisória: “Conheça os capacetes Exper e suas três configurações de comunicação: rádio HT, Bluetooth integrado à concha e intercomunicação full-duplex.”
- URLs, canonical, schema Organization/Product e contatos aguardam domínio, marca e dados verificados. `Product`/`Offer` não devem ser inventados; dados de preço e disponibilidade somente com informação real.

## 8. Funcionalidade, stack, deploy

**Escopo simples recomendado:** site estático em React + TypeScript + Vite + Tailwind, pnpm e lockfile versionado; SPA com componentização por seção: Header, Hero, Configurations, IntegratedBluetooth, FullDuplex, Colors, FAQ, FinalCTA, Footer, além de WhatsAppFloat quando habilitado. Dados de configurações e cores separados da apresentação. Sem APIs, CMS ou backend até surgir exigência real. Não reutilizar site/repo Kasco como base. Preview e produção preferencialmente Vercel; build `pnpm build`, output `dist` (a confirmar no repositório novo); domínio, CI e publicação pendentes.

WhatsApp flutuante obrigatório **se** confirmado como conversão principal, em todas as páginas, com número oficial Exper no formato internacional e mensagem específica da configuração; não usar número Kasco por inferência. Número ausente bloqueia ativação do link, não preparação da V1.

**Responsividade/acessibilidade:** 375/768/1024/1440 px; navegação por teclado, foco, contraste, alt real, HTML semântico, redução de movimento, imagens responsivas e foco do produto preservado.

**SEO técnico na V1:** title, description, canonical, favicon, OG/Twitter, robots, sitemap e JSON-LD estritamente factual; URLs após escolha de domínio.

## 9. Pendências relevantes e critérios de aceite

**Bloqueantes da especificação final:** posição oficial da Exper frente à Kasco; logo/identidade e renders finais; produtos/configurações reais e recursos inequívocos; público/modalidades atendidas; tipo de conversão e canal/contato; domínio e dados empresariais; condições de comercialização; aprovação das afirmações técnicas. Preços são bloqueantes somente se houver venda/preço público.

**Demais pendências:** nomes comerciais, preço opcional, cores disponíveis, tamanhos, acessórios, garantias, prazos, FAQ detalhado, manuais, instalação, vídeo real e certificações (se existentes).

**Critério para iniciar Codex:** cliente valida escopo comercial e técnico, fornece logo/renders e confirma contato. Completar `docs/project.md` com copy final aprovada e `AGENTS.md` curto. Revisar o Blueprint materializado com imagens fiéis, sem perder composição; depois iniciar uma única branch e entregar V1 inteira. Não houve implementação de site, commits, push, PR ou deploy nesta etapa.
