import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from "react-router-dom";
import "../../../App.css";
import { list, add } from '../../../store';

function Curd() {
  const [commentList, SetcommentList] = useState([]);
  const [load, setloading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    init();
  }, [])

  const init = async () => {
    setloading(true);
    const data = await list();
    SetcommentList(data);
    setloading(false);
  }

  const onFormSubmit = (e) => {
    e.preventDefault();
    const comment = document.getElementById("Comment").value.trim();
    if (!comment) return;
    setloading(true)
    add(comment).then(init);
  }

  const handleOnClick = (id) => {
    navigate("/comment/" + id)
  }

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Project" className="back-link">← All work</Link>
          <h1>CRUD comment board</h1>
          <p className="desc">Create, read, update and delete — the full cycle, honestly labelled: the store lives in your browser.</p>
        </div>

        {load ? (
          <div className="spinner-wrap"><div className="spinner" role="status" aria-label="Loading comments" /></div>
        ) : (
          <div className="demo">
            <p className="demo-note">Comments are saved in this browser only (localStorage), so the demo works for every visitor without a shared backend. Click a row to update or delete it.</p>
            <form onSubmit={onFormSubmit}>
              <label className="label" htmlFor="Comment">Leave your comment here</label>
              <div className="form-row">
                <input id="Comment" className="field" type="text" placeholder="Say something" maxLength="280" />
                <button className="btn btn-primary" type="submit">Add comment</button>
              </div>
            </form>

            {commentList.length === 0 ? (
              <div className="panel"><p className="demo-note" style={{margin:0}}>No comments yet — the first one is yours to write.</p></div>
            ) : (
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
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Curd;
