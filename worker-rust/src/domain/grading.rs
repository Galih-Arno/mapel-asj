/// Rumus nilai akhir baku:
/// NA = (25% Kuis) + (35% Lab) + (20% STS) + (20% SAS)
pub fn hitung_nilai_akhir(kuis: f64, lab: f64, sts: f64, sas: f64) -> i32 {
    ((0.25 * kuis) + (0.35 * lab) + (0.20 * sts) + (0.20 * sas)).round() as i32
}

pub fn predikat_kktp(nilai: i32) -> &'static str {
    if nilai >= 90 {
        "A"
    } else if nilai >= 80 {
        "B"
    } else if nilai >= 75 {
        "C"
    } else {
        "D"
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_rumus_nilai_akhir() {
        assert_eq!(hitung_nilai_akhir(70.0, 100.0, 80.0, 80.0), 85);
        assert_eq!(predikat_kktp(85), "B");
        assert_eq!(predikat_kktp(74), "D");
    }
}
