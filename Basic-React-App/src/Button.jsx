function handleMouseOver() {
  console.log("mouse hovered");

}
function handleClick(event) {
  console.log("Button clicked!");
  console.log("Event object:", event);
}

export default function Button({ text}) {
  return (
    <div>
      <button onClick={handleClick}>{text}</button>
      <p onMouseOver={handleMouseOver}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ipsam
        laudantium magni illum labore aperiam ducimus sit ad porro ex illo,
        ullam, nemo excepturi sapiente laboriosam obcaecati, nulla nisi
        corporis.
      </p>
    </div>
  );
}
