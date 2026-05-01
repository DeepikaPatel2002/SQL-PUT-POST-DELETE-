
const { connect } = require('node:http2');
const db = require('../utils/db-connection');

const addEntries = (req,res)=>{

    const{email,name}= req.body;

    const insertQuery = `INSERT INTO Students (name, email) VALUES (?, ?)`;

      db.execute(insertQuery,[email,name],(err)=>{

         if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            db.end();
            return;
         }

            console.log("Value has been inserted successfully");
            res.status(200).send(`Student with the name ${name} successfully added to the database`);
      })
      
}

 const updateEntry=(req,res)=>{

    const {id}=req.params;
    const {name,email}= req.body;
    const updateQuery= "UPDATE Students SET name=?, email=? WHERE id=?";


      db.execute(updateQuery,[name,email,id],(err,result)=>{

           if(err){
             console.log(err.message);
             res.status(500).send(err.message);
             db.end();
             return
           }

           if(result.affectedRows===0){
            res.status(404).send(`Student with the id ${id} not found in the database`);
            return;
           }

           res.status(200).send(`Student with the id ${id} has been updated successfully with the name ${name} and email ${email    }`);
      })
 }   

const deleteEntry=(req,res)=>{

    const {id}=req.params;
    const deleteQuery= "DELETE FROM Students WHERE id=?";


      db.execute(deleteQuery,[id],(err,result)=>{

           if(err){
             console.log(err.message);
             res.status(500).send(err.message);
           
           }

           if(result.affectedRows===0){
            res.status(404).send(`Student with the id ${id} not found in the database`);
            return;
           }

           res.status(200).send(`Student with the id ${id} has been deleted successfully`);
      })
 }   

module.exports = {
    addEntries,
    updateEntry,
    deleteEntry
}