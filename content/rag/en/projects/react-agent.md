---
id: project-react-agent
title: ReAct Agent (py-react)
lang: en
url: https://github.com/Jhonneg/py-react
sources: [constants/projects.ts, py-react README]
---

# ReAct Agent (py-react)

Personal project: a ReAct (reasoning and acting) agent written from scratch
in Python with OpenAI GPT models, in a Jupyter notebook.

- An `Agent` class manages the conversation state and calls the OpenAI API.
- A ReAct prompt guides the model to break questions into thoughts and
  actions.
- The agent can call tools: a calculator, an item-cost lookup and a
  Wikipedia search.
- A query loop parses the model's actions, runs the matching tool and feeds
  the result back until there is a final answer.

Stack: Python, OpenAI API, Jupyter.

Source code: https://github.com/Jhonneg/py-react
