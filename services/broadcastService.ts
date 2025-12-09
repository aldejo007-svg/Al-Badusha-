
export const CHANNELS = {
  DATA_UPDATE: 'AL_BADHUSHA_DATA_UPDATE'
};

export const BroadcastService = {
  channel: new BroadcastChannel(CHANNELS.DATA_UPDATE),

  notify: (storeName: string) => {
    BroadcastService.channel.postMessage({ type: 'UPDATE', store: storeName });
  },

  subscribe: (callback: (storeName: string) => void) => {
    const handler = (event: MessageEvent) => {
      if (event.data && event.data.type === 'UPDATE') {
        callback(event.data.store);
      }
    };
    BroadcastService.channel.addEventListener('message', handler);
    return () => BroadcastService.channel.removeEventListener('message', handler);
  }
};
