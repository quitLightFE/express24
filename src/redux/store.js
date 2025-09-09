import { createStore, combineReducers, compose, applyMiddleware } from "redux";
import {
  loginReducer,
  categoriesReducer,
  applicationUsersReducer,
  adminsReducer,
  usersReducer,
} from "./reducers";
import { thunk } from "redux-thunk";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const allReducers = combineReducers({
  login: loginReducer,
  allUsers: adminsReducer,
  categories: categoriesReducer,
  applicationsData: applicationUsersReducer,
  usersData: usersReducer
});

const store = createStore(
  allReducers,
  composeEnhancers(applyMiddleware(thunk))
);
const dispatch = store.dispatch;

export { dispatch };
export default store;
