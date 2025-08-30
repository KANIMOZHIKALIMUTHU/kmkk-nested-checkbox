import React, { useState } from "react";
import "./App.css";

function App() {
  const data = {
    label: "Select All",
    children: [
      {
        label: "Fruits",
        children: [
          { label: "Apple" },
          { label: "Banana" },
          { label: "Orange" },
        ],
      },
      {
        label: "Vegetables",
        children: [
          { label: "Carrot" },
          { label: "Broccoli" },
          { label: "Spinach" },
        ],
      },
    ],
  };

  const [checkedItems, setCheckedItems] = useState({});

  // ✅ toggle parent / child
  const handleToggle = (node, isChecked) => {
    const newChecked = { ...checkedItems };

    // propagate downward
    const toggleRecursive = (n, checked) => {
      newChecked[n.label] = checked;
      if (n.children) {
        n.children.forEach((child) => toggleRecursive(child, checked));
      }
    };

    toggleRecursive(node, isChecked);

    // propagate upward
    const updateParents = (parentNode) => {
      if (!parentNode) return;

      const allChildrenChecked = parentNode.children.every(
        (child) => newChecked[child.label]
      );
      const someChildrenChecked = parentNode.children.some(
        (child) => newChecked[child.label]
      );

      if (allChildrenChecked) {
        newChecked[parentNode.label] = true;
      } else if (someChildrenChecked) {
        newChecked[parentNode.label] = false; // UI shows indeterminate
      } else {
        newChecked[parentNode.label] = false;
      }
    };

    // find parent recursively
    const traverseForParent = (root, target, parent = null) => {
      if (root.label === target.label) {
        updateParents(parent);
        return;
      }
      if (root.children) {
        root.children.forEach((child) =>
          traverseForParent(child, target, root)
        );
      }
    };

    traverseForParent(data, node);

    setCheckedItems(newChecked);
  };

  // ✅ render tree
  const renderNode = (node) => {
    const children = node.children || [];
    const allChildrenChecked =
      children.length > 0 &&
      children.every((child) => checkedItems[child.label]);
    const someChildrenChecked =
      children.length > 0 &&
      children.some((child) => checkedItems[child.label]);

    const checked = checkedItems[node.label] || allChildrenChecked;
    const indeterminate = !allChildrenChecked && someChildrenChecked;

    return (
      <div key={node.label} className="checkbox-node">
        <input
          type="checkbox"
          checked={checked}
          ref={(el) => {
            if (el) el.indeterminate = indeterminate;
          }}
          onChange={(e) => handleToggle(node, e.target.checked)}
        />
        <label>{node.label}</label>
        {node.children && (
          <div className="children">
            {node.children.map((child) => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  // ✅ Get list of selected items (ignore parent categories)
  const getSelectedItems = () => {
    return Object.keys(checkedItems).filter(
      (key) => checkedItems[key] && key !== "Select All" && key !== "Fruits" && key !== "Vegetables"
    );
  };

  return (
    <div className="container">
      <h2>Nested Checkbox Component</h2>
      {renderNode(data)}

      {/* ✅ Show Selected Items Section */}
      <div className="selected-box">
        <h3>Selected Items:</h3>
        {getSelectedItems().length > 0 ? (
          <ul>
            {getSelectedItems().map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>No items selected</p>
        )}
      </div>
    </div>
  );
}

export default App;
