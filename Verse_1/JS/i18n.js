// Interface translations. Task titles and profile values are left unchanged.
(function () {
  const words = {
    "Dashboard": "Dasbor", "My Tasks": "Tugas Saya", "Completed Tasks": "Tugas Selesai",
    "Settings": "Pengaturan", "Help": "Bantuan", "Support Us": "Dukung Kami", "Profile": "Profil",
    "Log out": "Keluar", "Login": "Masuk", "Register": "Daftar", "New task": "Tugas baru",
    "Open menu": "Buka menu", "Close menu": "Tutup menu", "Navigation": "Navigasi",
    "Task overview": "Ringkasan tugas", "View and manage tasks": "Lihat dan kelola tugas",
    "Review finished tasks": "Lihat tugas yang selesai", "Preferences and language": "Preferensi dan bahasa",
    "Guides and answers": "Panduan dan jawaban", "Project information": "Informasi proyek",
    "Account details": "Detail akun", "Go to your profile": "Buka profil Anda",
    "Let’s Make Every Day More Organized.": "Atur hari Anda dengan lebih mudah.",
    "LetsToDo! helps you create tasks, set priorities, deadlines and reminders, and see your progress in one place.": "LetsToDo! membantu Anda membuat tugas, mengatur prioritas, tenggat dan pengingat, serta melihat progres di satu tempat.",
    "Made for students, university students, office workers, and adults.": "Untuk pelajar, mahasiswa, pekerja, dan siapa saja yang ingin lebih teratur.",
    "Today": "Hari ini", "Illustration": "Ilustrasi", "Submit statistics assignment": "Kumpulkan tugas statistika",
    "Done": "Selesai", "Prepare Monday meeting notes": "Siapkan catatan rapat Senin", "Buy groceries": "Belanja kebutuhan",
    "Read two chapters": "Baca dua bab", "High": "Tinggi", "Medium": "Sedang", "Low": "Rendah",
    "Organize by category and priority": "Atur kategori dan prioritas", "Never miss a deadline": "Pantau tenggat",
    "See how far you’ve come": "Lihat progres Anda", "Track progress per task and check what you’ve completed.": "Pantau progres tiap tugas dan lihat tugas yang sudah selesai.",
    "Group tasks as Study, Work, Personal or Health, then mark what matters most.": "Kelompokkan tugas ke kategori Belajar, Kerja, Pribadi, atau Kesehatan, lalu tentukan prioritasnya.",
    "Set a due date and choose when you want to be reminded.": "Tentukan tenggat dan waktu pengingat.",
    "Welcome back!": "Selamat datang kembali!", "Login to continue to your tasks.": "Masuk untuk melanjutkan ke tugas Anda.",
    "Email": "Email", "Password": "Kata sandi", "Forgot password?": "Lupa kata sandi?",
    "Demo version: please don't use your real account": "Versi demo. Jangan gunakan akun asli Anda.",
    "New here?": "Baru di sini?", "Create an account": "Buat akun", "Create your account": "Buat akun Anda",
    "Start organizing your tasks today.": "Mulai atur tugas Anda hari ini.", "Name": "Nama", "Confirm Password": "Konfirmasi kata sandi",
    "At least 8 characters, with a letter and a number.": "Minimal 8 karakter, dengan huruf dan angka.",
    "Create Account": "Buat akun", "Already have an account?": "Sudah punya akun?",
    "Forgot your password?": "Lupa kata sandi?", "Enter your email and we'll send you a link to reset it.": "Masukkan email untuk menerima tautan pengaturan ulang.",
    "Send reset link": "Kirim tautan", "Back to login": "Kembali ke halaman masuk",
    "Set a new password": "Atur kata sandi baru", "Enter your new password below.": "Masukkan kata sandi baru Anda.",
    "New password": "Kata sandi baru", "Confirm new password": "Konfirmasi kata sandi baru", "Save password": "Simpan kata sandi",
    "Verify your email": "Verifikasi email Anda", "Waiting for verification...": "Menunggu verifikasi...",
    "Resend verification": "Kirim ulang verifikasi", "Can't find it? Check your spam folder.": "Tidak menemukannya? Periksa folder spam.",
    "We sent a verification link to": "Tautan verifikasi telah dikirim ke",
    "Please check your inbox and click the link to verify your email address.": "Periksa kotak masuk dan klik tautan untuk memverifikasi alamat email Anda.",
    "Forgot password": "Lupa kata sandi", "Verify Email": "Verifikasi Email",
    "Active tasks": "Tugas aktif", "Completed": "Selesai", "Due today": "Tenggat hari ini", "Overdue": "Terlewat",
    "Nearest deadline": "Tenggat terdekat", "Task progress": "Progres tugas", "Categories": "Kategori", "Coming up": "Tugas mendatang",
    "No upcoming deadlines": "Tidak ada tenggat mendatang", "Create a task to get started.": "Buat tugas untuk memulai.",
    "Nothing planned": "Belum ada rencana", "Your next tasks will show up here.": "Tugas berikutnya akan muncul di sini.",
    "Reminder": "Pengingat", "Edit task": "Edit tugas", "Edit": "Edit", "Delete": "Hapus",
    "Study": "Belajar", "Work": "Kerja", "Personal": "Pribadi", "Health": "Kesehatan",
    "No reminder": "Tanpa pengingat", "At deadline": "Saat tenggat", "1 hour before": "1 jam sebelumnya", "1 day before": "1 hari sebelumnya",
    "Everything you still need to do.": "Semua tugas yang belum selesai.", "All categories": "Semua kategori", "All priorities": "Semua prioritas",
    "Nice work. Here’s what you’ve finished.": "Berikut tugas yang sudah Anda selesaikan.",
    "Choose how LetsToDo! works for you.": "Atur preferensi LetsToDo! Anda.",
    "Language": "Bahasa", "Choose your display language.": "Pilih bahasa antarmuka.", "English": "English", "Bahasa Indonesia": "Bahasa Indonesia",
    "Default reminder": "Pengingat bawaan", "Applied to new tasks.": "Berlaku untuk tugas baru.",
    "Email reminders": "Pengingat email", "Saved as a preference. Emails arrive in version 2.": "Preferensi disimpan. Email tersedia di versi 2.",
    "Product tour": "Tur aplikasi", "See the walkthrough again.": "Lihat kembali panduan aplikasi.", "Replay Tour": "Ulangi tur",
    "Demo data": "Data demo", "Bring back the sample tasks.": "Kembalikan tugas contoh.", "Reset": "Atur ulang",
    "Your account details.": "Detail akun Anda.", "Save changes": "Simpan perubahan",
    "Quick answer to common questions.": "Jawaban singkat untuk pertanyaan umum.",
    "How do I add a task": "Bagaimana menambahkan tugas?", "How do reminders work?": "Bagaimana pengingat bekerja?",
    "How do I mark a task as done": "Bagaimana menyelesaikan tugas?",
    "Select New task at the top, fill in the title and deadline, then save.": "Pilih Tugas baru di atas, isi judul dan tenggat, lalu simpan.",
    "Pick a reminder when you create or edit a task. You can set a default in Settings.": "Pilih pengingat saat membuat atau mengedit tugas. Pengingat bawaan dapat diatur di Pengaturan.",
    "Tick the checkbox next to it. Completed tasks move to Completed Tasks.": "Centang kotak di samping tugas. Tugas akan pindah ke Tugas Selesai.",
    "Title": "Judul", "Category": "Kategori", "Priority": "Prioritas", "Deadline": "Tenggat", "Progress": "Progres",
    "Cancel": "Batal", "Save task": "Simpan tugas", "No tasks here": "Belum ada tugas", "Create a task or change the filters.": "Buat tugas atau ubah filter.",
    "Nothing completed yet": "Belum ada tugas selesai", "Finished tasks will show up here.": "Tugas yang selesai akan muncul di sini.",
    "Give your task a title.": "Isi judul tugas.", "Choose a deadline.": "Pilih tenggat.", "Enter your name.": "Isi nama Anda.",
    "Task completed.": "Tugas selesai.", "Task moved back to active.": "Tugas dikembalikan ke daftar aktif.",
    "Task deleted.": "Tugas dihapus.", "Undo": "Urungkan", "Task updated.": "Tugas diperbarui.", "Task created.": "Tugas dibuat.",
    "Sample tasks restored.": "Tugas contoh dikembalikan.", "Saved.": "Disimpan.", "Profile saved.": "Profil disimpan.",
    "Welcome to LetsToDo!": "Selamat datang di LetsToDo!", "Skip Tour": "Lewati tur", "Start Tour": "Mulai tur",
    "Take a quick 6-step tour to see where everything is. It takes about a minute.": "Ikuti tur singkat untuk mengenal aplikasi.",
    "Skip": "Lewati", "Back": "Kembali", "Next": "Selanjutnya", "Finish": "Selesai",
    "Dashboard Overview": "Ringkasan dasbor", "Task Management": "Kelola tugas", "Categories & Priority": "Kategori dan prioritas",
    "Deadline & Reminders": "Tenggat dan pengingat", "Profile & Settings": "Profil dan pengaturan",
    "See your active, completed, due-today and overdue tasks at a glance.": "Lihat jumlah tugas aktif, selesai, jatuh tempo hari ini, dan terlewat.",
    "Create a task here. You can edit, delete or complete tasks from any list.": "Buat tugas di sini. Anda dapat mengedit, menghapus, atau menyelesaikannya dari daftar.",
    "Group tasks as Study, Work, Personal or Health, and mark each one High, Medium or Low.": "Kelompokkan tugas dan tandai prioritas tinggi, sedang, atau rendah.",
    "Your nearest deadline and its reminder appear here, so nothing slips by.": "Lihat tenggat terdekat dan pengingatnya di sini.",
    "Track how far along your tasks are, from 0 to 100%. Finished tasks count as complete.": "Pantau progres tugas dari 0 sampai 100%.",
    "Find Settings, Help and Profile in this menu. Set a default reminder, update your name, or replay this tour anytime from Help or Settings.": "Temukan Pengaturan, Bantuan, dan Profil di menu ini.",
    "Tour completed. Replay it anytime from Help or Settings.": "Tur selesai. Anda dapat mengulanginya dari Bantuan atau Pengaturan.",
    "Support": "Dukungan", "Project support": "Dukungan proyek", "Find answers in Help or replay the product tour.": "Temukan jawaban di Bantuan atau ulangi tur aplikasi.",
    "Demo version 0.5": "Versi demo 0.5", "Demo Version 0.5": "Versi demo 0.5",
    "Good morning": "Selamat pagi", "Good afternoon": "Selamat siang", "Good evening": "Selamat malam",
    "You have {count} active task.": "Anda memiliki {count} tugas aktif.",
    "You have {count} active tasks.": "Anda memiliki {count} tugas aktif.",
    "You have {count} active tasks, {overdue} overdue.": "Anda memiliki {count} tugas aktif, {overdue} terlewat.",
    "You have 1 active task, {overdue} overdue.": "Anda memiliki 1 tugas aktif, {overdue} terlewat.",
    "You’re all caught up.": "Semua tugas sudah selesai.",
    "Completed {done} of {total} tasks": "{done} dari {total} tugas selesai",
    "{done} completed, {active} active tasks.": "{done} tugas selesai, {active} tugas aktif.",
    "Due tomorrow": "Tenggat besok", "Due {date}": "Tenggat {date}", "Overdue, {date}": "Terlewat, {date}",
    "Step {current} of {total}": "Langkah {current} dari {total}",
    "Mark as completed": "Tandai selesai", "Mark as not completed": "Tandai belum selesai",
    "Overall progress {percent}%": "Progres keseluruhan {percent}%", "Progress {percent}%": "Progres {percent}%",
    "Progress:": "Progres:", "Filter by category": "Filter kategori", "Filter by priority": "Filter prioritas",
  };
  let language = "en";
  try {
    const saved = JSON.parse(localStorage.getItem("letstodo.setting"));
    if (saved?.language === "id") language = "id";
  } catch (_) { /* Use English when storage is unavailable. */ }
  const normalize = (s) => String(s).trim().replace(/\s+/g, " ");
  const t = (s) => language === "id" ? (words[normalize(s)] ?? s) : s;
  function apply(root) {
    if (!root || language !== "id") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (node.parentElement?.closest("script, style, [data-i18n-ignore]")) return;
      const key = normalize(node.nodeValue);
      if (!Object.hasOwn(words, key)) return;
      if (node.parentElement?.tagName === "OPTION" && !node.parentElement.hasAttribute("value")) {
        node.parentElement.value = key;
      }
      node.nodeValue = node.nodeValue.replace(/\S[\s\S]*\S|\S/, words[key]);
    });
    const elements = [root, ...root.querySelectorAll("[aria-label], [title], [placeholder]")];
    elements.forEach((el) => ["aria-label", "title", "placeholder"].forEach((attr) => {
      const value = el.getAttribute?.(attr);
      if (value && Object.hasOwn(words, normalize(value))) el.setAttribute(attr, t(value));
    }));
  }
  document.documentElement.lang = language;
  function format(key, values) {
    return t(key).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }
  window.LetsI18n = { t, format, apply, language };
  document.addEventListener("DOMContentLoaded", () => {
    apply(document.body);
    document.title = document.title.split(" - ").map(t).join(" - ");
  });
})();
