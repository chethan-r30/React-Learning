import Product from './Product.jsx';

function ProductTab( ) {
  let styles ={
    display:"flex",
    flexWrap:"wrap",
    gap:"20px",
    justifyContent:"center",
    marginTop:"20px"
  }
  return (
    <div style={styles}>
     <Product title="Logitech MX Master"idx={0}/>
     <Product title="Apple pencil (2nd gen)" idx={1}/>
     <Product title="Zebronics Zeb-transformer" idx={2}/>
     <Product title="Petronics toad 23" idx={3}/>
    </div>
  );
}
export default ProductTab;