
import { v2 as cloudinary } from 'cloudinary';


// Loads .env file at the start

cloudinary.config({
    cloud_name: 'dzblxtvh9',
    api_key: '378295973817367',
    api_secret: '1ln8DC0VOm-ayqk_8gZrzyrsQtI',
    secure: true // Ensures HTTPS URLs security...
});


export default cloudinary;
