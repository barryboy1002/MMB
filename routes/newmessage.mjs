import router from 'express';

const newMessageRouter = router();

newMessageRouter.get('/', (req, res) => {
    res.render('newmessage.ejs');
});

export default newMessageRouter;