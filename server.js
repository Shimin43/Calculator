// Step 1: Express import
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

// Step 2: Express app 
const app = express();
const port = 3000;

// Step 3: Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Step 4: HTML file serve
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'calculator.html'));
});

// Step 5: Calculator logic
app.post('/calculator', (req, res) => {
  const num1 = parseFloat(req.body.num1);
  const num2 = parseFloat(req.body.num2);
  const operation = req.body.operation;
  let result;

  switch (operation) {
    case 'add':
      result = num1 + num2;
      break;
    case 'sub':
      result = num1 - num2;
      break;
    case 'mul':
      result = num1 * num2;
      break;
    case 'div':
      result = num2 !== 0 ? num1 / num2 : 'Error: Division by zero';
      break;
    default:
      result = 'Invalid operation';
  }

  res.send(`Result: ${result}`);
});

// Step 6: Server 
app.listen(port, () => {
  console.log(`Calculator running at http://localhost:${port}`);
});
