# 🛑 DoomStop

> A wrapper for high screen-time mobile applications that aims to reduce their doomscroll potential.

**DoomStop** is a cross-platform mobile application built to help users reclaim their time and attention. By acting as a minimal wrapper over popular social media platforms, it selectively strips away infinite feeds, algorithmic recommendations, and distraction traps while keeping only essential utility functions (like direct messages and following feeds).

---

## 🎯 Supported Platforms

| Platform | Status | Features / Blocks |
| :--- | :--- | :--- |
| **TikTok** | 🟢 In Progress | Blocks "For You" feed, locks interface to "Following" tab & DMs. |
| **Instagram** | 🟡 Planned | Hides Reels tab and Explore page, forces direct access to Inbox. |
| **YouTube** | 🟡 Planned | Hides Shorts tab and home recommendation matrix. |

---

## 🛠️ Tech Stack

* **Framework:** [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
* **Core Component:** `react-native-webview`
* **DOM Manipulation:** Injected JavaScript & `MutationObserver`
* **Target Platforms:** Android & iOS

---

## 🚀 How It Works

Instead of modifying closed-source native binaries, **DoomStop** embeds web views of social networks and injects custom scripts at runtime.

1. **DOM Surgery:** Uses JavaScript observers to identify and strip out addictive UI elements (e.g., `data-e2e` attributes on TikTok).
2. **Navigation Guard:** Intercepts route changes to automatically redirect from infinite recommendation feeds to utility pages (like DMs or Following tabs).
3. **Session Persistence:** Retains login cookies and local storage for a seamless experience.

---

## 💻 Local Setup & Development

### Prerequisites
* Node.js (v18+)
* Android Studio / ADB (for physical Android device debugging)
* Expo Go app on your phone (optional)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/TEU_USERNAME/doomstop.git](https://github.com/TEU_USERNAME/doomstop.git)
   cd doomstop