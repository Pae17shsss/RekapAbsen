// ============================================================
//  DATA FEBRUARI 2026 – BPS KAB. BANGKA
//  Hari Kerja: 2,3,4,5,6,9,10,11,12,13,16,17,18,19,20,23,24,25,26,27
//  (Libur: Sabtu-Minggu: 1,7,8,14,15,21,22,28)
//  TL ditentukan dari jam masuk vs 07:30 (pangkat di PDF hanya penanda)
// ============================================================

// Helper: hitung TL dari jam masuk (format "HH:MM")
function calcTL(jamMasuk) {
  if (!jamMasuk) return null;
  const [h, m] = jamMasuk.split(':').map(Number);
  const menit = h * 60 + m;
  const batas = 7 * 60 + 30; // 07:30
  const selisih = menit - batas;
  if (selisih <= 0) return 'v';
  if (selisih <= 30) return 'TL1';
  if (selisih <= 60) return 'TL2';
  if (selisih <= 90) return 'TL3';
  return 'TL4';
}

// Helper: hitung PSW dari jam pulang (format "HH:MM"), batas 16:00
function calcPSW(jamPulang) {
  if (!jamPulang) return 'PSW4';
  const [h, m] = jamPulang.split(':').map(Number);
  const menit = h * 60 + m;
  const batas = 16 * 60; // 16:00
  const selisih = batas - menit; // positif = lebih awal
  if (selisih <= 0) return 'v';       // pulang tepat / setelah 16:00
  if (selisih <= 30) return 'PSW1';
  if (selisih <= 60) return 'PSW2';
  if (selisih <= 90) return 'PSW3';
  return 'PSW4';
}

// Untuk hari WFH (Sabtu atau jadwal WFH), batas pulang 15:00
function calcPSW_WFH(jamPulang) {
  if (!jamPulang) return 'PSW4';
  const [h, m] = jamPulang.split(':').map(Number);
  const menit = h * 60 + m;
  const batas = 15 * 60; // 15:00
  const selisih = batas - menit;
  if (selisih <= 0) return 'v';
  if (selisih <= 30) return 'PSW1';
  if (selisih <= 60) return 'PSW2';
  if (selisih <= 90) return 'PSW3';
  return 'PSW4';
}

// Tentukan status akhir dari masuk & pulang
// Jika ada keterangan khusus (PD/CT/S/TK/TD), pakai itu
function resolveStatus(masuk, pulang, ket, isWFH) {
  if (ket === 'PD') return 'PD';
  if (ket === 'CT') return 'CT';
  if (ket === 'CTSW') return 'CTSW';
  if (ket === 'S')  return 'S';
  if (ket === 'TK') return 'TK';
  if (ket === 'TD') return 'TD';
  if (!masuk) return 'TK'; // tidak ada absen masuk
  const tl = calcTL(masuk);
  const psw = isWFH ? calcPSW_WFH(pulang) : calcPSW(pulang);
  // Prioritas: jika terlambat, tampilkan TL; jika pulang cepat tampilkan PSW
  // Jika keduanya, tampilkan yang lebih parah (untuk ringkasan)
  if (tl !== 'v') return tl; // terlambat lebih dominan ditampilkan
  if (psw !== 'v') return psw;
  return 'v';
}

// ---- DATA PEGAWAI FEBRUARI 2026 ----
// Format per hari: resolveStatus('jam_masuk','jam_pulang','ket_khusus',isWFH)
// Hari kerja: 2,3,4,5,6,9,10,11,12,13,16,17,18,19,20,23,24,25,26,27

