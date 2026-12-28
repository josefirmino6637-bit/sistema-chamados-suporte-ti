# Sistema de Chamados — Suporte de TI

![Tela do projeto](print-tela.png)

![Tela do projeto](docs/screenshot.svg)

Projeto de estudo e portfólio de José Idelfonso Xavier Firmino — motorista de ônibus em transição para tecnologia, Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNISAN, buscando a primeira oportunidade em Suporte Técnico ou Infraestrutura de TI (ainda sem experiência profissional na área).

Sistema web simples para registrar chamados de suporte técnico e o inventário de equipamentos de uma empresa fictícia. **Todos os dados de exemplo são fictícios** e ficam salvos apenas no navegador de quem abre a página (localStorage) — não há servidor nem banco de dados.

## Demonstração

- https://josefirmino6637-bit.github.io/sistema-chamados-suporte-ti/

## Funcionalidades

- **Resumo (dashboard):** contadores de chamados abertos, em atendimento e resolvidos, e de equipamentos cadastrados.
- **Chamados:** cadastrar com título, solicitante, categoria (hardware, software, rede, impressora, acesso/senha), prioridade (baixa, média, alta) e descrição.
- **Fluxo de atendimento:** aberto → em atendimento → resolvido, com opção de reabrir.
- **Busca e filtros:** por texto, status e prioridade.
- **Inventário:** cadastrar equipamentos com tipo, marca/modelo, patrimônio, setor e status (em uso, estoque, manutenção).
- **Exclusão com confirmação** de chamados e equipamentos.
- **Persistência em localStorage**, com dados de exemplo na primeira abertura e botão para restaurar os exemplos.
- **Acessibilidade básica:** rótulos (labels) em todos os campos, foco visível no teclado e contraste adequado. Layout responsivo para celular e computador.

## Tecnologias

HTML5 · CSS3 · JavaScript puro (sem frameworks e sem etapa de build) · localStorage · GitHub Pages

Arquivos: `index.html` (página), `style.css` (visual) e `script.js` (lógica).

## Como abrir localmente

Abra o arquivo `index.html` em qualquer navegador, ou sirva a pasta com um servidor local, por exemplo:

```bash
npx serve .
```

Não é preciso instalar dependências.

## Autor

José Idelfonso Xavier Firmino — motorista de ônibus em transição para tecnologia.

- Portfólio: https://josefirmino6637-bit.github.io/meu-primeiro-projeto-web/
- LinkedIn: https://www.linkedin.com/in/jose-firmino-157981337
- GitHub: https://github.com/josefirmino6637-bit
