import { EnvironmentType } from './environmentType';

export interface AppConfiguration {
    environment: EnvironmentType;
    isDevelopment: boolean;
}
