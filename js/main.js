(() => {
  'use strict';
  const audio = document.getElementById('audio');
  const play = document.getElementById('play');
  const icon = document.getElementById('play-icon');
  const label = document.getElementById('play-label');
  const seek = document.getElementById('seek');
  const waveSeek = document.getElementById('wave-seek');
  const display = document.querySelector('.wave-display');
  const elapsed = document.getElementById('elapsed');
  const duration = document.getElementById('duration');
  const error = document.getElementById('audio-error');
  const playPath = 'M8 5.5 19 12 8 18.5Z';
  const pausePath = 'M7 5H10V19H7Z M14 5H17V19H14Z';

  function formatTime(seconds) {
    const total = Math.max(0, Math.floor(seconds || 0));
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  function updatePosition() {
    const length = Number.isFinite(audio.duration) ? audio.duration : 180;
    const position = audio.currentTime || 0;
    const percent = Math.min(100, position / length * 100);
    seek.value = waveSeek.value = String(position);
    seek.style.setProperty('--progress', percent + '%');
    display.style.setProperty('--played', percent + '%');
    elapsed.textContent = formatTime(position);
    seek.setAttribute('aria-valuetext', formatTime(position));
    waveSeek.setAttribute('aria-valuetext', formatTime(position));
  }

  function updateDuration() {
    if (!Number.isFinite(audio.duration)) return;
    seek.max = waveSeek.max = String(audio.duration);
    duration.textContent = formatTime(audio.duration);
    updatePosition();
  }

  function updatePlayback() {
    const playing = !audio.paused && !audio.ended;
    play.setAttribute('aria-label', playing ? '일시 정지' : '재생');
    icon.setAttribute('d', playing ? pausePath : playPath);
    label.textContent = playing ? '재생 중' : '트랙 재생';
  }

  function seekTo(value) {
    const target = Number(value);
    if (Number.isFinite(target)) {
      audio.currentTime = Math.max(0, Math.min(target, Number.isFinite(audio.duration) ? audio.duration : 180));
      updatePosition();
    }
  }

  play.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (audio.ended) audio.currentTime = 0;
    try {
      error.hidden = true;
      await audio.play();
    } catch (exception) {
      if (exception.name !== 'AbortError') error.hidden = false;
      updatePlayback();
    }
  });
  seek.addEventListener('input', () => seekTo(seek.value));
  waveSeek.addEventListener('input', () => seekTo(waveSeek.value));
  audio.addEventListener('loadedmetadata', updateDuration);
  audio.addEventListener('durationchange', updateDuration);
  audio.addEventListener('timeupdate', updatePosition);
  audio.addEventListener('seeked', updatePosition);
  ['play', 'pause', 'ended'].forEach(event => audio.addEventListener(event, updatePlayback));
  audio.addEventListener('error', () => {
    error.hidden = false;
    updatePlayback();
  });

  audio.controls = false;
  audio.hidden = true;
  document.documentElement.classList.add('player-ready');
  updateDuration();
  updatePosition();
  updatePlayback();
})();
