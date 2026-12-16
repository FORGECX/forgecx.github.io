# FORGECX (site de download e identidade da empresa)

Empresa do Antonio que distribui os apps dele, para pessoas próximas e depois para o público. Nome **FORGECX** desde
30/11/2026 (era PICXEL Studio, escolhido em 26/11; a organização do GitHub foi renomeada para `FORGECX` e o endereço
antigo redireciona). Três linhas: **Conteúdo e redes** (HUBCX, AEFX, PHOTOCX, KPROX, PLAYCX), **PC** (BoostCX, LockCX) e
**Celular e casa** (CXCAM, LECX). Logo: a chama no hexágono (`identidade/forgecx.svg`, escolhido em 30/11). Os apps que
não são criativos mantêm o logo deles (`identidade/boostcx.png`, `cxcam.png`); LockCX e LECX ainda sem logo (quadrado
tracejado). Texto do topo (do Antonio, provisório): "Ferramentas sob medida · Apps para facilitar sua criação de
conteúdo de maneira real." Plano completo no cérebro do MN: `AgenteMN/cerebro/padroes/suite-distribuivel.md`.
Sempre em português do Brasil. Na conversa ele é "meu nobre".

## O que tem aqui
- `index.html` + `estilo.css` + `site.js`: a **página de download**, publicada pelo GitHub Pages deste repositório
  público (`FORGECX/forgecx.github.io` → https://forgecx.github.io). Sem build, sem dependências.
- `site.js` lê a última release **pública** de cada app em `FORGECX/<app>` (hubcx, aefx, photocx, kprox, playcx, boostcx, cxcam; LockCX e LECX "Em desenvolvimento" nem procuram): esses
  repositórios só têm os instaladores; o código continua privado em `cxildiner`. Sem release = "Em breve".
- `identidade/`: fonte da identidade única (aprovada em 26/11/2026, prévia em `AgenteMN/ideias/suite/previa.html`).
  `icones.js` desenha os ícones (quadrado preto arredondado, monograma brilhando no gradiente do app: HUBCX símbolo do
  hub ciano/azul, AEFX "FX" verde-limão, PHOTOCX "PX" vermelho, KPROX "KX" laranja, PLAYCX só a pausa ❚❚ em lima amarelada, desde 16/12/2026); `node scripts/icones.cjs` gera
  os `.svg`.

## Regras
- **Claude**: os apps funcionam com o Claude Code ou o app Claude **da própria pessoa, por MCP** (regra da Anthropic:
  nada de Agent SDK com o login do plano em app distribuído). "Claude" só em texto, nunca no nome ou logo; o rodapé diz
  que a FORGECX não tem ligação com a Anthropic.
- Texto sem travessão "—"; nada de caixa alta espaçada; a página funciona no celular (testar com print 390 px).
- **O `git push` é sempre do Antonio.** Commit local pode.
- Testar: abrir `index.html` no navegador (lê o GitHub de verdade) ou `mcp__mn__print` com 1280 e 390 de largura.
