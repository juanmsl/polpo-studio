import { defineConfig, globalIgnores } from 'eslint/config';
import reactConfig from 'polpo-eslint-config/react';

export default defineConfig([globalIgnores(['build', '.react-router', 'node_modules']), ...reactConfig]);
