import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth, firebaseReady } from '../config/firebase.js'

const SESSION_KEY = 'cwtp-admin-session'
const ADMIN_USERNAME = 'Admin'
const ADMIN_PASSWORD = 'Admin123'
const ADMIN_EMAIL = 'admin@johnlee-portfolio.local'

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function writeSession(active) {
  try {
    if (active) sessionStorage.setItem(SESSION_KEY, '1')
    else sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // The in-memory session still works if storage is unavailable.
  }
}

function credentialsMatch(username, password) {
  return username.trim().toLowerCase() === ADMIN_USERNAME.toLowerCase() && password === ADMIN_PASSWORD
}

async function ensureFirebaseAdmin() {
  if (!firebaseReady || !auth) return { ok: true }

  try {
    await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD)
    return { ok: true }
  } catch (error) {
    const missingUser = error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential'
    if (!missingUser) {
      return { ok: false, error: error.message || 'Firebase sign-in failed.' }
    }
  }

  try {
    await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD)
    return { ok: true }
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      return { ok: false, error: 'The admin account exists, but the password does not match.' }
    }
    return { ok: false, error: error.message || 'The admin account could not be prepared.' }
  }
}

export function useAuth() {
  const [user, setUser] = useState(() => (readSession() ? { username: ADMIN_USERNAME } : null))
  const [ready, setReady] = useState(!firebaseReady)

  useEffect(() => {
    if (!firebaseReady || !auth) {
      setReady(true)
      return undefined
    }

    return onAuthStateChanged(auth, async (nextUser) => {
      if (readSession()) {
        if (!nextUser) {
          await ensureFirebaseAdmin()
        }
        setUser({ username: ADMIN_USERNAME })
      } else {
        if (nextUser) await signOut(auth)
        setUser(null)
      }
      setReady(true)
    })
  }, [])

  async function login(username, password) {
    if (!credentialsMatch(username, password)) {
      return { ok: false, error: 'Username or password is incorrect.' }
    }

    writeSession(true)
    const firebaseResult = await ensureFirebaseAdmin()
    if (!firebaseResult.ok) {
      writeSession(false)
      return firebaseResult
    }

    setUser({ username: ADMIN_USERNAME })
    return { ok: true }
  }

  async function logout() {
    writeSession(false)
    setUser(null)
    if (auth) await signOut(auth)
  }

  return { user, ready, login, logout, firebaseReady }
}
