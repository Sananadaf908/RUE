

let nodes = {};

function createNode({ question, answer, concepts, parentId = null }) {
  const id = Date.now().toString();

  const node = {
    id,
    question,
    answer,
    concepts,
    parentId,
    children: []
  };

  nodes[id] = node;

  return node;
}

function linkChild(parentId, term, childId) {
  if (!nodes[parentId]) return;

  nodes[parentId].children.push({
    term,
    childId
  });
}

function getNode(id) {
  return nodes[id];
}

module.exports = { createNode, linkChild, getNode };