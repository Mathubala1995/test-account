import { combineReducers } from "redux";
import ExampleReducer from "./ExampleReducer";



const RootReducer = combineReducers({

    example:ExampleReducer

})
export default RootReducer;