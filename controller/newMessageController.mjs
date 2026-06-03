import messages from "../index.mjs"
function addNewMessageController(req, res) {
    messages.push({text:req.body.text, user:req.body.user})
    res.redirect("/");
}
export default addNewMessageController;