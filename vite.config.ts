
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    
    // helper to clean keys
    const cleanKey = (key: string | undefined) => {
      if (!key) return undefined;
      const k = key.trim();
      if (k === '' || k === 'GEMINI_API_KEY' || k === 'API_KEY' || k.includes('YOUR_API_KEY')) return undefined;
      return k;
    };

    const apiKey = cleanKey(process.env.API_KEY) || 
                   cleanKey(process.env.GEMINI_API_KEY) || 
                   cleanKey(env.API_KEY) || 
                   cleanKey(env.GEMINI_API_KEY);

    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': apiKey ? JSON.stringify(apiKey) : 'undefined',
        // Injecting Supabase keys from .env or environment
        'process.env.VITE_SUPABASE_URL': JSON.stringify(env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL || ''),
        'process.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(env.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || ''),
      },
      resolve: {
        alias: {
          '@': path.resolve('.'),
        }
      }
    };
});
