import express from 'express';
import ejs from 'ejs';
import newMessageRouter from './routes/newmessage.mjs';

//fake message data
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


const app = express();
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.use('/new', newMessageRouter);


app.get('/', (req, res) => {
    res.render('index', { messages });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
export default messages;