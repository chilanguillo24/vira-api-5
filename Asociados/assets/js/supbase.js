// ================= SUPABASE CONFIG =================

// ⚠️ REEMPLAZA ESTO CON TUS DATOS REALES
const SUPABASE_URL = "https://fgaohnnujmdotdakkfef.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_NVVRD6k9y8NHvQwL3SBS6A_r2yxsqweY";

// ================= INIT =================
const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

// Hacerlo global
window.supabaseClient = supabaseClient;

// ================= DEBUG =================
console.log("✅ Supabase conectado");

// ================= HELPERS (OPCIONAL PRO) =================

// Obtener sesión actual
async function getSesion(){
    const { data } = await supabaseClient.auth.getSession();
    return data.session;
}

// Login
async function login(email, password){
    const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if(error){
        console.error(error);
        alert("Error al iniciar sesión");
        return false;
    }

    return true;
}

// Logout
async function logout(){
    await supabaseClient.auth.signOut();
    window.location.href = "../index.html";
}

// Proteger páginas
async function protegerRuta(){
    const session = await getSesion();

    if(!session){
        window.location.href = "../index.html";
    }
}

// Usuario actual
async function getUsuario(){
    const { data } = await supabaseClient.auth.getUser();
    return data.user;
}