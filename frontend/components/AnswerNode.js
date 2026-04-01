import ConceptButton from "./ConceptButton";

function AnswerNode({ node, setNode }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>{node.question}</h3>
      <p>{node.answer}</p>

      <div>
        {node.concepts.map((c, i) => (
          <ConceptButton
            key={i}
            term={c.term}
            parentId={node.id}
            setNode={setNode}
          />
        ))}
      </div>
    </div>
  );
}

export default AnswerNode;