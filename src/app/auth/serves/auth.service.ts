import { Injectable } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from '@angular/fire/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private auth: Auth) {}
  async register(fullName: string, email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password,
    );
    await updateProfile(userCredential.user, {
      displayName: fullName,
    });
    return userCredential;
  }

  get currentUser() {
    return this.auth.currentUser;
  }

  Logout() {
    return signOut(this.auth);
  }

  login(Email: string, Password: string) {
    return signInWithEmailAndPassword(this.auth, Email, Password);
  }
}