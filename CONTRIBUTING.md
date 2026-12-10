# Panduan Kontribusi (Contributing Guide)

Terima kasih telah berkontribusi pada proyek **React JS Admin Dashboard**. Ikuti panduan berikut agar alur kerja tim tetap rapi dan konsisten.

---

## 1. Strategi Branching (Git Flow Sederhana)

- `main`: Branch produksi yang selalu stabil. Dilarang push langsung ke `main`.
- `develop`: Branch integrasi utama untuk fitur-fitur yang sedang dikembangkan.
- `feat/<nama-fitur>`: Branch untuk fitur baru (contoh: `feat/user-management`).
- `fix/<nama-bug>`: Branch untuk perbaikan bug (contoh: `fix/login-redirect`).
- `docs/<topik>`: Branch untuk pembaruan dokumentasi (contoh: `docs/api-spec`).

---

## 2. Konvensi Pesan Commit (Conventional Commits)

Gunakan format: `<type>(<scope>): <deskripsi singkat>`

Contoh:
- `feat(users): add pagination and search filter`
- `fix(auth): handle expired refresh token redirect`
- `docs(readme): update installation steps`
- `refactor(table): extract reusable pagination component`
- `chore(deps): upgrade tanstack query to v5`

---

## 3. Checklist Pull Request (PR)

Sebelum membuat Pull Request ke `develop` atau `main`, pastikan:
- [ ] Kode berjalan lancar tanpa error di console.
- [ ] Tidak ada `console.log` atau kode debug yang tertinggal.
- [ ] `npm run lint` dan `npm run build` berjalan sukses.
- [ ] Dokumentasi diperbarui jika ada perubahan API, struktur folder, atau environment variable.
