import express, { Request, Response, NextFunction } from 'express';

import errorHandler from './common/error/handler';
import appcors from './common/cors/appcors';

import checkJwt from './security/jwt/checkJwt';

import getUserDetails from './apis/userdetails/userdetails';
import login from './apis/login/login';

var fs = require('fs'),
    http = require('http'),
    https = require('https')
const bodyParser = require('body-parser');

const app = express();
const port = 8084;

var options = {
  key: fs.readFileSync('./ssl/key.pem'),
  cert: fs.readFileSync('./ssl/cert.pem'),
};

var server = https.createServer(options, app);

server.listen(port, () => {
  console.log(`my account service application is running on port ${port}.`);
});

app.use(appcors);

app.get('/login', login);

app.get('/userdetails', checkJwt, getUserDetails);

app.use(errorHandler);
