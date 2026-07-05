export type LogType = 'clipboard' | 'app_usage' | 'notification' | 'url' | 'media';

export interface BaseLog {
  id: string;
  timestamp: number;
  latitude?: number;
  longitude?: number;
}

export interface TextLog extends BaseLog {
  type: 'clipboard' | 'notification';
  content: string;
  sourceApp: string;
  title?: string;
}

export interface AppInteractionLog extends BaseLog {
  type: 'app_usage';
  packageName: string;
  durationSeconds?: number;
}

export interface UrlLog extends BaseLog {
  type: 'url';
  url: string;
  title: string;
}

export interface SensorDataPoint {
  timestamp: number;
  batteryLevel: number;
  temperature: number;
  steps: number;
  lightLevel: number;
}
