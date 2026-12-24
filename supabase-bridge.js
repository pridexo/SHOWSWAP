/**
 * ShowSwap — Supabase Frontend Bridge
 */
(function (global) {
  'use strict';

  let client = null;

  function getConfig() {
    return global.SHOWSWAP_CONFIG || {};
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && global.supabase && typeof global.supabase.createClient === 'function');
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) {
      const cfg = getConfig();
      client = global.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return client;
  }

  async function signInWithGoogle() {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not initialized.');
    const isEmbedded = window.self !== window.top;
    const { data, error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + window.location.pathname,
        skipBrowserRedirect: isEmbedded
      }
    });
    if (error) throw error;
    if (isEmbedded && data && data.url) {
      const popup = window.open(data.url, '_blank', 'noopener,noreferrer');
      if (!popup) {
        throw new Error('Embedded preview blocked Google Sign-In. Click "Open in External Browser" to sign in.');
      }
    }
    return data;
  }

  async function signInWithEmail(email, password) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not initialized.');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const sb = getClient();
    if (!sb) return;
    await sb.auth.signOut();
  }

  async function getSession() {
    const sb = getClient();
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    return data?.session || null;
  }

  global.ShowSwapSupabase = {
    isConfigured,
    getClient,
    signInWithGoogle,
    signInWithEmail,
    signOut,
    getSession
  };
})(window);
