const express= require('express');
const cors =require('cors');
const bodyParser=require('body-parser');
const curriculumRoutes=require('./routes/curriculum.routes');

const app =express();
const PORT=3001;

app.use(cors({
    origin:'http://localhost:3000' //url del frontend React

}));

app.use(bodyparser.json());
app.use(bodyParser.urlencoded({extend:true}));


//Ruta bienvenida
app.get('/',(req,res)=> {
    res.json({
        mensaje:'Bienvenido a la API de Curriculum',
        endpoints:{
            curriculum:'GET/api/Curriculum',
            info:'GET /api/curriculum/info',
            experiencias:'GET /api/curriculum/experiencias'
        }
    })
});

app.listen(PORT,() =>{
    console.log('corriendo OKIS');
    console.log('API disponible');
    
});
