# portfólio

O site que apresenta os dez projetos: o que cada um é, o que ele demonstra, o número que vale lembrar e como rodar.

É uma página estática (React, TypeScript, Tailwind), sem servidor. Cada cartão usa as cores da interface do próprio projeto e um desenho, feito em SVG, da ideia central dele.

## Como rodar

Requisito: [Node 22+](https://nodejs.org/).

```bat
run.bat
```

Abre em <http://localhost:5190>.

| Comando | O que faz |
| --- | --- |
| `run.bat` | Compila e serve o site |
| `run.bat -Dev` | Vite com hot reload |
| `run.bat -Build` | Só gera a pasta `dist\` |

## Como publicar

O repositório já traz o fluxo `.github/workflows/pages.yml`. Depois de subir para o GitHub:

1. Em **Settings → Pages**, escolha **GitHub Actions** como fonte.
2. A cada push na `main`, o site é compilado e publicado em `https://<usuário>.github.io/<repositório>/`.

O build usa caminhos relativos (`base: "./"`), então a mesma pasta `dist\` funciona na raiz de um domínio ou numa subpasta.

## Como atualizar

Tudo o que aparece sobre os projetos está em [src/projects.ts](src/projects.ts): nome, descrição, o que demonstra, número em destaque, tecnologias, quantidade de testes e cores. Os desenhos ficam em [src/Art.tsx](src/Art.tsx). Contatos e experiência estão no topo de [src/main.tsx](src/main.tsx).

Os números em destaque vêm dos benchmarks e testes de cada projeto, medidos no meu computador. Ao mudar um projeto, vale conferir se o número ainda vale.

## Licença

MIT. Veja [LICENSE](LICENSE).
