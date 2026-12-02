---
id: project-microservices-ts
title: MicroservicesTS
lang: pt-BR
url: https://github.com/Jhonneg/microservicesTs
sources: [CVWEB2027.pdf — Projetos pessoais, README do microservicesTs]
---

# MicroservicesTS

Projeto de estudos em arquitetura de microsserviços com comunicação
assíncrona, bancos de dados separados e API gateway.

- Um serviço de pedidos expõe uma API HTTP, grava dados no PostgreSQL e
  publica mensagens de "pedido criado" no RabbitMQ.
- Um serviço de faturas consome essas mensagens e grava dados no próprio
  banco PostgreSQL.
- O Kong funciona como API gateway na frente dos serviços.
- Feito com Node.js, TypeScript, Fastify, validação de schemas com Zod,
  Drizzle ORM e tracing com OpenTelemetry.

Stack: TypeScript, Fastify, RabbitMQ, PostgreSQL, Kong.

Código-fonte: https://github.com/Jhonneg/microservicesTs
