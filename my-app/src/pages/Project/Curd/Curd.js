import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from "react-router-dom";
import "../../../App.css";
import { dev } from '../../../network';

function Curd() {
  const [commentList, SetcommentList] = useState([]);
  const [load, setloading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    init();
  }, [])

  const init = async () => {
    await fetch(dev + "/comment/")
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        SetcommentList(data);
      })
      .catch(error => {
        console.error('Error:', error);
      });
    setloading(false);
  }

  const post = (Commentname) => {
    var now = new Date();
    var isoString = now.toISOString();
    setloading(true)
    fetch(dev + "/comment/", {
      method: "POST",
      body: JSON.stringify({ comment: Commentname, update: isoString }),
      headers: { "Content-Type": "application/json", }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        init()
        return response.json();
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }

  const handleOnClick = (id) => {
    navigate("/comment/" + id)
  }

  const onFormSubmit = (e) => {
    e.preventDefault();
    const comment = document.getElementById("Comment").value;
    post(comment)
  }

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Project" className="back-link">← All work</Link>
          <h1>CRUD comment board</h1>
          <p className="desc">A guestbook wired straight to the backend — proof that create, read, update and delete all work.</p>
        </div>

        {load ? (
          <div className="spinner-wrap"><div className="spinner" role="status" aria-label="Loading comments" /></div>
        ) : (
          <div className="demo">
            <p className="demo-note">Click any comment to open, edit or delete it.</p>
            <form onSubmit={onFormSubmit}>
              <label className="label" htmlFor="Comment">Leave your comment here</label>
              <div className="form-row">
                <input id="Comment" className="field" type="text" placeholder="Say something" />
                <button className="btn btn-primary" type="submit">Submit</button>
              </div>
            </form>

            <table className="table">
              <thead>
                <tr>
                  <th>Comment id</th>
                  <th>Comment</th>
                  <th>Date of creation</th>
                </tr>
              </thead>
              <tbody>
                {commentList.map((comment) => (
                  <tr key={comment.id} className="clickable" onClick={() => handleOnClick(comment.id)}>
                    <td className="mono">{comment.id}</td>
                    <td>{comment.comment}</td>
                    <td className="mono">{comment.create.substring(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Curd;
