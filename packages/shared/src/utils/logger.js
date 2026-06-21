const LOG_LEVELS = Object.freeze({
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
});

const currentLevel =
  LOG_LEVELS[process.env.LOG_LEVEL?.toLowerCase()] ?? LOG_LEVELS.info;

/**
 * Lightweight structured logger for all services.
 */
function formatMessage(level, service, message, meta) {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    service,
    message,
  };

  if (meta !== undefined && meta !== null) {
    entry.meta = meta;
  }

  return JSON.stringify(entry);
}

/**
 * @param {string} serviceName
 */
export function createLogger(serviceName) {
  const log = (level, message, meta) => {
    if (LOG_LEVELS[level] > currentLevel) return;

    const output = formatMessage(level, serviceName, message, meta);

    if (level === 'error') {
      console.error(output);
    } else if (level === 'warn') {
      console.warn(output);
    } else {
      console.log(output);
    }
  };

  return {
    error: (message, meta) => log('error', message, meta),
    warn: (message, meta) => log('warn', message, meta),
    info: (message, meta) => log('info', message, meta),
    debug: (message, meta) => log('debug', message, meta),
  };
}

export const logger = createLogger('shared');
