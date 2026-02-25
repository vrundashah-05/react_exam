const initialState = [];

const recipeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_RECIPES":
      return action.payload;
    case "ADD_RECIPE":
      return [...state, action.payload];
    case "UPDATE_RECIPE":
      return state.map((r) =>
        r.id === action.payload.id ? action.payload : r
      );
    case "DELETE_RECIPE":
      return state.filter((r) => r.id !== action.payload);
    default:
      return state;
  }
};

export default recipeReducer;