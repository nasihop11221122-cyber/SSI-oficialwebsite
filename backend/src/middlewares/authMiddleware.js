import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser'
import User from '../models/User.js';


export const checkToken = async (req, res, next) => {
    const token = req.cookies?.userTokens;
    // console.log(token, 'token by me ');

    try {
        if (!token) {
            return res.status(401).json({ msg: "Token is not found" });
        }

        //Verifying jwt tokens...
        const decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
        console.log(decodedToken);

        //Attaching user info...
        req.user = await User.findById(decodedToken.id).select('-password')
        console.log(req.user, 'user info');

        next();

    }
    catch (error) {
        return res.status(500).json(error.message)
    }
}