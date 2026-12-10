export function notFoundHandler(req, res, next) {
    const error = new Error(req.originalUrl);
    error.status = 404;
    next(error);
}

export function finalErrorHandler(err, req, res, next) {
    const status = err.status || 500;
    console.log(err);
    let message;
    if (status === 500) {
        message = "Internal Server Error (Check Server Logs)";
    } else {
        message = err.message;
    }
    res.status(status).json({
        error: true,
        status,
        message
    })
}