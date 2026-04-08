import {datadogLogs} from '@datadog/browser-logs';
import {getEnvironmentVariable} from 'Utility/document';

const PRODUCTION_ENVIRONMENTS: ('production' | 'staging' | 'master')[] = [
  'production',
  'staging',
  'master',
];

export const initDatadog = (): void => {
  // Initializer for tracking browser logs sent to DataDog, can be found at https://app.datadoghq.com logs sidebar, frontend service
  if (
    PRODUCTION_ENVIRONMENTS.includes(
      getEnvironmentVariable('env') as 'production' | 'staging' | 'master'
    )
  ) {
    datadogLogs.init({
      clientToken: getEnvironmentVariable('SVELTE_APP_DATADOG_TOKEN'),
      site: 'datadoghq.com',
      env: getEnvironmentVariable('env'),
      service: 'dm-app-frontend',
      forwardErrorsToLogs: true,
      sampleRate: 100,
    });
  }
};
