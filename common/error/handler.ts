import express, { Request, Response, NextFunction } from 'express';

const errorHandler = (error: Error, request: Request, response: Response, next: NextFunction) => {
    console.log("did hit");
    if (error.name === 'UnauthorizedError') {
      response.status(401).json({ message: 'Unauthorized. Invalid token!' });
    }
  }

export default errorHandler;