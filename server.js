const express=require('express')
const app=express()
const port=3000
// Test Route
// Create a /test route. This route should be a GET request on /test
// The server should send back a message like this <p>Success!</p>
// run the app using nodemon server.js
// send the request by going to this url in your browser: http://localhost:3000/test

app.get('/test',(request,response) =>{
    console.log('give me the test page')
    response.send('<p>Success!</p>')

})


// / Route
// Create a / route in your server.
// This route should take a GET request on /
// The response should be a short string <h1>Welcome to my application YOUR_NAME</h1> With your name being your name. As in the person doing the lab

// app.get('/',(request,response)=>{
//     response.send(('<h1>Welcome to my application Husna</h1>'))


// })

// /about Route
// Write a third route
// This route should take a GET request on /about
// The response should be a short description about yourself

// app.get('/about',(request,response)=>{
//     response.send('networking student at barain polytechnic')
// })

app.get('/',(request,response)=>{
    response.sendFile(__dirname +'/views/index.html')
})

app.get('/about',(request,response)=>{
    response.sendFile(__dirname +'/views/about.html')
})



app.listen(port,()=>{
    console.log('app running')
})
app.use(express.static('public'));
