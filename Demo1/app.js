const express = require('express');  								
const bodyParser = require('body-parser');  								
const rectangleRoutes = require('./routes/rectangleRoutes');  								
								
const app = express();  								
const PORT = process.env.PORT || 3000;  								
								
app.set('view engine', 'ejs');  								
app.set('views', './views');  								
								
app.use(bodyParser.urlencoded({ extended: true }));  								
								
app.use('/', rectangleRoutes);  								
								
app.listen(PORT, () => {  								
    console.log(`Server is running on http://localhost:3000`);  								
});							