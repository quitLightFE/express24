import { tableData, usersData } from "../data/TableData";
import {
  ADD_CATEGORY,
  APPLICATIONS_DELETE,
  CHANGE_ROLE,
  CHANGE_STATUS,
  DELETE_USER,
  LOGIN,
  LOGOUT,
  SIGN_ADMIN,
} from "./types";

//States:
//Categories
const categoriesInitialState = [
  "Asosiy taomlar",
  "Ichimliklar",
  "Shirinliklar",
];

//Login
const loginInitialState = {
  isLogin: false,
};

//AllUsers
const loggedUsersInitialState = [{ name: "Axror", password: "12345678" }];

//REDUCERS
export const categoriesReducer = (state = categoriesInitialState, action) => {
  switch (action.type) {
    case ADD_CATEGORY:
      return [...state, action.payload];
    default:
      return state;
  }
};

export const loginReducer = (state = loginInitialState, action) => {
  switch (action.type) {
    case LOGIN:
      return { ...state, isLogin: true };
    case LOGOUT:
      return { ...state, isLogin: false };
    default:
      return state;
  }
};

export const adminsReducer = (state = loggedUsersInitialState, action) => {
  switch (action.type) {
    case SIGN_ADMIN:
      return [
        ...state,
        { name: action.payload.name, password: action.payload.password },
      ];
    default:
      return state;
  }
};

export const applicationUsersReducer = (state = tableData, action) => {
  switch (action.type) {
    case APPLICATIONS_DELETE:
      return state.filter((user) => user.id !== action.payload);
       case CHANGE_STATUS:
      return state.map((user) =>
        user.id === action.payload.id
          ? { ...user, delivered: action.payload.status }
          : user
      );
    default:
      return state;
  }
};

export const usersReducer = (state = usersData, action) => {
  switch (action.type) {
    case DELETE_USER:
      return state.filter((user) => user.id !== action.payload);
    case CHANGE_ROLE:
      return state.map((user) =>
        user.id === action.payload.id
          ? { ...user, role: action.payload.role }
          : user
      );
    default:
      return state;
  }
};
