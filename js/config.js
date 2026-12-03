// Shared runtime settings. The UI replaces `sink` to capture what the domain logs.
export const config = {
  sink: () => {},
  rd04Enabled: true, // switch used by the traceability experiment (RD04 = cancel only before start)
};

export const log = (text) => config.sink(text);
