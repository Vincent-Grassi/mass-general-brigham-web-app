import express, { Router, Request, Response, NextFunction } from 'express';
import axios from 'axios';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.post('/', async function (req: Request, res: Response) {
    const { username, password } = req.body;
    const tokenEndpoint = `https://dev-v7f72xspedgptxsi.us.auth0.com/oauth/token`;

    try {
        const { data: tokenData } = await axios.post(tokenEndpoint, {
            grant_type: 'password',
            username,
            password,
            audience: '/api',
            scope: 'openid profile email',
            client_id: 'QpZtSivVQS6lwjkJ46UGgaAe1p7pXNPN',
            client_secret: 'md9Bm5B1xLR-6qPgEIK9qKmemqBRB8e2IWc1hIvmA9a3QSc1WxcV6Mx6MSMKbuLZ',
        });

        // Simply return the tokens here; isAdmin will be determined on the frontend
        res.json({
            access_token: tokenData.access_token,
            id_token: tokenData.id_token,
            expires_in: tokenData.expires_in,
            token_type: tokenData.token_type,
        });
    } catch (err) {
        console.error(err);
        res.sendStatus(400);
    }
});

export default router;
