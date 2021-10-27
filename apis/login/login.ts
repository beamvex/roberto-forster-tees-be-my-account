import express, { Request, Response, NextFunction } from 'express';

interface LoginResponse {
    redirectUrl: string
};

const login = (request: Request, response: Response, next: NextFunction) => {
    let loginResp = {
        redirectUrl: `https://test1976.eu.auth0.com/authorize?response_type=code&client_id=${process.env.OIDC_CLIENT_ID}&state=STATE&audience=http://localhost:3000/&scope=profile email openid&redirect_uri=https://localhost:8084/callback`
    } as LoginResponse;

    response.status(200).json(loginResp);
};


export default login;