# Personal Notes App

Aplikasi catatan pribadi berbasis React untuk final submission kelas Belajar Fundamental Aplikasi Web dengan React. Project ini menggunakan API Notes dari Dicoding, mendukung autentikasi user, pengelolaan catatan aktif/arsip, pencarian, dark mode, dan toggle bahasa.

## Fitur Utama

- Login dan register user.
- Protected route: halaman notes hanya bisa diakses setelah login.
- Menampilkan daftar catatan aktif.
- Menampilkan daftar catatan arsip.
- Menambah catatan baru.
- Melihat detail catatan.
- Arsipkan / unarsipkan catatan.
- Hapus catatan.
- Search catatan berdasarkan judul.
- Toggle tema (light/dark) dengan penyimpanan preferensi di `localStorage`.
- Toggle bahasa (`en` / `id`) dengan penyimpanan preferensi di `localStorage`.
- Halaman `404 Not Found`.

## API

Project ini menggunakan endpoint:

- `https://notes-api.dicoding.dev/v1`

Implementasi API ada di file `src/utils/network-data.js`.

## Menjalankan Project

### 1. Install dependency

```bash
npm install
```

### 2. Jalankan mode development

```bash
npm run dev
```

### 3. Build production

```bash
npm run build
```

### 4. Preview hasil build

```bash
npm run preview
```

### 5. Jalankan lint

```bash
npm run lint
```

## Routing

### Public Route

- `/login`
- `/register`

Jika user sudah login, akses ke route public akan diarahkan ke `/`.

### Protected Route

- `/`
- `/notes/new`
- `/notes/:noteId`
- `/notes/archive`

Jika user belum login, akses ke route di atas akan diarahkan ke `/login`.

### Fallback

- `*` -> halaman `404`

## Catatan Implementasi

- Akses token disimpan pada `localStorage` dengan key `accessToken`.
- Session user divalidasi melalui endpoint `/users/me`.
- Context dark mode ada di `src/contexts/DarkMode.jsx`.
- Context bahasa ada di `src/contexts/Language.jsx`.
