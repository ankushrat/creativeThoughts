const app = require('./app');
const dotenv = require('dotenv');
const port = process.env.PORT || 3000;
dotenv.config();

console.log(process.env.PORT);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);   
})