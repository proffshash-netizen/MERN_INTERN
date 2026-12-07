
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config({
    path: path.join(path.dirname(fileURLToPath(import.meta.url)), ".env")
});

const [{ default: app }, { default: connectDB }] = await Promise.all([
    import("./app.js"),
    import("./config/db.js")
]);

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            console.error(`Server failed to listen: ${error.code || error.name}`);
            process.exit(1);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

process.on("unhandledRejection", (reason) => {
    const errorName = reason instanceof Error ? reason.name : "Unhandled rejection";
    console.error(`Unhandled promise rejection: ${errorName}`);
    process.exit(1);
});

await startServer();
