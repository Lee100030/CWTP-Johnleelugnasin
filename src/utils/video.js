export function parseVideoSource(url = '', sourceType = '') {
  const value = url.trim()
  if (!value) {
    return { kind: 'empty', src: '' }
  }

  const youtube = value.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
  )
  if (youtube) {
    return { kind: 'embed', src: `https://www.youtube.com/embed/${youtube[1]}` }
  }

  const vimeo = value.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) {
    return { kind: 'embed', src: `https://player.vimeo.com/video/${vimeo[1]}` }
  }

  const drive = value.match(/drive\.google\.com\/file\/d\/([^/]+)/)
  if (drive) {
    return { kind: 'embed', src: `https://drive.google.com/file/d/${drive[1]}/preview` }
  }

  if (
    sourceType === 'file' ||
    value.startsWith('/') ||
    value.startsWith('blob:') ||
    /\.(mp4|webm|ogg|mov)(\?|$)/i.test(value) ||
    value.includes('firebasestorage.googleapis.com')
  ) {
    return { kind: 'file', src: value }
  }

  return { kind: 'embed', src: value }
}
