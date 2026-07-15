import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDispatchedItems } from "../redux/actions/InventoryActions.js";


function RemovedItems() {
  const dispatch = useDispatch();
  const { dispatchedItems, loading, error } = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(fetchDispatchedItems());
  }, [dispatch]);

  const totalRemoved = dispatchedItems.reduce(
    (sum, item) => sum + (Number(item.itemQuantity) || 0),
    0
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Removed Items</h2>

      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Quantity Removed</th>
          </tr>
        </thead>
        <tbody>
          {dispatchedItems.length === 0 && !loading ? (
            <tr>
              <td colSpan="2" className="text-center">
                No removed items found.
              </td>
            </tr>
          ) : (
            dispatchedItems.map((item, index) => (
              <tr key={item._id || index}>
                <td>{item.itemName}</td>
                <td>{item.itemQuantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h4>Total Items Removed: {totalRemoved}</h4>
    </div>
  );
}

export default RemovedItems;