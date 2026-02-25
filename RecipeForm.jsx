import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRecipe, updateRecipe } from "../redux/recipeActions";
import { useNavigate, useParams } from "react-router-dom";

const RecipeForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const recipes = useSelector((state) => state.recipes);

  const existing = recipes.find((r) => r.id === Number(id));

  const [recipe, setRecipe] = useState(
    existing || { title: "", ingredients: "", category: "", date: "" }
  );

  useEffect(() => {
    if (existing) setRecipe(existing);
  }, [existing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      dispatch(updateRecipe(id, recipe));
    } else {
      dispatch(addRecipe(recipe));
    }
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4">
      <h3>{id ? "Edit" : "Add"} Recipe</h3>

      <input
        className="form-control mb-2"
        placeholder="Title"
        value={recipe.title}
        onChange={(e) =>
          setRecipe({ ...recipe, title: e.target.value })
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Ingredients"
        value={recipe.ingredients}
        onChange={(e) =>
          setRecipe({ ...recipe, ingredients: e.target.value })
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Category"
        value={recipe.category}
        onChange={(e) =>
          setRecipe({ ...recipe, category: e.target.value })
        }
      />

      <input
        type="date"
        className="form-control mb-2"
        value={recipe.date}
        onChange={(e) =>
          setRecipe({ ...recipe, date: e.target.value })
        }
      />

      <button className="btn btn-primary">Save</button>
    </form>
  );
};

export default RecipeForm;