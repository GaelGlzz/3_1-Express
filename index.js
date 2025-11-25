const express = require('express')
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000;

app.use(express.json())  //Esta funcion parsea el body de la peticion y si trae JSON la agrega a la propiedad body

////cors
app.use(cors())


app.get('/clientes', cors(), (req, res) => {
  res.send('Hello World!, cors')
})



///express
app.get('/alumnos', (req, res) => {
  console.log(req.query);
  res.send('hola mundo! alumnos')
})


app.get('/docentes/:control', (req, res) => {
  console.log(req.params);
  res.send('Recibido, no. control docente')
})

app.post('/directivos', (req, res) => {
  console.log(req.body);
  res.send('Directivos')
})

app.post('/', (req, res) => {
  res.send('hola mundo! pero con post')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
