// Durable countdown. A saved session identity makes completion safe to replay.
const FocusTimer = {
  async handle(action, request = {}) {
    return navigator.locks.request('focusbill-timer', async () => {
      const saved = await chrome.storage.local.get('timerState');
      let state = saved.timerState || { isRunning: false, isPaused: false, currentTime: 1500, sessionDuration: 1500 };
      const now = Date.now();
      if (state.isRunning && !state.sessionId) {
        state.sessionId = `legacy-${state.startTime}`;
        state.startedAt = state.startTime;
        await chrome.storage.local.set({ timerState: state });
      }
      if (state.isRunning && !state.isPaused) {
        state.endTime ||= state.startTime + state.sessionDuration * 1000;
        state.currentTime = Math.max(0, Math.ceil((state.endTime - now) / 1000));
      }
      let elapsedMinutes = 0;
      const complete = state.isRunning && !state.isPaused && state.currentTime === 0;
      if (state.isRunning && (complete || action === 'stopTimer' || action === 'resetTimer')) {
        const seconds = Math.max(0, Math.min(state.sessionDuration, state.sessionDuration - state.currentTime));
        elapsedMinutes = seconds / 60;
        const snapshot = { ...state };
        // Commit the log before clearing timer state. Replaying after interruption is harmless.
        if (seconds > 0 && snapshot.sessionType !== 'break' && snapshot.client) {
          await FocusStore.transaction(data => {
            if (!data.timeLogs.some(log => String(log.id) === snapshot.sessionId)) {
              data.billingVersion = 2;
              data.timeLogs.push({ id: snapshot.sessionId, date: new Date(snapshot.startedAt || snapshot.startTime).toISOString(),
                client: snapshot.client, project: snapshot.project || '', task: snapshot.task || '',
                duration: elapsedMinutes, sessionType: 'work', billable: true, billingReviewed: true,
                updated_at: new Date(now).toISOString() });
            }
          });
        }
        state = { ...state, isRunning: false, isPaused: false, startTime: null, endTime: null, currentTime: state.sessionDuration };
        await chrome.storage.local.set({ timerState: state, blockingState: { enabled: false, sites: [] } });
        await chrome.alarms.clear('timerDeadline');
        chrome.action.setBadgeText({ text: '' });
        if (complete) chrome.notifications.create({ type: 'basic', iconUrl: 'icons/icon128.png', title: 'FocusBill session complete',
          message: snapshot.sessionType === 'break' ? 'Break finished. No billable time recorded.' : 'Work saved. Review it in Sessions.' });
      }
      if (action === 'startTimer' && !state.isRunning) {
        const duration = Number(request.sessionDuration);
        if (!Number.isFinite(duration) || duration <= 0 || duration > 7200) throw new Error('Choose a duration between 1 second and 120 minutes.');
        state = { sessionId: crypto.randomUUID(), startedAt: now, isRunning: true, isPaused: false,
          startTime: now, endTime: now + duration * 1000, sessionDuration: duration, currentTime: duration,
          sessionType: request.sessionType === 'break' ? 'break' : 'work', client: String(request.client || ''),
          project: String(request.project || ''), task: String(request.task || '').slice(0, 500) };
      } else if (action === 'pauseTimer' && state.isRunning) {
        state.isPaused = !state.isPaused;
        if (!state.isPaused) {
          state.startTime = now - (state.sessionDuration - state.currentTime) * 1000;
          state.endTime = now + state.currentTime * 1000;
        }
      }
      await chrome.storage.local.set({ timerState: state });
      if (state.isRunning && !state.isPaused) {
        await chrome.alarms.create('timerDeadline', { when: state.endTime });
        chrome.action.setBadgeText({ text: `${Math.ceil(state.currentTime / 60)}m` });
      } else await chrome.alarms.clear('timerDeadline');
      return { success: true, timerState: state, isPaused: state.isPaused, elapsedMinutes };
    });
  }
};
