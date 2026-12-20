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
  professionalItems as seedProfessional,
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
      bank: {
        ...seedSupport.bank,
        ...(data.bank || {}),
      },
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

export async function getProfessionalItems() {
  return readCollection('professionalItems', seedProfessional)
}

export async function saveProfessionalItem(item) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    const id = item.id || `item-${Date.now()}`
    const payload = {
      type: item.type || 'project',
      title: item.title?.trim() || '',
      subtitle: item.subtitle?.trim() || '',
      description: item.description?.trim() || '',
      url: item.url?.trim() || '',
      imageUrl: item.imageUrl?.trim() || '',
      tags: Array.isArray(item.tags)
        ? item.tags
        : String(item.tags || '')
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
      order: Number(item.order) || 0,
    }
    await setDoc(doc(db, 'professionalItems', id), payload, { merge: true })
    return { ok: true, data: { id, ...payload } }
  } catch (error) {
    console.warn('Could not save professional item.', error)
    return { ok: false, error: 'The professional item could not be saved.' }
  }
}

export async function deleteProfessionalItem(id) {
  const blocked = requireAdmin()
  if (blocked) return blocked

  try {
    await deleteDoc(doc(db, 'professionalItems', id))
    return { ok: true }
  } catch (error) {
    console.warn('Could not delete professional item.', error)
    return { ok: false, error: 'The professional item could not be deleted.' }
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
      ...seedProfessional.map((item) =>
        setDoc(doc(db, 'professionalItems', item.id), item, { merge: true }),
      ),
    ])
    return { ok: true }
  } catch (error) {
    console.warn('Could not seed Firestore.', error)
    return { ok: false, error: 'Seed data could not be written to Firestore.' }
  }
}

export function uploadFile(file, path, onProgress) {
  if (!storage) {
    return Promise.resolve(unavailable('file upload'))
  }
  if (!auth?.currentUser) {
    return Promise.resolve({ ok: false, error: 'Sign in as the admin user before uploading files.' })
  }

  return new Promise((resolve) => {
    const storageRef = ref(storage, path)
    const task = uploadBytesResumable(storageRef, file)

    task.on(
      'state_changed',
      (snapshot) => {
        if (typeof onProgress === 'function' && snapshot.totalBytes) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100))
        }
      },
      (error) => {
        console.warn('Could not upload file.', error)
        resolve({ ok: false, error: 'The file could not be uploaded to Firebase Storage.' })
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

export async function deleteStoredFile(path) {
  const blocked = requireAdmin()
  if (blocked) return blocked
  if (!path) return { ok: true }

  try {
    await deleteObject(ref(storage, path))
    return { ok: true }
  } catch (error) {
    console.warn('Could not delete stored file.', error)
    return { ok: false, error: 'The stored file could not be deleted.' }
  }
}
