const userLogin=(req,res,next)=>{
    let islogin=true
    if(!islogin){
        return res.status(401).json({'message':'usuario no logueado'})
    }
    next()
}
module.exports=userLogin