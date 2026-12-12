
    // Load today's stats
    chrome.storage.local.get(['appData'], (result) => {
      if (result.appData && result.appData.timeLogs) {
        const today = new Date().toDateString();
        const todayLogs = result.appData.timeLogs.filter(log => 
          new Date(log.date).toDateString() === today
        );

        const totalMinutes = todayLogs.reduce((sum, log) => sum + log.duration, 0);
        const hours = Math.floor(totalMinutes / 60);

        document.getElementById('sessions-today').textContent = todayLogs.length;
        document.getElementById('time-today').textContent = `${hours}h`;
      }
    });

    function goBack() {
      window.history.back();
    }

document.getElementById('go-back').addEventListener('click', event => { event.preventDefault(); goBack(); });
