// Simple play/stop logic with status updates and basic meter animation gating
const audio = document.getElementById('morse');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const statusEl = document.getElementById('status');
const meter = document.querySelector('.meter');

function setStatus(playing){
  statusEl.textContent = playing ? 'In riproduzione' : 'In attesa';
  statusEl.classList.toggle('playing', playing);
  statusEl.classList.toggle('idle', !playing);
  meter.style.opacity = playing ? 1 : 0.5;
}

setStatus(false);
meter.style.opacity = 0.5;

playBtn.addEventListener('click', async () => {
  try {
    await audio.play();
    setStatus(true);
  } catch (e) {
    console.warn('Playback prevented by browser policy:', e);
  }
});

stopBtn.addEventListener('click', () => {
  audio.pause();
  audio.currentTime = 0;
  setStatus(false);
});

audio.addEventListener('ended', () => {
  setStatus(false);
});
