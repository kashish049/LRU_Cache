# 🚀 Elite LRU Cache Visualizer

A high-performance, interactive web application designed to visualize the **Least Recently Used (LRU)** caching algorithm. This project demonstrates the synergy between **Doubly Linked Lists** and **Hash Maps** to achieve $O(1)$ time complexity for cache operations.



## 🧠 The Problem & Solution

In modern computing, memory is a finite resource. When a cache reaches its limit, it must decide which item to discard to make room for new data. The **LRU Strategy** prioritizes keeping data that was accessed most recently, assuming it is the most likely to be needed again soon.

### Technical Implementation:
* **Hash Map (Object):** Provides constant time $O(1)$ lookup for any cached key.
* **Doubly Linked List:** Maintains the order of access. 
    * **Head (MRU):** The Most Recently Used items reside here.
    * **Tail (LRU):** The Least Recently Used items reside here and are the first candidates for eviction.

---

## ✨ Key Features

* **Real-time Visualization:** Watch nodes physically shift positions from Tail to Head upon a `GET` or `PUT` operation.
* **Performance Metrics:** Live tracking of **Cache Hits**, **Misses**, and the calculated **Hit Ratio**.
* **Adaptive UI:** Features a **Glassmorphism** design with a specialized Light/Dark mode toggle.
* **Educational Context:** Includes built-in documentation and external resources for deep learning.

---

## 🛠️ Tech Stack

* **Logic:** Vanilla JavaScript (ES6+ Classes)
* **UI/UX:** HTML5, CSS3 (Custom Variables & Keyframe Animations)
* **Architecture:** Modular file structure (Separating Data Structures from UI Logic).

---

## 📂 Project Structure

```bash
├── core/
│   ├── Node.js        # Doubly Linked List Node definition
│   └── LRUCache.js    # Main Algorithm Logic (Put/Get/Evict)
├── app.js             # DOM Manipulation & UI Event Handling
├── index.html         # Application Structure & Educational Content
├── style.css          # Professional Theming & Smooth Transitions
└── README.md          # Project Documentation

🚀 Getting Started
Clone the repository:

git clone [https://github.com/yourusername/lru-cache-visualizer.git](https://github.com/yourusername/lru-cache-visualizer.git)

Open the project: Simply open index.html in any modern web browser. No dependencies or build steps required!

##   📺 References
Deep Dive into LRU Cache Algorithm