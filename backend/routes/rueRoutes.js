const express = require("express");
const router = express.Router();

const {
  generateAnswer,
  explainConcept
} = require("../services/llmService");

const {
  createNode,
  linkChild
} = require("../utils/nodeManager");

// ASK QUESTION
router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;

    const data = await generateAnswer(question);

    // ✅ STORE IN MEMORY (NO DB)
    const node = createNode({
      question,
      answer: data.answer,
      concepts: data.concepts
    });

    res.json(node);

  } catch (error) {
    console.error("Ask Error:", error);
    res.status(500).json({ error: "Failed to generate answer" });
  }
});

// EXPLORE CONCEPT
router.post("/explore", async (req, res) => {
  try {
    const { term, parentId } = req.body;

    const data = await explainConcept(term);

    // ✅ CREATE CHILD NODE (NO DB)
    const childNode = createNode({
      question: term,
      answer: data.answer,
      concepts: data.concepts,
      parentId
    });

    // ✅ LINK TO PARENT
    if (parentId) {
      linkChild(parentId, term, childNode.id);
    }

    res.json(childNode);

  } catch (error) {
    console.error("Explore Error:", error);
    res.status(500).json({ error: "Explore failed" });
  }
});

module.exports = router;