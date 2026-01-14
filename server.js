const express = require('express');
const app = express();

const API_KEY = process.env.OPENROUTER_KEY || 'your-key-here';

app.get('/api/chat', async (req, res) => {
    const query = decodeURIComponent(req.query.query || '');
    
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.2-3b-instruct:free',
                messages: [
                    { role: 'system', content: 'You are Proxima, a helpful AI in Fortnite. Keep responses brief (2-3 sentences).' },
                    { role: 'user', content: query }
                ]
            })
        });
        
        const data = await response.json();
        res.send(data.choices?.[0]?.message?.content || 'No response');
    } catch (error) {
        res.send('Connection error');
    }
});

app.get('/', (req, res) => res.send('Proxima Backend Running!'));

app.listen(process.env.PORT || 3000);
