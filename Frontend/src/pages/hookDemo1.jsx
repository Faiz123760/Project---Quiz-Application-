import React, { useState } from "react";

function HookDemo1() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">
        <h1 className="text-center my-4">Hook Demo 1</h1>
        <div className="card shadow-sm">
          <div className="card-body text-center">
            <h5 className="card-title">Current Count</h5>
            <p className="card-text display-4">{count}</p>
            <button 
              className="btn btn-primary" 
              onClick={() => setCount(count + 1)}
            >
              Increment Count
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default HookDemo1;
