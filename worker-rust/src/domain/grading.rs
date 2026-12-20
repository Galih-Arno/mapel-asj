/// Rumus nilai akhir baku:
/// NA = (25% Kuis) + (35% Lab) + (20% STS) + (20% SAS)
#[allow(dead_code)]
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


/// Normalisasi bobot aktif: komponen kosong (None) tidak dihitung 0.
pub fn calculate_final_score(
    avg_quiz: Option<f64>,
    avg_lab: Option<f64>,
    sts: Option<f64>,
    sas: Option<f64>,
) -> Option<i32> {
    let mut weighted = 0.0;
    let mut total_weight = 0.0;

    if let Some(q) = avg_quiz {
        if q.is_finite() { weighted += q * 0.25; total_weight += 0.25; }
    }
    if let Some(l) = avg_lab {
        if l.is_finite() { weighted += l * 0.35; total_weight += 0.35; }
    }
    if let Some(s1) = sts {
        if s1.is_finite() { weighted += s1 * 0.20; total_weight += 0.20; }
    }
    if let Some(s2) = sas {
        if s2.is_finite() { weighted += s2 * 0.20; total_weight += 0.20; }
    }

    if total_weight <= 0.0 {
        None
    } else {
        Some((weighted / total_weight).round() as i32)
    }
}
