const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

const careerPaths = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'careerPaths.json'), 'utf8'));

function scoreCandidate(profile) {
  const { interests = [], skills = [], values = [] } = profile;
  return careerPaths.map((pathData) => {
    const interestHits = pathData.keywords.filter((kw) => interests.includes(kw)).length;
    const skillHits = pathData.skills.filter((sk) => skills.includes(sk)).length;
    const valueHits = pathData.values.filter((v) => values.includes(v)).length;
    const score = interestHits * 3 + skillHits * 2 + valueHits * 1;
    return { ...pathData, score };
  }).sort((a,b) => b.score - a.score);
}

app.post('/api/chat', (req, res) => {
  const { message, profile } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message required' });
  }

  if (!profile || profile.stage !== 'completed') {
    return res.json({ reply: 'Please complete your profile first by entering interests, skills and values, then clicking Save Profile.' });
  }

  const text = message.toLowerCase();
  const suggestIntent = text.includes('suggest') || text.includes('career') || text.includes('path') || text.includes('role');
  const resourceIntent = text.includes('resource') || text.includes('learn') || text.includes('course') || text.includes('study');

  if (suggestIntent) {
    const matches = scoreCandidate(profile);
    const top = matches.slice(0, 3);
    const responseText = top.map((m,i) => `${i+1}. ${m.title} (score ${m.score}) - ${m.summary}`).join('\n');
    return res.json({ reply: `Based on your profile, good matches are:\n${responseText}` });
  }

  if (resourceIntent) {
    const matches = scoreCandidate(profile);
    const top = matches[0];
    if (!top) {
      return res.json({ reply: 'I need more input about your interests and skills to give resources.' });
    }
    const resourceText = top.resources.map((r, i) => `${i+1}. ${r}`).join('\n');
    return res.json({ reply: `For ${top.title}, try:\n${resourceText}` });
  }

  // fallback: provide recommendations anyway
  const scores = scoreCandidate(profile);
  const topThree = scores.slice(0, 3).map((m,i) => `${i+1}. ${m.title} (score ${m.score})`).join('\n');
  res.json({ reply: `I understood your question but cannot exactly map it yet. Here are top career suggestions based on your profile:\n${topThree}` });
});

app.listen(PORT, () => {
  console.log(`Career guidance chatbot server running: http://localhost:${PORT}`);
});
