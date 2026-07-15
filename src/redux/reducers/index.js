import { combineReducers } from "redux";
import inventoryReducer from "./inventoryReducer.js";

const rootReducer = combineReducers({
  inventory: inventoryReducer,
});

export default rootReducer;