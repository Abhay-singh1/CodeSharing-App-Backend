const express = require('express')
const Snippet = require("../models/codeModel")


const router = express()

router.get('/:id', async(req, res)=>{
    let id  = req.params
    
    try {
        const snippet = await Snippet.find(id)
        res.status(200).json(snippet)
    } catch (error){
        console.log(error)
        res.status(500).json({error:"Snippet not found"})
    }
    
})


router.post('/:id', async(req, res)=>{
    const {id, language, code} = req.body

    try {
        const idfind = await Snippet.findOne({id})
        if(!idfind){
            const snippet = await Snippet.create({id, language, code})
            res.status(201).json({snippet})

        }
        else{
            res.status(409).json({error:"Already exists"})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to save snippet." })
    }
})

router.put('/:id', async(req,res)=>{
    try {
        
        let response = await Snippet.findOneAndUpdate({id:req.body.id}, req.body, {new:true})
        if(!response){
            return res.status(404).send('Code does not exist')
        }
        else{
            res.status(200).json(response)

        }
        
    } catch (error) {
        res.status(500).json({ error: "Failed to save snippet." })
    }
})


module.exports = router