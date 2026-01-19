#!/usr/bin/env node

/**
 * Trevixa Development Server Startup Script
 * 
 * This script starts both the frontend and backend development servers
 * Usage: npm run dev:all
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = __dirname;
const SERVER_DIR = path.join(ROOT_DIR, 'server');

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(prefix, message, color = colors.reset) {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`${color}[${timestamp}] ${prefix}: ${message}${colors.reset}`);
}

function startServer(name, dir, command, args, color) {
  return new Promise((resolve) => {
    const process = spawn(command, args, {
      cwd: dir,
      stdio: 'inherit',
      shell: true
    });

    process.on('error', (error) => {
      log(name, `Failed to start: ${error.message}`, colors.red);
      resolve(false);
    });

    process.on('exit', (code) => {
      if (code === 0) {
        log(name, 'Stopped gracefully', color);
      } else {
        log(name, `Stopped with code ${code}`, colors.red);
      }
      resolve(true);
    });

    // Signal handler
    process.on('SIGTERM', () => {
      process.kill('SIGTERM');
    });
  });
}

async function main() {
  console.log(`
${colors.cyan}${colors.bright}╔════════════════════════════════════════════╗${colors.reset}
${colors.cyan}${colors.bright}║  🚀 Trevixa Development Environment        ║${colors.reset}
${colors.cyan}${colors.bright}╚════════════════════════════════════════════╝${colors.reset}

${colors.green}✓${colors.reset} Starting backend server...
${colors.green}✓${colors.reset} Starting frontend server...

${colors.yellow}💡 Tips:${colors.reset}
  - Frontend: http://localhost:8080
  - Backend:  http://localhost:5000
  - API Docs: http://localhost:5000/api/health

${colors.dim}Press Ctrl+C to stop all servers${colors.reset}
`);

  const processes = [
    {
      name: 'BACKEND',
      dir: SERVER_DIR,
      command: 'npm',
      args: ['run', 'dev'],
      color: colors.blue
    },
    {
      name: 'FRONTEND',
      dir: ROOT_DIR,
      command: 'npm',
      args: ['run', 'dev'],
      color: colors.green
    }
  ];

  // Handle Ctrl+C
  process.on('SIGINT', () => {
    console.log(`\n${colors.yellow}⚠ Shutting down servers...${colors.reset}`);
    process.exit(0);
  });

  // Start all servers in parallel
  try {
    await Promise.all(
      processes.map(p => startServer(p.name, p.dir, p.command, p.args, p.color))
    );
  } catch (error) {
    console.error(`${colors.red}✗ Error starting servers:${colors.reset}`, error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(`${colors.red}✗ Fatal error:${colors.reset}`, error);
  process.exit(1);
});
