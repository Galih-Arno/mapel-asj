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
