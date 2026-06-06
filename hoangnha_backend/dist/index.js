"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = __importDefault(require("body-parser"));
const database_1 = require("./config/database");
const index_1 = __importDefault(require("./router/index"));
const errorHandler_1 = require("./middlewares/errorHandler");
dotenv_1.default.config();
const PORT = process.env.PORT || 3001;
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: true }));
// Connect Database
(0, database_1.connectDB)();
// Routes
(0, index_1.default)(app);
// Health check
app.get('/', (req, res) => {
    res.json({
        message: 'Hoàng Nhã Store - Backend API',
        version: '1.0.0',
        status: 'running'
    });
});
// Error Handler
app.use(errorHandler_1.errorHandler);
// Start Server
app.listen(PORT, () => {
    console.log(`\n🚀 Server đã được chạy trên PORT ${PORT}`);
    console.log(`📌 API URL: http://localhost:${PORT}`);
    console.log(`📚 Docs: http://localhost:${PORT}/api`);
});
//# sourceMappingURL=index.js.map