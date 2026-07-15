import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchStorageItems,
  fetchDispatchedItems,
} from "../redux/actions/InventoryActions.js";

function RemainingItems() {
  const dispatch = useDispatch();
  const { storageItems, dispatchedItems, loading, error } = useSelector(
    (state) => state.inventory
  );

  useEffect(() => {
    dispatch(fetchStorageItems());
    dispatch(fetchDispatchedItems());
  }, [dispatch]);

  const totalAdded = storageItems.reduce(
    (sum, item) => sum + (Number(item.itemQuantity) || 0),
    0
  );

  const totalRemoved = dispatchedItems.reduce(
    (sum, item) => sum + (Number(item.itemQuantity) || 0),
    0
  );

  const remaining = totalAdded - totalRemoved;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Remaining Items</h2>

      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card p-4" style={{ maxWidth: "400px" }}>
        <p>Total Items Added: {totalAdded}</p>
        <p>Total Items Removed: {totalRemoved}</p>
        <h4>Total Remaining Items: {remaining}</h4>
      </div>
    </div>
  );
}

export default RemainingItems;