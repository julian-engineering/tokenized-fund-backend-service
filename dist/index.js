"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
const complianceManager_1 = __importDefault(require("./routes/complianceManager"));
const investor_1 = __importDefault(require("./routes/investor"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const morgan_1 = __importDefault(require("morgan"));
const helmet_1 = __importDefault(require("helmet"));
const ormconfig_1 = require("./ormconfig");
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
const swaggerSpec = (0, swagger_jsdoc_1.default)(swaggerOptions);
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)('combined'));
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerSpec));
app.use('/compliance', complianceManager_1.default);
app.use('/investor', investor_1.default);
app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
app.get('/openapi.json', (_req, res) => {
    res.json(swaggerSpec);
});
const PORT = process.env.PORT || 3000;
ormconfig_1.AppDataSource.initialize()
    .then(() => {
    console.log('Database connected');
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
    .catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
});
