import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import type {Session, User} from '@supabase/supabase-js';
import {supabase} from '../lib/supabase';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: 'customer' | 'admin' | 'super_admin';
  is_verified: boolean;
  created_at?: string;
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{error: string | null}>;
  signUp: (email: string, password: string, fullName: string) => Promise<{error: string | null}>;
  signInWithGoogle: () => Promise<{error: string | null}>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({children}: {children: ReactNode}) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({data: {session}}) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id, session.user);
      } else {
        setLoading(false);
      }
    });

    const {data: {subscription}} = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id, session.user);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadProfile(userId: string, currentUser?: User) {
    const {data, error} = await supabase.from('profiles').select('*').eq('id', userId).single();

    if ((error || !data) && currentUser) {
      const email = currentUser.email ?? '';
      const fullName = currentUser.user_metadata?.full_name ?? currentUser.user_metadata?.name ?? '';
      const avatarUrl = currentUser.user_metadata?.avatar_url ?? currentUser.user_metadata?.picture ?? null;

      const {data: insertedData} = await supabase
        .from('profiles')
        .insert({id: userId, email, full_name: fullName, avatar_url: avatarUrl, role: 'customer', is_verified: true})
        .select()
        .single();

      setProfile(insertedData);
    } else {
      setProfile(data);
    }
    setLoading(false);
  }

  async function signIn(email: string, password: string) {
    const {error} = await supabase.auth.signInWithPassword({email, password});
    return {error: error?.message ?? null};
  }

  async function signUp(email: string, password: string, fullName: string) {
    const {error} = await supabase.auth.signUp({
      email,
      password,
      options: {data: {full_name: fullName}},
    });
    return {error: error?.message ?? null};
  }

  async function signInWithGoogle() {
    const {error} = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {redirectTo: `${window.location.origin}/`},
    });
    return {error: error?.message ?? null};
  }

  async function signOut() {
    await supabase.auth.signOut();
    setProfile(null);
  }

  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';
  const isSuperAdmin = profile?.role === 'super_admin';

  return (
    <AuthContext.Provider value={{session, user, profile, loading, signIn, signUp, signInWithGoogle, signOut, isAdmin, isSuperAdmin}}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
