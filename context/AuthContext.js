'use client';

import { auth, db } from '@/firebase';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useContext, useState, useEffect } from 'react';

const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({children}) {
  
  const [currentUser, setCurrentUser] = useState(null);
  const [userDataObj, setUserDataObj] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // auth handlers
  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setUserDataObj({});
    setCurrentUser(null);
    return signOut(auth);
  }

  useEffect(() => {
    
    const unsubscribe = onAuthStateChanged(auth, async user => {
      try {
        // Set user to local context state
        setIsLoading(true);
        setCurrentUser(user);
        if(!user)  {
          console.log('No user found');
          return;
        }

        // If the user exists, fetch data from firestore database
        console.log('Fetching user data');
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        let firebaseData = {};
        if(docSnap.exists()) {
          console.log('found user data')
          firebaseData = docSnap.data();
        }
        setUserDataObj(firebaseData);
      } catch(err) {
        console.log(err.message);
      } finally {
        setIsLoading(false);
      }
    })
    return unsubscribe;
  }, [])
  
  const value = {
    currentUser,
    userDataObj,
    setUserDataObj,
    signup,
    logout,
    login,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}