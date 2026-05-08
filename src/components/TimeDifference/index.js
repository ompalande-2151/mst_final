export const formatDate = (timestamp) => {
  /**
   * Format an ISO 8601 timestamp into "YYYY.M.D" format.
   *
   * Args:
   *     timestamp (string): A timestamp in ISO 8601 format (e.g., "2025-01-22T13:48:57.373Z").
   *
   * Returns:
   *     string: The formatted date string.
   */
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = date.getMonth() + 1; // Months are 0-based
  const day = date.getDate();
  return `${year}.${month}.${day}`;
};

export const timeDifference = (timestamp) => {
  /**
   * Calculate the difference between the current time and a given timestamp.
   *
   * Args:
   *     timestamp (string): A timestamp in ISO 8601 format (e.g., "2025-01-22T13:48:57.373Z").
   *
   * Returns:
   *     string: The difference in years, days, hours, or minutes.
   */
  // Parse the input timestamp
  const inputTime = new Date(timestamp);

  // Get the current time
  const currentTime = new Date();

  // Calculate the time difference in seconds
  const timeDiff = (currentTime - inputTime) / 1000;

  // Determine the most appropriate unit for the time difference
  if (timeDiff < 60) {
    return 'just now';
  } else if (timeDiff < 3600) {
    const minutes = Math.floor(timeDiff / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (timeDiff < 86400) {
    const hours = Math.floor(timeDiff / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (timeDiff < 31536000) {
    const days = Math.floor(timeDiff / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(timeDiff / 31536000);
    return `${years} year${years > 1 ? 's' : ''} ago`;
  }
};
