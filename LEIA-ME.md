# Correções da Exper — V2

**Base lida:** `dborgesdev/exper`, branch `codex/exper-v1`, em 07/12/2026.

Este ZIP contém arquivos `.tsx`, `.ts` e `.css` modificados (com os caminhos originais) e um teste novo do catálogo. A aplicação **substitui apenas os arquivos inclusos** e mantém todo o restante do repositório e todos os assets originais.

## Instalação na branch de trabalho

1. Verifique e preserve o status de trabalho antes de alterar arquivos. Não sobreponha mudanças não publicadas sem integrá-las.
2. Extraia o ZIP na raiz do projeto Exper, substituindo os arquivos correspondentes.
3. Execute `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.
4. Abra o preview, confira 375/768/1024/1440 e execute Fábrica QA conforme `AGENTS.md`.

Não executar commit, push, PR, merge ou publicação sem autorização.

## Mudanças concretas

- Header: navegação conforme referência; marca ampliada, assinatura `by Kasco` abaixo à direita; CTA `Fale conosco`.
- Hero: escala de viewport, texto e hierarquia; um CTA principal.
- Linha: removed fotos de capacetes e listas de especificações, substituídas por três ilustrações de tecnologia em SVG original; cada botão abre modal nativo com a tabela completa daquela configuração.
- Comparativo: copy da referência, 12 linhas de informações verificáveis; Hybrid **sem** intercomunicação e alcance entre capacetes, Connect **com** full-duplex e até 800 m.
- Fundo do comparativo ancorado na borda inferior; mais espaço negativo em todas as seções.
- Engenharia: ajustes exatos de terminologia.
- Aplicações: cards fotográficos mais altos e responsivos.
- FAQ: perguntas da referência com respostas verificadas; duas complementares.
- Footer: copyright e crédito obrigatório original.
- Bluetooth e Personalização: conteúdos e componentes preservados.

## Limitações de validação

Os arquivos foram preparados a partir do conteúdo atual do GitHub. Os três testes de dados do catálogo foram executados com Node 22 e passaram. Este ambiente não conseguiu clonar o repositório nem instalar suas dependências; portanto não foram executados build, lint, testes ou QA visual do site renderizado. O resultado visual deverá ser conferido no preview antes de aceitar ou versionar.
