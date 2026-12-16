const getEventsFromResponse = (payload) => {
  if (!payload || payload.success !== true || !Array.isArray(payload.data)) {
    return [];
  }
  return payload.data;
};

const getEventListState = ({ loading, events = [], error = false }) => {
  if (loading) return 'loading';
  if (error) return 'error';
  if (events.length === 0) return 'empty';
  return 'ready';
};

module.exports = { getEventsFromResponse, getEventListState };
