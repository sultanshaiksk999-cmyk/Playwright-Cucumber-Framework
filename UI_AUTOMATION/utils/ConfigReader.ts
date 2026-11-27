import * as fs from 'fs';
import * as path from 'path';

export class ConfigReader {

    static getConfig() {

        const configPath = path.resolve(
            process.cwd(),
            'UI_AUTOMATION/config/config.json'
        );

        const configData = fs.readFileSync(configPath, 'utf-8');

        const config = JSON.parse(configData);

        const environment = process.env.ENV || 'QA';

        // Validate environment
        if (!config[environment]) {
            throw new Error(`Invalid environment: ${environment}`);
        }

        return config[environment];
    }
}