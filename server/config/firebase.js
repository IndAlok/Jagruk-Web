const { initializeApp, cert, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getAuth } = require('firebase-admin/auth');
require('dotenv').config();

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

if (!projectId || !clientEmail || !privateKey) {
  console.error('Firebase Admin SDK credentials missing. Check your .env file.');
  process.exit(1);
}

const serviceAccount = {
  type: 'service_account',
  project_id: projectId,
  private_key: privateKey,
  client_email: clientEmail,
};

if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
    projectId: projectId
  });
}

const db = getFirestore();
const auth = getAuth();

module.exports = { db, auth };