import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if(!token){return res.status(401).json({message:"Please login First"})}
    if(!process.env.JWT_SECRET){return res.status(503).json({message:"Authentication is not configured. Set JWT_SECRET."})}
    try{const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
        next()
    }catch(error){res.status(401).json({message:"Invalid Token"})}    
    
}
export default authMiddleware