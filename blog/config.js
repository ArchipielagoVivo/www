/*
 * Conexión del blog con Supabase. Mismos valores que config/instance.js
 * en archipielagovivo-app. La clave anon es pública: la protegen las
 * reglas de la base de datos. Nunca pongas aquí la clave service_role.
 */
window.MAPA_CONFIG = {
  name: 'Archipiélago Vivo',
  locale: 'es',
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseAnonKey: 'TU-CLAVE-ANON',
  blog: { title: 'Blog', imagesBucket: 'blog-images' }
};
