/*
 * Conexión del blog con Supabase: URL del proyecto y clave anon (la misma
 * que usa el panel). La clave anon es pública: la protegen las
 * reglas de la base de datos. Nunca pongas aquí la clave service_role.
 */
window.BLOG_CONFIG = {
  name: 'Archipiélago Vivo',
  locale: 'es',
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseAnonKey: 'TU-CLAVE-ANON',
  blog: { title: 'Blog', imagesBucket: 'blog-images' }
};
