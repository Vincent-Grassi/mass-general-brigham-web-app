import express, { Router, Request, Response } from 'express';
import { auth } from 'express-oauth2-jwt-bearer';

const router: Router = express.Router();

const checkJwt = auth({
    audience: '/api',
    issuerBaseURL: 'https://dev-v7f72xspedgptxsi.us.auth0.com/',
    tokenSigningAlg: 'RS256',
});

export default router;
