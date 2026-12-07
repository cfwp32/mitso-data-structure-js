import { NotImplementedError } from "../extensions/index.js";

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

    insert(item) {
        const str = String(item);
        this.storage[this.hash1(str)] = 1;
        this.storage[this.hash2(str)] = 1;
        this.storage[this.hash3(str)] = 1;
    }

    mayContain(item) {
        const str = String(item);
        const h1 = this.hash1(str);
        const h2 = this.hash2(str);
        const h3 = this.hash3(str);

        if (this.storage[h1] === 0 || this.storage[h2] === 0 || this.storage[h3] === 0) {
            return false;
        }
        return true;
    }
}