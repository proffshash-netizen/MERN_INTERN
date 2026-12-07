import {Readable} from "stream";
import cloudinary, { isCloudinaryConfigured } from "../config/cloudinary.js";

export const uploadToCloudinary = (buffer) => {
    if (!isCloudinaryConfigured) {
        const error = new Error(
            "Image uploads are unavailable. Configure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
        );
        error.statusCode = 503;
        error.expose = true;
        throw error;
    }

    return new Promise((resolve,reject)=>{
        const uploadStream=cloudinary.uploader.upload_stream({folder:"student_files"},(error,result)=>{
            if(error){
                reject(error)}
            else{
                resolve(result)
            }
        })
        const ReadableStream=Readable.from(buffer);
        ReadableStream.pipe(uploadStream);
    })
}