const DATA_FEBRUARI2026 = {
  label: "Februari 2026",
  bulan: 2,
  tahun: 2026,
  allDays: Array.from({length:28},(_,i)=>i+1),
  workDays: [2,3,4,5,6,9,10,11,12,13,16,17,18,19,20,23,24,25,26,27],
  offDays:  [1,7,8,14,15,21,22,28],
  holidays: {},

  pegawai: [
    {no:1, name:"Berlian Sitorus,S.Si, M.E", nip:"340016900", att:{
      2:  resolveStatus('07:26','16:03','',false),
      3:  resolveStatus('07:24','16:01','',false),
      4:  resolveStatus('07:25','16:04','',false),
      5:  'PD',
      6:  resolveStatus('07:25','16:32','',false),
      9:  resolveStatus('07:27','16:01','',false),
      10: resolveStatus('07:24','16:10','',false),
      11: resolveStatus('07:26','16:08','',false),
      12: resolveStatus('07:25','16:04','',false),
      13: resolveStatus('07:28','16:31','',false),
      16: resolveStatus('07:19','16:02','',false),
      17: resolveStatus('07:49','15:03','',true),
      18: resolveStatus('07:51','16:09','',false),
      19: resolveStatus('07:55','15:13','',true),
      20: resolveStatus('07:54','15:02','',true),
      23: resolveStatus('07:54','15:03','',true),
      24: resolveStatus('07:53','15:04','',true),
      25: resolveStatus('07:52','15:33','',true),
      26: 'v', 27: 'v',
    }},
    {no:2, name:"Bayu Firdaus,S.Mn.", nip:"340017525", att:{
      2:  resolveStatus('07:14','16:03','',false),
      3:  resolveStatus('07:16','16:04','',false),
      4:  resolveStatus('07:10','16:16','',false),
      5:  resolveStatus('07:09','16:03','',false),
      6:  resolveStatus('07:09','16:49','',false),
      9:  resolveStatus('07:00','16:04','',false),
      10: resolveStatus('07:08','16:51','',false),
      11: resolveStatus('07:09','07:09','',false), // PSW4 – hanya absen masuk
      12: resolveStatus('07:15','16:37','',false),
      13: resolveStatus('07:10','16:46','',false),
      16: resolveStatus('07:02','16:47','',false),
      17: resolveStatus('07:35','15:10','',true),
      18: resolveStatus('07:50','16:21','',false),
      19: resolveStatus('07:35','15:09','',true),
      20: resolveStatus('07:36','15:02','',true),
      23: resolveStatus('07:33','15:03','',true),
      24: resolveStatus('07:44','15:51','',true),
      25: resolveStatus('07:39','16:06','',false),
      26: 'v',
      27: resolveStatus('08:02','15:05','',true), // TL1
    }},
    {no:3, name:"Akhmad Pasa,S.T.", nip:"340017526", att:{
      2:  resolveStatus('07:10','16:38','',false),
      3:  resolveStatus('06:35','16:05','',false),
      4:  resolveStatus('07:01','16:12','',false),
      5:  resolveStatus('06:40','17:02','',false),
      6:  resolveStatus('07:04','16:39','',false),
      9:  resolveStatus('07:23','16:10','',false),
      10: 'CT',
      11: resolveStatus('06:51','17:26','',false),
      12: resolveStatus('06:58','16:20','',false),
      13: resolveStatus('06:51','16:56','',false),
      16: resolveStatus('07:17','16:16','',false),
      17: resolveStatus('07:39','15:11','',true),
      18: resolveStatus('07:38','16:06','',false),
      19: resolveStatus('07:15','15:25','',true),
      20: resolveStatus('07:18','15:35','',true),
      23: resolveStatus('07:16','15:09','',true),
      24: resolveStatus('07:17','15:18','',true),
      25: resolveStatus('07:13','16:21','',false),
      26: 'v',
      27: resolveStatus('08:00','16:32','',false), // TL1
    }},
    {no:4, name:"Mardian Zahdi,A.Md", nip:"340017527", att:{
      2:  resolveStatus('07:26','16:09','',false),
      3:  resolveStatus('07:20','16:09','',false),
      4:  resolveStatus('07:29','07:29','',false), // PSW4
      5:  resolveStatus('07:27','16:04','',false),
      6:  resolveStatus('07:26','16:35','',false),
      9:  resolveStatus('07:25','16:01','',false),
      10: resolveStatus('07:26','16:08','',false),
      11: resolveStatus('07:28','16:03','',false),
      12: resolveStatus('07:29','16:06','',false),
      13: resolveStatus('07:15','16:34','',false),
      16: resolveStatus('07:19','16:03','',false),
      17: resolveStatus('07:39','15:04','',true),
      18: resolveStatus('07:46','16:00','',false),
      19: resolveStatus('07:25','15:18','',true),
      20: resolveStatus('07:56','15:05','',true), // TL2
      23: resolveStatus('07:55','15:08','',true), // TL1
      24: resolveStatus('07:48','15:51','',true),
      25: resolveStatus('07:55','15:40','',true),
      26: 'v',
      27: resolveStatus('08:02','15:05','',true), // TL1
    }},
    {no:5, name:"Darus Salam,S.Mn", nip:"340017741", att:{
      2:  resolveStatus('07:25','16:01','',false),
      3:  resolveStatus('07:21','16:01','',false),
      4:  resolveStatus('07:23','16:10','',false),
      5:  resolveStatus('07:29','17:28','',false),
      6:  resolveStatus('07:24','16:33','',false),
      9:  resolveStatus('07:25','16:01','',false),
      10: resolveStatus('07:27','16:02','',false),
      11: resolveStatus('07:10','17:11','',false),
      12: resolveStatus('07:11','16:17','',false),
      13: resolveStatus('07:27','16:31','',false),
      16: resolveStatus('07:19','16:04','',false),
      17: resolveStatus('07:48','15:05','',true),
      18: resolveStatus('07:50','15:55','',true),
      19: resolveStatus('07:59','15:46','',true), // TL1
      20: resolveStatus('07:56','15:01','',true), // TL2
      23: resolveStatus('07:59','15:01','',true), // TL1
      24: resolveStatus('07:57','15:58','',true), // TL1
      25: resolveStatus('07:53','15:47','',true),
      26: 'v',
      27: resolveStatus('07:49','16:10','',false),
    }},
    {no:6, name:"Suratno,S. Mn", nip:"340019792", att:{
      2:  resolveStatus('07:24','16:09','',false),
      3:  resolveStatus('07:21','16:03','',false),
      4:  resolveStatus('07:23','16:08','',false),
      5:  resolveStatus('06:09','18:02','',false),
      6:  resolveStatus('07:25','16:32','',false),
      9:  resolveStatus('07:21','16:03','',false),
      10: resolveStatus('07:23','16:36','',false),
      11: resolveStatus('07:22','16:28','',false),
      12: resolveStatus('07:25','17:04','',false),
      13: resolveStatus('07:25','16:32','',false),
      16: resolveStatus('07:16','16:09','',false),
      17: resolveStatus('07:53','15:12','',true),
      18: resolveStatus('07:52','15:38','',true),
      19: resolveStatus('07:49','15:20','',true),
      20: resolveStatus('08:20','15:05','',true), // TL1
      23: resolveStatus('07:49','15:04','',true),
      24: resolveStatus('07:45','16:08','',false),
      25: resolveStatus('07:49','15:49','',true),
      26: 'v',
      27: resolveStatus('07:50','17:24','',false),
    }},
    {no:7, name:"Suhairiyantono,SE", nip:"340019854", att:{
      2:  resolveStatus('07:27','16:10','',false),
      3:  resolveStatus('07:04','16:16','',false),
      4:  resolveStatus('07:16','18:56','',false),
      5:  resolveStatus('06:56','19:55','',false),
      6:  resolveStatus('07:14','16:49','',false),
      9:  resolveStatus('06:29','16:18','',false),
      10: resolveStatus('07:04','20:57','',false),
      11: resolveStatus('06:56','19:59','',false),
      12: resolveStatus('07:29','19:27','',false),
      13: resolveStatus('06:43','16:44','',false),
      16: resolveStatus('06:52','19:09','',false),
      17: resolveStatus('07:26','15:18','',true),
      18: resolveStatus('07:34','15:51','',true),
      19: resolveStatus('06:28','16:09','',false),
      20: resolveStatus('06:57','16:00','',false),
      23: resolveStatus('07:48','15:47','',true),
      24: resolveStatus('07:52','15:34','',true),
      25: resolveStatus('06:52','16:18','',false),
      26: 'v', 27: 'v',
    }},
    {no:8, name:"Yosefpriyanto,S.Tr.Stat., S.E.", nip:"340020404", att:{
      2:  resolveStatus('07:06','16:31','',false),
      3:  resolveStatus('07:10','16:58','',false),
      4:  resolveStatus('07:10','16:18','',false),
      5:  resolveStatus('07:15','16:14','',false),
      6:  resolveStatus('07:14','16:38','',false),
      9:  resolveStatus('07:15','16:26','',false),
      10: resolveStatus('07:17','17:25','',false),
      11: resolveStatus('07:14','16:23','',false),
      12: resolveStatus('07:11','16:23','',false),
      13: resolveStatus('07:08','16:40','',false),
      16: resolveStatus('07:19','16:20','',false),
      17: resolveStatus('07:39','07:39','',true), // PSW4
      18: resolveStatus('07:48','16:35','',false),
      19: resolveStatus('07:28','15:10','',true),
      20: resolveStatus('07:29','16:41','',false),
      23: resolveStatus('07:33','15:03','',true),
      24: resolveStatus('07:34','07:34','',true), // PSW4
      25: resolveStatus('07:35','15:48','',true),
      26: 'v',
      27: resolveStatus('08:29','15:46','',true), // TL1
    }},
    {no:9, name:"Sisca Safutri Dalimunthe,SE", nip:"340020405", att:{
      2:  resolveStatus('07:18','17:28','',false),
      3:  resolveStatus('07:25','16:16','',false),
      4:  resolveStatus('07:24','16:10','',false),
      5:  resolveStatus('07:26','16:28','',false),
      6:  resolveStatus('08:06','16:43','',false), // TL1
      9:  resolveStatus('07:24','16:49','',false),
      10: resolveStatus('07:21','16:53','',false),
      11: resolveStatus('07:24','16:19','',false),
      12: resolveStatus('07:29','16:47','',false),
      13: resolveStatus('07:27','16:35','',false),
      16: resolveStatus('07:13','16:58','',false),
      17: resolveStatus('07:51','15:21','',true),
      18: resolveStatus('07:46','15:46','',true),
      19: resolveStatus('07:28','15:12','',true),
      20: resolveStatus('07:38','15:17','',true),
      23: resolveStatus('07:26','15:11','',true),
      24: resolveStatus('08:10','15:55','',true), // TL1
      25: resolveStatus('07:28','15:52','',true),
      26: 'v',
      27: resolveStatus('07:45','15:18','',true),
    }},
    {no:10, name:"Ruli Ikhwani,SE", nip:"340020407", att:{
      2:  resolveStatus('07:05','16:10','',false),
      3:  resolveStatus('07:06','16:38','',false),
      4:  resolveStatus('07:02','16:33','',false),
      5:  resolveStatus('07:19','07:19','',false), // PSW4
      6:  resolveStatus('06:50','17:00','',false),
      9:  resolveStatus('07:12','16:12','',false),
      10: resolveStatus('07:19','16:43','',false),
      11: resolveStatus('07:07','16:17','',false),
      12: resolveStatus('07:04','16:51','',false),
      13: resolveStatus('07:06','20:28','',false),
      16: resolveStatus('07:26','16:02','',false),
      17: resolveStatus('07:55','15:14','',true),
      18: resolveStatus('07:57','15:53','',true),
      19: resolveStatus('07:14','15:26','',true),
      20: resolveStatus('07:10','15:08','',true),
      23: resolveStatus('07:12','15:06','',true),
      24: resolveStatus('07:25','15:55','',true),
      25: resolveStatus('07:31','15:44','',true),
      26: 'v',
      27: resolveStatus('08:01','17:24','',false), // TL1
    }},
    {no:11, name:"Pratama Maesza,SST, M.Han.", nip:"340050197", att:{
      2:  resolveStatus('07:15','16:05','',false),
      3:  resolveStatus('07:28','16:30','',false),
      4:  resolveStatus('07:27','16:34','',false),
      5:  resolveStatus('07:13','16:31','',false),
      6:  resolveStatus('07:29','16:56','',false),
      9:  resolveStatus('07:26','16:26','',false),
      10: resolveStatus('07:13','16:39','',false),
      11: resolveStatus('07:28','16:05','',false),
      12: resolveStatus('07:11','16:05','',false),
      13: resolveStatus('07:23','16:57','',false),
      16: resolveStatus('07:28','16:15','',false),
      17: resolveStatus('07:52','15:36','',true),
      18: resolveStatus('08:00','15:57','',true), // TL1
      19: resolveStatus('07:40','15:57','',true),
      20: resolveStatus('07:48','15:06','',true),
      23: resolveStatus('07:37','15:19','',true),
      24: resolveStatus('07:39','17:01','',false),
      25: resolveStatus('07:27','17:17','',false),
      26: 'v',
      27: resolveStatus('09:01','16:03','',false), // TL3
    }},
    {no:12, name:"Santy Fajaria,SST, MT.", nip:"340050239", att:{
      2:  resolveStatus('07:12','16:47','',false),
      3:  resolveStatus('07:08','07:08','',false), // PSW4
      4:  resolveStatus('07:05','17:38','',false),
      5:  'PD',
      6:  resolveStatus('07:21','17:00','',false),
      9:  resolveStatus('07:15','16:19','',false),
      10: resolveStatus('07:19','16:55','',false),
      11: resolveStatus('07:06','17:40','',false),
      12: resolveStatus('06:55','17:07','',false),
      13: resolveStatus('06:48','18:07','',false),
      16: resolveStatus('07:14','16:32','',false),
      17: resolveStatus('06:59','16:07','',false),
      18: resolveStatus('07:10','17:19','',false),
      19: resolveStatus('07:13','16:32','',false),
      20: resolveStatus('07:10','16:38','',false),
      23: resolveStatus('06:51','16:11','',false),
      24: resolveStatus('07:11','16:16','',false),
      25: resolveStatus('07:07','16:48','',false),
      26: 'v',
      27: resolveStatus('08:42','16:27','',false), // TL2
    }},
    {no:13, name:"Dian Ariewidayanti,S.ST", nip:"340053199", att:{
      2:  resolveStatus('07:29','16:35','',false),
      3:  resolveStatus('07:20','16:30','',false),
      4:  resolveStatus('07:27','17:40','',false),
      5:  resolveStatus('07:30','17:05','',false),
      6:  resolveStatus('07:27','16:45','',false),
      9:  resolveStatus('07:22','16:49','',false),
      10: 'TD',
      11: resolveStatus('07:26','16:19','',false),
      12: resolveStatus('07:30','16:27','',false),
      13: resolveStatus('10:46','16:35','',false), // TL4
      16: resolveStatus('07:28','16:29','',false),
      17: resolveStatus('07:55','15:24','',true),
      18: resolveStatus('07:59','15:35','',true),
      19: resolveStatus('07:52','16:07','',false),
      20: resolveStatus('07:56','15:25','',true),
      23: resolveStatus('07:56','15:16','',true),
      24: resolveStatus('07:50','15:51','',true),
      25: resolveStatus('07:52','15:53','',true),
      26: 'v', 27: 'v',
    }},
    {no:14, name:"Sadespan,S.E.", nip:"340054765", att:{
      2:  resolveStatus('06:56','16:15','',false),
      3:  resolveStatus('07:01','16:03','',false),
      4:  resolveStatus('07:03','17:00','',false),
      5:  resolveStatus('07:05','16:25','',false),
      6:  resolveStatus('06:24','16:31','',false),
      9:  resolveStatus('07:16','16:04','',false),
      10: resolveStatus('07:02','16:07','',false),
      11: resolveStatus('07:01','16:23','',false),
      12: resolveStatus('07:05','16:33','',false),
      13: resolveStatus('07:04','16:36','',false),
      16: resolveStatus('07:21','16:02','',false),
      17: resolveStatus('07:57','15:03','',true),
      18: resolveStatus('07:53','15:32','',true),
      19: resolveStatus('07:23','15:09','',true),
      20: resolveStatus('07:08','15:33','',true),
      23: resolveStatus('07:13','15:30','',true),
      24: resolveStatus('07:20','15:47','',true),
      25: resolveStatus('07:03','16:00','',false),
      26: 'v',
      27: resolveStatus('07:12','15:21','',true),
    }},
    {no:15, name:"Nia Anggraini Rozama,SST", nip:"340055861", att:{
      2:  resolveStatus('07:17','16:04','',false),
      3:  resolveStatus('07:38','16:33','',false), // TL1
      4:  resolveStatus('07:28','16:32','',false),
      5:  resolveStatus('07:28','16:07','',false),
      6:  resolveStatus('07:29','16:32','',false),
      9:  resolveStatus('07:11','16:08','',false),
      10: resolveStatus('07:26','16:47','',false),
      11: resolveStatus('07:22','16:56','',false),
      12: resolveStatus('07:13','16:11','',false),
      13: resolveStatus('07:21','16:51','',false),
      16: resolveStatus('07:15','16:04','',false),
      17: resolveStatus('07:46','15:11','',true),
      18: resolveStatus('07:43','15:52','',true),
      19: resolveStatus('07:45','16:14','',false),
      20: resolveStatus('07:53','15:05','',true),
      23: resolveStatus('07:31','15:09','',true),
      24: resolveStatus('07:39','15:58','',true),
      25: resolveStatus('07:38','15:48','',true),
      26: 'v',
      27: resolveStatus('08:45','15:20','',true), // TL2
    }},
    {no:16, name:"Budi Utama,SST", nip:"340056753", att:{
      2:  resolveStatus('07:26','16:09','',false),
      3:  resolveStatus('07:22','16:10','',false),
      4:  resolveStatus('07:24','16:18','',false),
      5:  resolveStatus('07:29','16:55','',false),
      6:  resolveStatus('07:51','16:59','',false), // TL1
      9:  resolveStatus('07:26','07:26','',false), // PSW4
      10: resolveStatus('07:24','16:46','',false),
      11: resolveStatus('07:25','16:10','',false),
      12: resolveStatus('07:24','16:10','',false),
      13: resolveStatus('07:29','16:33','',false),
      16: 'CT',
      17: resolveStatus('07:49','15:10','',true),
      18: resolveStatus('07:51','15:39','',true),
      19: resolveStatus('07:58','15:21','',true),
      20: resolveStatus('07:54','15:06','',true),
      23: resolveStatus('07:54','15:04','',true),
      24: resolveStatus('08:00','15:32','',true), // TL1
      25: resolveStatus('07:57','16:19','',false),
      26: 'v', 27: 'v',
    }},
    {no:17, name:"Muhammad Al Fiqrie,S.Tr.Stat.", nip:"340060211", att:{
      2:  resolveStatus('07:26','17:19','',false),
      3:  resolveStatus('07:26','16:05','',false),
      4:  'TD',
      5:  resolveStatus('07:29','16:12','',false),
      6:  resolveStatus('07:28','16:59','',false),
      9:  resolveStatus('07:28','16:22','',false),
      10: 'TD',
      11: resolveStatus('07:28','16:47','',false),
      12: resolveStatus('07:27','16:58','',false),
      13: resolveStatus('07:28','16:55','',false),
      16: resolveStatus('07:28','16:05','',false),
      17: resolveStatus('07:56','15:16','',true),
      18: resolveStatus('07:56','16:16','',false),
      19: resolveStatus('07:56','15:48','',true),
      20: resolveStatus('07:57','15:16','',true),
      23: resolveStatus('07:53','15:15','',true),
      24: resolveStatus('07:58','16:01','',false),
      25: resolveStatus('07:58','16:42','',false),
      26: 'v',
      27: resolveStatus('08:01','16:34','',false), // TL1
    }},
    {no:18, name:"Tiara Guslendra,A.Md.Stat", nip:"340060432", att:{
      2:  resolveStatus('06:44','16:12','',false),
      3:  resolveStatus('06:49','16:08','',false),
      4:  resolveStatus('06:43','16:10','',false),
      5:  resolveStatus('06:40','16:27','',false),
      6:  resolveStatus('06:57','16:37','',false),
      9:  resolveStatus('06:46','16:13','',false),
      10: 'PD',
      11: resolveStatus('06:46','16:48','',false),
      12: resolveStatus('06:47','16:17','',false),
      13: resolveStatus('06:52','16:37','',false),
      16: 'CT',
      17: resolveStatus('07:32','15:07','',true),
      18: resolveStatus('07:39','15:34','',true),
      19: resolveStatus('07:37','15:04','',true),
      20: resolveStatus('07:43','15:10','',true),
      23: resolveStatus('07:43','15:04','',true),
      24: resolveStatus('07:42','15:28','',true),
      25: resolveStatus('07:42','15:43','',true),
      26: 'v',
      27: resolveStatus('09:10','15:10','',true), // TL3
    }},
    {no:19, name:"Audrey,A.Md.Stat.", nip:"340063060", att:{
      2:  resolveStatus('07:22','18:46','',false),
      3:  resolveStatus('07:29','16:27','',false),
      4:  resolveStatus('07:29','16:51','',false),
      5:  resolveStatus('07:29','16:09','',false),
      6:  resolveStatus('07:29','16:52','',false),
      9:  resolveStatus('07:29','16:14','',false),
      10: resolveStatus('07:28','16:28','',false),
      11: resolveStatus('07:29','16:24','',false),
      12: resolveStatus('07:29','16:17','',false),
      13: resolveStatus('07:29','07:29','',false), // PSW4
      16: resolveStatus('07:28','20:47','',false),
      17: resolveStatus('07:58','15:29','',true),
      18: resolveStatus('07:59','16:03','',false),
      19: resolveStatus('07:59','16:14','',false),
      20: resolveStatus('07:58','15:34','',true),
      23: resolveStatus('07:59','16:50','',false),
      24: resolveStatus('07:59','17:04','',false),
      25: resolveStatus('07:59','16:21','',false),
      26: 'v',
      27: resolveStatus('08:34','17:33','',false), // TL1
    }},
    {no:20, name:"Filmon Kharismartin Silaen,A.Md.Stat.", nip:"340063174", att:{
      2:  resolveStatus('07:26','17:46','',false),
      3:  resolveStatus('07:27','16:00','',false),
      4:  resolveStatus('07:27','16:41','',false),
      5:  resolveStatus('07:29','16:01','',false),
      6:  resolveStatus('07:26','16:31','',false),
      9:  resolveStatus('07:27','16:02','',false),
      10: resolveStatus('07:29','16:10','',false),
      11: resolveStatus('07:28','16:14','',false),
      12: resolveStatus('07:27','16:04','',false),
      13: resolveStatus('07:27','18:02','',false),
      16: resolveStatus('07:29','16:00','',false),
      17: resolveStatus('07:55','15:06','',true),
      18: resolveStatus('07:57','15:32','',true),
      19: resolveStatus('07:46','15:51','',true),
      20: resolveStatus('07:53','15:36','',true),
      23: resolveStatus('07:54','15:01','',true),
      24: resolveStatus('07:54','15:52','',true),
      25: resolveStatus('07:55','15:54','',true),
      26: 'v',
      27: resolveStatus('08:10','15:25','',true), // TL1
    }},
    {no:21, name:"Raja Saiban,S.Tr.Stat", nip:"340063463", att:{
      2:  resolveStatus('07:26','17:16','',false),
      3:  resolveStatus('07:23','16:04','',false),
      4:  resolveStatus('07:25','16:01','',false),
      5:  resolveStatus('07:27','16:03','',false),
      6:  resolveStatus('07:15','16:44','',false),
      9:  resolveStatus('07:12','16:02','',false),
      10: resolveStatus('07:19','16:13','',false),
      11: resolveStatus('07:27','16:24','',false),
      12: resolveStatus('06:56','16:27','',false),
      13: resolveStatus('07:27','16:59','',false),
      16: resolveStatus('07:27','16:22','',false),
      17: resolveStatus('07:34','15:07','',true),
      18: resolveStatus('06:59','15:58','',true),
      19: resolveStatus('06:51','15:04','',true),
      20: resolveStatus('07:52','15:01','',true),
      23: resolveStatus('07:34','15:01','',true),
      24: resolveStatus('07:40','15:12','',true),
      25: resolveStatus('07:42','15:44','',true),
      26: 'v',
      27: resolveStatus('08:11','15:25','',true), // TL1
    }},
    {no:22, name:"Arief Sumartio", nip:"340064249", att:{
      2:  resolveStatus('07:11','18:50','',false),
      3:  resolveStatus('06:41','19:11','',false),
      4:  resolveStatus('06:48','17:08','',false),
      5:  resolveStatus('07:18','18:50','',false),
      6:  resolveStatus('06:47','18:53','',false),
      9:  resolveStatus('06:43','18:53','',false),
      10: resolveStatus('06:51','17:13','',false),
      11: resolveStatus('07:02','18:48','',false),
      12: resolveStatus('06:48','17:35','',false),
      13: resolveStatus('06:56','17:31','',false),
      16: resolveStatus('06:48','20:50','',false),
      17: resolveStatus('07:07','18:35','',false),
      18: resolveStatus('07:35','17:35','',false),
      19: resolveStatus('06:49','19:18','',false),
      20: resolveStatus('06:45','16:34','',false),
      23: resolveStatus('07:25','17:59','',false),
      24: resolveStatus('07:13','17:41','',false),
      25: resolveStatus('06:53','17:32','',false),
      26: 'v',
      27: resolveStatus('07:19','17:25','',false),
    }},
    {no:23, name:"Friliko Wira Mandala Putra,S.E.", nip:"340064623", att:{
      2:  resolveStatus('06:37','17:32','',false),
      3:  resolveStatus('06:54','16:53','',false),
      4:  resolveStatus('06:52','16:38','',false),
      5:  resolveStatus('06:13','17:49','',false),
      6:  resolveStatus('07:02','16:59','',false),
      9:  resolveStatus('06:50','18:23','',false),
      10: resolveStatus('07:11','18:48','',false),
      11: resolveStatus('06:04','16:14','',false),
      12: resolveStatus('06:55','16:58','',false),
      13: resolveStatus('06:16','18:43','',false),
      16: resolveStatus('06:51','16:20','',false),
      17: resolveStatus('06:58','19:38','',false),
      18: resolveStatus('06:24','15:58','',true),
      19: resolveStatus('06:50','16:04','',false),
      20: resolveStatus('07:27','19:21','',false),
      23: resolveStatus('07:36','19:24','',false),
      24: resolveStatus('06:42','16:06','',false),
      25: resolveStatus('07:21','18:05','',false),
      26: 'v',
      27: resolveStatus('09:36','15:25','',true), // TL4
    }},
    {no:24, name:"Wahyu Parmonangan Akbar,SST", nip:"340057638", att:{
      2:  'TL', // TL (dari PDF, jam tidak terbaca jelas – pukul 07:27 dst)
      3:  'TL',
      4:  resolveStatus('07:27','16:09','',false),
      5:  'PD',
      6:  resolveStatus('07:25','18:11','',false),
      9:  resolveStatus('07:24','17:47','',false),
      10: 'PD',
      11: resolveStatus('07:24','18:24','',false),
      12: resolveStatus('07:20','18:29','',false),
      13: resolveStatus('07:16','17:32','',false),
      16: resolveStatus('07:24','16:07','',false),
      17: resolveStatus('07:50','17:03','',false),
      18: resolveStatus('06:52','17:29','',false),
      19: resolveStatus('06:27','16:55','',false),
      20: resolveStatus('06:58','17:51','',false),
      23: resolveStatus('07:28','16:01','',false),
      24: resolveStatus('07:28','17:12','',false),
      25: resolveStatus('07:28','17:28','',false),
      26: 'v',
      27: resolveStatus('08:02','17:41','',false), // TL1
    }},
    {no:25, name:"Muhammad Firdaus,SE, M.A.P.", nip:"340017159", att:{
      2:  resolveStatus('07:25','16:09','',false),
      3:  resolveStatus('07:27','16:07','',false),
      4:  resolveStatus('07:24','16:10','',false),
      5:  resolveStatus('07:21','16:35','',false),
      6:  resolveStatus('07:25','16:37','',false),
      9:  resolveStatus('07:26','16:42','',false),
      10: resolveStatus('07:23','16:55','',false),
      11: resolveStatus('07:26','18:53','',false),
      12: resolveStatus('07:25','16:13','',false),
      13: resolveStatus('07:25','16:44','',false),
      16: resolveStatus('07:22','16:21','',false),
      17: resolveStatus('07:50','15:10','',true),
      18: resolveStatus('07:47','16:05','',false),
      19: 'CT',
      20: resolveStatus('07:43','15:20','',true),
      23: resolveStatus('07:53','15:06','',true),
      24: resolveStatus('07:47','15:59','',true),
      25: resolveStatus('07:46','15:57','',true),
      26: 'v', 27: 'v',
    }},
    {no:26, name:"Eko Susanto", nip:"340064510", att:{
      2:  resolveStatus('06:47','17:16','',false),
      3:  resolveStatus('06:41','19:02','',false),
      4:  resolveStatus('06:22','16:56','',false),
      5:  resolveStatus('06:46','16:48','',false),
      6:  resolveStatus('07:14','18:50','',false),
      9:  resolveStatus('06:55','16:35','',false),
      10: resolveStatus('06:26','18:51','',false),
      11: resolveStatus('06:30','16:42','',false),
      12: resolveStatus('06:52','17:00','',false),
      13: resolveStatus('07:09','17:21','',false),
      16: resolveStatus('06:15','18:53','',false),
      17: resolveStatus('06:03','17:19','',false),
      18: resolveStatus('07:05','18:49','',false),
      19: resolveStatus('06:44','18:52','',false),
      20: resolveStatus('06:36','16:26','',false),
      23: resolveStatus('07:08','17:29','',false),
      24: resolveStatus('07:20','07:20','',false), // PSW4
      25: resolveStatus('07:16','19:23','',false),
      26: 'v',
      27: resolveStatus('06:33','16:28','',false),
    }},
  ]
};
