import { TextLog, SensorDataPoint } from './types';

export const mockTextLogs: TextLog[] = [
  {
    id: '1',
    type: 'clipboard',
    timestamp: Date.now() - 1000 * 60 * 5,
    content: 'https://github.com/google/generative-ai-docs',
    sourceApp: 'com.android.chrome',
    latitude: 5.485,
    longitude: 7.035,
  },
  {
    id: '2',
    type: 'notification',
    timestamp: Date.now() - 1000 * 60 * 30,
    content: 'Meeting with the design team in 10 minutes.',
    sourceApp: 'com.google.android.calendar',
    title: 'Upcoming Event',
  },
  {
    id: '3',
    type: 'clipboard',
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    content: 'Can you help me refine the AI agentic workflows?',
    sourceApp: 'com.whatsapp',
  },
  {
    id: '4',
    type: 'notification',
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    content: 'Your ride is arriving soon.',
    sourceApp: 'com.ubercab',
    title: 'Uber',
  },
];

export const generateSensorData = (): SensorDataPoint[] => {
  const data: SensorDataPoint[] = [];
  let battery = 100;
  let steps = 0;
  
  for (let i = 24; i >= 0; i--) {
    const time = Date.now() - i * 1000 * 60 * 60;
    battery = Math.max(0, battery - Math.random() * 5);
    steps += Math.floor(Math.random() * 500);
    
    data.push({
      timestamp: time,
      batteryLevel: battery,
      temperature: 30 + Math.random() * 5,
      steps: steps,
      lightLevel: Math.random() * 1000,
    });
  }
  
  return data;
};

export const mockSensorData = generateSensorData();
