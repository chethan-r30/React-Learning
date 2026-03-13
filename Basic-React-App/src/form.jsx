function handleSubmit() {
  console.log("Form submitted!");
}

export default function Form() {
  return (
    <form>
      <label>
        Name:
        <input type="text" name="name" />
      </label>
     <button type="submit" onClick={handleSubmit}>Submit</button>
    </form>
  );
}