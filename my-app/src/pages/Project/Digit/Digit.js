import React, { useState } from 'react';
import SignatureCanvas from 'react-signature-canvas'
import { Link } from 'react-router-dom';
import "../../../App.css";
import { dev } from '../../../network';

function Digit() {
  const [number, Setnumber] = useState("");
  const [prob, Setprob] = useState("");
  const [sigPad, SetsigPad] = useState(" ");

  const clear = () => {
    sigPad.clear();
  }

  const handleRecognise = async () => {
    const url = sigPad.getCanvas().toDataURL('image/png');
    await fetch(dev + "/Digit/", {
      method: "POST",
      body: JSON.stringify({ "imageUrl": { url } }),
      headers: { "Content-Type": "multipart/form-data", }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        Setnumber(data.prediction);
        Setprob(data.probability);
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Project" className="back-link">← All work</Link>
          <h1>Digit recognition</h1>
          <p className="desc">A trained neural network reads the digit you draw.</p>
        </div>

        <div className="demo center-col">
          <p className="label">Draw a digit (0–9) in the box, then recognise it.</p>
          <div className='sig-frame'>
            <SignatureCanvas penColor='red'
              canvasProps={{ className: "sigCanvas" }}
              minWidth={25}
              maxWidth={25}
              velocityFilterWeight={0.1}
              ref={(ref) => { SetsigPad(ref) }} />
          </div>
          <div className="form-row" style={{ marginTop: '1.2rem' }}>
            <button className="btn" onClick={clear}>Clear</button>
            <button className="btn btn-primary" onClick={handleRecognise}>Recognise</button>
          </div>

          {number !== "" && (
            <div className="readout">
              <div>
                <div className="big">{number}</div>
                <div className="cap">prediction</div>
              </div>
              <div>
                <div className="big">{prob.substring(2, 4)}.{prob.substring(4, 6)}%</div>
                <div className="cap">confidence</div>
              </div>
            </div>
          )}

          <p className="demo-note">
            Confidence depends on your mouse — strokes drawn with a trackpad
            are less like real handwriting than a pen would be.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Digit;
