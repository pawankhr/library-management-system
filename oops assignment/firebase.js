const firebaseConfig = {
  apiKey: "AIzaSyAkrsTMLTxBZ7HVyTtDVX5dkuKW_1rvpbw",
  authDomain: "library-management-syste-34faa.firebaseapp.com",
  projectId: "library-management-syste-34faa",
  storageBucket: "library-management-syste-34faa.firebasestorage.app",
  messagingSenderId: "876726156785",
  appId: "1:876726156785:web:1512f6f85a68e9dd95d850",
  measurementId: "G-19S101CKHJ"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();