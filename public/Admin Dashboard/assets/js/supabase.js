/*  assets/js/supabase-client.js  */
import { createClient } from '@supabase/supabase-js'   // comment-out this line if you use CDN

const SUPABASE_URL = 'https://ewuyalhslafkrlmrpyam.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3dXlhbGhzbGFma3JsbXJweWFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2MzQ0NDUsImV4cCI6MjA2NzIxMDQ0NX0.J-DRGJ6RHVY6FnN-UXx1UJk1exEPO9bEi3yog-SgSwg';


const supabase =window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

/* ---------- AUTH SECTION ---------- */

export const auth = {

  /**
   * Log in using the new `admin_users` table.
   * Returns { admin, session } on success, { error } on failure.
   */
  async loginAdmin(username, password, totpCode) {
    // 1. Fetch admin row
    const { data: admin, error: fetchErr } = await supabase
      .from('admin_users')
      .select('*')
      .eq('username', username)
      .single();

    if (fetchErr || !admin) return { error: { message: 'Invalid username or password' } };
    if (admin.account_locked) return { error: { message: 'Account locked' } };

    // 2. Verify password (bcrypt on server via RPC)
    const { data: pwdOk, error: pwdErr } = await supabase
      .rpc('verify_admin_password', { pwd_plain: password, pwd_hash: admin.password_hash });

    if (pwdErr || !pwdOk) {
      await this._recordAttempt(admin.id, false);
      return { error: { message: 'Invalid username or password' } };
    }

    // 3. Verify TOTP
    const { data: totpOk, error: totpErr } = await supabase
      .rpc('verify_totp', { secret_base32: admin.two_fa_secret, token: totpCode });

    if (totpErr || !totpOk) {
      await this._recordAttempt(admin.id, false);
      return { error: { message: 'Invalid 2FA code' } };
    }

    // 4. Success – reset attempts & record login
    await supabase
      .from('admin_users')
      .update({ login_attempts: 0, last_login: new Date().toISOString() })
      .eq('id', admin.id);

    await this._recordAttempt(admin.id, true);

    // Create a long-lived cookie/JWT session (example: 8 h)
    const { data: session, error: sesErr } = await supabase.auth.signInWithPassword({
      email: admin.email,
      password: 'dummy' // we use a dummy password here; server validates via RPC
    });

    if (sesErr) return { error: sesErr };
    return { admin, session };
  },

  /** Record login attempt (success or fail) */
  async _recordAttempt(adminId, success, ip = null) {
    return supabase.from('admin_login_history').insert({
      admin_id: adminId,
      ip_address: ip || '0.0.0.0',
      user_agent: navigator.userAgent,
      success
    });
  },

  /** Current JWT (needed for RLS) */
  get jwt() {
    return supabase.auth.session()?.access_token;
  },

  /** Sign out */
  async logout() {
    return supabase.auth.signOut();
  },

  /** Listen for auth changes */
  onAuthStateChange(cb) {
    return supabase.auth.onAuthStateChange(cb);
  }
};

/* ---------- GENERIC CRUD HELPERS ---------- */

const table = (name) => ({
  select: (columns = '*') => supabase.from(name).select(columns),
  insert: (obj) => supabase.from(name).insert(obj).select().single(),
  update: (id, obj) => supabase.from(name).update(obj).eq('id', id).select().single(),
  delete: (id) => supabase.from(name).delete().eq('id', id).select().single()
})

/* ---------- DOMAIN TABLES ---------- */

export const db = {
  users:           table('users'),
  members:         table('members'),
  polls:           table('polls'),
  poll_options:    table('poll_options'),
  votes:           table('votes'),
  payments:        table('payments'),
  news_articles:   table('news_articles'),
  security_logs:   table('security_logs'),
  reports:         table('reports')
}

/* ---------- EXAMPLE USAGE ---------- */

/*
import { auth, db } from './supabase-client.js'

await auth.loginAdmin('admin@tallytrack.africa', 'P@ssw0rd', '123456')
await db.members.insert({ name:'William Ruto', position:'president', ... })
await db.polls.select('*,poll_options(*)').eq('status', 'active')
*/