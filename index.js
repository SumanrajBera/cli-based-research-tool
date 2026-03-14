import 'dotenv/config'
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage, tool, createAgent } from 'langchain'
import * as z from "zod";
import { webSearchTool } from './tavilySearch.service.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const webResearch = tool(
    webSearchTool,
    {
        name: "WebSearchTool",
        description: "Use this tool for searching the web",
        schema: z.object({
            queryStr: z.string().describe("This is client's query"),
        })
    }
)

const model = new ChatMistralAI({
    model: "mistral-large-latest",
    temperature: 0,
    apiKey: process.env.MISTRAL_API_KEY
});

const agent = createAgent({
    model,
    tools: [webResearch]
})

const messages = []

// ANSI color codes
const colors = {
    reset: '\x1b[0m',
    cyan: '\x1b[36m',      // For "You"
    magenta: '\x1b[35m'    // For "AI"
};

while (true) {
    let question = await rl.question(`${colors.cyan}You:\x1b[0m `);
    messages.push(new HumanMessage(question))
    let response = await agent.invoke({messages})
    let aiMessageChunk = response.messages[response.messages.length - 1]
    messages.push(aiMessageChunk)
    console.log(`\n${colors.magenta}AI:\x1b[0m ${aiMessageChunk.content}\n`)
}

rl.close()