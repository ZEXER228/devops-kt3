
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('KT3 App');
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
}

module.exports = app;
