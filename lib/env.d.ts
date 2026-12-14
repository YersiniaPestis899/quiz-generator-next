declare global {
  namespace NodeJS {
    interface ProcessEnv {
      AWS_ROLE_ARN: string;
      NEXT_PUBLIC_SUPABASE_URL: string;
      NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
      NEXT_PUBLIC_SITE_URL?: string;
    }
  }

  interface Window {
    ENV_VARS?: {
      SITE_URL: string;
      SUPABASE_URL: string;
      SUPABASE_ANON_KEY: string;
      NODE_ENV: string;
    };
  }
}