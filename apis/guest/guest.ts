import express, { Request, Response, NextFunction } from 'express';
import { SignJWT, importPKCS8 } from 'jose'
import options from '../../security/ssl/keys'

let pkcs8 = options.key.toString() as string

interface GuestResponse {
    access_token: string
};

const guest = async (request: Request, response: Response, next: NextFunction) => {

    const algorithm = 'RS256'
    const ecPrivateKey = await importPKCS8(pkcs8, algorithm)

    const jwt = await new SignJWT({ 'urn:example:claim': true })
        .setProtectedHeader({ alg: 'RS256' })
        .setIssuedAt()
        .setIssuer('urn:example:issuer')
        .setAudience('urn:example:audience')
        .setExpirationTime('2h')
        .sign(ecPrivateKey)

    console.log(jwt)

    let guestResp = {
        access_token: jwt
    } as GuestResponse;

    response.status(200).json(guestResp);
};


export default guest;