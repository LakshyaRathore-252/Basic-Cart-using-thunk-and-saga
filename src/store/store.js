import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";

import productReducer from "../features/productSlice";
import cartReducer from "../features/slice/cartSlice";
import { cartSaga } from "../features/cartSagas";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
    reducer: {
        products: productReducer,
        cart: cartReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ thunk: true }).concat(sagaMiddleware),
});

sagaMiddleware.run(cartSaga);

export default store;
