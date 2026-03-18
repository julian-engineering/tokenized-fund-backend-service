import express from 'express';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

import complianceManagerRouter from './routes/complianceManager';
import fundManagerRouter from './routes/fundManager';

import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import morgan from 'morgan';
import helmet from 'helmet';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tokenized Fund API',
      version: '1.0.0',
      description: 'API for managing investors and fund operations',
    },
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan('combined'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/compliance', complianceManagerRouter);
app.use('/fund', fundManagerRouter);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/openapi.json', (_req, res) => {
    res.json(swaggerSpec);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
