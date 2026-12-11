import app from "./app.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";

const startServer = async () => {
    try {
        await connectDB();

        app.listen(config.PORT, () => {
            console.log(`Server is started on port ${config.PORT}`)
        })
    } catch (error) {
        console.error("Startup failed: ",error);
        process.exit(1);
    }
}

startServer();