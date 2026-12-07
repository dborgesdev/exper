# Exper

V1 do site de capacetes Exper by Kasco. React, TypeScript, Tailwind CSS e Vite.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm preview --host 127.0.0.1 --port 4187 --strictPort
```

O build usa os mesmos componentes React para gerar o HTML inicial e hidratar as interações no navegador. O resultado em `dist/` é estático. O preview local envia `X-Robots-Tag: noindex`. O projeto Vercel usa a configuração de Vite e serve `dist/`, com navegação interna por âncoras.

Os arquivos originais continuam em `public/`. O build inclui apenas os derivados em `public/images/`, o ícone e os arquivos de SEO. Os renders de preto brilhante e azul metálico correspondem a `Preto 2 Destaque.webp` e `Azul Destaque.webp`, confirmados pelas vistas do acervo. A fonte Manrope é distribuída com a licença SIL OFL.

Para auditar o artefato local com a CLI central da Fábrica QA:

```sh
pnpm --dir D:/_dev-projects/fabrica-qa qa audit --project D:/_dev-projects/exper --static-dir D:/_dev-projects/exper/dist --profile completo --production --channel chrome --config D:/_dev-projects/exper/qa.config.json
```
