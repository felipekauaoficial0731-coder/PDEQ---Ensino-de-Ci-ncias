// Conexão com o Supabase: login com e-mail e senha e progresso na nuvem.
const cfg = window.PDEQ_CONFIG || {};
const sb = cfg.url && !cfg.url.startsWith('COLE') && window.supabase ? supabase.createClient(cfg.url, cfg.key) : null;
let user = null, timer;
const tr = m => !m ? '' : m.includes('Invalid login') ? 'E-mail ou senha incorretos.' : m.includes('not confirmed') ? 'Confirme o e-mail antes de entrar.' : m;
const volta = () => location.href.split('#')[0];
const nuvem = {
  ativo: !!sb,
  get usuario() { return user; },
  async iniciar(cb) {
    if (!sb) return cb(null, false);
    const apos = async s => {
      user = s?.user || null; let d = null;
      if (user) {
        const r = await sb.from('progresso').select('dados').eq('user_id', user.id).maybeSingle();
        d = r.data?.dados && Object.keys(r.data.dados).length ? r.data.dados : null;
      }
      cb(d, !!user);
    };
    await apos((await sb.auth.getSession()).data.session);
    sb.auth.onAuthStateChange((ev, s) => {
      if (ev == 'PASSWORD_RECOVERY') location.hash = 'Conta';
      if ((s?.user?.id || null) !== (user?.id || null)) setTimeout(() => apos(s), 0);
    });
  },
  async entrar(email, password) { return tr((await sb.auth.signInWithPassword({ email, password })).error?.message); },
  async criar(email, password) {
    const r = await sb.auth.signUp({ email, password, options: { emailRedirectTo: volta() } });
    return r.error ? tr(r.error.message) : r.data.session ? '' : 'Conta criada. Confirme pelo link enviado ao seu e-mail.';
  },
  async recuperar(email) { return tr((await sb.auth.resetPasswordForEmail(email, { redirectTo: volta() })).error?.message) || 'Enviamos um link para o seu e-mail.'; },
  async trocar(password) { return tr((await sb.auth.updateUser({ password })).error?.message); },
  async sair() { user = null; if (sb) await sb.auth.signOut(); },
  salvar(dados) {
    if (!sb || !user) return;
    clearTimeout(timer);
    const id = user.id;
    timer = setTimeout(() => sb.from('progresso').upsert({ user_id: id, dados }).then(r => r.error && console.error(r.error)), 800);
  }
};
