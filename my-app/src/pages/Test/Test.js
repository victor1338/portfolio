import React, { useEffect } from 'react';
import "../../App.css";

function Test() {
  useEffect(() => {
    fetch("http://127.0.0.1:8000/test_app/")
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }
  )
  return (
    <section className="page">
      <div className="shell">
        <h1 className="page-title">Test page</h1>
      </div>
    </section>)
};

export default Test;
