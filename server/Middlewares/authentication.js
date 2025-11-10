import jwt from 'jsonwebtoken'

const authentication = async (req, res, next) => {

    try {
        const { token } = req.headers;

        if (!token) {
            return res.json({
                success: false,
                message: "You are not authorized !"
            })
        }

        const tokenDecode =  jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecode.id) {
            req.body.userId = tokenDecode.id;
            next();
        } else {
            return res.json({
                success: false,
                message: "Not authorized"
            })
        }
        
    } catch (error) {
         console.log(error);
        res.json({
            success : false,
            message : error.message
        })
    }

}

export default authentication