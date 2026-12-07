import { combineReducers } from "redux";
import { cakeReducer,iceCreamReducer } from "./cake/cakeReducer";

const rootReducer = combineReducers({
    cake: cakeReducer,
    iceCream: iceCreamReducer
})

export default rootReducer