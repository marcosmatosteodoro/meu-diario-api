// import 'newrelic'; // Comentado até configurar a license key
import app from './app.js';
import Constants from './utilities/constants.js';

console.log('Environment Check:', {
  NODE_ENV: process.env.NODE_ENV,
  HAS_DATABASE_URL: !!process.env.DATABASE_URL,
  HAS_JWT_SECRET: !!process.env.JWT_SECRET_TOKEN
});

console.log('Constants check:', {
  env: Constants.env,
  envCheck: Constants.envCheck,
  isProduction: Constants.isProduction,
  serviceName: Constants.serviceName,
  port: Constants.port,
  jwtSecret: Constants.jwtSecret,
  jwtRefreshSecret: Constants.jwtRefreshSecret,
  accessExp: Constants.accessExp,
  refreshExp: Constants.refreshExp
});

// Iniciar o servidor
app.listen(Constants.port || 3000, () => {
  console.log(
    `Servidor ${Constants.serviceName} iniciado com sucesso na porta ${Constants.port || 3000}`
  );
});
