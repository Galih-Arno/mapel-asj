use serde_json::{json, Value};

pub struct QuizQuestion {
    pub id: u8,
    pub q: &'static str,
    pub options: &'static [&'static str],
    pub answer: usize,
}

pub fn get_questions(kode_modul: &str) -> Option<Vec<QuizQuestion>> {
    match kode_modul.to_uppercase().as_str() {
        "ATP-01" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Komponen komputer yang berfungsi sebagai 'meja kerja sementara' (data hilang saat listrik mati) adalah...",
                options: &["CPU", "RAM", "Storage (SSD/HDD)", "NIC"],
                answer: 1,
            },
            QuizQuestion {
                id: 2,
                q: "Mengapa mayoritas server industri menggunakan antarmuka CLI (teks) dibandingkan GUI?",
                options: &[
                    "Agar tampilan terlihat lebih rumit",
                    "Hemat RAM/CPU, lebih cepat, dan mudah diotomasi",
                    "Karena Linux tidak mendukung mouse",
                    "Agar tidak bisa diakses lewat jaringan",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 3,
                q: "Apa yang terjadi jika dua komputer dalam satu jaringan lokal (LAN) memakai alamat IP yang sama persis?",
                options: &[
                    "Kecepatan internet menjadi dua kali lipat",
                    "Terjadi bentrok IP (IP Conflict) dan koneksi terganggu",
                    "Server otomatis menggabungkan kedua komputer",
                    "Tidak ada pengaruh sama sekali",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 4,
                q: "Analogi paling tepat untuk alamat IP pada jaringan lokal adalah...",
                options: &["Nama jalan raya", "Nomor rumah unik di satu komplek", "Merk kendaraan", "Ukuran rumah"],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Subnet mask 255.255.255.0 (/24) berarti...",
                options: &[
                    "Seluruh 4 oktet adalah alamat jaringan",
                    "3 oktet pertama adalah jaringan, oktet terakhir adalah nomor host",
                    "Hanya boleh ada 24 komputer di jaringan",
                    "IP tersebut khusus untuk koneksi Wi-Fi",
                ],
                answer: 1,
            },
        ]),
        "ATP-02" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Pada struktur direktori Linux (FHS), di mana sebagian besar berkas konfigurasi sistem disimpan?",
                options: &["/bin", "/etc", "/home", "/tmp"],
                answer: 1,
            },
            QuizQuestion {
                id: 2,
                q: "Direktori yang digunakan untuk menyimpan data dinamis seperti file log layanan adalah...",
                options: &["/var", "/root", "/boot", "/lib"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Perintah Linux untuk melihat direktori kerja saat ini (lokasi folder aktif) adalah...",
                options: &["ls", "cd", "pwd", "mkdir"],
                answer: 2,
            },
            QuizQuestion {
                id: 4,
                q: "Simbol yang digunakan untuk menyambungkan output satu perintah menjadi input perintah berikutnya (piping) adalah...",
                options: &[">", "|", "&", "#"],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Perintah untuk menyaring baris teks yang mengandung kata tertentu dari sebuah file adalah...",
                options: &["cat", "grep", "mv", "rm"],
                answer: 1,
            },
        ]),
        "ATP-03" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Keunggulan utama menggunakan partisi LVM (Logical Volume Manager) pada server Debian adalah...",
                options: &[
                    "Mengubah hard disk mekanis menjadi SSD secara otomatis",
                    "Kapasitas volume dapat diperluas atau dikelola secara fleksibel tanpa harus menginstal ulang OS",
                    "Menghapus kebutuhan RAM pada server",
                    "Menonaktifkan sistem keamanan Linux",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 2,
                q: "Perintah Linux untuk melihat daftar perangkat blok disk beserta hierarki partisi dan LVM adalah...",
                options: &["lsblk", "ip a", "whoami", "nano"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Di file manakah daftar sumber repositori paket APT Debian disimpan?",
                options: &["/etc/network/interfaces", "/etc/apt/sources.list", "/var/log/syslog", "/etc/hostname"],
                answer: 1,
            },
            QuizQuestion {
                id: 4,
                q: "Apa fungsi perintah 'apt update' pada Debian 12?",
                options: &[
                    "Langsung menginstal ulang kernel Linux",
                    "Memperbarui daftar indeks paket terbaru dari repositori",
                    "Menghapus semua aplikasi di server",
                    "Mengganti alamat IP server menjadi DHCP",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Perintah untuk memeriksa tabel routing dan default gateway aktif pada server Linux adalah...",
                options: &["ip route", "df -h", "free -h", "cat /etc/passwd"],
                answer: 0,
            },
        ]),
        "ATP-04" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Arti dari nilai izin oktal 'chmod 600 rahasia.txt' adalah...",
                options: &[
                    "Semua pengguna bisa membaca, menulis, dan mengeksekusi file",
                    "Hanya pemilik file yang dapat membaca dan menulis (rw-------)",
                    "Hanya grup yang bisa menghapus file",
                    "File menjadi tidak dapat dibaca oleh siapa pun termasuk root",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 2,
                q: "Mengapa SSH jauh lebih aman dibandingkan Telnet untuk mengelola server jarak jauh?",
                options: &[
                    "SSH tidak memerlukan kata sandi maupun kunci",
                    "SSH mengenkripsi seluruh lalu lintas data termasuk kredensial login",
                    "Telnet hanya bisa digunakan di jaringan lokal",
                    "SSH menggunakan ukuran teks yang lebih besar",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 3,
                q: "File konfigurasi utama daemon OpenSSH Server di Debian berada di...",
                options: &["/etc/ssh/sshd_config", "/etc/passwd", "/etc/bind/named.conf", "/etc/fstab"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Pengaturan mana yang paling disarankan untuk hardening SSH server produksi?",
                options: &[
                    "Mengaktifkan PermitRootLogin yes",
                    "Menonaktifkan login root langsung dan memakai autentikasi SSH key",
                    "Menghapus seluruh user non-root",
                    "Menggunakan port 23 (Telnet)",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Perintah Linux yang paling umum dipakai untuk sinkronisasi backup inkremental antar direktori adalah...",
                options: &["rsync", "mkdir", "ping", "uptime"],
                answer: 0,
            },
        ]),
        "ATP-05" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Urutan empat tahap yang benar pada siklus proses DHCP (DORA) adalah...",
                options: &[
                    "Discover -> Offer -> Request -> Acknowledge",
                    "Download -> Open -> Read -> Accept",
                    "Direct -> Option -> Route -> Access",
                    "Deny -> Override -> Reject -> Abort",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "File konfigurasi utama untuk menentukan subnet dan rentang (range) IP pada isc-dhcp-server adalah...",
                options: &["/etc/dhcp/dhcpd.conf", "/etc/hosts", "/etc/nginx/nginx.conf", "/etc/ssh/sshd_config"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Di mana server DHCP menyimpan catatan daftar alamat IP yang sedang disewakan (lease) kepada klien?",
                options: &["/var/lib/dhcp/dhcpd.leases", "/etc/passwd", "/tmp/dhcp.txt", "/home/lease"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Istilah 'lease time' pada layanan DHCP merujuk pada...",
                options: &[
                    "Jarak maksimum kabel LAN antara server dan klien",
                    "Durasi waktu berlakunya alamat IP yang dipinjamkan kepada klien",
                    "Jumlah maksimum komputer yang boleh mati",
                    "Kecepatan transfer data dalam Mbps",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Untuk memberikan alamat IP yang selalu tetap bagi perangkat tertentu (seperti printer) melalui DHCP, administrator menggunakan...",
                options: &["Static lease / MAC binding", "Hapus subnet mask", "Broadcast storm", "Port forwarding"],
                answer: 0,
            },
        ]),
        "ATP-06" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Fungsi utama DNS Server (seperti BIND9) pada jaringan komputer adalah...",
                options: &[
                    "Membagikan alamat IP otomatis ke klien",
                    "Menerjemahkan nama domain yang mudah diingat menjadi alamat IP dan sebaliknya",
                    "Menyimpan database nilai siswa",
                    "Mengenkripsi file di hard disk",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 2,
                q: "Tipe DNS record yang digunakan untuk memetakan nama domain ke alamat IPv4 adalah...",
                options: &["MX", "A", "PTR", "NS"],
                answer: 1,
            },
            QuizQuestion {
                id: 3,
                q: "Record DNS yang berfungsi untuk menerjemahkan alamat IP kembali menjadi nama domain (reverse lookup) adalah...",
                options: &["CNAME", "A", "PTR", "TXT"],
                answer: 2,
            },
            QuizQuestion {
                id: 4,
                q: "Perintah bawaan BIND9 untuk memvalidasi apakah sintaks file konfigurasi utama bebas dari kesalahan adalah...",
                options: &["named-checkconf", "testparm", "nginx -t", "lsblk"],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Utilitas CLI yang digunakan untuk menguji resolusi domain DNS dari terminal Linux adalah...",
                options: &["dig atau nslookup", "chmod", "df -h", "crontab"],
                answer: 0,
            },
        ]),
        "ATP-07" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Mengapa SFTP lebih disarankan dibandingkan FTP standar untuk transfer file sensitif?",
                options: &[
                    "SFTP berjalan di atas terowongan SSH yang terenkripsi",
                    "FTP tidak mendukung file teks",
                    "SFTP tidak membutuhkan jaringan",
                    "FTP hanya bekerja di Linux",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Nama layanan (daemon) utama Samba yang menangani berbagi file SMB/CIFS ke klien Windows adalah...",
                options: &["smbd", "named", "mariadb", "postfix"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Perintah bawaan Samba untuk memeriksa validitas sintaks file /etc/samba/smb.conf adalah...",
                options: &["testparm", "named-checkzone", "ufw status", "mailq"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Konsep 'chroot jail' pada layanan file server bertujuan untuk...",
                options: &[
                    "Mempercepat koneksi internet pengguna",
                    "Membatasi akses pengguna hanya di dalam direktori rumah miliknya sendiri",
                    "Mengizinkan semua pengguna mengakses folder /etc",
                    "Menghapus log akses secara otomatis",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Port TCP standar yang digunakan oleh layanan SFTP adalah...",
                options: &["21", "22", "80", "3306"],
                answer: 1,
            },
        ]),
        "ATP-08" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Perintah untuk menguji sintaks konfigurasi Nginx sebelum melakukan reload layanan adalah...",
                options: &["nginx -t", "nginx -r", "systemctl kill nginx", "apt purge nginx"],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Teknologi Virtual Host pada web server memungkinkan administrator untuk...",
                options: &[
                    "Menjalankan beberapa domain situs berbeda dalam satu server fisik/IP yang sama",
                    "Menghapus kebutuhan alamat IP pada server",
                    "Mengubah HTTP menjadi DNS secara otomatis",
                    "Menjalankan game 3D di terminal",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Port TCP standar untuk layanan web HTTP dan HTTPS (SSL/TLS) secara berturut-turut adalah...",
                options: &["21 dan 22", "80 dan 443", "53 dan 67", "25 dan 143"],
                answer: 1,
            },
            QuizQuestion {
                id: 4,
                q: "Kode status HTTP '404 Not Found' menandakan bahwa...",
                options: &[
                    "Halaman berhasil dimuat dengan sempurna",
                    "Sumber daya atau URL yang diminta tidak ditemukan di server",
                    "Koneksi HTTPS berhasil dienkripsi",
                    "Server database MariaDB sedang penuh",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Fungsi utama sertifikat SSL/TLS pada protokol HTTPS adalah...",
                options: &[
                    "Mengenkripsi komunikasi antara browser klien dan web server serta memverifikasi identitas domain",
                    "Menambah kapasitas hard disk server",
                    "Membagikan alamat IP ke klien Wi-Fi",
                    "Mengganti sistem operasi server",
                ],
                answer: 0,
            },
        ]),
        "ATP-09" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Port TCP default yang digunakan oleh layanan basis data MariaDB/MySQL adalah...",
                options: &["80", "443", "3306", "51820"],
                answer: 2,
            },
            QuizQuestion {
                id: 2,
                q: "Mengapa pada server produksi port database MariaDB sebaiknya diikat (bind) ke 127.0.0.1 jika aplikasi web berada di server yang sama?",
                options: &[
                    "Agar database hanya bisa diakses secara lokal dan tidak terbuka langsung ke internet publik",
                    "Agar ukuran tabel menjadi setengahnya",
                    "Karena MariaDB tidak mendukung jaringan LAN",
                    "Supaya query SQL tidak memerlukan password",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Perintah CLI yang digunakan untuk mengekspor cadangan (backup) database MariaDB ke berkas .sql adalah...",
                options: &["mariadb-dump / mysqldump", "lsblk", "ip addr", "dig"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Prinsip keamanan 'least privilege' saat membuat akun database untuk aplikasi web berarti...",
                options: &[
                    "Selalu memakai akun root untuk koneksi aplikasi",
                    "Memberikan hak akses seminimal mungkin hanya pada database yang dibutuhkan aplikasi",
                    "Menghapus password semua akun database",
                    "Mengizinkan akses tulis dari semua IP publik",
                ],
                answer: 1,
            },
            QuizQuestion {
                id: 5,
                q: "Perintah untuk memeriksa apakah layanan MariaDB sedang berjalan aktif pada Debian 12 adalah...",
                options: &["systemctl status mariadb", "nginx -t", "testparm", "mailq"],
                answer: 0,
            },
        ]),
        "ATP-10" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Pada arsitektur Mail Server, peran utama Postfix adalah sebagai...",
                options: &[
                    "MTA (Mail Transfer Agent) yang mengirim dan menerima email melalui protokol SMTP",
                    "Browser web untuk membaca PDF",
                    "Database relasional utama",
                    "Firewall pemblokir port SSH",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Protokol yang digunakan oleh Dovecot agar pengguna dapat membaca email tersimpan di server dari berbagai perangkat secara sinkron adalah...",
                options: &["IMAP", "DHCP", "SNMP", "ICMP"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Tipe DNS record yang menentukan server mana yang bertanggung jawab menerima email untuk suatu domain adalah...",
                options: &["MX", "A", "PTR", "CNAME"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Perintah CLI pada server Postfix untuk memeriksa daftar antrean email yang sedang tertunda adalah...",
                options: &["mailq atau postqueue -p", "df -h", "wg show", "qm list"],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Contoh aplikasi webmail open-source populer yang sering dipasangkan dengan Postfix dan Dovecot adalah...",
                options: &["Roundcube", "Proxmox VE", "WireGuard", "Fail2Ban"],
                answer: 0,
            },
        ]),
        "ATP-11" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Perintah Linux untuk menghitung total ukuran ruang disk yang digunakan oleh sebuah direktori situs di /var/www adalah...",
                options: &["du -sh /var/www", "ip r", "uptime", "whoami"],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Keterbatasan utama layanan Shared Hosting dibandingkan VPS adalah...",
                options: &[
                    "Sumber daya CPU/RAM dipakai bersama banyak pengguna dan akses root dibatasi",
                    "Tidak bisa menjalankan halaman HTML sama sekali",
                    "Selalu lebih mahal daripada server fisik dedicated",
                    "Tidak mendukung nama domain",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Fungsi utama Control Panel hosting (seperti aaPanel/CyberPanel/cPanel) adalah...",
                options: &[
                    "Mempermudah pengelolaan domain, SSL, database, dan file hosting melalui antarmuka web",
                    "Menggantikan fungsi router fisik di ISP",
                    "Membuat kabel UTP otomatis",
                    "Menghapus sistem operasi Linux",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Perintah audit cepat untuk menampilkan seluruh port TCP/UDP yang sedang berstatus listening pada server adalah...",
                options: &["ss -tuln", "mkdir", "cat /etc/hostname", "touch"],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Mengapa pembatasan kuota penyimpanan (disk quota) penting pada layanan hosting multi-tenant?",
                options: &[
                    "Mencegah satu akun menghabiskan seluruh kapasitas disk sehingga layanan pengguna lain ikut tumbang",
                    "Mempercepat kecepatan layar monitor",
                    "Menghilangkan kebutuhan backup",
                    "Menonaktifkan firewall server",
                ],
                answer: 0,
            },
        ]),
        "ATP-12" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Perbedaan mendasar antara Virtual Machine (VM) dan Docker Container adalah...",
                options: &[
                    "Container berbagi kernel OS host sehingga jauh lebih ringan dan cepat dijalankan",
                    "VM tidak membutuhkan RAM sama sekali",
                    "Container hanya bisa berjalan di sistem operasi Windows",
                    "Tidak ada perbedaan teknis",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Proxmox VE termasuk ke dalam jenis hypervisor...",
                options: &["Tipe 1 (Bare-Metal)", "Tipe 2 (Hosted)", "Tipe 3 (Browser)", "Bukan hypervisor"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Arti flag '-p 8080:80' pada perintah 'docker run' adalah...",
                options: &[
                    "Memetakan port 8080 pada host ke port 80 di dalam kontainer",
                    "Menghapus port 80 dari sistem operasi",
                    "Membatasi penggunaan RAM sebesar 80 MB",
                    "Mengubah alamat IP server menjadi 80.80.80.80",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Perintah CLI pada node Proxmox VE untuk menampilkan daftar seluruh Virtual Machine (KVM) adalah...",
                options: &["qm list", "docker ps", "mailq", "wg show"],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Risiko utama praktik 'overselling' CPU dan RAM berlebihan pada layanan VPS adalah...",
                options: &[
                    "Performa semua VPS klien melambat drastis saat beban puncak (noisy neighbor)",
                    "Ukuran monitor klien berubah",
                    "Password root otomatis terkirim ke email",
                    "Kabel LAN fisik menjadi putus",
                ],
                answer: 0,
            },
        ]),
        "ATP-13" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Tiga pilar utama keamanan informasi yang dikenal sebagai CIA Triad adalah...",
                options: &[
                    "Confidentiality, Integrity, Availability",
                    "Central, Internet, Access",
                    "Copy, Insert, Archive",
                    "Cloud, IP, Admin",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Mengapa protokol VPN lama PPTP sudah ditinggalkan dan industri beralih ke WireGuard atau OpenVPN?",
                options: &[
                    "PPTP memiliki celah enkripsi lemah sehingga mudah dibobol",
                    "WireGuard tidak dapat melewati jaringan internet",
                    "OpenVPN tidak membutuhkan kunci kriptografi",
                    "PPTP hanya bekerja di IPv6",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Prinsip 'Default Deny' pada aturan firewall (UFW) berarti...",
                options: &[
                    "Semua lalu lintas masuk ditolak kecuali port/layanan yang diizinkan secara eksplisit",
                    "Semua port jaringan dibuka bebas untuk publik",
                    "Server dimatikan setiap malam",
                    "Hanya administrator root yang boleh mengakses web",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Fungsi utama layanan Fail2Ban pada server Linux publik adalah...",
                options: &[
                    "Memblokir otomatis IP penyerang yang berulang kali gagal login (brute-force)",
                    "Menghapus file backup secara terjadwal",
                    "Membuat zona domain DNS baru",
                    "Membagi alamat IP dinamis",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Perintah WireGuard untuk melihat status antarmuka, public key, dan waktu handshake peer adalah...",
                options: &["wg show", "ufw status", "crontab -l", "nginx -t"],
                answer: 0,
            },
        ]),
        "ATP-14" => Some(vec![
            QuizQuestion {
                id: 1,
                q: "Arti dari strategi pencadangan data 'Backup 3-2-1' adalah...",
                options: &[
                    "3 salinan data, 2 media penyimpanan berbeda, dan 1 salinan disimpan di lokasi off-site",
                    "3 server, 2 admin, dan 1 kabel LAN",
                    "3 kali sehari, 2 jam sekali, dan 1 menit jeda",
                    "3 password berbeda pada satu server",
                ],
                answer: 0,
            },
            QuizQuestion {
                id: 2,
                q: "Layanan penjadwal otomatis di Linux untuk menjalankan skrip backup setiap malam adalah...",
                options: &["cron", "ping", "chmod", "nslookup"],
                answer: 0,
            },
            QuizQuestion {
                id: 3,
                q: "Perintah modern berbasis systemd di Debian 12 untuk memeriksa log kegagalan layanan dengan cepat adalah...",
                options: &["journalctl", "rm -rf /var/log", "passwd", "mkdir log"],
                answer: 0,
            },
            QuizQuestion {
                id: 4,
                q: "Perintah untuk menampilkan daftar seluruh unit layanan systemd yang berstatus gagal adalah...",
                options: &["systemctl --failed", "docker images", "df -h", "free -h"],
                answer: 0,
            },
            QuizQuestion {
                id: 5,
                q: "Saat melakukan troubleshooting web server proyek akhir yang tidak dapat diakses, urutan pemeriksaan yang paling sistematis adalah...",
                options: &[
                    "Jaringan/IP -> DNS -> Firewall/Port -> Status layanan Web/DB & Log",
                    "Langsung instal ulang OS dari awal",
                    "Menghapus seluruh isi database",
                    "Mengganti monitor server",
                ],
                answer: 0,
            },
        ]),
        _ => None,
    }
}

