import { App, cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'
import fs from 'node:fs'

type ServiceAccount = { project_id: string; client_email: string; private_key: string }

function getServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT
  if (raw) return JSON.parse(raw) as ServiceAccount

  const credentialPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
  if (credentialPath && fs.existsSync(credentialPath)) {
    return JSON.parse(fs.readFileSync(credentialPath, 'utf8')) as ServiceAccount
  }

  throw new Error('Firebase Admin credentials are missing. Set FIREBASE_SERVICE_ACCOUNT in production.')
}

export function getFirebaseAdminApp(): App {
  const existing = getApps()[0]
  if (existing) return existing

  const serviceAccount = getServiceAccount()
  const app = initializeApp({
    credential: cert({
      projectId: serviceAccount.project_id,
      clientEmail: serviceAccount.client_email,
      privateKey: serviceAccount.private_key,
    }),
  })

  // Optional fields (e.g. hero_image) are passed through as `undefined` when
  // left blank; without this, Firestore throws instead of omitting them.
  // preferRest skips loading gRPC/protobuf, which made every serverless cold
  // start CPU-heavy; gRPC is only needed for realtime listeners, unused here.
  getFirestore(app).settings({ ignoreUndefinedProperties: true, preferRest: true })

  return app
}

export const firebaseAuth = () => getAuth(getFirebaseAdminApp())
export const firestore = () => getFirestore(getFirebaseAdminApp())
