import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import "../../../../App.css";
import { get, patch, remove } from '../../../../store';

function User(props) {
  const commentID = useParams().commentID;
  const [comment, setcomment] = useState();
  const [loading, setloading] = useState(true);
  const [found, setfound] = useState(true);
  const [create, Setcreate] = useState();
  const [update, Setupdate] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const init = async () => {
    setloading(true);
    const data = await get(commentID);
    if (data) {
      setcomment(data);
      setfound(true);
      Setcreate(new Date(data.create).toString());
      if (data.update) Setupdate(new Date(data.update).toString());
    } else {
      setfound(false);
    }
    setloading(false);
  }

  async function handleDelete() {
    await remove(commentID);
    navigate("/Curd");
  }

  const onFormSubmit = (e) => {
    e.preventDefault();
    const text = document.getElementById("comment").value.trim();
    if (!text) return;
    patch(commentID, text).then(init);
  }

  if (loading) {
    return (
      <section className="page">
        <div className="shell spinner-wrap"><div className="spinner" role="status" aria-label="Loading comment" /></div>
      </section>
    );
  }

  if (!found) {
    return (
      <section className="page">
        <div className="shell">
          <div className="project-head">
            <Link to="/Curd" className="back-link">← All comments</Link>
            <h1>Comment #{commentID} is gone</h1>
            <p className="desc">It was deleted — from this browser at least. <Link to="/Curd">Back to the board.</Link></p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Curd" className="back-link">← All comments</Link>
          <h1>Comment #{commentID}</h1>
        </div>

        <div className="demo center-col">
          <div className="panel">
            <h2 style={{ marginTop: 0 }}>{comment.comment}</h2>
            <p className="demo-note">
              Created {create && create.substring(4, 25)}<br />
              {update ? <>Last updated {update.substring(4, 25)}</> : 'Never edited'}
            </p>
            <button className="btn btn-danger" onClick={handleDelete}>Delete comment</button>
          </div>

          <form onSubmit={onFormSubmit}>
            <label className="label" htmlFor="comment">Change comment</label>
            <div className="form-row">
              <input id="comment" className="field" type="text" defaultValue={comment.comment} maxLength="280" />
              <button className="btn btn-primary" type="submit">Save</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default User;
