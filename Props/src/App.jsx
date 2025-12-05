import "./App.css";
import Product from "./Product";

function App() {
  return (
    <div className="container">
      <Product
        productName="Nike"
        ProductPrice={4000}
        img="Resimler/çay.jpg"
      />
    </div>
  );
}

export default App;

