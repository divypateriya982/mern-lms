const errorMiddleware = (err, req, res, next) => {

    if (err.isOperational) {
        return res.status(err.statusCode).json({
            message: err.message,
            errors: err.errors || [] // if those validation errors are not generated the errors array will be empty
        });
    }

    return res.status(500).json({
        message: "Something went wrong"
    });
}

export default errorMiddleware