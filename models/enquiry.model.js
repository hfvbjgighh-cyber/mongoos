let mongoose = require('mongoose');
let userEnquirySchema = new mongoose.Schema({
    name: {type:String, required:true},
    email: 
    {    type: String, unique: true},

    phone: {type: Number, required: true},
    message: {type: String, required: true}
});
let enquiryModel = mongoose.model('enquiry', userEnquirySchema);

module.exports = enquiryModel;