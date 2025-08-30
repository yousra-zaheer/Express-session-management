import express from 'express';
import cookieParser  from 'cookie-parser';
import session from 'express-session';

const app = express();
const port = 3000;
app.use(cookieParser()); //cookie-parser middleware

//session middleware
app.use(session({
  secret:'sample-secret',
  resave:false,
  saveUninitialized:true
}))

app.get('/',(req,res)=>{
  res.send('Hello Express')
})

//page creation
app.get('/visit',(req,res)=>{
  if(req.session.page_views){
    req.session.page_views++
    res.send(`you visited this page ${req.session.page_views} times`)
  }else{
    req.session.page_views=1
    res.send('welcome to this page for the first time')
  }
})

//remove a session manually
app.get('/remove-visit',(req,res)=>{
  req.session.destroy();
  res.send('session removed');
})
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });