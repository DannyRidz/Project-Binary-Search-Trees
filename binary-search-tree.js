class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);

  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);

  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);

    function buildBalancedTree(values) {
      if (values.length === 0) {
        return null;
      }

      const middleIndex = Math.floor(values.length / 2);
      const node = new Node(values[middleIndex]);

      node.left = buildBalancedTree(values.slice(0, middleIndex));
      node.right = buildBalancedTree(values.slice(middleIndex + 1));

      return node;
    }

    return buildBalancedTree(sortedArray);
  }

  includes(value) {
    let currentNode = this.root;

    while (currentNode !== null) {
      if (value === currentNode.data) {
        return true;
      }

      if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }

    return false;
  }
}

const testTree = new Tree([1, 7, 4, 7, 3, 1, 5]);

prettyPrint(testTree.root);

console.log("Does it include 5?", testTree.includes(5));
console.log("Does it include 10?", testTree.includes(10));
