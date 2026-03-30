import { Injectable, Logger } from '@nestjs/common';
import { exec } from 'child_process';

@Injectable()
export class CommandService {
  private readonly logger = new Logger(CommandService.name);

  async launchCommand(command: string): Promise<string> {
    this.logger.debug(`Launching command: ${command}`);
    return new Promise((resolve, reject) => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          this.logger.error(`Command failed: ${error.message}`);
          reject(error);
        }
        resolve(stdout);
      });
    });
  }

  async executeHealthCheck(): Promise<boolean> {
    const result = await this.launchCommand('curl -s http://localhost:3000/health');
    return result.includes('ok');
  }
}