import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToStore, removeFromStore } from "../redux/actions/InventoryActions.js";

function Home() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.inventory);

  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [entryType, setEntryType] = useState("add");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!itemName || !itemQuantity) {
      setMessage("Please fill in all fields.");
      return;
    }

    const itemData = {
  itemName:itemName,
  itemQuantity: Number(itemQuantity),
  entryType: entryType === "add" ? "Add to storage" : "Remove from storage",
};
console.log("Sending payload:", itemData);
    let result;
    if (entryType === "add") {
      result = await dispatch(addToStore(itemData));
      if (result.success) {
      setMessage("Item saved successfully!");
      setItemName("");
      setItemQuantity("");
      setEntryType("add");
    } else {
      setMessage("Something went wrong: " + result.error);
    }
    } else {
      result = await dispatch(removeFromStore(itemData));
      if (result.success) {
      setMessage("Item Removed successfully!");
      setItemName("");
      setItemQuantity("");
      setEntryType("add");
    } else {
      setMessage("Something went wrong: " + result.error);
    }
    }

  
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4">Inventory Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Item Name</label>
          <input
            type="text"
            className="form-control"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Enter item name"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Item Quantity</label>
          <input
            type="number"
            className="form-control"
            value={itemQuantity}
            onChange={(e) => setItemQuantity(e.target.value)}
            placeholder="Enter quantity"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Entry Type</label>
          <select
            className="form-select"
            value={entryType}
            onChange={(e) => setEntryType(e.target.value)}
          >
            <option value="add">Add to storage</option>
            <option value="remove">Remove from storage</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {message && <div className="alert alert-info mt-3">{message}</div>}
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </div>
  );
}

export default Home;