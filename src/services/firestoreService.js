import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore'
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage'
import { auth, db, firebaseReady, storage } from '../config/firebase.js'
import {
  missionSupport as seedSupport,
  missionTimeline as seedTimeline,
  profile as seedProfile,
  siteContent as seedSiteContent,
  youthCampVideos as seedVideos,
} from '../data/seedData.js'

function sortByOrder(items) {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

function mapDocs(snapshot) {
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }))
}

function unavailable(action) {
  return {
    ok: false,
    error: `Firebase is not connected, so ${action} is unavailable. Add VITE_FIREBASE_* keys to .env.local.`,
  }
}

function requireAdmin() {
  if (!firebaseReady || !db) {
    return unavailable('this change')
  }
  if (!auth?.currentUser) {
    return { ok: false, error: 'Sign in as the admin user before saving changes.' }
  }
  return null
}

async function readCollection(name, seed) {
  if (!db) {
    return sortByOrder(seed)
  }

  try {
    const snapshot = await getDocs(query(collection(db, name), orderBy('order')))
    if (snapshot.empty) {
      return sortByOrder(seed)
    }
    return sortByOrder(mapDocs(snapshot))
  } catch (error) {
    console.warn(`Could not load ${name} from Firestore. Using local seed data.`, error)
    return sortByOrder(seed)
  }
}

export function isFirebaseReady() {
  return firebaseReady
}

async function getMainDoc(collectionName, seed) {
  if (!db) {
    return seed
  }

  try {
    const snapshot = await getDoc(doc(db, collectionName, 'main'))
    if (!snapshot.exists()) {
      return seed
    }
    return {
      ...seed,
      id: snapshot.id,
      ...snapshot.data(),
    }
  } catch (error) {
    console.warn(`Could not load ${collectionName} from Firestore. Using local seed data.`, error)
    return seed
  }
}

export async function getProfile() {
  const profile = await getMainDoc('profile', seedProfile)
  return {
    ...profile,
    coverUrl: profile.coverUrl || seedProfile.coverUrl,
  }
}

export async function getSiteContent() {
  return getMainDoc('siteContent', seedSiteContent)
}

export async function saveSiteContent(data) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const payload = { ...seedSiteContent, ...data, id: 'main' }
    await setDoc(doc(db, 'siteContent', 'main'), payload, { merge: true })
    return { ok: true, data: payload }
  } catch (error) {
    console.warn('Could not save site content.', error)
    return { ok: false, error: 'The landing page text could not be saved to Firestore.' }
  }
}

export async function getMissionSupport() {
  const support = await getMainDoc('missionSupport', seedSupport)
  return {
    ...support,
    bank: {
      ...seedSupport.bank,
      ...(support.bank || {}),
    },
  }
}

export async function saveMissionSupport(data) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const payload = {
      ...seedSupport,
      ...data,
      id: 'main',
      goalPesos: Number(data.goalPesos) || seedSupport.goalPesos,
      currentAmount: Number(data.currentAmount) || 0,
      partnersNeeded: Number(data.partnersNeeded) || seedSupport.partnersNeeded,
      partnersFilled: Number(data.partnersFilled) || 0,
      partnerAmount: Number(data.partnerAmount) || seedSupport.partnerAmount,
      bank: {
        ...seedSupport.bank,
        ...(data.bank || {}),
      },
      payments: Array.isArray(data.payments) ? data.payments : seedSupport.payments,
    }
    await setDoc(doc(db, 'missionSupport', 'main'), payload, { merge: true })
    return { ok: true, data: payload }
  } catch (error) {
    console.warn('Could not save mission support.', error)
    return { ok: false, error: 'The mission support details could not be saved.' }
  }
}

export async function saveProfile(data) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const payload = { ...data, id: 'main' }
    await setDoc(doc(db, 'profile', 'main'), payload, { merge: true })
    return { ok: true, data: payload }
  } catch (error) {
    console.warn('Could not save profile.', error)
    return { ok: false, error: 'The profile could not be saved to Firestore.' }
  }
}

export async function getMissionTimeline() {
  return readCollection('missionTimeline', seedTimeline)
}

export async function saveMissionEra(era) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const id = era.id || `era-${Date.now()}`
    const payload = {
      years: era.years?.trim() || '',
      title: era.title?.trim() || '',
      story: era.story?.trim() || '',
      photos: Array.isArray(era.photos) ? era.photos : [],
      order: Number(era.order) || 0,
    }
    await setDoc(doc(db, 'missionTimeline', id), payload, { merge: true })
    return { ok: true, data: { id, ...payload } }
  } catch (error) {
    console.warn('Could not save mission era.', error)
    return { ok: false, error: 'The mission era could not be saved.' }
  }
}

export async function deleteMissionEra(id) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    await deleteDoc(doc(db, 'missionTimeline', id))
    return { ok: true }
  } catch (error) {
    console.warn('Could not delete mission era.', error)
    return { ok: false, error: 'The mission era could not be deleted.' }
  }
}

export async function getYouthCampVideos() {
  return readCollection('youthCampVideos', seedVideos)
}

