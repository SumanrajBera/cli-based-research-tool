import { tavily } from '@tavily/core'

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
export async function webSearchTool({ queryStr }) {
    let response = await tvly.search(queryStr);
    let results = response.results.map(r => r.content).join("\n")
    return results
}