declare namespace NodeJS {
    interface ProcessEnv {
       //types of envs
        NODE_ENV: 'development' | 'staging' | 'production';
        REACT_APP_API_URL: string;
    }
}