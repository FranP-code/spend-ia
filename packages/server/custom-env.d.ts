declare global {
  namespace NodeJS {
    interface ProcessEnv {
      JWT_SECRET: string;
      MONGO_URI: string;
      NODE_ENV: 'development' | 'production' | 'test';
    }
  }
}

export {};
