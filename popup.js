const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
           || navigator.userAgent.indexOf('Mac') !== -1;
const modKey = isMac ? 'Cmd' : 'Ctrl';

const hotkeys = [
  { label: 'Remove all markdown from input', keys: [modKey, 'Shift', 'X'] },
  { label: 'Expand input box', keys: [modKey, '.'] },
  { label: 'Copy task text', keys: [modKey, "'"] },
  { label: 'Replace weird characters in input', keys: [modKey, 'M'] },
  { label: 'Go to top in topic', keys: ['g'] },
  { label: 'Open chat', keys: ['c'] },
  { label: 'Open notifications', keys: ['n'] },
  { label: 'Open subjects', keys: ['s'] },
  { label: 'Open schedule', keys: ['t'] },
  { label: 'Go to Home Screen', keys: ['h'] },
  { label: 'Open grades', keys: ['b'] },
  { label: 'Go back', keys: ['q'] },
  { label: 'Select "time to start"', keys: ['d'] },
  { label: 'Select "reworking"', keys: ['a'] },
  { label: 'Jump to subject by name', keys: [':'] },
];

const container = document.getElementById('hotkeyList');

hotkeys.forEach((hotkey, index) => {
  // Add separator before single-key shortcuts (from "Go to top" onward)
  if (index === 4) {
    const sep = document.createElement('div');
    sep.className = 'separator';
    container.appendChild(sep);
  }

  const row = document.createElement('div');
  row.className = 'hotkey-row';

  const label = document.createElement('span');
  label.className = 'hotkey-label';
  label.textContent = hotkey.label;

  const keysWrap = document.createElement('span');
  keysWrap.className = 'hotkey-keys';

  hotkey.keys.forEach((key, i) => {
    if (i > 0) {
      const plus = document.createElement('span');
      plus.className = 'plus';
      plus.textContent = '+';
      keysWrap.appendChild(plus);
    }
    const kbd = document.createElement('kbd');
    kbd.textContent = key;
    keysWrap.appendChild(kbd);
  });

  row.appendChild(label);
  row.appendChild(keysWrap);
  container.appendChild(row);
});
