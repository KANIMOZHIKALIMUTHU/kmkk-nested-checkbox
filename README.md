# 🟢 Nested Checkbox Component (React)

This project demonstrates a **nested checkbox tree** in React, with **Select All**, parent/child relationships, and **indeterminate states**.

---

## 🎯 Features
- ✅ **Select All** → checks/unchecks everything.
- ✅ **Parent Categories** (Fruits / Vegetables):
  - Checking → selects all children.
  - Unchecking → deselects all children.
  - Partially checked children → parent shows **indeterminate state**.
- ✅ **Child Items** (e.g., Apple, Banana, Carrot, etc.):
  - Automatically update parent category state.
- ✅ **Show Selected Items** section:
  - Displays all currently selected leaf items in real time.

---

## 🚀 Getting Started

1. **Clone this repo / create a React app:**

npx create-react-app nested-checkbox
cd nested-checkbox

2. Start the app:

npm start
Open http://localhost:3000/ in your browser.

3. 🖼️ UI Preview

* Main UI: Nested checkboxes with Select All, Fruits, Vegetables, and children.
* Selected Items Section: Displays currently selected items in a clean list.

4. 🧪 Example Usage

* Select "Select All" → All items checked.
* Uncheck "Select All" → All items unchecked.
* Check "Fruits" → Apple, Banana, Orange all checked.
* Select only Apple + Banana → "Fruits" shows indeterminate, list shows [Apple, Banana].

5. 🛠️ Tech Stack

* React (Hooks)
* Plain CSS (for styling)
* No external UI libraries required

