// Ensure Bootstrap CSS is imported
import axios from 'axios'
import { useState } from "react";

function HookDemo2() {



    const [formData,setFormData] = useState({})
    const [msg, setMsg] = useState(null)

    function inputData(e){
            //  console.log(e);
            //  console.log(e.target);
            //  console.log(e.target.value);
            //  console.log(e.target.name);

             setFormData({...formData, [e.target.name]:  e.target.value})
             
    }

    async function formHandler(event){
        event.preventDefault()

         const res = await axios.post("http://localhost:8000/admin/addUser", formData)      
         
         setMsg(res.data.msg)
    }

  return (
    <>
      <div className="container">
        <h1 className="text-center my-4">Hook Demo 2</h1>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-center mb-4">Login Form</h5>
                <form action="" method="post" onSubmit={formHandler}>
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label">User Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="unm"
                      placeholder="Enter your username"
                      onInput={inputData}

                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email ID:</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      onInput={inputData}

                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="pwd"
                      placeholder="Enter your password"
                      onInput={inputData}

                    />
                  </div>
                  
                  <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary" name="subBtn">Submit</button>
                  </div>
                </form>
            


              </div>
            </div>


          </div>
        </div>
               {   msg  && ( <p className='alert alert-success w-50 mx-auto' >{msg}</p> ) }

      </div>
    </>
  );
}

export default HookDemo2;
