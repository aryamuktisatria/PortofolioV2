# STAGE 1: Pembuatan 
FROM node:20-alpine AS build-stage

# Tentukan direktori kerja di dalam container bebas mau mana tapi best nya di /app
WORKDIR /app

# Copy file package untuk masuk ke /app dulu agar 'npm install' bisa di-cache (lebih cepat)
COPY package*.json ./ 
#pakai * biar download package json dan package-lock.json langsung, / itu opsional aja
#pakai COPY package* . pun boleh aja

# Install dependencies (masukin node modules ke dalam container)
RUN npm install

# Copy seluruh source code atau yang kayak src itu ke dalam container
COPY . .

# Proses kompilasi React/Vite menjadi file statis (HTML/JS/CSS)
# Hasilnya akan muncul di folder /app/dist
RUN npm run build

# STAGE 2: Penyajian
FROM nginx:stable-alpine
#meminjam sistem operasi super ringan (Alpine) yang sudah terinstall Nginx.

# Bersihkan file default bawaan Nginx
RUN rm -rf /usr/share/nginx/html/*
# Menghapus halaman "Welcome to Nginx" bawaan pabrik

# AMBIL hasil build dari STAGE 1 tadi ke folder publik Nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html
# hanya mengambil "Hasil Masakan" (folder /dist) dan membuang semua "Sisa Bahan" (folder node_modules yang ukurannya ratusan MB)

# Memberitahu Docker: "Pintu utama container ini ada di nomor 80".  
EXPOSE 80

# Jalankan Nginx agar website bisa diakses terus-menerus
CMD ["nginx", "-g", "daemon off;"]
#
