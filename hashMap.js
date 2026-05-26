class HashMap {
    constructor() {
      this.CAPACITY = 16;
      this.LOAD_FACTOR = 0.75;
      this.count = 0;
      this.buckets = new Array(this.CAPACITY).fill(null).map(() => []);
    }
  
    hash(key) {
      let hashCode = 0;
      const LARGE_PRIME = 1000000007;
  
      const primeNumber = 31;
      for (let i = 0; i < key.length; i++) {
        hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % LARGE_PRIME;
      }
  
      return hashCode % this.CAPACITY;
    }
  
    set(key, value) {
      // check for resize
      if (this.count > this.CAPACITY * this.LOAD_FACTOR) {
        const prevEntries = this.entries();
        this.CAPACITY *= 2;
        this.buckets = new Array(this.CAPACITY).fill(null).map(() => []);
        this.count = 0;
  
        //rehash everything
        for (let i = 0; i < prevEntries.length; i++) {
          this.set(prevEntries[i][0], prevEntries[i][1]);
        }
      }
  
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      // update
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
          bucket[i][1] = value;
          return;
        }
      }
  
      // add
      bucket.push([key, value]);
      this.count += 1;
    }
  
    get(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
          return bucket[i][1];
        }
      }
      return null;
    }
  
    has(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
          return true;
        }
      }
      return false;
    }
  
    remove(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
          bucket.splice(i, 1);
          this.count -= 1;
          return true;
        }
      }
      return false;
    }
  
    length() {
      let numOfKeys = 0;
      for (let i = 0; i < this.buckets.length; i++) {
        numOfKeys += this.buckets[i].length;
      }
      return numOfKeys;
    }
  
    clear() {
      this.buckets = new Array(this.CAPACITY).fill(null).map(() => []);
      return "Cleared All";
    }
  
    keys() {
      let allKeys = [];
      for (let i = 0; i < this.buckets.length; i++) {
        const bucket = this.buckets[i];
        for (let j = 0; j < bucket.length; j++) {
          allKeys.push(bucket[j][0]);
        }
      }
      return allKeys;
    }
  
    values() {
      let allValues = [];
      for (let i = 0; i < this.buckets.length; i++) {
        const bucket = this.buckets[i];
        for (let j = 0; j < bucket.length; j++) {
          allValues.push(bucket[j][1]);
        }
      }
      return allValues;
    }
  
    entries() {
      let allEntries = [];
      for (let i = 0; i < this.buckets.length; i++) {
        const bucket = this.buckets[i];
        for (let j = 0; j < bucket.length; j++) {
          allEntries.push(bucket[j]);
        }
      }
      return allEntries;
    }
  }
  