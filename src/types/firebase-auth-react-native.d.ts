// Permite usar `firebase/auth/react-native` en TypeScript.
declare module 'firebase/auth/react-native' {
  export * from 'firebase/auth';
  export function initializeAuth(app: any, deps?: any): any;
  export function getReactNativePersistence(storage: any): any;
}
