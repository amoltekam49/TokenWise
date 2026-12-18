
export type ParsedWorkload = {
  name: string;
  requests: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  task: string;
  missingFields: string[];
  ready: boolean;
};

export function parseWorkload(description: string): ParsedWorkload {
  const text = description.toLowerCase();

  function extractNumber(patterns: RegExp[]): number | null {
    for (const pattern of patterns) {
      const match = text.match(pattern);

      if (match?.[1]) {
        const value = Number(match[1].replace(/,/g, ""));
        if (Number.isSafeInteger(value) && value >= 0) {
          return value;
        }
      }
    }

    return null;
  }

  const requests = extractNumber([
    /([\d,]+)\s*(?:monthly\s*)?(?:requests|reqs)(?:\s+per\s+month)?/,
    /([\d,]+)\s*(?:requests|reqs)\s+(?:monthly|each month)/,
  ]);

  const inputTokens = extractNumber([
    /([\d,]+)\s*(?:input tokens|input token|tokens input)/,
    /([\d,]+)\s*(?:tokens?)\s*(?:of\s*)?input/,
  ]);

  const outputTokens = extractNumber([
    /([\d,]+)\s*(?:output tokens|output token|tokens output)/,
    /([\d,]+)\s*(?:tokens?)\s*(?:of\s*)?output/,
  ]);

  let task = "chat";

  if (/classif|categor/.test(text)) task = "classification";
  else if (/summari[sz]|summary/.test(text)) task = "summarisation";
  else if (/rag|retrieval|knowledge base/.test(text)) task = "rag";
  else if (/agentic|ai agent|autonomous agent/.test(text)) task = "agentic";
  else if (/coding|code generation|programming/.test(text)) task = "code";

  let name = "AI workload";

  if (/customer support|support chatbot/.test(text)) {
    name = "Customer Support Chatbot";
  } else if (/chatbot|chat bot/.test(text)) {
    name = "Chatbot";
  } else if (/summari[sz]|summary/.test(text)) {
    name = "Summarisation Workload";
  } else if (/classification|categor/.test(text)) {
    name = "Classification Workload";
  } else if (/rag|retrieval|knowledge base/.test(text)) {
    name = "RAG Workload";
  } else if (/agentic|ai agent/.test(text)) {
    name = "AI Agent";
  } else if (/code generation|coding/.test(text)) {
    name = "Code Generation";
  }

  const missingFields: string[] = [];

  if (requests === null || requests === 0) missingFields.push("requests");
  if (inputTokens === null) missingFields.push("inputTokens");
  if (outputTokens === null) missingFields.push("outputTokens");

  return {
    name,
    requests,
    inputTokens,
    outputTokens,
    task,
    missingFields,
    ready: missingFields.length === 0,
  };
}
