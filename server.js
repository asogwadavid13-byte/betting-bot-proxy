const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Health check
app.get('/', (req, res) => res.json({ status: 'Betting Bot Proxy running' }));

// Proxy: The Odds API
app.get('/odds', async (req, res) => {
  try {
    const { sport, apiKey } = req.query;
    const url = `https://api.the-odds-api.com/v4/sports/${sport}/odds/?apiKey=${apiKey}&regions=eu&markets=h2h&oddsFormat=decimal&dateFormat=iso`;
    const r = await fetch(url);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: API-Football fixtures
app.get('/fixtures', async (req, res) => {
  try {
    const { date, league, season, rapidKey } = req.query;
    const url = `https://api-football-v1.p.rapidapi.com/v3/fixtures?date=${date}&league=${league}&season=${season}`;
    const r = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': rapidKey,
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: Team statistics
app.get('/team-stats', async (req, res) => {
  try {
    const { team, league, season, rapidKey } = req.query;
    const url = `https://api-football-v1.p.rapidapi.com/v3/teams/statistics?team=${team}&league=${league}&season=${season}`;
    const r = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': rapidKey,
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: Head to head
app.get('/h2h', async (req, res) => {
  try {
    const { homeId, awayId, rapidKey } = req.query;
    const url = `https://api-football-v1.p.rapidapi.com/v3/fixtures/headtohead?h2h=${homeId}-${awayId}&last=5`;
    const r = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': rapidKey,
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: Injuries
app.get('/injuries', async (req, res) => {
  try {
    const { fixtureId, rapidKey } = req.query;
    const url = `https://api-football-v1.p.rapidapi.com/v3/injuries?fixture=${fixtureId}`;
    const r = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': rapidKey,
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: Claude AI
app.post('/claude', async (req, res) => {
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
