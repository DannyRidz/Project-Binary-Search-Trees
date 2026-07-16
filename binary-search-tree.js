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

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    if (this.root === null) {
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const currentNode = queue.shift();

      callback(currentNode.data);

      if (currentNode.left !== null) {
        queue.push(currentNode.left);
      }

      if (currentNode.right !== null) {
        queue.push(currentNode.right);
      }
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }

      traverse(node.left);
      callback(node.data);
      traverse(node.right);
    };

    traverse(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }

      callback(node.data);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    const traverse = (node) => {
      if (node === null) {
        return;
      }

      traverse(node.left);
      traverse(node.right);
      callback(node.data);
    };

    traverse(this.root);
  }

  height(value) {
    let currentNode = this.root;

    while (currentNode !== null && currentNode.data !== value) {
      if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }
    }

    if (currentNode === null) {
      return undefined;
    }

    const calculateHeight = (node) => {
      if (node === null) {
        return -1;
      }

      const leftHeight = calculateHeight(node.left);
      const rightHeight = calculateHeight(node.right);

      return 1 + Math.max(leftHeight, rightHeight);
    };

    return calculateHeight(currentNode);
  }

  depth(value) {
    let currentNode = this.root;
    let currentDepth = 0;

    while (currentNode !== null) {
      if (value === currentNode.data) {
        return currentDepth;
      }

      if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else {
        currentNode = currentNode.right;
      }

      currentDepth += 1;
    }

    return undefined;
  }

  isBalanced() {
    const checkBalance = (node) => {
      if (node === null) {
        return {
          balanced: true,
          height: -1,
        };
      }

      const leftResult = checkBalance(node.left);
      const rightResult = checkBalance(node.right);

      const heightDifference = Math.abs(leftResult.height - rightResult.height);

      const balanced =
        leftResult.balanced && rightResult.balanced && heightDifference <= 1;

      return {
        balanced,
        height: 1 + Math.max(leftResult.height, rightResult.height),
      };
    };

    return checkBalance(this.root).balanced;
  }

  rebalance() {
    const sortedValues = [];

    this.inOrderForEach((value) => {
      sortedValues.push(value);
    });

    this.root = this.buildTree(sortedValues);
  }
}

function createRandomArray(length, maximumValue) {
  return Array.from({ length }, () => {
    return Math.floor(Math.random() * maximumValue);
  });
}

function printTraversals(tree) {
  const levelOrderValues = [];
  const preOrderValues = [];
  const postOrderValues = [];
  const inOrderValues = [];

  tree.levelOrderForEach((value) => {
    levelOrderValues.push(value);
  });

  tree.preOrderForEach((value) => {
    preOrderValues.push(value);
  });

  tree.postOrderForEach((value) => {
    postOrderValues.push(value);
  });

  tree.inOrderForEach((value) => {
    inOrderValues.push(value);
  });

  console.log("Level order:", levelOrderValues);
  console.log("Pre order:", preOrderValues);
  console.log("Post order:", postOrderValues);
  console.log("In order:", inOrderValues);
}

const randomNumbers = createRandomArray(15, 100);
const tree = new Tree(randomNumbers);

console.log("Starting array:", randomNumbers);
console.log("Starting tree:");
prettyPrint(tree.root);

console.log("Is the starting tree balanced?", tree.isBalanced());
printTraversals(tree);

tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);
tree.insert(105);
tree.insert(106);
tree.insert(107);
tree.insert(108);
tree.insert(109);
tree.insert(110);

console.log("Tree after inserting values greater than 100:");
prettyPrint(tree.root);
console.log("Is the tree now balanced?", tree.isBalanced());

tree.rebalance();

console.log("Tree after rebalancing:");
prettyPrint(tree.root);
console.log("Is the rebalanced tree balanced?", tree.isBalanced());
printTraversals(tree);
