import { Link } from "react-router-dom";
import { items } from "../data/items.js";
function Home() {
  return (
    <>
      <h1>Welcome to My Recipes</h1>
      <p>I have {items.length} recipes in my collection.</p>
      <Link to="/items" className="button">See all recipes</Link>
    </>
  );
}
export default Home;