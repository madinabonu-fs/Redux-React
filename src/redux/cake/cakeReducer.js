const initialState = {
    numOfCakes: 10
}

const initialStateOfIceCream = {
    numOfIcecreams: 20
}

export const cakeReducer = (state = initialState, action) => {
    switch(action.type) {
        case "BUY_CAKE": return { 
            ...state,
            numOfCakes: state.numOfCakes - 1
        } 
        case "ADD_CAKE": return {
            ...state, numOfCakes: state.numOfCakes + 1
        }
        default: return state
    }
}

export const iceCreamReducer = (state = initialStateOfIceCream, action) => {
    switch(action.type) {
        case "BUY_ICE_CREAM": return { 
            ...state,
            numOfIcecreams: state.numOfIcecreams - 1
        }
        case "ADD_ICE_CREAM": return {
            ...state, 
            numOfIcecreams: state.numOfIcecreams + 1}
        default: return state
    }
}
