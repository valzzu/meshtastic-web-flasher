export function downloadBlob(url: string, filename: string) {
  console.log('Downloading blob', url, filename)
  const link = document.createElement('a')
  link.href = window.URL.createObjectURL(url)
  link.download = filename

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function convertToBinaryString(bytes: Uint8Array) {
  let binaryString = ''
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i])
  }
  return binaryString
}

export async function checkIfRemoteFileExists(url: string): Promise<boolean> {
  console.log('Checking if remote file exists: ', url)
  try {
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok
  }
  catch {
    return false
  }
}

/** Format a byte count as a human-readable size (e.g. "16.0 GB"). */
export function formatBytes(bytes: number): string {
  if (!bytes) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const exp = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${(bytes / 1024 ** exp).toFixed(exp === 0 ? 0 : 1)} ${units[exp]}`
}
