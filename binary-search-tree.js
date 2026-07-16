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

    console.log(sortedArray);
    return null;
  }
}

const testTree = new Tree([1, 7, 4, 7, 3, 1, 5]);
console.log(testTree);
