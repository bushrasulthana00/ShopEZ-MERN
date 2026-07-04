import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";

function App() {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">🛒 ShopEZ</span>
        </div>
      </nav>

      <div className="container mt-4">
        <AddProduct />

        <hr />

        <ProductList />
      </div>
    </>
  );
}

export default App;