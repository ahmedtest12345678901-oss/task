import mongoose from "mongoose";
const connectionDB = async () => {
    await mongoose.connect(process.env.URLDATABASE)
        .then(res => {
            console.log("DB CONNECTION SUCCESSFULLY ...............");

        }).catch(error => {
            console.log("FAILED TO CONNECT DB ", error);

        })

}
export default connectionDB