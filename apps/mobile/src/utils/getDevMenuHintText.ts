export function getDevMenuHintText(platform: string, isDevice: boolean) {
  if (platform === 'web') {
    return 'use browser devtools';
  }

  if (isDevice) {
    return 'shake device or press m in terminal';
  }

  const shortcut = platform === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return `press ${shortcut}`;
}
