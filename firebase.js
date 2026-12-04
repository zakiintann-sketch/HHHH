
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJyi4vz2otfveppjzRmWaSYAN1Fayf4E4",
  authDomain: "shopku-ad6e3.firebaseapp.com",
  projectId: "shopku-ad6e3",
  storageBucket: "shopku-ad6e3.firebasestorage.app",
  messagingSenderId: "1094908762865",
  appId: "1:1094908762865:web:46e5a7d5050ee93910a750"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const produkRef = collection(db, "products");

// MENERIMA PRODUK DARI FIREBASE
onSnapshot(produkRef, (hasil) => {
  const daftar = hasil.docs.map((d) => ({
    id: d.id,
    ...d.data()
  }));

  window.produkSHOPKU = daftar;

  if (typeof window.terimaProdukSHOPKU === "function") {
    window.terimaProdukSHOPKU(daftar);
  }
}, (error) => {
  console.error("Gagal membaca produk:", error);
});

// MENAMBAH PRODUK
window.simpanProdukSHOPKU = async (item) => {
  await addDoc(produkRef, {
    nama: item.nama,
    harga: Number(item.harga),
    foto: item.foto,
    kategori: item.kategori
  });
};

// MENGHAPUS PRODUK
window.hapusProdukSHOPKU = async (id) => {
  await deleteDoc(doc(db, "products", id));
};

// LOGIN DAN LOGOUT (jika diperlukan)
window.loginSHOPKU = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

window.logoutSHOPKU = () => signOut(auth);

onAuthStateChanged(auth, (user) => {
  console.log("Status login:", !!user);
});

console.log("Firebase SHOPKU berhasil dijalankan!");
