---
id: project-rag-app
title: RAG App (py-rag)
lang: en
url: https://github.com/Jhonneg/py-rag
sources: [constants/projects.ts, py-rag README]
---

# RAG App (py-rag)

Personal project: a retrieval-augmented generation (RAG) pipeline in Python
with LangChain and OpenAI, for asking questions about PDF documents.

1. Loads text from PDF documents.
2. Splits it into chunks ready for embedding.
3. Creates vector embeddings with OpenAI models, with a cost estimate before
   processing.
4. Stores the vectors in ChromaDB (local, persistent) or Pinecone (cloud).
5. Answers questions about the documents in a Streamlit web app.

It includes Jupyter notebooks for the ChromaDB workflow and for managing a
Pinecone index.

Stack: Python, LangChain, OpenAI, ChromaDB, Pinecone, Streamlit, Jupyter.

Source code: https://github.com/Jhonneg/py-rag
