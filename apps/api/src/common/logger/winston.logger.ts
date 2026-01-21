// ============================================
// Winston Logger Service
// Production-ready logging
// ============================================

import { LoggerService, Injectable } from "@nestjs/common";
import * as winston from "winston";

@Injectable()
export class WinstonLoggerService implements LoggerService {
  private logger: winston.Logger;

  constructor() {
    const isProduction = process.env.NODE_ENV === "production";

    this.logger = winston.createLogger({
      level: isProduction ? "info" : "debug",
      format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.errors({ stack: true }),
        isProduction
          ? winston.format.json()
          : winston.format.combine(
              winston.format.colorize({ all: true }),
              winston.format.printf(
                ({ timestamp, level, message, context, stack }) => {
                  const contextStr = context ? `[${context}]` : "";
                  const stackStr = stack ? `\n${stack}` : "";
                  return `${timestamp} ${level} ${contextStr} ${message}${stackStr}`;
                },
              ),
            ),
      ),
      transports: [
        new winston.transports.Console(),
        // Add file transport for production
        ...(isProduction
          ? [
              new winston.transports.File({
                filename: "logs/error.log",
                level: "error",
              }),
              new winston.transports.File({
                filename: "logs/combined.log",
              }),
            ]
          : []),
      ],
    });
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { context, stack: trace });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }
}
