---
id: project-react-agent
title: ReAct Agent (py-react)
lang: pt-BR
url: https://github.com/Jhonneg/py-react
sources: [constants/projects.ts, README do py-react]
---

# ReAct Agent (py-react)

Projeto pessoal: um agente ReAct (raciocínio e ação) escrito do zero em
Python com modelos GPT da OpenAI, em um notebook Jupyter.

- Uma classe `Agent` gerencia o estado da conversa e chama a API da OpenAI.
- Um prompt ReAct orienta o modelo a dividir perguntas em pensamentos e
  ações.
- O agente pode chamar ferramentas: uma calculadora, uma consulta de preço de
  itens e uma busca na Wikipédia.
- Um loop de consulta interpreta as ações do modelo, executa a ferramenta
  correspondente e devolve o resultado até chegar a uma resposta final.

Stack: Python, API da OpenAI, Jupyter.

Código-fonte: https://github.com/Jhonneg/py-react
