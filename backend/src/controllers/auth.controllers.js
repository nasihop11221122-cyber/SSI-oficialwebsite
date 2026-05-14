import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


// Google Client id Setup...
import { OAuth2Client } from 'google-auth-library';
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)




export const Signup = async (req, res) => {
    const { fullName, email, password } = req.body;
    console.log(req.body);

    try {
        const existUser = await User.findOne({ email: email });

        if (existUser) {
            return res.status(401).json({ msg: 'This user already exists', success: false })
        }

        // hashing password...
        const hashedPass = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPass,
        })

        //granting cookies...
        const token = jwt.sign(
            { id: newUser._id },
            process.env.TOKEN_KEY,
            { expiresIn: "7d" } //token expires...
        );

        res.cookie('userTokens', token, {
            httpOnly: true,
            sameSite: 'lax'
        })

        return res.status(201).json({
            msg: 'Accout created Successfully',
            success: true,
            newUser: newUser
        })

    }
    catch (error) {
        return res.status(500).json(error.message)
    }
}


export const Login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const existUser = await User.findOne({ email: email });

        // validations...
        if (!existUser) {
            return res.status(401).json({ msg: 'user not found', success: false, login: false })
        }

        const passCompare = await bcrypt.compare(password, existUser?.password)

        if (!passCompare) {
            return res.status(401).json({ msg: 'wrong credentials', success: false, login: false })
        }

        //granting cookies...
        const token = jwt.sign(
            { id: existUser._id },
            process.env.TOKEN_KEY,
            { expiresIn: "7d" }   //token expires...
        );
        res.cookie('userTokens', token, {
            httpOnly: true,
            sameSite: "lax",
        })

        //response...
        return res.status(200).json({ msg: 'login granted', success: true, login: true });

    }
    catch (error) {
        return res.status(500).json(error.message)
    }
}



// google login handler...
export const GoogelLogin = async (req, res) => {
    try {
        const { googleToken } = req.body;
        console.log(googleToken, 'google token');

        const ticket = await client.verifyIdToken({
            idToken: googleToken,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();
        console.log(payload, 'payload from google login');

        const { sub, email, name, picture } = payload;


        let user = await User.findOne({ email });
        // console.log('user from db', user);

        if (!user) {
            await User.create({
                fullName: name,
                email,
                googleId: sub, // using google id as password (hashed)
                avatar: picture,
                provider: 'google',
            });
        }

        //granting cookies...
        const token = jwt.sign(
            { id: user._id },
            process.env.TOKEN_KEY,
            { expiresIn: "7d" }   //token expires...
        );

        console.log(token, 'token from local login')

        res.cookie('userTokens', token, {
            httpOnly: true,
            sameSite: "lax",
        })

        //response...
        return res.status(200).json({ msg: 'login granted', success: true, login: true });


    }
    catch (error) {
        res.status(500).json({ msg: error.message })
    }
}




export const UserInfo = async (req, res) => {
    try {
        const currentUser = req.user;
        console.log(currentUser, 'currentUserinfo');

        return res.status(200).json({
            msg: 'user found',
            user: currentUser,
        })
    }
    catch (error) {
        res.status(500).json(error.message)
    }
}

export const Logout = async (req, res) => {
    console.log(req.cookies?.userTokens);
    try {
        res.clearCookie('userTokens',
            {
                httpOnly: true,
                secure: false,
            }
        )

        return res.status(200).json({ msg: 'logged out successfully', success: true })
    }
    catch (error) {
        res.status(500).json(error.message)
    }
}

