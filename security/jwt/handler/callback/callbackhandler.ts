import express, { Request, Response, NextFunction } from 'express';
import getOAuthToken from '../../../oidc/gettoken';

const callback = (request: Request, response: Response, next: NextFunction) => {

    getOAuthToken(request.query.code as string);

    response.status(200).json({ yeah: "done" });
};


export default callback;