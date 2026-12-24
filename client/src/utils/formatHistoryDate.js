/**
 * Format a history timestamp in Eastern Time (EST/EDT via America/New_York).
 * @param {string|Date|number} dateString
 * @returns {string}
 */
const formatHistoryDate = (dateString) => {
  if (dateString == null || dateString === '') {
    return ''
  }

  return new Date(dateString).toLocaleString('en-US', {
    timeZone: 'America/New_York',
  })
}

export default formatHistoryDate
