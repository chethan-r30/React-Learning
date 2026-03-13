import "./product.css";
import Price from "./price";

function Product({ title, idx,}) {
   let oldprices =["12,495","9,999","5,999","2,499"];
   let newprices =["10,999","8,499","4,999","1,999"];
   let description = [["8000 DPI", "5 programmable buttons"],["intuitive surface","designed for ipad pro"],["designed for ipad Pro","intutive surface"],["wireless","optical orientation"]];
  return (
    <div className="product" >
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
     <Price oldprice={oldprices[idx]} newprice={newprices[idx]} />
    </div>
  );
}
export default Product;