/// Mengembalikan soal tanpa kunci jawaban untuk keamanan (anti-inspect).
pub fn to_public_json(questions: &[QuizQuestion]) -> Vec<Value> {
    questions
        .iter()
        .map(|item| {
            json!({
                "id": item.id,
                "q": item.q,
                "options": item.options,
            })
        })
        .collect()
}

/// Menghitung skor 0-100 di sisi server.
pub fn grade_answers(questions: &[QuizQuestion], answers: &[i64]) -> i32 {
    if questions.is_empty() {
        return 0;
    }
    let mut benar = 0;
    for (idx, q) in questions.iter().enumerate() {
        if let Some(&ans) = answers.get(idx) {
            if ans >= 0 && (ans as usize) == q.answer {
                benar += 1;
            }
        }
    }
    ((benar as f64 / questions.len() as f64) * 100.0).round() as i32
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_all_14_atp_quiz_banks_valid() {
        for i in 1..=14 {
            let kode = format!("ATP-{:02}", i);
            let qs = get_questions(&kode).unwrap_or_else(|| panic!("{} harus tersedia", kode));
            assert_eq!(qs.len(), 5, "{} wajib memiliki 5 soal", kode);
            for q in &qs {
                assert!(
                    q.answer < q.options.len(),
                    "{} soal {} memiliki indeks answer di luar opsi",
                    kode,
                    q.id
                );
            }
            let perfect: Vec<i64> = qs.iter().map(|q| q.answer as i64).collect();
            assert_eq!(grade_answers(&qs, &perfect), 100);
        }
    }
}
