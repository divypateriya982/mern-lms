class AppError extends Error {
    constructor(statusCode, message) {
        super(message);

        this.statusCode = statusCode;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor); //Captures the error's stack trace while excluding the custom error constructor to keep the trace clean. 
    }
}

export default AppError

// When debugging, developers generally want to know where the application triggered the error, rather than seeing an additional entry for the custom error constructor. That' why we give second argument 'this.constructor'.