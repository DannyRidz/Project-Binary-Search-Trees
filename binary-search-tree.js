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

  deleteItem(value) {
    const deleteNode = (node, targetValue) => {
      if (node === null) {
        return null;
      }

      if (targetValue < node.data) {
        node.left = deleteNode(node.left, targetValue);
        return node;
      }

      if (targetValue > node.data) {
        node.right = deleteNode(node.right, targetValue);
        return node;
      }

      if (node.left === null) {
        return node.right;
      }

      if (node.right === null) {
        return node.left;
      }

      let successor = node.right;

      while (successor.left !== null) {
        successor = successor.left;
      }

      node.data = successor.data;
      node.right = deleteNode(node.right, successor.data);

      return node;
    };

    this.root = deleteNode(this.root, value);
  }
}

const testTree = new Tree([1, 2, 3, 4, 5, 6, 7]);

console.log("Original tree:");
prettyPrint(testTree.root);

testTree.deleteItem(1);
console.log("After deleting leaf node 1:");
prettyPrint(testTree.root);

testTree.deleteItem(2);
console.log("After deleting node 2, which has one child:");
prettyPrint(testTree.root);

testTree.deleteItem(4);
console.log("After deleting root 4, which has two children:");
prettyPrint(testTree.root);

console.log("Includes 1?", testTree.includes(1));
console.log("Includes 2?", testTree.includes(2));
console.log("Includes 4?", testTree.includes(4));
