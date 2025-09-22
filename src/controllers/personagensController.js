import dados from "../models/dados.js"
const {personagens} = dados;

const getAllPersonagens = (req,res) => 
{
    res.status(200).json({
        total: personagens.length,
        personagens:personagens
    })
};

const getPersonagemById = (req,res) => {
    let id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id); 

    if (personagem){
        res.status(200).json({
            sucess: true,
            personagem: personagem
        })
    } res.status(400).json({
        sucess: false,
        message: "Personagem não encontrado"
    })
}; 

const createPersonagem = (req, res) => {
    const {nome, idade, interesse} = req.body;

    if (!nome) {
        return res.status(400).json({
            sucess: false, 
            message: "Nome é obrigatorio para criar um personagem!!"
        });
    }
    const novoPersonagem = {
        id: personagens.length +1,
        nome: nome,
        interesse: interesse
    }
    personagens.push(novoPersonagem);
    res.status(200).json({
        sucess: true,
        message: "Personagem criado com sucesso!!",
        personagem: novoPersonagem
    })
}; 

const deletePersonagem = (req,res) => {
    let id = parseInt(req.params.id);
    const personagemParaRemover = personagens.find(p => p.id === id);

    if (!personagemParaRemover) {
        return response.status(404).json({
            sucess: false,
            message: "Personagem não encontrado!"
        })
        }
        const personagensFiltrados = personagens.filter = personagens.filter(personagem => personagem.id !== id);
        personagens.splice(0, personagens.length, ...personagensFiltrados);
        res.status(200).json({
            sucess:true, 
            message:"Personagem deletado com sucesso!!",
            personagemRemovido: personagemParaRemover
        })
};






export {getAllPersonagens,getPersonagemById, createPersonagem,deletePersonagem};