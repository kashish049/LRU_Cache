class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
        this.head = new Node(0, 0); // Dummy Head
        this.tail = new Node(0, 0); // Dummy Tail
        this.head.next = this.tail;
        this.tail.prev = this.head;
        this.hits = 0;
        this.misses = 0;
    }

    get(key) {
        if (this.cache.has(key)) {
            const node = this.cache.get(key);
            this._moveToHead(node);
            this.hits++;
            return { value: node.value, status: 'HIT' };
        }
        this.misses++;
        return { value: null, status: 'MISS' };
    }

    put(key, value) {
        let status = 'INSERT';
        if (this.cache.has(key)) {
            const node = this.cache.get(key);
            node.value = value;
            this._moveToHead(node);
            this.hits++;
            status = 'UPDATE';
        } else {
            const newNode = new Node(key, value);
            this.cache.set(key, newNode);
            this._addNode(newNode);
            this.misses++;
            if (this.cache.size > this.capacity) {
                const lru = this._popTail();
                this.cache.delete(lru.key);
                status = 'EVICT';
            }
        }
        return status;
    }

    _addNode(node) {
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next.prev = node;
        this.head.next = node;
    }

    _removeNode(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    _moveToHead(node) {
        this._removeNode(node);
        this._addNode(node);
    }

    _popTail() {
        const res = this.tail.prev;
        this._removeNode(res);
        return res;
    }
}