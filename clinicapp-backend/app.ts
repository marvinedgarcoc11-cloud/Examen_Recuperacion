import express from 'express';
import cors from 'cors';
import doctorRoutes from './src/interfaces/routes/doctorRoutes';
import citaRoutes from './src/interfaces/routes/citaRoutes';

const app = express();

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

app.use('/api/doctores', doctorRoutes);
app.use('/api/citas', citaRoutes);

export default app;