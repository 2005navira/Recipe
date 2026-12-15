import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";
function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));
  if (!item) {
    return (
      <>
        <h1>Recipe not found</h1>
        <p>There is no recipe with id {id}.</p>
        <Link to="/items" className="button">Back to list</Link>
      </>
    );
  }
  return (
    <>
      <h1>{item.name}</h1>
      <p>ID: {item.id}</p>
      <p>Category: {item.category}</p>
      <p>Cooking time: {item.time}</p>
      <p>Difficulty: {item.difficulty}</p>
      <Link to="/items" className="button">Back to list</Link>
    </>
  );
}
export default ItemDetail;