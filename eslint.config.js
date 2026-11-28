import { defineConfig, globalIgnores } from 'eslint/config';
import reactConfig from 'polpo-eslint-config/react';

export default defineConfig([globalIgnores(['dist', 'node_modules']), ...reactConfig]);
