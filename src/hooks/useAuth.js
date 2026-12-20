import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, firebaseReady } from '../config/firebase.js'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(!firebaseReady)

  useEffect(() => {
    if (!firebaseReady || !auth) {
      return undefined
    }

    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setReady(true)
    })
  }, [])

  async function login(email, password) {
    if (!firebaseReady || !auth) {
      return { ok: false, error: 'Firebase keys are not connected, so admin sign-in is unavailable.' }
    }

    try {
      await signInWithEmailAndPassword(auth, email, password)
      return { ok: true }
    } catch (error) {
      return { ok: false, error: error.message || 'Sign-in failed.' }
    }
  }

  async function logout() {
    if (auth) {
      await signOut(auth)
    }
  }

  return { user, ready, login, logout, firebaseReady }
}
