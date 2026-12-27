// One recording contains a blip, a rising sweep, a sparkle and a reversed sweep.
// Each cue selects an offset and duration (seconds), playback speed and gain.
const cues = {
  tap:       [0,   0.1, 0.78, 0.40],
  warning:   [0,   0.1, 0.65, 0.45],
  urgent:    [0,   0.1, 1.00, 0.55],
  launch:    [0.1, 0.5, 1.00, 0.60],
  correct:   [0.1, 0.5, 1.85, 0.48],
  supernova: [0.6, 0.6, 0.85, 0.78],
  orbit:     [0.6, 0.6, 1.12, 0.60],
  reject:    [1.2, 0.5, 2.15, 0.37],
  miss:      [1.2, 0.5, 0.95, 0.52]
};

export function createEffects(url) {
  let context, recording, current;
  let sequence = 0;

  function stop() {
    sequence++;
    if (!current) return;
    const now = context.currentTime;
    current.volume.gain.setTargetAtTime(0, now, 0.003);
    current.source.stop(now + 0.015);
    current = null;
  }

  async function play(name) {
    if (document.hidden || !window.AudioContext) return;
    stop();
    const request = sequence;
    try {
      // The first cue is started by a click or keypress, also on mobile.
      context ??= new AudioContext();
      if (context.state !== 'running') await context.resume();
      recording ??= fetch(url).then(response => response.arrayBuffer())
        .then(bytes => context.decodeAudioData(bytes));
      const buffer = await recording;
      if (sequence !== request || document.hidden) return;

      const [offset, length, rate, gain] = cues[name];
      const source = context.createBufferSource();
      const volume = context.createGain();
      source.buffer = buffer;
      source.playbackRate.value = rate;
      volume.gain.value = gain;
      source.connect(volume).connect(context.destination);
      current = { source, volume };
      source.onended = () => {
        if (current?.source === source) current = null;
      };
      source.start(0, offset, length);
    } catch {
      // Sound is optional. A failed fetch can be retried on the next cue.
      recording = null;
    }
  }

  return { play, stop };
}
