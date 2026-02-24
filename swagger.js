const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const express = require('express');
const app = express();
app.get("/", (req, res) => {
    res.send("Hello World!");
})
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Ticket Management API',
      version: '1.0.0',
      description: 'A simple documentation for a Ticket Management API',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT', 
          description: 'JWT Authorization header using the Bearer scheme. Example: "Bearer {token}"',
          
        },
      },
      schemas: {
        Ticket: {
          type: 'object',
          properties: {
            _id: { type: "objectId" },
            title: { type: 'string' },
            description: { type: 'string' },
            priority: { type: 'string' },
            status: { type: 'string' },
            created_by: { type: 'objectId' },
            assigned_to: { type: 'string' },
          },
        },
        TicketComment: {
          type: 'object',
          properties: {
            _id: { type: "objectId" },
            ticket_id: { type: "objectId" },
            comment: { type: 'string' },
            created_by: { type: 'objectId' },
          },
        },
        TicketStatusLog: {
          type: 'object',
          properties: {
            _id: { type: "objectId" },
            ticket_id: { type: "objectId" },
            old_status: { type: 'string' },
            new_status: { type: 'string' },
            changed_by: { type: 'objectId' },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: "objectId" },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
          },
        },
        Role: {
          type: 'object',
          properties: {
            _id: { type: "objectId" },
            name: { type: 'string' },
          },
        },
      }
    },
    
  },
  apis: ['./routes/*.js', './app.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};