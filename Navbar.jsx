import { Link } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";


const Navbar = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand">
      <div className="container">
        <Link className="navbar-brand" to="/">Recipe App</Link>
        <div>
          <Link className="btn btn-light me-2" to="/add">Add</Link>
          {isAuthenticated ? (
            <button
              className="btn btn-danger"
              onClick={() => dispatch({ type: "LOGOUT" })}
            >
              Logout
            </button>
          ) : (
            <Link className="btn btn-success" to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;