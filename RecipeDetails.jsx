import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteRecipe } from "../redux/recipeActions";

const RecipeDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const recipe = useSelector((state) =>
    state.recipes.find((r) => r.id === Number(id))
  );

  if (!recipe) return <h4>Recipe Not Found</h4>;

  return (
    <div className="card p-4">
      <h3>{recipe.title}</h3>
      <p><b>Ingredients:</b> {recipe.ingredients}</p>
      <p><b>Category:</b> {recipe.category}</p>
      <p><b>Date:</b> {recipe.date}</p>

      <Link to={`/edit/${id}`} className="btn btn-warning me-2">
        Edit
      </Link>

      <button
        className="btn btn-danger"
        onClick={() => {
          dispatch(deleteRecipe(id));
          navigate("/");
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default RecipeDetails;