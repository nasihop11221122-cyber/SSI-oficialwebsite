import express from 'express';
import cors from 'cors';
import env from 'dotenv'

env.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const allowedOrigins = ["https://ssibannu.com", "https://www.ssibannu.com"];

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));


// app.use(cors({
//     origin: function (origin, callback) {
//         if (allowedOrigins.includes(origin)) callback(null, true);
//         else callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
// }));


app.get('/api/testing', (req, res) => {
    res.status(200).send('ssi backend is working');
})


// initializing routes...
import applyRoutes from './routes/apply.routes.js'
app.use('/api', applyRoutes);

import courseRoutes from './routes/courses.routes.js'
app.use('/api', courseRoutes)

import eventRoutes from './routes/events.routes.js'
app.use('/api', eventRoutes)

import resultRoutes from './routes/results.routes.js'
app.use('/api', resultRoutes);

import ServiceRoutes from './routes/services.routes.js'
app.use('/api', ServiceRoutes);

import careerRoutes from './routes/careers.routes.js'
app.use('/api', careerRoutes);

import certificateRoutes from './routes/certificate.routes.js'
app.use('/api', certificateRoutes)



export default app;
