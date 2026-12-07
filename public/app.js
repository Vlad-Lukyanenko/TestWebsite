(() => {
  const pingBtn = document.getElementById('ping-btn');
  const btnText = pingBtn?.querySelector('.btn-text');
  const headerEnv = document.getElementById('header-env');
  const infoEnv = document.getElementById('info-env');
  const infoHostname = document.getElementById('info-hostname');
  const infoUptime = document.getElementById('info-uptime');
  const infoLatency = document.getElementById('info-latency');

  if (!pingBtn) return;

  async function pingServer() {
    pingBtn.disabled = true;
    pingBtn.classList.add('is-loading');
    if (btnText) btnText.textContent = 'Pinging...';
    infoLatency.className = 'telemetry-value mono';
    infoLatency.textContent = 'Requesting...';

    const startedAt = performance.now();

    try {
      const response = await fetch('/api/info', { cache: 'no-store' });
      const elapsedMs = Math.max(1, Math.round(performance.now() - startedAt));

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (headerEnv) headerEnv.textContent = data.envLabel;
      infoEnv.textContent = data.envLabel;
      infoHostname.textContent = data.hostname;
      infoHostname.title = data.hostname;
      infoUptime.textContent = data.uptime;
      infoLatency.textContent = `200 OK · ${elapsedMs} ms`;
      infoLatency.classList.add('ok');
    } catch (error) {
      infoLatency.textContent = `Error (${error.message})`;
      infoLatency.classList.add('error');
    } finally {
      pingBtn.disabled = false;
      pingBtn.classList.remove('is-loading');
      if (btnText) btnText.textContent = 'Ping Server';
    }
  }

  pingBtn.addEventListener('click', pingServer);
})();
