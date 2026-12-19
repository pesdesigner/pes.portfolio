const romanNumerals = new Set([
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
])

export function formatProjectTitle(projectTitle) {
  if (!projectTitle) {
    return ''
  }

  return projectTitle
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const normalizedWord = word.toUpperCase()

      if (romanNumerals.has(normalizedWord)) {
        return normalizedWord
      }

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}
