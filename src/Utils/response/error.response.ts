import { NextFunction, Request, Response } from "express";

interface IError extends Error {
    statusCode: number;
}

class ApplicationError extends Error {
    constructor(
        message: string,
        options?: ErrorOptions,
        public statusCode: number = 400 ) {
        super(message , options);
        this.name = this.constructor.name;
    }
}

export class BadRequestError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 400);
    }
}

export class UnauthorizedError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 401);
    }
}

export class ForbiddenError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 403);
    }
}

export class ConflictError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 409);
    }
}

export class NotFoundError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 404);
    }
}

export class TooManyRequestsError extends ApplicationError{
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 429);
    }
}



export const globalErrorHandler = (err: IError, req: Request, res: Response, next: NextFunction): Response => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({ message , stack: err.stack , cause: err.cause});
}
