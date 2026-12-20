/// Skoring indikatif otomatis untuk jawaban Refleksi (Exit Ticket)
/// berbasis rubrik kata kunci per ATP. Nilai bersifat indikatif (rekomendasi)
/// dan tetap dapat di-override manual oleh guru.

#[allow(dead_code)]
pub struct RubricResult {
    pub score: i32,
    pub label: &'static str,
    pub matched: usize,
    pub total: usize,
}

#[allow(dead_code)]
pub fn keywords_for(kode_modul: &str) -> &'static [&'static str] {
    match kode_modul.to_uppercase().as_str() {
        "ATP-01" => &["bentrok", "ip", "konflik", "ram", "cpu", "gui", "cli"],
        "ATP-02" => &["etc", "var", "log", "pwd", "grep", "pipe", "direktori"],
        "ATP-03" => &["debian", "lvm", "partisi", "ip", "statis", "repo", "apt"],
        "ATP-04" => &["chmod", "user", "grup", "ssh", "enkripsi", "backup", "izin"],
        "ATP-05" => &["dhcp", "dora", "discover", "offer", "request", "ack", "lease"],
        "ATP-06" => &["dns", "bind", "domain", "forward", "reverse", "ip", "zone"],
        "ATP-07" => &["sftp", "samba", "smb", "ssh", "share", "file", "lintas"],
        "ATP-08" => &["http", "https", "ssl", "vhost", "nginx", "apache", "port"],
        "ATP-09" => &["mariadb", "database", "sql", "tabel", "user", "privilege", "query"],
        "ATP-10" => &["mail", "smtp", "imap", "postfix", "dovecot", "mx", "webmail"],
        "ATP-11" => &["panel", "hosting", "shared", "vps", "dedicated", "domain"],
        "ATP-12" => &["proxmox", "vm", "hypervisor", "docker", "container", "volume", "image"],
        "ATP-13" => &["vpn", "wireguard", "tunnel", "firewall", "ufw", "nftables", "port"],
        "ATP-14" => &["monitoring", "log", "backup", "drp", "troubleshooting", "uptime"],
        _ => &["server", "jaringan", "linux", "konfigurasi"],
    }
}

#[allow(dead_code)]
pub fn evaluate_reflection(kode_modul: &str, text: &str) -> RubricResult {
    let lower = text.trim().to_lowercase();
    let kws = keywords_for(kode_modul);
    let total = kws.len().max(1);

    if lower.len() < 10 {
        return RubricResult {
            score: 0,
            label: "Perlu Ditinjau",
            matched: 0,
            total,
        };
    }

    let matched = kws.iter().filter(|kw| lower.contains(*kw)).count();
    let raw = ((matched as f64 / total as f64) * 100.0).round() as i32;
    // Skor indikatif minimal 60 bila siswa menulis jawaban bermakna >= 25 karakter
    let score = if lower.len() >= 25 && matched >= 1 {
        raw.max(60).min(100)
    } else {
        raw.min(100)
    };

    let label = if score >= 75 {
        "Sesuai"
    } else {
        "Perlu Ditinjau"
    };

    RubricResult {
        score,
        label,
        matched,
        total,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_evaluate_reflection_atp01() {
        let res = evaluate_reflection(
            "ATP-01",
            "Jika IP sama akan bentrok konflik dan RAM cepat penuh pada GUI dibanding CLI",
        );
        assert!(res.score >= 75);
        assert_eq!(res.label, "Sesuai");
        assert!(res.matched >= 4);
    }

    #[test]
    fn test_evaluate_reflection_short() {
        let res = evaluate_reflection("ATP-01", "ok");
        assert_eq!(res.score, 0);
        assert_eq!(res.label, "Perlu Ditinjau");
    }
}
