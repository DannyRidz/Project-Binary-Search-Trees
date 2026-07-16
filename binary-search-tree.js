class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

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
}

const testTree = new Tree([1, 7, 4, 7, 3, 1, 5]);

console.log("Root:", testTree.root.data);
console.log("Root's left child:", testTree.root.left.data);
console.log("Root's right child:", testTree.root.right.data);
