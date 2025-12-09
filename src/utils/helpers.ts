// General helper functions

/**
 * Capitalizes the first letter of a string
 */
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Formats temperature with unit
 */
export const formatTemperature = (temp: number, unit: string): string => {
  const symbol = unit === 'metric' ? '°C' : unit === 'imperial' ? '°F' : 'K';
  return `${Math.round(temp)}${symbol}`;
};

/**
 * Formats wind speed with unit
 */
export const formatWindSpeed = (speed: number, unit: string): string => {
  const unitText = unit === 'metric' ? 'm/s' : unit === 'imperial' ? 'mph' : 'm/s';
  return `${speed.toFixed(1)} ${unitText}`;
};

/**
 * Converts timestamp to readable date
 */
export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString();
};

/**
 * Converts timestamp to readable time
 */
export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString();
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
