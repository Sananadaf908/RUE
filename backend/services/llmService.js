const { Mistral } = require("@mistralai/mistralai");

const client = new Mistral({
  apiKey: process.env.MISTRAL_API_KEY,
});

function extractJSON(text) {
  try {
    if (!text) {
      return { answer: "No response received", concepts: [] };
    }

    // Remove markdown fences
    text = text.replace(/```json|```/g, "").trim();

    // Try to extract the first JSON object
    const match = text.match(/{[\s\S]*}/);

    if (match) {
      return JSON.parse(match[0]);
    }

    // Fallback: treat plain text as answer
    return {
      answer: text,
      concepts: [],
    };
  } catch (err) {
    console.error("JSON Parse Error:", text);
    return {
      answer: "Error parsing AI response",
      concepts: [],
    };
  }
}

async function generateAnswer(question) {
  try {
    const response = await client.chat.complete({
      model: "mistral-small",
      messages: [
        {
          role: "user",
          content: `
Answer the question and extract key concepts.

Question: ${question}

Return ONLY JSON:
{
  "answer": "clear explanation",
  "concepts": ["concept1", "concept2", "concept3"]
}
`,
        },
      ],
    });

    const text = response.choices[0].message.content;
    return extractJSON(text);
  } catch (error) {
    console.error("Generate Error:", error.message);
    return { answer: "Error generating answer", concepts: [] };
  }
}

async function explainConcept(term) {
  try {
    const response = await client.chat.complete({
      model: "mistral-small",
      messages: [
        {
          role: "user",
          content: `
Explain this concept simply.

Concept: ${term}

Return ONLY JSON:
{
  "answer": "simple explanation",
  "concepts": ["sub1", "sub2", "sub3"]
}
`,
        },
      ],
    });

    const text = response.choices[0].message.content;
    return extractJSON(text);
  } catch (error) {
    console.error("Explain Error:", error.message);
    return { answer: "Error explaining concept", concepts: [] };
  }
}

module.exports = { generateAnswer, explainConcept };