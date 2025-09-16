
import product from "./product";

function Image() {
  return <img className="card-image-top" src={product.image} alt={product.name} style={{ maxWidth: "100%",borderRadius:'20px' }} />;
}

export default Image;