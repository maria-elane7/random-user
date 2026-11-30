# Random User Generator

Projeto desenvolvido para praticar JavaScript e consumo de APIs.

O aplicativo consulta a API Random User e exibe oito perfis aleatórios de pessoas brasileiras em formato de cartões.

## Link Para o Projeto: https://maria-elane7.github.io/random-user/

## Funcionalidades

- Consumo da API Random User com `fetch`
- Exibição de oito usuários aleatórios
- Apresentação da foto, nome, e-mail e celular
- Layout responsivo em formato de grade
- Efeito visual ao passar o mouse sobre os cartões
- Mensagem de erro quando a requisição falha

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- [Random User API](https://randomuser.me/)

## Como executar

1. Baixe ou clone este projeto.
2. Abra a pasta `random-user`.
3. Abra o arquivo `index.html` em um navegador.

Também é possível executar o projeto com uma extensão de servidor local, como o Live Server no VS Code.

## Estrutura dos arquivos

```text
random-user/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Funcionamento

O arquivo `script.js` realiza uma requisição para a seguinte URL:

```text
https://randomuser.me/api/?results=8&nat=BR
```

Os dados retornados pela API são processados e exibidos dentro do elemento com o identificador `user-container`.
