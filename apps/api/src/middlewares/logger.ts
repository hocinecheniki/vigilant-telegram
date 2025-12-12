import morgan from 'morgan';

export const logger = morgan('combined', {
  skip: (req) => req.url === '/health',
});
