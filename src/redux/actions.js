import { dispatch } from "./store";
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

export const addCategory = (category) => {
  dispatch({ type: ADD_CATEGORY, payload: category });
};

export const setLogin = (login) => {
  (login && dispatch({ type: LOGIN, payload: login })) ||
    dispatch({ type: LOGOUT, payload: login });
};

export const setUsers = (user) => {
  dispatch({ type: SIGN_ADMIN, payload: user });
};

export const deleteApplications = (id) => {
  dispatch({ type: APPLICATIONS_DELETE, payload: id });
};

export const deleteUsers = (id) => {
  dispatch({ type: DELETE_USER, payload: id });
};

export const changeRole = (id, role) => {
  dispatch({ type: CHANGE_ROLE, payload: { id, role } });
};

export const changeStatus = (id, status) => {
    dispatch({type: CHANGE_STATUS, payload: {id, status}})
}