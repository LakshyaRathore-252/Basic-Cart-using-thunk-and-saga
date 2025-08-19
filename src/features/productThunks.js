import {
    fetchProductsRequest,
    fetchProductsSuccess,
    fetchProductsFailure,
} from "./productSlice";

// Fetch all products (Thunk)
export const fetchProducts = () => async (dispatch) => {
    dispatch(fetchProductsRequest());
    try {
        const res = await fetch("https://dummyjson.com/products?limit=20");
        const data = await res.json();
        dispatch(fetchProductsSuccess(data.products));
    } catch (err) {
        dispatch(fetchProductsFailure(err.message));
    }
};
