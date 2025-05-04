import createError, { HttpError } from 'http-errors';
import express, { Express, NextFunction, Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import healthcheckRouter from './routes/healthcheck';
import highscoreRouter from './routes/serviceReqTypes/score.ts';
import employeeRouter from './routes/employee';
import assignedRouter from './routes/assigned';
import servicereqsRouter from './routes/servicereqs.ts';
import patientTransportRouter from './routes/serviceReqTypes/patient-transport.ts';
import audioVisualRouter from './routes/serviceReqTypes/audio-visual-reqs.ts';
import medicalEquipmentDelivery from './routes/serviceReqTypes/medical-equipment-delivery.ts';
import maintenance from './routes/serviceReqTypes/maintenance.ts';
import sanitation from './routes/serviceReqTypes/sanitation.ts';
import security from './routes/serviceReqTypes/security.ts';
import languageInterpreter from './routes/serviceReqTypes/language-interpreter.ts';
import directoryRouter from './routes/directory';
import { API_ROUTES } from 'common/src/constants';
import graph from './routes/graph.ts';
import pathfinding from './routes/pathfinding.ts';
import mapeditor from './routes/mapeditor.ts';
import authenticator from './routes/authenticator.ts';
import checkJwt from './routes/checkJwt.ts';
import formConstructor from './routes/form-constructor.ts';
import serviceRequests from './routes/serviceReqTypes/service-requests.ts';
import * as process from 'node:process';
import { auth } from 'express-oauth2-jwt-bearer';
import feedback from './routes/feedback.ts';
const app: Express = express(); // Set up the backend
const cors = require('cors');
// Set up the backend
const allowedOrigins = ['http://localhost:3000', 'https://d1c7tggz7ivl8h.cloudfront.net'];
app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);
// Also handle preflight (OPTIONS) requests
app.options('*', cors());

//page for just localhost3001
app.get('/', (req, res) => {
    res.send('Hello, world!');
});

app.get('/authenticator', (req, res) => {
    res.send('Authenticator');
});

app.get('/checkJwt', (req, res) => {
    res.send('Checked JWT');
});

app.get('/graph', (req, res) => {
    res.send('Hello, world!');
});

app.get('/employee', (req, res) => {
    res.send('Employee Page');
});

app.get('/servicereqs', (req, res) => {
    res.send('Service Reqs Page');
});

app.get('/assigned', (req, res) => {
    res.send('Assigned Page');
});

app.get('/pathfinding', (req, res) => {
    res.send('Pathfind Page');
});

app.get('/mapeditor', (req, res) => {
    res.send('Mapeditor Page');
});

// Setup generic middlewear
app.use(
    logger('dev', {
        stream: {
            // This is a "hack" that gets the output to appear in the remote debugger :)
            write: (msg) => console.info(msg),
        },
    })
); // This records all HTTP requests

app.use(express.json()); // This processes requests as JSON
app.use(express.urlencoded({ extended: false })); // URL parser
app.use(cookieParser()); // Cookie parser
// Setup routers. ALL ROUTERS MUST use /api as a start point, or they
// won't be reached by the default proxy and prod setup

app.use(API_ROUTES.AUTHENTICATOR, authenticator); // This must be before checkJwt for authentication to work properly
app.use(API_ROUTES.HEALTHCHECK, healthcheckRouter);
app.use(API_ROUTES.SCORE, highscoreRouter);
app.use(API_ROUTES.EMPLOYEE, employeeRouter);
app.use(API_ROUTES.ASSIGNED, assignedRouter);
app.use(API_ROUTES.DIRECTORY_EXPORT, checkJwt, directoryRouter);
app.use(API_ROUTES.DIRECTORY_IMPORT, checkJwt, directoryRouter);
app.use(API_ROUTES.SERVICEREQS, checkJwt, servicereqsRouter); // checkJwt protects routes from invalid tokens
app.use(API_ROUTES.DIRECTORY, checkJwt, directoryRouter);
app.use(API_ROUTES.PATIENT_TRANSPORT, checkJwt, patientTransportRouter);
app.use(API_ROUTES.AUDIO_VISUAL_REQUESTS, checkJwt, audioVisualRouter);
app.use(API_ROUTES.MEDICAL_EQUIPMENT_DELIVERY, checkJwt, medicalEquipmentDelivery);
app.use(API_ROUTES.MAINTENANCE, checkJwt, maintenance);
app.use(API_ROUTES.SANITATION, checkJwt, sanitation);
app.use(API_ROUTES.SECURITY, checkJwt, security);
app.use(API_ROUTES.LANGUAGE_INTERPRETER, checkJwt, languageInterpreter);
app.use(API_ROUTES.GRAPH, checkJwt, graph);
app.use(API_ROUTES.PATHFINDING, checkJwt, pathfinding);
app.use(API_ROUTES.MAPEDITOR, checkJwt, mapeditor);
app.use(API_ROUTES.SERVICE_REQUEST, serviceRequests);
app.use(API_ROUTES.FORM_CONSTRUCTOR, formConstructor);
app.use(API_ROUTES.FEEDBACK, feedback);

//app.use(API_ROUTES.EMPLOYEE, employeeRouter);

/**
 * Catch all 404 errors, and forward them to the error handler
 */
app.use((req: Request, res: Response, next: NextFunction) => {
    // Have the next (generic error handler) process a 404 error
    next(createError(404));
});

app.use('/healthcheck', function (req, res): void {
    res.sendStatus(200);
});

/*
if (!process.env['VITETEST']) {
    app.use(
        auth({
            audience: '/api',
            issuerBaseURL: 'https://dev-v7f72xspedgptxsi.us.auth0.com/',
            tokenSigningAlg: 'RS256',
        })
    );
}

 */

/**
 * Generic error handler
 */
app.use((err: HttpError, req: Request, res: Response) => {
    // Provide the error message
    res.statusMessage = err.message;

    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Reply with the error
    res.status(err.status || 500);
});

// Export the backend, so that www.ts can start it
export default app;
