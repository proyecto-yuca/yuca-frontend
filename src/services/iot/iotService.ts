interface IotCommandResponse {
  ok: boolean;
  accion?: 'on' | 'off';
  salida?: number;
  payload?: string;
  error?: string;
}

const iotService = {
  async sendCommand(iotToken: string, action: 'on' | 'off'): Promise<IotCommandResponse> {
    try {
      const response = await fetch('https://10.8.0.2/node-red/comando', {
        method: 'POST',
        headers: {
          'X-Control-Token': iotToken,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ accion: action }),
      });

      const data = (await response.json()) as IotCommandResponse;

      if (!response.ok) {
        throw new Error(data.error || `Error: ${response.statusText}`);
      }

      return data;
    } catch (error) {
      throw error instanceof Error ? error : new Error('Error desconocido al comunicarse con IoT');
    }
  },

  async turnOn(iotToken: string): Promise<IotCommandResponse> {
    return this.sendCommand(iotToken, 'on');
  },

  async turnOff(iotToken: string): Promise<IotCommandResponse> {
    return this.sendCommand(iotToken, 'off');
  },
};

export default iotService;
