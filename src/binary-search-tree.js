import { NotImplementedError } from "../extensions/index.js";

// import { Node } from '../extensions/list-tree.js';

/**
 * Implement simple binary search tree according to task description
 * using Node from extensions
 */
export default class BloomFilter {
    constructor(size = 100) {
        this.size = size;
        this.storage = new Array(size).fill(0);
    }
    hash1(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = (hash + str.charCodeAt(i)) % this.size;
        }
        return hash;
    }
    hash2(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = (hash + str.charCodeAt(i) * 31) % this.size;
        }
        return hash;
    }
    hash3(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = (hash + str.charCodeAt(i) * 17) % this.size;
        }
        return hash;
    }
    add(element) {
        const str = String(element);
        this.storage[this.hash1(str)] = 1;
        this.storage[this.hash2(str)] = 1;
        this.storage[this.hash3(str)] = 1;
    }
    test(element) {
        const str = String(element);
        const h1 = this.hash1(str);
        const h2 = this.hash2(str);
        const h3 = this.hash3(str);
        if (this.storage[h1] === 0 || this.storage[h2] === 0 || this.storage[h3] === 0) {
            return false;
        }
        return true;
    }
}