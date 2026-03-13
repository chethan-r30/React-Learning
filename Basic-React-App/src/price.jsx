export default function Price({ oldprice, newprice }) {
    let oldstyles = {
        textDecoration: "line-through",
        color: "red"
    }
    let newstyles = {fontWeight: "bold", color: "green" }
    let styles = { display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#e0c367", padding: "5px", borderRadius: "5px" }
  return (
    <div className="price" style={styles}>
      <span style={oldstyles}>{oldprice}</span> &nbsp;&nbsp;&nbsp;
      <span style={newstyles}>{newprice}</span>
    </div>
  );
}