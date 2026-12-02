---
id: project-microservices-ts
title: MicroservicesTS
lang: en
url: https://github.com/Jhonneg/microservicesTs
sources: [CVWEB2027.pdf — Projetos pessoais, microservicesTs README]
---

# MicroservicesTS

Study project on microservice architecture with asynchronous communication,
separate databases and an API gateway.

- An orders service exposes an HTTP API, stores data in PostgreSQL and
  publishes "order created" messages to RabbitMQ.
- An invoices service consumes those messages and stores data in its own
  PostgreSQL database.
- Kong works as the API gateway in front of the services.
- Built with Node.js, TypeScript, Fastify, Zod schema validation, Drizzle
  ORM and OpenTelemetry tracing.

Stack: TypeScript, Fastify, RabbitMQ, PostgreSQL, Kong.

Source code: https://github.com/Jhonneg/microservicesTs
