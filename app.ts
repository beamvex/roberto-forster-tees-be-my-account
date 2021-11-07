import express, { Request, Response, NextFunction } from 'express';

import expressAsyncHandler from 'express-async-handler';

import errorHandler from './common/error/handler';
import appcors from './common/cors/appcors';

import checkJwt from './security/jwt/checkJwt';

import getUserDetails from './apis/userdetails/userdetails';
import login from './apis/login/login';
import guest from './apis/guest/guest';

import callback from './security/jwt/handler/callback/callbackhandler';

import options from './security/ssl/keys';

var
  https = require('https')

const dotenv = require('dotenv');

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env.development" });

const app = express();
const port = 8084;

var server = https.createServer(options, app);

server.listen(port, () => {
  console.log(`my account service application is running on port ${port}.`);
});

app.use(appcors);

app.get('/login', expressAsyncHandler(login));
app.get('/guest', expressAsyncHandler(guest));

app.get('/userdetails', checkJwt, getUserDetails);

app.get('/callback', expressAsyncHandler(callback));

app.use(errorHandler);
