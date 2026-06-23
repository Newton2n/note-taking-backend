// Extend the built-in Error interface to support an optional statusCode
interface CustomError extends Error {
    statusCode?: number;
}
