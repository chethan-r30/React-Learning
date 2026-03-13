import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './Button';
import Form from './form';
import ProductTab from './productTab';



function App() {
  return (
    <>
    <h2>BLOCKBUSTER DEALS | SHOP NOW</h2>
      <ProductTab/>
      <Button text="Click Me" onClick={() => console.log("Button clicked!")} />
      <Form />
    </>
  );
}



export default App
