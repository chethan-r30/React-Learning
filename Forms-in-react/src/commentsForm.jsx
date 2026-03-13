import  { useState } from "react";
import { useFormik } from 'formik';
export default function CommentsForm({ addnewComment }) {

    // let[formData, setFormData] = useState({
    //     username: "",
    //     remarks: "",
    //     rating: 5
    // });
const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Username cannot be empty';
   }
   return errors;
 };
    const formik = useFormik({
     initialValues: {
       username: '',
       remarks: '',
       rating: 5
     },
     validate,
     onSubmit: values => {
       addnewComment(values);
       formik.resetForm();
     },
   });

    // let handleinputchange = (e) => {
    //     setFormData({
    //         ...formData,
    //         [e.target.name]: e.target.value
    //     })
    // }
    // let handlesubmit = (e) => {
    //     e.preventDefault();
    //     addnewComment(formData);
    //     console.log(formData);
    //     setFormData({
    //         username: "",
    //         remarks: "",
    //         rating: 5
    //     });
    // }

  return (
    <div>
      <h2>Comments Form </h2>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input id="username" type="text" placeholder="username" name="username" value={formik.values.username} onChange={formik.handleChange} />
         {formik.errors.username ? <p style={{ color: 'red' }}>{formik.errors.username}</p> : null}
        <br /><br />
        <label htmlFor="remarks">Remarks: </label>
        <textarea id="remarks" placeholder="add few Remarks" name="remarks" value={formik.values.remarks} onChange={formik.handleChange} />
         {formik.errors.remarks ? <div>{formik.errors.remarks}</div> : null}
        <br /><br />
        <label htmlFor="rating">Rating: </label>
        <input id="rating" type="number" placeholder="rating" min={1} max={5} name="rating" value={formik.values.rating} onChange={formik.handleChange} />
            {formik.errors.rating ? <div>{formik.errors.rating}</div> : null}
        <br /><br />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}
