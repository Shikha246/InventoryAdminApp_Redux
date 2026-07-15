import {
  ADD_ITEM_REQUEST,
  ADD_ITEM_SUCCESS,
  ADD_ITEM_FAIL,
  REMOVE_ITEM_REQUEST,
  REMOVE_ITEM_SUCCESS,
  REMOVE_ITEM_FAIL,
  FETCH_STORAGE_REQUEST,
  FETCH_STORAGE_SUCCESS,
  FETCH_STORAGE_FAIL,
  FETCH_DISPATCHED_REQUEST,
  FETCH_DISPATCHED_SUCCESS,
  FETCH_DISPATCHED_FAIL,
} from "../actions/InventoryActions.js";

const initialState = {
  storageItems: [],
  dispatchedItems: [],
  loading: false,
  error: null,
};

const inventoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_ITEM_REQUEST:
    case REMOVE_ITEM_REQUEST:
    case FETCH_STORAGE_REQUEST:
    case FETCH_DISPATCHED_REQUEST:
      return { ...state, loading: true, error: null };

    case ADD_ITEM_SUCCESS:
    case REMOVE_ITEM_SUCCESS:
      return { ...state, loading: false };

    case FETCH_STORAGE_SUCCESS:
      return { ...state, loading: false, storageItems: action.payload };

    case FETCH_DISPATCHED_SUCCESS:
      return { ...state, loading: false, dispatchedItems: action.payload };

    case ADD_ITEM_FAIL:
    case REMOVE_ITEM_FAIL:
    case FETCH_STORAGE_FAIL:
    case FETCH_DISPATCHED_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default inventoryReducer;