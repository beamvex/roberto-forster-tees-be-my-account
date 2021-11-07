import express, { Request, Response, NextFunction } from 'express';
import getOAuthToken from '../../../oidc/gettoken';

const callback = async (request: Request, response: Response, next: NextFunction) => {

    let result = await getOAuthToken(request.query.code as string);

    console.log(result);

    response.status(302).redirect(`https://localhost:3000/?access=${result.access_token}`);
};


export default callback;