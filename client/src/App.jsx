import { useState } from 'react'; 
import SumaController from './modules/suma.controller';
function App() {
  const [nums,setNums]=useState(
    {
    num1:0,
    num2:0
  });

  const [suma, setSuma]= useState(0);

  const handleChange= ({ target})=>{
    const {name, value}= target;
    console.log(nums);
    setNums(previous=>{
      return {
        ...previous,
        [name]: value
      }
    })
  }

  const doSuma= async()=>{
    setSuma(await SumaController.doSuma(nums));
  }
  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <span className="navbar-text">
            Christopher Eduardo Castellanos Martinez
          </span>
        </div>
      </nav>
      <div className="container mt-4">
        <h2>Suma de dos numeros</h2>
        <hr />
        <div className="row">
          <div className="col-md-4">
            <input type="test" onChange={(e)=> handleChange(e)} name ="num1" className="form-control" placeholder="numero1" />
          </div>
          <div className="col-md-4">
            <input type="test" onChange={(e)=> handleChange(e)} name ="num2" className="form-control"placeholder="numero2"/>
          </div>
          <div className="col-md-4">
            <button onClick={() =>doSuma()} className="btn btn-primary">sumar</button>
          </div>
        </div>
      <br />
      <h3>Resultado: {suma}</h3>

      </div>
    </>
  )
}

export default App
