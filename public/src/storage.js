const profileKey = 'silk.profile.v1'
let storageError = false

function loadProfile() {
  if(window.silkCloud) return window.silkCloud.profile
  const defaults = { fav: [], owned: [], sent: [], look: 'Broche de saphir' }
  try {
    const raw = localStorage.getItem(profileKey) ?? localStorage.getItem('silkDemo')
    if (!raw) return defaults
    const saved = JSON.parse(raw)
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw Error('Profil invalide')
    for (const prop of ['fav','owned','sent']) {
      if (!Array.isArray(saved[prop])) saved[prop] = []
    }
    return {...defaults, ...saved}
  } catch {
    storageError = true
    return defaults
  }
}

function persist() {
  if(window.silkCloud) return window.silkCloud.queue(save)
  if (storageError) return
  try {
    localStorage.setItem(profileKey, JSON.stringify(save))
  } catch {
    storageError = true
  }
}
