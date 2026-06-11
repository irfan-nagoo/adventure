import 'dotenv/config'
import fp from 'fastify-plugin'
import mongoose from 'mongoose'

// the use of fastify-plugin is required to be able
// to export the decorators to the outer scope
export default fp(async function (fastify, opts) {

    await mongoose.connect(process.env.DATABASE_URL || "");
    fastify.log.info("Connected to database");
    mongoose.set('debug', true);

    fastify.addHook("onClose", async () => {
        await mongoose.disconnect();
        fastify.log.info("Database disconnected")
    })
    
}, {name: "mongodb"})

