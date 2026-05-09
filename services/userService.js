const User=require('../database/models/userModel')
class UserService{
    constructor(){}
    
    async getAll(){
        const users=await User.find([])
        return users
    }
    
    async filterById(id){
        const user = await User.findById({_id: id})
        return user
    }
    
    async create(data){
        const user=new User(data)
        return await user.save()
    }
    
    async update(id, data){
        const user = await User.findByIdAndUpdate({_id: id}, data, {new: true})
        return user
    }
    
    async delete(id){
        const user = await User.findByIdAndDelete({_id: id})
        return user
    }
}
module.exports=UserService