import router from 'express';
import addNewMessageController from '../controller/newMessageController.mjs'; 

const newMessageRouter = router();

newMessageRouter.get('/', (req, res) => {
    res.render('form');
});
newMessageRouter.post('/', addNewMessageController);

export default newMessageRouter;