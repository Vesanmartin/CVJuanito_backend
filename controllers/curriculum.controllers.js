//carga el json

let curriculum =require('../data/curriculum.data');

//obtener todos los datos del curriculum
exports.obtenerCurriculum =(req,res) => {
    res.json((curriculum));
};

//obtener  solo informacion personal, no un json solo datos
exports.obtenerInfoPersonal =(req,res) => {
    const{nombre,titulo,ubicacion,descripcion} =curriculum;
    res.json({nombre,titulo,ubicacion,descripcion});
};

//Obtener todas las experiencias
exports.obtenerExperiencias =(req,rest)=>{
    res.json(curriculum.experiencias);

};

// obtener una experiencia por ID
exports.obtenerExperienciaPorId =(req,res)=>{
    const id =parseInt(req.params.id);
    const experiencia =curriculum.experiencias.find(exp => exp.id ===id);

    if(experiencia){
        res.json(experiencia);
    }else{
        res.status (404).json ({mensaje: 'experiencia no encontrada'});
    }
};