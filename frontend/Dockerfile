# frontend/Dockerfile

# STAGE 1: BUILD (Menggunakan image Node.js yang lebih besar jika perlu, atau tetap alpine)
FROM node:20.11-alpine AS builder 
WORKDIR /app
COPY package.json ./
COPY package-lock.json ./

# 1. Install dependensi untuk produksi dan pengembangan (untuk build)
RUN npm install

# 2. Salin kode sumber dan jalankan build
COPY . .
RUN npm run build 
# Build Next.js terjadi di sini, menghasilkan folder .next

# STAGE 2: PRODUCTION RUN
FROM node:20.11-alpine 
WORKDIR /app

# 1. Install HANYA dependensi produksi
COPY --from=builder /app/package.json ./package.json
RUN npm install --omit=dev 

# *** TAMBAHKAN BARIS INI ***
# 1B. Instal ulang typescript (diperlukan untuk men-transpile next.config.ts saat runtime)
# Menggunakan 'npm install --save-exact typescript@5.9.3'
# Anda harus mengambil versi typescript dari devDependencies Anda.
# Perintah ini akan menginstalnya sebagai dependency, bukan devDependency.
RUN npm install --save-exact typescript@5.9.3 

# 2. Menyalin hasil build (.next) dan public files
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public 

EXPOSE 3000
CMD ["npm", "start"]