// skiplist.js — Probabilistic skip list

class Node {
  constructor(key, value, level) {
    this.key = key;
    this.value = value;
    this.forward = new Array(level + 1).fill(null);
  }
}

export class SkipList {
  constructor({ maxLevel = 16, p = 0.5, compare = (a, b) => a < b ? -1 : a > b ? 1 : 0 } = {}) {
    this._maxLevel = maxLevel;
    this._p = p;
    this._compare = compare;
    this._level = 0;
    this._head = new Node(null, null, maxLevel);
    this._size = 0;
  }

  get size() { return this._size; }

  _randomLevel() {
    let level = 0;
    while (Math.random() < this._p && level < this._maxLevel) level++;
    return level;
  }

  insert(key, value) {
    const update = new Array(this._maxLevel + 1).fill(null);
    let current = this._head;

    for (let i = this._level; i >= 0; i--) {
      while (current.forward[i] && this._compare(current.forward[i].key, key) < 0) {
        current = current.forward[i];
      }
      update[i] = current;
    }

    current = current.forward[0];

    // Update existing
    if (current && this._compare(current.key, key) === 0) {
      current.value = value;
      return this;
    }

    const newLevel = this._randomLevel();
    if (newLevel > this._level) {
      for (let i = this._level + 1; i <= newLevel; i++) update[i] = this._head;
      this._level = newLevel;
    }

    const newNode = new Node(key, value, newLevel);
    for (let i = 0; i <= newLevel; i++) {
      newNode.forward[i] = update[i].forward[i];
      update[i].forward[i] = newNode;
    }
    this._size++;
    return this;
  }

  search(key) {
    let current = this._head;
    for (let i = this._level; i >= 0; i--) {
      while (current.forward[i] && this._compare(current.forward[i].key, key) < 0) {
        current = current.forward[i];
      }
    }
    current = current.forward[0];
    if (current && this._compare(current.key, key) === 0) return current.value;
    return undefined;
  }

  has(key) { return this.search(key) !== undefined; }

  delete(key) {
    const update = new Array(this._maxLevel + 1).fill(null);
    let current = this._head;

    for (let i = this._level; i >= 0; i--) {
      while (current.forward[i] && this._compare(current.forward[i].key, key) < 0) {
        current = current.forward[i];
      }
      update[i] = current;
    }

    current = current.forward[0];
    if (!current || this._compare(current.key, key) !== 0) return false;

    for (let i = 0; i <= this._level; i++) {
      if (update[i].forward[i] !== current) break;
      update[i].forward[i] = current.forward[i];
    }

    while (this._level > 0 && !this._head.forward[this._level]) this._level--;
    this._size--;
    return true;
  }

  // Range query: all entries with key in [from, to]
  range(from, to) {
    const results = [];
    let current = this._head;
    for (let i = this._level; i >= 0; i--) {
      while (current.forward[i] && this._compare(current.forward[i].key, from) < 0) {
        current = current.forward[i];
      }
    }
    current = current.forward[0];
    while (current && this._compare(current.key, to) <= 0) {
      results.push({ key: current.key, value: current.value });
      current = current.forward[0];
    }
    return results;
  }

  min() { const n = this._head.forward[0]; return n ? { key: n.key, value: n.value } : null; }

  toArray() {
    const result = [];
    let node = this._head.forward[0];
    while (node) { result.push({ key: node.key, value: node.value }); node = node.forward[0]; }
    return result;
  }

  *[Symbol.iterator]() {
    let node = this._head.forward[0];
    while (node) { yield [node.key, node.value]; node = node.forward[0]; }
  }
}
