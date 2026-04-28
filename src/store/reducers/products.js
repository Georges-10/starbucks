import { ADD_PRODUCT } from "../actions/products";
const initailState = {
  products: [
    {
      name: "Iced Latte",
    },
    {
      name: "Doubleshot Iced Coffee",
    },
    {
      name: "Doubleshot Vanilla Iced Coffee",
    },
    {
      name: "Caramel Macchiato",
    },
    {
      name: "Iced Caramel Macchiato",
    },
    {
      name: "Iced Cappuccino",
    },
    {
      name: "Ristretto Bianco",
    },
    {
      name: "Cold Brew Latte",
    },
    {
      name: "Mocha",
    },
    {
      name: "Iced Mocha",
    },
    {
      name: "Americano",
    },
    {
      name: "Iced Americano",
    },
    {
      name: "Café Filtre",
    },
    {
      name: "Café Filtre Glacé",
    },
    {
      name: "Chocolat Viennois Signature",
    },
    {
      name: "Chocolat Viennois Signature Glacé",
    },
  ],
};

export default (state = initailState, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        ...state,
        products: [{ name: action.payload }, ...state.products],
      };
    default:
      return state;
  }
};
