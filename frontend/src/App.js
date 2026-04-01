import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

function App() {
  const [currentNode, setCurrentNode] = useState(null);
  const [history, setHistory] = useState([]);

  // ASK QUESTION
  const askQuestion = async (question) => {
    const res = await axios.post("http://localhost:5000/api/ask", {
      question
    });
    setHistory([]);
    setCurrentNode(res.data);
  };

  // EXPLORE CONCEPT
  const exploreConcept = async (term, parentId) => {
    const res = await axios.post("http://localhost:5000/api/explore", {
      term,
      parentId
    });

    setHistory((prev) => [...prev, currentNode]);
    setCurrentNode(res.data);
  };

  // GO BACK
  const goBack = () => {
    const prev = history[history.length - 1];
    const newHistory = history.slice(0, history.length - 1);

    setCurrentNode(prev);
    setHistory(newHistory);
  };

  // BUILD GRAPH
  const buildGraph = (node) => {
    if (!node) return { nodes: [], edges: [] };

    const nodes = [
      {
        id: node.id,
        data: { label: node.question },
        position: { x: 250, y: 50 }
      }
    ];

    const edges = [];

    node.concepts.forEach((c, index) => {
      if (c.childNodeId) {
        nodes.push({
          id: c.childNodeId,
          data: { label: c.term },
          position: { x: 100 + index * 200, y: 200 }
        });

        edges.push({
          id: `${node.id}-${c.childNodeId}`,
          source: node.id,
          target: c.childNodeId
        });
      }
    });

    return { nodes, edges };
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🧠 Recursive Understanding Engine</h1>

      {/* INPUT */}
      <input
        placeholder="Ask anything..."
        style={{
          padding: "12px",
          width: "400px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            askQuestion(e.target.value);
            e.target.value = "";
          }
        }}
      />

      {/* BACK BUTTON */}
      {history.length > 0 && (
        <button onClick={goBack} style={{ marginLeft: "10px" }}>
          ⬅ Back
        </button>
      )}

      {/* ANSWER CARD */}
      {currentNode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: "20px",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{currentNode.question}</h3>
          <p>{currentNode.answer}</p>

          {/* CONCEPT BUTTONS */}
         <div style={{ marginTop: "15px" }}>
  {currentNode.concepts.map((c, i) => (
    <button
      key={i}
      onClick={() => exploreConcept(c, currentNode.id)}
      style={{
        margin: "5px",
        padding: "8px 12px",
        borderRadius: "20px",
        border: "none",
        background: "#007bff",
        color: "white",
        cursor: "pointer"
      }}
    >
      {c}
    </button>
  ))}
</div>
        </motion.div>
      )}

      {/* GRAPH VISUALIZATION */}
      {currentNode && (
        <div
          style={{
            height: "400px",
            marginTop: "30px",
            border: "1px solid #ddd",
            borderRadius: "10px"
          }}
        >
          <ReactFlow
            nodes={buildGraph(currentNode).nodes}
            edges={buildGraph(currentNode).edges}
            fitView
          />
        </div>
      )}
    </div>
  );
}

export default App;