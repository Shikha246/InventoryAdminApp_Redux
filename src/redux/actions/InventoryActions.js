import axios from "axios";

export const ADD_ITEM_REQUEST = "ADD_ITEM_REQUEST";
export const ADD_ITEM_SUCCESS = "ADD_ITEM_SUCCESS";
export const ADD_ITEM_FAIL = "ADD_ITEM_FAIL";

export const REMOVE_ITEM_REQUEST = "REMOVE_ITEM_REQUEST";
export const REMOVE_ITEM_SUCCESS = "REMOVE_ITEM_SUCCESS";
export const REMOVE_ITEM_FAIL = "REMOVE_ITEM_FAIL";

export const FETCH_STORAGE_REQUEST = "FETCH_STORAGE_REQUEST";
export const FETCH_STORAGE_SUCCESS = "FETCH_STORAGE_SUCCESS";
export const FETCH_STORAGE_FAIL = "FETCH_STORAGE_FAIL";

export const FETCH_DISPATCHED_REQUEST = "FETCH_DISPATCHED_REQUEST";
export const FETCH_DISPATCHED_SUCCESS = "FETCH_DISPATCHED_SUCCESS";
export const FETCH_DISPATCHED_FAIL = "FETCH_DISPATCHED_FAIL";

export const FETCH_SUMMARY_REQUEST = "FETCH_SUMMARY_REQUEST";
export const FETCH_SUMMARY_SUCCESS = "FETCH_SUMMARY_SUCCESS";
export const FETCH_SUMMARY_FAIL = "FETCH_SUMMARY_FAIL";
const BASE_URL = "https://inventory-storage-app-backend-student-neog.replit.app";

// Add item to storage
export const addToStore = (itemData) => async (dispatch) => {
  dispatch({ type: ADD_ITEM_REQUEST });
  try {
    const { data } = await axios.post(`${BASE_URL}/add-to-store`, itemData);
    dispatch({ type: ADD_ITEM_SUCCESS, payload: data });
    dispatch(fetchStorageItems());
    return { success: true, data };
  } catch (error) {
    console.log("FULL ERROR RESPONSE:", error.response?.data);
    dispatch({
      type: ADD_ITEM_FAIL,
      payload: error.response?.data?.message || error.message,
    });
    return { success: false, error: error.message };
  }
};

// Remove item from storage
export const removeFromStore = (itemData) => async (dispatch) => {
  dispatch({ type: REMOVE_ITEM_REQUEST });
  try {
    const { data } = await axios.post(`${BASE_URL}/remove-from-store`, itemData);
    dispatch({ type: REMOVE_ITEM_SUCCESS, payload: data });
    // Refresh dispatched items after removing
    dispatch(fetchDispatchedItems());
    return { success: true, data };
  } catch (error) {
    console.log("FULL ERROR RESPONSE FOR REMOVE STORE:", error.response?.data);
    dispatch({
      type: REMOVE_ITEM_FAIL,
      payload: error.response?.data?.message || error.message,
    });
    return { success: false, error: error.message };
  }
};

// Fetch storage items (Inventory page)
export const fetchStorageItems = () => async (dispatch) => {
  dispatch({ type: FETCH_STORAGE_REQUEST });
  try {
    const { data } = await axios.get(`${BASE_URL}/storage-items`);
    dispatch({ type: FETCH_STORAGE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_STORAGE_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Fetch dispatched/removed items (Removed Items page)
export const fetchDispatchedItems = () => async (dispatch) => {
  dispatch({ type: FETCH_DISPATCHED_REQUEST });
  try {
    const { data } = await axios.get(`${BASE_URL}/dispatched-from-store`);
    dispatch({ type: FETCH_DISPATCHED_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_DISPATCHED_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};
export const fetchInventorySummary = () => async (dispatch) => {
  dispatch({ type: FETCH_SUMMARY_REQUEST });
  try {
    const { data } = await axios.get(`${BASE_URL}`); 
    
    dispatch({ type: FETCH_SUMMARY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_SUMMARY_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};