const express = require('express');
const app = express();

const API_KEY = process.env.OPENROUTER_KEY;

app.get('/api/chat', async (req, res) => {
    const query = decodeURIComponent(req.query.query || '');
    
    if (!API_KEY) {
        return res.send('Error: No API key');
    }
    
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`,
                'HTTP-Referer': 'https://proxima-backend-9j0z.onrender.com',
                'X-Title': 'Proxima'
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.2-3b-instruct:free',
                messages: [
                    { role: 'system', content: 'You are Proxima, a helpful AI. Keep responses brief.' },
                    { role: 'user', content: query }
                ]
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            return res.send('API Error: ' + data.error.message);
        }
        
        res.send(data.choices?.[0]?.message?.content || 'No AI response');
    } catch (error) {
        res.send('Error: ' + error.message);
    }
});

app.get('/', (req, res) => res.send('Proxima Running! Key: ' + (API_KEY ? 'YES' : 'NO')));
app.listen(process.env.PORT || 3000);
