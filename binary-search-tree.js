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

  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let currentNode = this.root;

    while (true) {
      if (value === currentNode.data) {
        return;
      }

      if (value < currentNode.data) {
        if (currentNode.left === null) {
          currentNode.left = newNode;
          return;
        }

        currentNode = currentNode.left;
      } else {
        if (currentNode.right === null) {
          currentNode.right = newNode;
          return;
        }

        currentNode = currentNode.right;
      }
    }
  }
}

const testTree = new Tree([1, 7, 4, 7, 3, 1, 5]);

console.log("Before inserting 6:");
prettyPrint(testTree.root);

testTree.insert(6);
testTree.insert(5);

console.log("After inserting 6 and attempting to insert duplicate 5:");
prettyPrint(testTree.root);

console.log("Does it include 6?", testTree.includes(6));
