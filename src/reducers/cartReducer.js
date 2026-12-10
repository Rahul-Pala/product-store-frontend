function cartReducer(state, action) {
  if (action.type === "ADD_TO_CART") {
    const existingProduct = state.find((item) => item.id === action.payload.id);

    if (existingProduct) {
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    }

    return [...state, { ...action.payload, quantity: 1 }];
  }

  if (action.type === "REMOVE_FROM_CART") {
    return state.filter((item) => item.id !== action.payload);
  }

  if (action.type === "CLEAR_CART") {
    return [];
  }

  if (action.type === "INCREASE_QUANTITY") {
    return state.map((item) =>
      item.id === action.payload
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }

  if (action.type === "DECREASE_QUANTITY") {
    return state
      .map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0);
  }

  return state;
}

export default cartReducer;
