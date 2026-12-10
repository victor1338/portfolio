import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import "../../../../App.css";
import { dev } from '../../../../network';

function User(props) {
  const [commentID] = useState(useParams().commentID);
  const [comment, setcomment] = useState();
  const [loading, setloading] = useState(true);
  const [create, Setcreate] = useState();
  const [update, Setupdate] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const init = async () => {
    await fetch(dev + "/comment/" + commentID)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setcomment(data);
        var create = new Date(data.create);
        Setcreate(create.toString())
        var update = new Date(data.update);
        Setupdate(update.toString())
      })
      .catch(error => {
        console.error('Error:', error);
      });
    setloading(false);
  }

  async function handleDelete() {
    try {
      await fetch(dev + "/comment/" + commentID + "/", { method: "DELETE", headers: { "content-type": "application/json", } })
        .then((response) => {
          if (response.status === 404) {
            navigate(-1)
          }
        })
    } catch (error) {
      navigate(-1);
    };
    navigate(-1);
  }

  const put = (comment) => {
    var now = new Date();
    var isoString = now.toISOString();
    fetch(dev + "/comment/" + commentID + "/", {
      method: "PATCH",
      body: JSON.stringify({ comment: comment, update: isoString }),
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

  const onFormSubmit = (e) => {
    e.preventDefault();
    const comment = document.getElementById("comment").value;
    put(comment)
  }

  if (loading) {
    return (
      <section className="page">
        <div className="shell spinner-wrap"><div className="spinner" role="status" aria-label="Loading comment" /></div>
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
            <h2 style={{ marginTop: 0 }}>{comment.commentname}</h2>
            <p className="demo-note">
              Created {create && create.substring(4, 25)}<br />
              Last updated {update && update.substring(4, 25)}
            </p>
            <button className="btn btn-danger" onClick={handleDelete}>Delete comment</button>
          </div>

          <form onSubmit={onFormSubmit}>
            <label className="label" htmlFor="comment">Change comment</label>
            <div className="form-row">
              <input id="comment" className="field" type="text" placeholder="Change the comment" />
              <button className="btn btn-primary" type="submit">Save</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default User;
