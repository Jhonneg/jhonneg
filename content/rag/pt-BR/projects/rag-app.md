---
id: project-rag-app
title: RAG App (py-rag)
lang: pt-BR
url: https://github.com/Jhonneg/py-rag
sources: [constants/projects.ts, README do py-rag]
---

# RAG App (py-rag)

Projeto pessoal: um pipeline de geração aumentada por recuperação (RAG) em
Python com LangChain e OpenAI, para fazer perguntas sobre documentos PDF.

1. Carrega o texto de documentos PDF.
2. Divide o texto em trechos prontos para embedding.
3. Gera embeddings vetoriais com modelos da OpenAI, com estimativa de custo
   antes do processamento.
4. Armazena os vetores no ChromaDB (local, persistente) ou no Pinecone
   (nuvem).
5. Responde perguntas sobre os documentos em um app web Streamlit.

Inclui notebooks Jupyter para o fluxo com ChromaDB e para gerenciar um índice
no Pinecone.

Stack: Python, LangChain, OpenAI, ChromaDB, Pinecone, Streamlit, Jupyter.

Código-fonte: https://github.com/Jhonneg/py-rag
