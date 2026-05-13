export class DatabaseError extends Error {

    constructor(message, originalError = null) {

        super(message);

        this.name = "DatabaseError";

        this.status = 500;

        this.originalError = originalError;
    }
}