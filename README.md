# CLI Web Research Agent

A simple **terminal-based AI research assistant** built with **Node.js**.
The agent uses a language model from Mistral AI through LangChain and performs real-time web searches using Tavily.

The application runs entirely in the **terminal** and allows users to ask questions.
When necessary, the agent automatically calls a web search tool to retrieve information and then generates a response.

---

## Features

* Terminal-based conversational interface
* AI agent capable of calling external tools
* Web search integration
* Conversation memory across turns
* Colored CLI output for better readability
* Structured tool schema validation

---

## Tech Stack

* **Node.js**
* LangChain (Agent framework)
* Mistral AI (LLM provider)
* Tavily (Web search API)
* Zod (Schema validation)
* **readline/promises** for CLI interaction

---

## How It Works

1. The user asks a question in the terminal.
2. The message is stored in conversation history.
3. The agent analyzes the request.
4. If external information is required, it calls the **WebSearchTool**.
5. The search results are sent back to the model.
6. The model generates a final answer.
7. The response is printed in the terminal.

---

## Project Structure

```
project
│
├── index.js
├── tavilySearch.service.js
├── .env
└── package.json
```

**index.js**

Main agent logic:

* CLI interface
* agent initialization
* tool configuration
* conversation loop

**tavilySearch.service.js**

Handles web search requests using the Tavily API.

---

## Installation

Clone the repository:

```
git clone <repo-url>
cd <project-folder>
```

Install dependencies:

```
npm install
```

Required dependencies include:

```
langchain
@langchain/mistralai
@tavily/core
zod
dotenv
```

---

## Environment Variables

Create a `.env` file in the project root.

```
MISTRAL_API_KEY=your_mistral_api_key
TAVILY_API_KEY=your_tavily_api_key
```

---

## Running the Agent

Start the program:

```
node index.js
```

Example terminal interaction:

```
You: What is the latest news about NVIDIA?

AI: NVIDIA recently announced new AI models and collaborations...
```

---

## Tool Definition

The agent includes a **WebSearchTool** defined with a schema:

```
queryStr: string
```

This allows the agent to call the web search tool when it needs external information.

---

## Conversation Memory

Messages are stored in an array:

```
const messages = []
```

Each user input and AI response is appended to maintain **context across turns**.

---

## CLI Interface

ANSI color codes are used to distinguish roles:

| Role | Color   |
| ---- | ------- |
| User | Cyan    |
| AI   | Magenta |

Example:

```
You: Tell me about LangChain agents
AI: LangChain agents allow LLMs to call tools dynamically...
```

---

## Example Use Cases

* Research assistant
* Learning AI agents
* Testing tool-calling workflows
* Experimenting with LLM integrations