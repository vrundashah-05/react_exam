import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../redux/recipeActions";
import { Link } from "react-router-dom";

const RecipeList = () => {
  const dispatch = useDispatch();
  const recipes = useSelector((state) => state.recipes);
  const [filter, setFilter] = useState("");
  const [sortType, setSortType] = useState("");

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  const filtered = recipes
    .filter((r) =>
      r.category.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) =>
      sortType === "name"
        ? a.title.localeCompare(b.title)
        : sortType === "date"
        ? new Date(a.date) - new Date(b.date)
        : 0
    );

  return (
    <>
      <h2>Recipe List</h2>

      <input
        className="form-control mb-2"
        placeholder="Filter by category"
        onChange={(e) => setFilter(e.target.value)}
      />

      <select
        className="form-control mb-3"
        onChange={(e) => setSortType(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="name">Name</option>
        <option value="date">Date</option>
      </select>

      {filtered.map((r) => (
        <div key={r.id} className="card p-3 mb-2">
          <h5>{r.title}</h5>
          <Link to={`/recipe/${r.id}`} className="btn btn-info">
            View
          </Link>
        </div>
      ))}
    </>
  );
};

export default RecipeList;