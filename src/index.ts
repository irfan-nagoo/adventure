import path from 'path'
import Fastify from 'fastify'
import AutoLoad from '@fastify/autoload'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUi from '@fastify/swagger-ui'


const __dirname = dirname(fileURLToPath(import.meta.url));

// Pass --options via CLI arguments in command to enable these options.
export const options = {};

const fastify = Fastify({logger: true});

fastify.register(fastifySwagger, {
    openapi: {
    info: {
        title: 'Adventure APIs',
        description: "Adventure APIs",
        version: "1.0"
    }
    }
});

fastify.register(fastifySwaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
    docExpansion: 'full',
    deepLinking: false
    },
    staticCSP: true,
    transformStaticCSP: (header) => header
});

// Do not touch the following lines

// This loads all plugins defined in plugins
// those should be support plugins that are reused
// through your application
fastify.register(AutoLoad, {
    dir: path.join(__dirname, 'plugins'),
    options: Object.assign({}, options)
});

// This loads all plugins defined in routes
// define your routes in one of these
fastify.register(AutoLoad, {
    dir: path.join(__dirname, 'routes'),
    options: Object.assign({}, options)
});

fastify.listen({port: 8080}, (err, address) => {

    if(err) {
        console.error(err)
        process.exit(1)
    }
})