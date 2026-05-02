"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = exports.TooManyRequestsError = exports.NotFoundError = exports.ConflictError = exports.ForbiddenError = exports.UnauthorizedError = exports.BadRequestError = void 0;
class ApplicationError extends Error {
    statusCode;
    constructor(message, options, statusCode = 400) {
        super(message, options);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}
class BadRequestError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 400);
    }
}
exports.BadRequestError = BadRequestError;
class UnauthorizedError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 401);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 403);
    }
}
exports.ForbiddenError = ForbiddenError;
class ConflictError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 409);
    }
}
exports.ConflictError = ConflictError;
class NotFoundError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 404);
    }
}
exports.NotFoundError = NotFoundError;
class TooManyRequestsError extends ApplicationError {
    constructor(message, options) {
        super(message, options, 429);
    }
}
exports.TooManyRequestsError = TooManyRequestsError;
const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({ message, stack: err.stack, cause: err.cause });
};
exports.globalErrorHandler = globalErrorHandler;
