// Akun bawaan + akun hasil registrasi (disimpan di localStorage)
function ambilAkun(){
  var daftar = JSON.parse(localStorage.getItem("akun") || "[]");
  daftar.push({nama:"Administrator",username:"admin",password:"admin123"});
  return daftar;
}
function tampilPesan(teks, jenis){
  var el = document.getElementById("pesan");
  el.className = "alert alert-" + jenis;
  el.textContent = teks;
}
function prosesLogin(e){
  e.preventDefault();
  var username = document.getElementById("username").value.trim();
  var password = document.getElementById("password").value;
  var akun = ambilAkun();
  var ditemukan = null;
  for (var i = 0; i < akun.length; i++){
    if (akun[i].username === username && akun[i].password === password){ ditemukan = akun[i]; }
  }
  if (username === "" || password === ""){
    tampilPesan("Username dan password wajib diisi.", "warning");
  } else if (ditemukan !== null){
    localStorage.setItem("userLogin", ditemukan.nama);
    tampilPesan("Login berhasil. Mengalihkan ke menu utama...", "success");
    setTimeout(function(){ window.location.href = "menu.html"; }, 800);
  } else {
    tampilPesan("Username atau password salah.", "danger");
  }
}
function prosesDaftar(e){
  e.preventDefault();
  var nama = document.getElementById("nama").value.trim();
  var username = document.getElementById("username").value.trim();
  var password = document.getElementById("password").value;
  var ulang = document.getElementById("ulang").value;
  var akun = ambilAkun();
  var sudahAda = false;
  for (var i = 0; i < akun.length; i++){ if (akun[i].username === username){ sudahAda = true; } }
  if (nama === "" || username === "" || password === ""){
    tampilPesan("Semua kolom wajib diisi.", "warning");
  } else if (password.length < 6){
    tampilPesan("Password minimal 6 karakter.", "warning");
  } else if (password !== ulang){
    tampilPesan("Konfirmasi password tidak sama.", "danger");
  } else if (sudahAda){
    tampilPesan("Username sudah dipakai.", "danger");
  } else {
    var tersimpan = JSON.parse(localStorage.getItem("akun") || "[]");
    tersimpan.push({nama:nama,username:username,password:password});
    localStorage.setItem("akun", JSON.stringify(tersimpan));
    tampilPesan("Registrasi berhasil. Silakan login.", "success");
    setTimeout(function(){ window.location.href = "login.html"; }, 1000);
  }
}
function keluar(){ localStorage.removeItem("userLogin"); window.location.href = "login.html"; }