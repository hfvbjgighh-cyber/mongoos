let express = require('express');
var mongoose = require('mongoose');
require('dotenv').config();
let enquiryModel = require('./models/enquiry.model');
let app = express();
app.use(express.json());

app.post('/api/enquiry-insert', (req, res) => {
    let {name, email, phone, message} = req.body;
    let enquiry=new enquiryModel({
        name, email, phone, message});
    enquiry.save().then(() => {
        res.json({status: 1,
            message: "enquiry saved"});
    }).catch((err) => {
        res.status(500).json({status:0,error: "error saving enquiry", details: err});
    } )
    
});

app.get('/api/enquiry-get',async (req, res) => {
    let enquiryList=await enquiryModel.find();
    res.send({status:1,enquiryList});
});
app.delete('/api/enquiry-delete/:id',async (req, res) => {
    let id=req.params.id;
    await enquiryModel.findByIdAndDelete(id);
    res.send({status:1,message:"enquiry deleted",id});
});

app.put('/api/enquiry-update/:id',async (req, res) => {
    let id=req.params.id;
    let {name, email, phone, message} = req.body;
    await enquiryModel.findByIdAndUpdate(id,{
        name, email, phone, message
    });
    res.send({status:1,message:"enquiry updated",id});
});





mongoose.mongoose.connect(process.env.DBURL).then(() => {
    console.log("connected to db");
    app.listen(process.env.PORT, () => {
        console.log(`listening on port ${process.env.PORT}`);
    });




}).catch((err) => {
    console.log("error connecting to db", err);
});
