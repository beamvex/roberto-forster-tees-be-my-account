import express, { Request, Response, NextFunction } from 'express';

import errorHandler from './common/error/handler';
import appcors from './common/cors/appcors';

import checkJwt from './security/jwt/checkJwt';

import getUserDetails from './apis/userdetails/userdetails';

const bodyParser = require('body-parser');

const app = express();
const port = 8084;

app.use(appcors);

app.listen(port, () => {
  console.log(`my account service application is running on port ${port}.`);
});

app.get('/userdetails', checkJwt, getUserDetails);

app.use(errorHandler);
