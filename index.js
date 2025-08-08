import express from 'express'
import bodyParser from 'body-parser';

const app = express();
const port = 5000;
let edit_id = -1;

let posts = [];

app.use(express.static('static'));

app.use(bodyParser.urlencoded({ extended : true }));

app.get('/', (res, req)=> {
    req.render('index.ejs', {posts});
});

app.get('/create', (res, req)=> {
    req.render('create.ejs')
});

app.post('/update', (res, req)=>{
    edit_id = parseInt(res.body['id'])
    req.render('edit.ejs')
})

app.post('/delete', (res, req)=> {
    const index = parseInt(res.body['id']);
    posts.splice(index, 1);
    req.redirect('/');
})

app.post('/creating_post', (res, req)=> {
    let date = new Date()
    let newPost = {title: res.body['title'], description: res.body['description'], date};
    posts.push(newPost);
    req.redirect('/');
})

app.post('/editing_post', (res, req)=> {
    let date = new Date();
    let editPost = {title: res.body['title'], description: res.body['description'], date}
    posts[edit_id] = editPost;
    req.redirect('/')
})

app.listen(port, () => {
    console.log("Running app on port " + port);
});

