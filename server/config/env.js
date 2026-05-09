import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = ['PORT', 'MONGO_URI'];

const validateEnv = () => {
  const missingVars = requiredEnvVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    console.error(`✗ Missing environment variables: ${missingVars.join(', ')}`);
    process.exit(1);
  }

  console.log('✓ Environment variables validated');
};

export default validateEnv;
