import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStorageItems } from "../redux/actions/InventoryActions.js";

function Inventory() {
  const dispatch = useDispatch();
  const { storageItems, loading, error } = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(fetchStorageItems());
  }, [dispatch]);

  const totalItems = storageItems.reduce(
    (sum, item) => sum + (Number(item.itemQuantity) || 0),
    0
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Inventory</h2>

      {loading && <p>Loading...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {storageItems.length === 0 && !loading ? (
            <tr>
              <td colSpan="2" className="text-center">
                No items found.
              </td>
            </tr>
          ) : (
            storageItems.map((item, index) => (
              <tr key={item._id || index}>
                <td>{item.itemName}</td>
                <td>{item.itemQuantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h4>Total Items in Inventory: {totalItems}</h4>
    </div>
  );
}

export default Inventory;