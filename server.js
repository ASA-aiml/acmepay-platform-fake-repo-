const express = require('express');
const bodyParser = require('body-parser');
const config = require('config');

const dashboardRoutes = require('./routes/dashboard');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(bodyParser.json());

app.use('/dashboard', dashboardRoutes);
app.use('/admin', adminRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: config.get('env') });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`AcmePay platform listening on port ${port}`);
});
