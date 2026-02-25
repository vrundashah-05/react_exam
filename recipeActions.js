// src/redux/recipeActions.js
import axios from "axios";

const API_URL = "http://localhost:3001/recipes";

// GET recipes
export const fetchRecipes = () => async (dispatch) => {
  const res = await axios.get(API_URL);
  dispatch({ type: "FETCH_RECIPES", payload: res.data });
};

// ADD recipe
export const addRecipe = (recipe) => async (dispatch) => {
  const res = await axios.post(API_URL, recipe);
  dispatch({ type: "ADD_RECIPE", payload: res.data });
};

// UPDATE recipe
export const updateRecipe = (id, recipe) => async (dispatch) => {
  const res = await axios.put(`${API_URL}/${id}`, recipe);
  dispatch({ type: "UPDATE_RECIPE", payload: res.data });
};

// DELETE recipe
export const deleteRecipe = (id) => async (dispatch) => {
  await axios.delete(`${API_URL}/${id}`);
  dispatch({ type: "DELETE_RECIPE", payload: id });
};