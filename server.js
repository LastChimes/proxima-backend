const express = require('express');
const app = express();

const API_KEY = process.env.OPENROUTER_KEY;

app.get('/api/chat', async (req, res) => {
    const query = decodeURIComponent(req.query.query || '');
    
    console.log('Received query:', query);
    console.log('API Key exists:', !!API_KEY);
    
    if (!API_KEY) {
        return res.send('Error: No API key configured');
    }
    
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`,
                'HTTP-Referer': 'https://proxima-backend-9j0z.onrender.com',
                'X-Title': 'Proxima AI'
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
        console.log('OpenRouter response:', JSON.stringify(data));
        
        if (data.error) {
            return res.send('API Error: ' + data.error.message);
        }
        
        const reply = data.choices?.[0]?.message?.content || 'No response from AI';
        res.send(reply);
    } catch (error) {
        console.error('Error:', error);
        res.send('Connection error: ' + error.message);
    }
});

app.get('/', (req, res) => res.send('Proxima Running! API Key configured: ' + !!API_KEY));
app.listen(process.env.PORT || 3000);
