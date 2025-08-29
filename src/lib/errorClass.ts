export class CustomError extends Error {
  public details?: unknown

  constructor(name: string, message: string, details?: unknown) {
    const fullMessage = message
    super(fullMessage)

    this.name = name
    this.details = details

    Object.setPrototypeOf(this, new.target.prototype)
  }

  // Extract the caller file and line number details
  protected static getCallerDetails(): string | undefined {
    const stack = new Error().stack;
    if (stack) {
      const stackLines = stack.split("\n")
      for (const line of stackLines) {
        // Extract the relevant file path and line number, skipping internals
        if (!line.includes("node:") && !line.includes("Error")) {
          const match = line.match(/at (.+)/)
          if (match) {
            let callerDetails = match[1]
            // Clean up prefixes
            callerDetails = callerDetails.replace(
              /(webpack-internal:\/\/\/\(action-browser\)\/|file:\/\/\/|node:)/g,
              ""
            );
            return callerDetails;
          }
        }
      }
    }
    return undefined;
  }
}

export class DatabaseError extends CustomError {
  constructor(rawError: unknown, details?: unknown) {
    const callerDetails = CustomError.getCallerDetails()
    const message = "Database query failed"
    super("DatabaseError", message, details)

    console.error(`Error:`,{
      message: rawError instanceof Error ? rawError.message : rawError,
      details: callerDetails,
    });
  }
}

export class GoogleAuthError extends CustomError {
  constructor(rawError: unknown, details?: unknown) {
    const callerDetails = CustomError.getCallerDetails()
    const message = "Oops! Something went wrong. Please try again later."
    super("GoogleAuthError", message, details)

    console.error(`Error:`,{
      message: rawError instanceof Error ? rawError.message : rawError,
      details: `Google access token is invalid. ${callerDetails}`,
    });
  }
}

export class AwsS3Error extends CustomError {
  constructor(rawError: unknown, details?: unknown) {
    const callerDetails = CustomError.getCallerDetails()
    const message = "AWS S3 server error"
    super("AwsS3Error", message, details)

    console.error(`Error:`,{
      message: rawError instanceof Error ? rawError.message : rawError,
      details: callerDetails,
    });
  }
}

export class GenericError extends CustomError {
  constructor(rawError: unknown, details?: unknown) {
    const callerDetails = CustomError.getCallerDetails()
    const message = "Oops! Something went wrong. Please try again later."
    super("GenericError", message, details);

    console.error(`Error:`,{
      message: rawError instanceof Error ? rawError.message : rawError,
      details: callerDetails,
    });
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}