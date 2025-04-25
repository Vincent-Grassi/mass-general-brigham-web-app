import express, { Router, Request, Response, NextFunction } from 'express';
import axios from 'axios';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.post('/', async function (req: Request, res: Response) {
    {
        const { username, password } = req.body;
        const tokenEndpoint = `https://dev-v7f72xspedgptxsi.us.auth0.com/oauth/token`;
        try {
            const { data } = await axios.post(tokenEndpoint, {
                grant_type: 'password',
                username,
                password,
                scope: 'openid profile email',
                client_id: 'QpZtSivVQS6lwjkJ46UGgaAe1p7pXNPN',
                client_secret: 'md9Bm5B1xLR-6qPgEIK9qKmemqBRB8e2IWc1hIvmA9a3QSc1WxcV6Mx6MSMKbuLZ',
            });
            res.json({
                access_token: data.access_token,
                id_token: data.id_token,
                expires_in: data.expires_in,
                token_type: data.token_type,
            });
        } catch (err) {
            console.log(err);
            res.send(400);
        }
    }
});

export default router;
