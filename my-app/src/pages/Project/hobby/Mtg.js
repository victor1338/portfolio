import React, { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import "../../../App.css";

function Mtg() {
  const [Cardmtg, setCard] = useState(" ");
  const [Cardimg, setCardimg] = useState(" ");
  const [CardName, setCardName] = useState(" ");
  const [CardList, setCardList] = useState([" "]);
  const [Result, setResult] = useState({ "image_uris": { "normal": "" }, "oracle_text": "Search for a card to see it here." });
  const [Loading, setLoading] = useState(false);
  const [init, Setinit] = useState(true);

  useEffect(() => {
    Setinit(true);
    const initialize = async () => {
      await fetch("https://api.scryfall.com/cards/random")
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
          setCard(data.name);
          setCardimg(data.image_uris.normal);
          if (data.image_uris.normal === null) {
            alert("Your network cannot load image from Scryfall");
          }
        })
        .catch(error => {
          console.error('Error:', error);
        });
      Setinit(false);
    };
    initialize();
  }, []);

  const handleInput = (e, Newvalue) => {
    setCardName(Newvalue);
    fetch_mtg_datalist(Newvalue);
  }

  const handleChange = (e, value) => {
    fetch_mtg_data(value);
  }

  async function fetch_mtg_data(value) {
    if (value !== null) {
      if (value.includes(" ")) {
        value = value.replaceAll(" ", "+");
      }
    }
    await fetch("https://api.scryfall.com/cards/named?exact=" + value)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setResult(data);
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }

  async function fetch_mtg_datalist(value) {
    setLoading(true);
    if (value !== null) {
      if (value.includes(" ")) {
        value = value.replaceAll(" ", "+");
      }
    }
    await fetch("https://api.scryfall.com/cards/autocomplete?q=" + value)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setCardList(data.data);
      })
      .catch(error => {
        console.error('Error:', error);
      });
    setLoading(false);
  }

  if (init) {
    return (
      <section className="page">
        <div className="shell spinner-wrap">
          <CircularProgress sx={{ color: '#4b2e5e' }} />
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Project" className="back-link">← All work</Link>
          <h1>Search for a MTG card</h1>
          <p className="desc">Live data from the Scryfall API — autocomplete while you type.</p>
        </div>

        <div className="demo">
          <h2>Search for a card</h2>
          <Autocomplete
            value={CardName}
            options={CardList}
            sx={{ width: 340, '& .MuiOutlinedInput-root': { backgroundColor: '#fcfcfa' } }}
            onInputChange={handleInput}
            onChange={handleChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Card name"
                slotProps={{
                  input: {
                    ...params.InputProps,
                    endAdornment: (
                      <React.Fragment>
                        {Loading ? <CircularProgress color="inherit" size={20} /> : null}
                        {params.InputProps.endAdornment}
                      </React.Fragment>
                    ),
                  },
                }}
              />
            )}
          />

          <div className="panel" style={{ maxWidth: 420 }}>
            <h2 style={{ marginTop: 0 }}>{Result.name}</h2>
            {Result.image_uris && Result.image_uris.normal ? (
              <img src={Result.image_uris.normal} alt={Result.name || "selected card"} style={{ width: '100%', borderRadius: 6 }} />
            ) : null}
            <p style={{ marginTop: '1rem' }}>{Result.oracle_text}</p>
          </div>

          <h2>Feeling lucky</h2>
          <p className="demo-note">A random card loads every time you open this page — this one is yours:</p>
          <div className="panel" style={{ maxWidth: 360 }}>
            {Cardimg ? (
              <img src={Cardimg} alt={Cardmtg || "random card"} style={{ width: '100%', borderRadius: 6 }} />
            ) : null}
            <p className="demo-note">{Cardmtg}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Mtg;
