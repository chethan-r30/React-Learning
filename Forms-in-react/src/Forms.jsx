import { useState } from "react";
export default function Forms() {
  let [formData, setFormData] = useState({
    name: "",
    username: "",
  });

  // let handlenamechange = (event) => {
  //     setName(event.target.value);
  // }
  // let handleusernamechange = (event) => {
  //     setUsername(event.target.value);
  // }

  let handleinputchange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  let handlesubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      name: "",
      username: "",
    });
  }

  return (
    <div>
      <h1>Forms in React</h1>
      <form onSubmit={handlesubmit}>
        <label htmlFor="name">Name:</label>
        <input
          placeholder="Enter your name"
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleinputchange}
        />
        <br></br>
        <label htmlFor="username">Username:</label>
        <input
          placeholder="Enter your username"
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleinputchange}
        />
        <button>Submit</button>
      </form>
      <br></br>
    </div>
  );
}
