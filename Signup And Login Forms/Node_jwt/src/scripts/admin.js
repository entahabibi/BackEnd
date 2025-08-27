const User = require('../models/User')

const bcrypt = require('bcrypt')

async function CreateAdminAccount() {

    try{
        const existingAdmin = await User.findOne({email: ' admin@test.com'});
        if (existingAdmin){
            console.log('Admin Acc Already Exists');
            return;
        }
        const hashPassword = await bcrypt.hash('admin123',10);
        const admin = new User({
            name:'admin',
            email:'admin@test.com',
            password:hashPassword,
            role:'admin'
        });
        const saveAdmin = await admin.save();
        console.log('Admin Account Created Successfully',saveAdmin);

    } catch(error){
        console.log(error.message)

    }
    
}

module.exports = CreateAdminAccount;