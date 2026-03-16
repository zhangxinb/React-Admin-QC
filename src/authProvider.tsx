//https://firebase.google.com/docs/auth/web/firebaseui
//import { initializeApp } from 'firebase/app';
//import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
//import { AuthProvider } from "react-admin";
//import axios from 'axios';

//const firebaseConfig = {
//    apiKey: "YOUR_API_KEY",
//    authDomain: "dynamic-qc.firebaseapp.com",
//    projectId: "dynamic-qc",
//    storageBucket: "dynamic-qc.appspot.com",
//    messagingSenderId: "5945927102",
//    appId: "1:5945927102:web:f9625c7ebcb25804f8c5ef"
//};

//const firebaseApp = initializeApp(firebaseConfig);

//const auth = getAuth(firebaseApp);

const authProvider = {
    async login ({ username, password })  {
      const request = new Request('http://localhost:8098/backend/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
        headers: new Headers({ 'Content-Type': 'application/json' }),
      });
  
      return fetch(request)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to login');
          }
          return response.json();
        })
        .then((auth) => {
          localStorage.setItem('auth', JSON.stringify(auth));
          window.location.reload();
        });
    },
  
    async logout () {
      localStorage.removeItem('auth');
      //window.location.href = '/#/login';
      return Promise.resolve();
    },
  
    async checkAuth() {
        if (!localStorage.getItem('auth')) {
            const error = new Error();
            error.message = 'false';
            throw error;
        }
    },
  
    async checkError (error) {
      if (error.status === 401 || error.status === 403) {
        localStorage.removeItem('auth');
        return Promise.reject();
      }
      return Promise.resolve();
    },
  
    async getPermissions () {
      const auth = localStorage.getItem('auth');
      if (auth) {
        const { role } = JSON.parse(auth);
        return Promise.resolve(role);
      }
      return Promise.reject();
    },
  };
  
  export default authProvider;
