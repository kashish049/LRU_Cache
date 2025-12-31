// Global variable
let lru = null;

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
}

function init() {
    const cap = document.getElementById('capInput').value;
    if (!cap || cap <= 0) return alert("Enter valid capacity");
    
    // Assigning to global lru
    lru = new LRUCache(parseInt(cap));
    console.log("Cache Initialized with capacity:", cap);
    render();
}

function put() {
    if (!lru) {
        init(); // Auto-initialize if user forgot
    }
    const k = document.getElementById('keyInput').value;
    const v = document.getElementById('valInput').value;
    if (k && v) {
        lru.put(k, v);
        render();
    } else {
        alert("Please enter both Key and Value");
    }
}

function get() {
    if (!lru) {
        init();
    }
    const k = document.getElementById('keyInput').value;
    if (!k) return alert("Enter key to search");
    
    const result = lru.get(k);
    if (result.status === 'HIT') {
        alert(`HIT! Value is: ${result.value}`);
    } else {
        alert("MISS! Key not in cache");
    }
    render();
}

function render() {
    if (!lru) return;

    // Update Stats
    document.getElementById('hits').innerText = lru.hits;
    document.getElementById('misses').innerText = lru.misses;
    const total = lru.hits + lru.misses;
    document.getElementById('ratio').innerText = total === 0 ? "0%" : ((lru.hits / total) * 100).toFixed(1) + "%";

    // Update Visuals
    const display = document.getElementById('cache-display');
    display.innerHTML = '';

    let curr = lru.head.next;
    let i = 0;
    while (curr !== lru.tail) {
        const div = document.createElement('div');
        const isMRU = i === 0;
        const isLRU = i === lru.cache.size - 1;
        
        div.className = `node ${isMRU ? 'mru' : ''} ${isLRU ? 'lru' : ''}`;
        div.innerHTML = `
            <small style="opacity:0.5">${isMRU ? 'MRU' : isLRU ? 'LRU' : 'CACHED'}</small>
            <div style="font-weight:bold; font-size:1.4rem; margin:5px 0;">${curr.key}</div>
            <div style="color:var(--accent); font-weight:bold;">${curr.value}</div>
        `;
        display.appendChild(div);
        curr = curr.next;
        i++;
    }
}

// Ensure the page is ready with a default cache so interviewer sees something immediately
window.onload = init;