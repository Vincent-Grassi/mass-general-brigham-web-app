import express, { Router, Request, Response } from 'express';
import { auth } from 'express-oauth2-jwt-bearer';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

const checkJwt = auth({
    issuerBaseURL: 'https://dev-v7f72xspedgptxsi.us.auth0.com/',
    audience: 'http://localhost:3000/api',
});

router.use(checkJwt);

router.get('/about-us', (req: Request, res: Response) => {
    res.json({ user: req.auth });
});

export default router;