export async function saveYouthCampVideo(video) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const id = video.id || `video-${Date.now()}`
    const payload = {
      title: video.title?.trim() || '',
      year: video.year?.trim() || '',
      duration: video.duration?.trim() || '',
      campName: video.campName?.trim() || '',
      description: video.description?.trim() || '',
      thumbnailUrl: video.thumbnailUrl?.trim() || '',
      sourceType: video.sourceType || 'link',
      videoUrl: video.videoUrl?.trim() || '',
      storagePath: video.storagePath || '',
      order: Number(video.order) || 0,
    }
    await setDoc(doc(db, 'youthCampVideos', id), payload, { merge: true })
    return { ok: true, data: { id, ...payload } }
  } catch (error) {
    console.warn('Could not save youth camp video.', error)
    return { ok: false, error: 'The video entry could not be saved.' }
  }
}

export async function deleteYouthCampVideo(id) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    await deleteDoc(doc(db, 'youthCampVideos', id))
    return { ok: true }
  } catch (error) {
    console.warn('Could not delete youth camp video.', error)
    return { ok: false, error: 'The video entry could not be deleted.' }
  }
}

export async function seedFirestoreFromLocal() {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    await setDoc(doc(db, 'profile', 'main'), seedProfile, { merge: true })
    await setDoc(doc(db, 'siteContent', 'main'), seedSiteContent, { merge: true })
    await setDoc(doc(db, 'missionSupport', 'main'), seedSupport, { merge: true })
    await Promise.all([
      ...seedTimeline.map((era) => setDoc(doc(db, 'missionTimeline', era.id), era, { merge: true })),
      ...seedVideos.map((video) => setDoc(doc(db, 'youthCampVideos', video.id), video, { merge: true })),
    ])
    return { ok: true }
  } catch (error) {
    console.warn('Could not seed Firestore.', error)
    return { ok: false, error: 'Seed data could not be written to Firestore.' }
  }
}

function uploadErrorMessage(error) {
  if (error?.code === 'storage/unauthorized') {
    return 'Sign in as the admin user before uploading files.'
  }
  if (error?.code === 'storage/canceled') {
    return 'The upload was canceled.'
  }
  if (
    error?.code === 'storage/unknown' ||
    error?.code === 'storage/bucket-not-found' ||
    error?.code === 'storage/project-not-found' ||
    error?.code === 'storage/quota-exceeded'
  ) {
    return 'Firebase Storage is not available for this project. Enable Storage on the Blaze plan, or upload while running the local site.'
  }
  return 'The file could not be uploaded to Firebase Storage.'
}

async function uploadLocally(file, path, onProgress) {
  if (!import.meta.env.DEV) {
    return null
  }

  try {
    if (typeof onProgress === 'function') onProgress(15)
    const folder = path.split('/')[0] || 'uploads'
    const response = await fetch('/__local-upload', {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        'X-File-Name': encodeURIComponent(file.name || 'upload.bin'),
        'X-Upload-Folder': folder,
      },
      body: file,
    })
    const payload = await response.json().catch(() => null)
    if (!response.ok || !payload?.ok) {
      return { ok: false, error: payload?.error || 'The file could not be saved on the local site.' }
    }
    if (typeof onProgress === 'function') onProgress(100)
    return { ok: true, url: payload.url, path: payload.path }
  } catch (error) {
    console.warn('Could not save the file locally.', error)
    return { ok: false, error: 'The file could not be saved on the local site.' }
  }
}

function uploadToFirebase(file, path, onProgress) {
  return new Promise((resolve) => {
    const storageRef = ref(storage, path)
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type || undefined,
    })

    task.on(
      'state_changed',
      (snapshot) => {
        if (typeof onProgress === 'function' && snapshot.totalBytes) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100))
        }
      },
      (error) => {
        console.warn('Could not upload file.', error)
        resolve({ ok: false, error: uploadErrorMessage(error), code: error?.code || '' })
      },
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref)
          resolve({ ok: true, url, path })
        } catch (error) {
          console.warn('Upload finished but the download URL could not be read.', error)
          resolve({ ok: false, error: 'The file uploaded, but the public URL could not be read.' })
        }
      },
    )
  })
}

export async function uploadFile(file, path, onProgress) {
  if (!file) {
    return { ok: false, error: 'Choose a file to upload.' }
  }
  if (!auth?.currentUser) {
    return { ok: false, error: 'Sign in as the admin user before uploading files.' }
  }

  if (storage) {
    const firebaseResult = await uploadToFirebase(file, path, onProgress)
    if (firebaseResult.ok) {
      return firebaseResult
    }

    const localResult = await uploadLocally(file, path, onProgress)
    if (localResult?.ok) {
      return localResult
    }
    return {
      ok: false,
      error: localResult?.error || firebaseResult.error,
    }
  }

  const localResult = await uploadLocally(file, path, onProgress)
  if (localResult) {
    return localResult
  }
  return unavailable('file upload')
}

export async function deleteStoredFile(path) {
  const blocked = requireAdmin()
  if (blocked) return blocked
  if (!path) return { ok: true }

  if (path.startsWith('local:')) {
    if (!import.meta.env.DEV) return { ok: true }
    try {
      await fetch(`/__local-upload?path=${encodeURIComponent(path)}`, { method: 'DELETE' })
      return { ok: true }
    } catch (error) {
      console.warn('Could not delete local file.', error)
      return { ok: false, error: 'The local file could not be deleted.' }
    }
  }

  try {
    await deleteObject(ref(storage, path))
    return { ok: true }
  } catch (error) {
    console.warn('Could not delete stored file.', error)
    return { ok: false, error: 'The stored file could not be deleted.' }
  }
}
