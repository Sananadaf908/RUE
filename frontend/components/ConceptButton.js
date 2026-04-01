import axios from "axios";

function ConceptButton({ term, parentId, setNode }) {
  const handleClick = async () => {
    const res = await axios.post("http://localhost:5000/api/explore", {
      term,
      parentId
    });

    setNode(res.data);
  };

  return (
    <button onClick={handleClick} style={{ margin: "5px" }}>
      {term}
    </button>
  );
}

export default ConceptButton;