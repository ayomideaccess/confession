const dontenv = require('dotenv');
dontenv.config();

const express =  require('express');
const app = express();
const postsRouter = require('./routes/posts');

app.use(express.json());

const logger = require('./middleware/logger')
app.use(logger);

app.use('/posts', postsRouter)

const PORT=process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});







































































