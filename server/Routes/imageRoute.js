import express from 'express'
import { generateImage } from "../Controllers/imageController.js";
import authentication from '../Middlewares/authentication.js';

const imageRouter = express.Router();

imageRouter.post('/generate' , authentication , generateImage)


export default imageRouter