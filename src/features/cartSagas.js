import { call, put, takeLatest } from "redux-saga/effects";
import {
  addCartRequest,
  addCartSuccess,
  addCartFailure,
  removeCartRequest,
  removeCartSuccess,
  removeCartFailure,
} from "./slice/cartSlice";

// Fake API
const fakeApi = (data, shouldFail = false) =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      shouldFail ? reject("Error in API") : resolve(data);
    }, 1000)
  );

// Worker sagas
function* addToCartSaga(action) {
  try {
    const response = yield call(fakeApi, action.payload);
    yield put(addCartSuccess(response));
  } catch (error) {
    yield put(addCartFailure(error));
  }
}

function* removeFromCartSaga(action) {
  try {
    yield call(fakeApi, action.payload);
    yield put(removeCartSuccess(action.payload));
  } catch (error) {
    yield put(removeCartFailure(error));
  }
}

// Watcher
export function* cartSaga() {
  yield takeLatest(addCartRequest.type, addToCartSaga);
  yield takeLatest(removeCartRequest.type, removeFromCartSaga);
}
