
// error class for handling custom errors
class CustomError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, CustomError.prototype);
    }
}
class NotFoundError extends CustomError {
    constructor(message: string) {
        super(message, 404);
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}

class networkError extends CustomError {
    constructor(message: string) {
        super(message, 500);
        Object.setPrototypeOf(this, networkError.prototype);
    }
}
function handleError(error: unknown): void {
    if (error instanceof CustomError) {
        console.error(`Error: ${error.message}, Status Code: ${error.statusCode}`);
    } else {
        console.error(`Unexpected Error: ${error}`);
    }
}


export { CustomError, NotFoundError, networkError, handleError };