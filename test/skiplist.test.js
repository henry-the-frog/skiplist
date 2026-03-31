import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SkipList } from '../src/index.js';

describe('Insert/Search', () => {
  it('should insert and find', () => {
    const sl = new SkipList();
    sl.insert(5, 'five').insert(3, 'three').insert(7, 'seven');
    assert.equal(sl.search(5), 'five');
    assert.equal(sl.search(3), 'three');
    assert.equal(sl.search(7), 'seven');
  });
  it('should return undefined for missing', () => {
    assert.equal(new SkipList().search(42), undefined);
  });
  it('should update existing key', () => {
    const sl = new SkipList();
    sl.insert(1, 'old');
    sl.insert(1, 'new');
    assert.equal(sl.search(1), 'new');
    assert.equal(sl.size, 1);
  });
  it('should track size', () => {
    const sl = new SkipList();
    sl.insert(1, 'a').insert(2, 'b').insert(3, 'c');
    assert.equal(sl.size, 3);
  });
  it('should has()', () => {
    const sl = new SkipList();
    sl.insert(1, 'x');
    assert.equal(sl.has(1), true);
    assert.equal(sl.has(2), false);
  });
});

describe('Delete', () => {
  it('should delete existing', () => {
    const sl = new SkipList();
    sl.insert(1, 'a').insert(2, 'b').insert(3, 'c');
    assert.equal(sl.delete(2), true);
    assert.equal(sl.search(2), undefined);
    assert.equal(sl.size, 2);
  });
  it('should return false for missing', () => {
    assert.equal(new SkipList().delete(42), false);
  });
});

describe('Range', () => {
  it('should return range of keys', () => {
    const sl = new SkipList();
    for (let i = 0; i < 10; i++) sl.insert(i, `v${i}`);
    const range = sl.range(3, 6);
    assert.equal(range.length, 4);
    assert.equal(range[0].key, 3);
    assert.equal(range[3].key, 6);
  });
});

describe('Ordering', () => {
  it('should maintain sorted order', () => {
    const sl = new SkipList();
    [5, 3, 7, 1, 9, 2, 8, 4, 6, 0].forEach(n => sl.insert(n, n));
    assert.deepEqual(sl.toArray().map(e => e.key), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
});

describe('min', () => {
  it('should return minimum', () => {
    const sl = new SkipList();
    sl.insert(5, 'f').insert(3, 't').insert(7, 's');
    assert.equal(sl.min().key, 3);
  });
});

describe('Iterator', () => {
  it('should iterate in order', () => {
    const sl = new SkipList();
    sl.insert(2, 'b').insert(1, 'a').insert(3, 'c');
    assert.deepEqual([...sl], [[1, 'a'], [2, 'b'], [3, 'c']]);
  });
});

describe('Stress', () => {
  it('should handle 1000 items', () => {
    const sl = new SkipList();
    for (let i = 0; i < 1000; i++) sl.insert(i, i);
    assert.equal(sl.size, 1000);
    assert.equal(sl.search(500), 500);
    sl.delete(500);
    assert.equal(sl.search(500), undefined);
    assert.equal(sl.size, 999);
  });
});
