
function drawGlaceon(time, baseTransform) {
    // Warna Jolteon
    const blue = [0.0, 0.5, 1.0]; // Biru terang
    const darkBlue = [0.0, 0.3, 0.7]; // Biru gelap
    const lightBlue = [0.7, 0.9, 1.0]; // Biru sangat terang, hampir putih
    const deepestBlue = [0.0, 0.1, 0.3]; // Untuk telapak kaki

    // <<< Frekuensi & Amplitudo Animasi Kaki >>>
    const walkCycleSpeed = 10; 
    const legSwingAngle = Math.PI / 9; // Ayunan maksimal tulang kering
    const thighSwingFactor = 0.4; // Seberapa besar paha ikut berayun (40%)

    // Bounce utama untuk pasangan diagonal 1 (Kiri Depan & Kanan Belakang)
    const bounceDiagonal1 = Math.sin(time * walkCycleSpeed) * legSwingAngle;
    // Bounce utama untuk pasangan diagonal 2 (Kanan Depan & Kiri Belakang)
    const bounceDiagonal2 = -Math.sin(time * walkCycleSpeed) * legSwingAngle; 

    // Sudut dasar tulang kering belakang 
    const baseAngleBackShin = -19.2 * Math.PI / 180; // Radian untuk tulang kering belakang
    // Sudut dasar paha belakang (sedikit lebih tegak dari tulang kering)
    const baseAngleBackThigh = Math.PI / 12; // Radian untuk paha belakang

    // =================================================================
    // === PARENT (LEVEL 0): ROOT / BADAN UTAMA (Main Body) ===
    // =================================================================
    let rootMatrix = new Float32Array(baseTransform);
    rootMatrix = Matrix4.translate(rootMatrix, [0, 26, -10]); 
    rootMatrix = Matrix4.rotateX(rootMatrix, 0.1); 

    // --- Gambar BADAN UTAMA ---
    let bodyMatrix = Matrix4.scale(rootMatrix, [10, 7, 15]);
    drawMesh(createEllipsoid(1, 1, 1, 20), lightBlue, bodyMatrix);

    let motifMatrix1 = Matrix4.translate(bodyMatrix, [0, 0.5, 0.7]);
    motifMatrix1 = Matrix4.translate(motifMatrix1, [0, 0.5, 0]);
    motifMatrix1 = Matrix4.rotateX(motifMatrix1, -Math.PI / 2);
    // motifMatrix = Matrix4.rotateY(motifMatrix, Math.PI / 2);
    motifMatrix1 = Matrix4.scale(motifMatrix1, [0.25, 0.3, 0.1]);
    motifMatrix1 = Matrix4.translate(motifMatrix1, [0, 0.5, 0]);
    drawMesh(createEllipticCone(1, 1, 1, 32), blue, motifMatrix1);

    let motifMatrix2 = Matrix4.translate(bodyMatrix, [0, 0.5, -0.1]);
    motifMatrix2 = Matrix4.translate(motifMatrix2, [0, 0.5, 0]);
    motifMatrix2 = Matrix4.rotateX(motifMatrix2, (-Math.PI / 2)-0.4);
    // motifMatrix2 = Matrix4.rotateZ(motifMatrix2, 1);
    // motifMatrix2 = Matrix4.rotateY(motifMatrix2, 0);
    motifMatrix2 = Matrix4.scale(motifMatrix2, [0.35, 0.55, 0.1]);
    motifMatrix2 = Matrix4.translate(motifMatrix2, [0, 0.5, 0]);
    drawMesh(createEllipticCone(1, 1, 1, 32), blue, motifMatrix2);

    let motifMatrix3 = Matrix4.translate(bodyMatrix, [0, 0.25, -0.6]);
    motifMatrix3 = Matrix4.translate(motifMatrix3, [0, 0.5, 0]);
    motifMatrix3 = Matrix4.rotateX(motifMatrix3, (Math .PI / 2)-0.5);
    // motifMatrix3 = Matrix4.rotateZ(motifMatrix3, Math.PI / 2);
    motifMatrix3 = Matrix4.scale(motifMatrix3, [0.35, 0.55, 0.1]);
    motifMatrix3 = Matrix4.translate(motifMatrix3, [0, 0.5, 0]);
    drawMesh(createEllipticCone(1, 1, 1, 32), blue, motifMatrix3);

    // =================================================================
    // === KEPALA & BAGIANNYA (Tidak berubah) ===
    // =================================================================
    let headMatrix = Matrix4.translate(rootMatrix, [0, 11, 15]);
        // --- Gambar CRANIUM (bagian utama kepala, anak dari headMatrix) ---
    let craniumMatrix = Matrix4.scale(headMatrix, [8, 7, 8.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), lightBlue, craniumMatrix); 

    let neckMatrix = Matrix4.translate(rootMatrix, [0, 2, 10.]);
        // --- Gambar CRANIUM (bagian utama kepala, anak dari headMatrix) ---
    neckMatrix = Matrix4.scale(neckMatrix, [5, 6, 5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), lightBlue, neckMatrix); 
    
    // --- Gambar MONCONG (anak dari headMatrix) ---
    let snoutMatrix = Matrix4.translate(headMatrix, [0, -2.5, 3.3]); 
    snoutMatrix = Matrix4.rotateX(snoutMatrix, 0.15);
    snoutMatrix = Matrix4.scale(snoutMatrix, [5, 2, 7]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), lightBlue, snoutMatrix); 
    
    // --- Gambar MONCONG KEDUA (anak dari headMatrix) ---
    let snout2Matrix = Matrix4.translate(headMatrix, [0, -4.5, 2.5]); 
    snout2Matrix = Matrix4.rotateX(snout2Matrix, -0.1);
    snout2Matrix = Matrix4.scale(snout2Matrix, [5, 2.5, 6.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), lightBlue, snout2Matrix);
    
    // --- Gambar HIDUNG (anak dari headMatrix) ---
    let noseMatrix = Matrix4.translate(headMatrix, [0, -3, 10]); 
    noseMatrix = Matrix4.scale(noseMatrix, [1.5, 1, 1]);
    drawMesh(createEllipsoid(1, 1, 1, 12), deepestBlue, noseMatrix);
    
    // --- Gambar TELINGA KANAN (anak dari headMatrix) ---
    let earRightMatrix = Matrix4.translate(headMatrix, [9, 13, -2]); 
    earRightMatrix = Matrix4.rotateY(earRightMatrix, 0);
    earRightMatrix = Matrix4.rotateX(earRightMatrix, 0.01);
    earRightMatrix = Matrix4.rotateZ(earRightMatrix, -0.55);
    earRightMatrix = Matrix4.scale(earRightMatrix, [13, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), lightBlue, earRightMatrix);
    
    
    // --- Gambar INNER EAR KANAN (anak dari headMatrix) ---
    let innerEarRightMatrix = Matrix4.translate(headMatrix, [9.5, 13, -1.5]); 
    innerEarRightMatrix = Matrix4.rotateY(innerEarRightMatrix, 0);
    innerEarRightMatrix = Matrix4.rotateX(innerEarRightMatrix, 0.01);
    innerEarRightMatrix = Matrix4.rotateZ(innerEarRightMatrix, -0.55);
    innerEarRightMatrix = Matrix4.scale(innerEarRightMatrix, [7, 5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), blue, innerEarRightMatrix);

    // --- Gambar TELINGA KIRI (anak dari headMatrix) ---
    let earLeftMatrix = Matrix4.translate(headMatrix, [-9, 13, -2]); 
    earLeftMatrix = Matrix4.rotateY(earLeftMatrix, 0);
    earLeftMatrix = Matrix4.rotateX(earLeftMatrix, -0.01);
    earLeftMatrix = Matrix4.rotateZ(earLeftMatrix, 0.55);
    earLeftMatrix = Matrix4.scale(earLeftMatrix, [13, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), lightBlue, earLeftMatrix);
    
    // --- Gambar INNER EAR KIRI (anak dari headMatrix) ---
    let innerEarLeftMatrix = Matrix4.translate(headMatrix, [-9.5, 13, -1.5]); 
    innerEarLeftMatrix = Matrix4.rotateY(innerEarLeftMatrix, 0);
    innerEarLeftMatrix = Matrix4.rotateX(innerEarLeftMatrix, -0.01);
    innerEarLeftMatrix = Matrix4.rotateZ(innerEarLeftMatrix, 0.55);
    innerEarLeftMatrix = Matrix4.scale(innerEarLeftMatrix, [7, 5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), blue, innerEarLeftMatrix);
    
    // --- Gambar PUPIL KIRI (anak dari headMatrix) ---
    let pupilLeftMatrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeftMatrix = Matrix4.rotateX(pupilLeftMatrix, 89.6);
    pupilLeftMatrix = Matrix4.rotateY(pupilLeftMatrix, 15.5);
    pupilLeftMatrix = Matrix4.rotateZ(pupilLeftMatrix, 7);
    pupilLeftMatrix = Matrix4.scale(pupilLeftMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), deepestBlue, pupilLeftMatrix);
    
    let pupilLeft2Matrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeft2Matrix = Matrix4.rotateX(pupilLeft2Matrix, 89.6);
    pupilLeft2Matrix = Matrix4.rotateY(pupilLeft2Matrix, 15.5);
    pupilLeft2Matrix = Matrix4.rotateZ(pupilLeft2Matrix, 9.8);
    pupilLeft2Matrix = Matrix4.scale(pupilLeft2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), deepestBlue, pupilLeft2Matrix);
    
    // --- Gambar PUPIL KANAN (anak dari headMatrix) ---
    let pupilRightMatrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRightMatrix = Matrix4.rotateX(pupilRightMatrix, -89.6);
    pupilRightMatrix = Matrix4.rotateY(pupilRightMatrix, 15.5);
    pupilRightMatrix = Matrix4.rotateZ(pupilRightMatrix, -12.2);
    pupilRightMatrix = Matrix4.scale(pupilRightMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), deepestBlue, pupilRightMatrix);
    
    let pupilRight2Matrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRight2Matrix = Matrix4.rotateX(pupilRight2Matrix, -89.6);
    pupilRight2Matrix = Matrix4.rotateY(pupilRight2Matrix, 15.5);
    pupilRight2Matrix = Matrix4.rotateZ(pupilRight2Matrix, -15.1);
    pupilRight2Matrix = Matrix4.scale(pupilRight2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), deepestBlue, pupilRight2Matrix);
    
    // --- Gambar HIGHLIGHT MATA KIRI (anak dari headMatrix) ---
    let hlLeftMatrix = Matrix4.translate(headMatrix, [-7, 1.8, 4.7]); 
    hlLeftMatrix = Matrix4.rotateY(hlLeftMatrix, 90);
    hlLeftMatrix = Matrix4.rotateZ(hlLeftMatrix, -1);
    hlLeftMatrix = Matrix4.scale(hlLeftMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), lightBlue, hlLeftMatrix);
    
    // --- Gambar HIGHLIGHT MATA KANAN (anak dari headMatrix) ---
    let hlRightMatrix = Matrix4.translate(headMatrix, [7, 1.8, 4.7]); 
    hlRightMatrix = Matrix4.rotateY(hlRightMatrix, -90);
    hlRightMatrix = Matrix4.rotateZ(hlRightMatrix, 1);
    hlRightMatrix = Matrix4.scale(hlRightMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), lightBlue, hlRightMatrix);

    let leftMatrix = Matrix4.translate(headMatrix, [-15, -17, 0]);
    leftMatrix = Matrix4.rotateZ(leftMatrix, -Math.PI / 9);
    // leftMatrix = Matrix4.rotateX(leftMatrix, 0.4);
    leftMatrix = Matrix4.scale(leftMatrix, [2, 10, 1]);
    leftMatrix = Matrix4.translate(leftMatrix, [0, 0.5, 0]);
    drawMesh(createModifCone(1, 1, 1.5, 32), blue, leftMatrix);

    const leftindukMatrix = new Float32Array(leftMatrix);
    let innerLeftMatrixMatrix = Matrix4.translate(leftindukMatrix, [0, -0.75, 0.65]);
    innerLeftMatrixMatrix = Matrix4.translate(innerLeftMatrixMatrix, [0, 0.5, 0]);
    innerLeftMatrixMatrix = Matrix4.scale(innerLeftMatrixMatrix, [1, 0.5, 0.5]);
    innerLeftMatrixMatrix = Matrix4.translate(innerLeftMatrixMatrix, [0, 0.5, 0]);
    drawMesh(createEar(1, 1, 1.5, 32), darkBlue, innerLeftMatrixMatrix);

    let righttMatrix = Matrix4.translate(headMatrix, [15, -17, 0]);
    righttMatrix = Matrix4.rotateZ(righttMatrix, Math.PI / 9);
    // leftMatrix = Matrix4.rotateX(leftMatrix, 0.4);
    righttMatrix = Matrix4.scale(righttMatrix, [2, 10, 1]);
    righttMatrix = Matrix4.translate(righttMatrix, [0, 0.5, 0]);
    drawMesh(createModifCone(1, 1, 1.5, 32), blue, righttMatrix);

    const rightindukMatrix = new Float32Array(righttMatrix);
    let innerRightMatrixMatrix = Matrix4.translate(rightindukMatrix, [0, -0.75, 0.65]);
    innerRightMatrixMatrix = Matrix4.translate(innerRightMatrixMatrix, [0, 0.5, 0]);
    innerRightMatrixMatrix = Matrix4.scale(innerRightMatrixMatrix, [1, 0.5, 0.5]);
    innerRightMatrixMatrix = Matrix4.translate(innerRightMatrixMatrix, [0, 0.5, 0]);
    drawMesh(createEar(1, 1, 1.5, 32), darkBlue, innerRightMatrixMatrix);

    // =================================================================
    // === KAKI-KAKI DEPAN (Hierarki & Animasi Paha + Betis) ===
    // =================================================================
    
    // --- PAHA DEPAN KIRI ---
    let pahaDepanKiriMatrix = Matrix4.translate(rootMatrix, [-4.5, -5, 8]); // <<< Pivot sedikit naik
    // <<< Terapkan rotasi paha (sudut kecil) >>>
    pahaDepanKiriMatrix = Matrix4.rotateX(pahaDepanKiriMatrix, bounceDiagonal1 * thighSwingFactor); 
    // Simpan matriks paha ini SEBELUM di-scale, sebagai induk betis
    const pahaDepanKiriIndukMatrix = new Float32Array(pahaDepanKiriMatrix);
    // Scale dan gambar paha
    pahaDepanKiriMatrix = Matrix4.translate(pahaDepanKiriMatrix, [0, -7, 0]); // <<< Translasi lokal setelah rotasi
    pahaDepanKiriMatrix = Matrix4.scale(pahaDepanKiriMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), lightBlue, pahaDepanKiriMatrix);

    // --- TULANG KERING DEPAN KIRI (Anak dari Paha Kiri) ---
    // <<< Posisi relatif terhadap Paha (turun dari pivot paha) >>>
    let betisDepanKiriMatrix = Matrix4.translate(pahaDepanKiriIndukMatrix, [0, -6, -0.2]); // Sesuaikan Y dan Z relatif
    // <<< Terapkan rotasi betis (sudut penuh) RELATIF terhadap paha >>>
    betisDepanKiriMatrix = Matrix4.rotateX(betisDepanKiriMatrix, bounceDiagonal1 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisDepanKiriIndukMatrix = new Float32Array(betisDepanKiriMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisDepanKiriMatrix = Matrix4.scale(betisDepanKiriMatrix, [1., 8, 2.]);
    betisDepanKiriMatrix = Matrix4.translate(betisDepanKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), darkBlue, betisDepanKiriMatrix);

    // --- TELAPAK KAKI DEPAN KIRI (Anak dari Betis Kiri) ---
    // <<< Posisi relatif terhadap Betis >>>
    let telapakDepanKiriMatrix = Matrix4.translate(betisDepanKiriIndukMatrix, [0, -6.8, 0.5]); // Y relatif dari pivot betis
    telapakDepanKiriMatrix = Matrix4.rotateZ(telapakDepanKiriMatrix, 0.1);
    telapakDepanKiriMatrix = Matrix4.scale(telapakDepanKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkBlue, telapakDepanKiriMatrix);

    // --- PAHA DEPAN KANAN ---
    let pahaDepanKananMatrix = Matrix4.translate(rootMatrix, [4.5, -5, 8]); // <<< Pivot sedikit naik
    // <<< Terapkan rotasi paha (sudut kecil) >>>
    pahaDepanKananMatrix = Matrix4.rotateX(pahaDepanKananMatrix, bounceDiagonal2 * thighSwingFactor);
    const pahaDepanKananIndukMatrix = new Float32Array(pahaDepanKananMatrix); // Simpan untuk betis
    // Scale dan gambar paha
    pahaDepanKananMatrix = Matrix4.translate(pahaDepanKananMatrix, [0, -7, 0]); // <<< Translasi lokal
    pahaDepanKananMatrix = Matrix4.scale(pahaDepanKananMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), lightBlue, pahaDepanKananMatrix);

    // --- TULANG KERING DEPAN KANAN (Anak dari Paha Kanan) ---
    // <<< Posisi relatif terhadap Paha >>>
    let betisDepanKananMatrix = Matrix4.translate(pahaDepanKananIndukMatrix, [0, -6, -0.2]); 
    // <<< Terapkan rotasi betis (sudut penuh) RELATIF terhadap paha >>>
    betisDepanKananMatrix = Matrix4.rotateX(betisDepanKananMatrix, bounceDiagonal2 * (1- thighSwingFactor)); // Sisa ayunan
    const betisDepanKananIndukMatrix = new Float32Array(betisDepanKananMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisDepanKananMatrix = Matrix4.scale(betisDepanKananMatrix, [1., 8, 2.]);
    betisDepanKananMatrix = Matrix4.translate(betisDepanKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), darkBlue, betisDepanKananMatrix);

    // --- TELAPAK KAKI DEPAN KANAN (Anak dari Betis Kanan) ---
    // <<< Posisi relatif terhadap Betis >>>
    let telapakDepanKananMatrix = Matrix4.translate(betisDepanKananIndukMatrix, [0, -6.8, 0.5]); 
    telapakDepanKananMatrix = Matrix4.rotateZ(telapakDepanKananMatrix, -0.1);
    telapakDepanKananMatrix = Matrix4.scale(telapakDepanKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkBlue, telapakDepanKananMatrix);

    // =================================================================
    // === KAKI-KAKI BELAKANG (Hierarki & Animasi Paha + Betis) ===
    // =================================================================
    
    // --- PAHA BELAKANG KIRI ---
    let pahaBelakangKiriMatrix = Matrix4.translate(rootMatrix, [-3.6, -5, -8]); // <<< Pivot naik
    // <<< Terapkan rotasi paha (sudut kecil + sudut dasar) >>>
    pahaBelakangKiriMatrix = Matrix4.rotateX(pahaBelakangKiriMatrix, baseAngleBackThigh + bounceDiagonal2 * thighSwingFactor); // Menggunakan bounce2
    const pahaBelakangKiriIndukMatrix = new Float32Array(pahaBelakangKiriMatrix); // Simpan untuk betis
    // Scale dan gambar paha
    pahaBelakangKiriMatrix = Matrix4.translate(pahaBelakangKiriMatrix, [0,-7,0]); // <<< Translasi lokal
    pahaBelakangKiriMatrix = Matrix4.scale(pahaBelakangKiriMatrix, [2., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), lightBlue, pahaBelakangKiriMatrix);

    // --- TULANG KERING BELAKANG KIRI (Anak dari Paha Kiri) ---
    // <<< Posisi relatif terhadap Paha >>>
    let betisBelakangKiriMatrix = Matrix4.translate(pahaBelakangKiriIndukMatrix, [0, -6.5, 0.1]); // Sesuaikan Y relatif
    // <<< Terapkan rotasi betis (sudut penuh + sudut dasar) RELATIF terhadap paha >>>
    betisBelakangKiriMatrix = Matrix4.rotateX(betisBelakangKiriMatrix, baseAngleBackShin + bounceDiagonal2 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisBelakangKiriIndukMatrix = new Float32Array(betisBelakangKiriMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisBelakangKiriMatrix = Matrix4.scale(betisBelakangKiriMatrix, [2., 8, 2.]);
    betisBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), darkBlue, betisBelakangKiriMatrix);

    // --- TELAPAK KAKI BELAKANG KIRI (Anak dari Betis Kiri) ---
        // <<< Posisi relatif terhadap Betis >>>
    let telapakBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKiriMatrix = Matrix4.rotateZ(telapakBelakangKiriMatrix, 0.1);
    telapakBelakangKiriMatrix = Matrix4.scale(telapakBelakangKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkBlue, telapakBelakangKiriMatrix);

    // --- PAHA BELAKANG KANAN ---
    let pahaBelakangKananMatrix = Matrix4.translate(rootMatrix, [3.6, -5, -8]); // <<< Pivot naik
        // <<< Terapkan rotasi paha (sudut kecil + sudut dasar) >>>
    pahaBelakangKananMatrix = Matrix4.rotateX(pahaBelakangKananMatrix, baseAngleBackThigh + bounceDiagonal1 * thighSwingFactor); // Menggunakan bounce1
    const pahaBelakangKananIndukMatrix = new Float32Array(pahaBelakangKananMatrix); // Simpan untuk betis
        // Scale dan gambar paha
    pahaBelakangKananMatrix = Matrix4.translate(pahaBelakangKananMatrix, [0,-7,0]); // <<< Translasi lokal
    pahaBelakangKananMatrix = Matrix4.scale(pahaBelakangKananMatrix, [2., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), lightBlue, pahaBelakangKananMatrix);

    // --- TULANG KERING BELAKANG KANAN (Anak dari Paha Kanan) ---
        // <<< Posisi relatif terhadap Paha >>>
    let betisBelakangKananMatrix = Matrix4.translate(pahaBelakangKananIndukMatrix, [0, -6.5, 0.1]); 
        // <<< Terapkan rotasi betis (sudut penuh + sudut dasar) RELATIF terhadap paha >>>
    betisBelakangKananMatrix = Matrix4.rotateX(betisBelakangKananMatrix, baseAngleBackShin + bounceDiagonal1 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisBelakangKananIndukMatrix = new Float32Array(betisBelakangKananMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisBelakangKananMatrix = Matrix4.scale(betisBelakangKananMatrix, [2., 8, 2.]);
    betisBelakangKananMatrix = Matrix4.translate(betisBelakangKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), darkBlue, betisBelakangKananMatrix);
    
    // --- TELAPAK KAKI BELAKANG KANAN (Anak dari Betis Kanan) ---
        // <<< Posisi relatif terhadap Betis >>>
    let telapakBelakangKananMatrix = Matrix4.translate(betisBelakangKananIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKananMatrix = Matrix4.rotateZ(telapakBelakangKananMatrix, -0.1);
    telapakBelakangKananMatrix = Matrix4.scale(telapakBelakangKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkBlue, telapakBelakangKananMatrix);
    
    // =================================================================
    // === SPIKES & EFEK PETIR (Tidak berubah) ===
    // =================================================================
    // ... (Kode untuk head spikes, neck spikes, body spikes, dan lightning tetap sama) ...
        // === HEAD SPIKES (anak dari headMatrix) ===
    let tailMatrix = Matrix4.translate(rootMatrix, [0, 0.5, -45]);
    tailMatrix = Matrix4.rotateX(tailMatrix, Math.PI / 2);
    tailMatrix = Matrix4.scale(tailMatrix, [5, 18, 1]);
    tailMatrix = Matrix4.translate(tailMatrix, [0, 0.5, 0]);
    drawMesh(createModifCone(1, 1, 1.5, 32), lightBlue, tailMatrix);

    const innertailindukMatrix = new Float32Array(tailMatrix);
    let innertailMatrix = Matrix4.translate(innertailindukMatrix, [0, -0.75, -0.65]);
    innertailMatrix = Matrix4.translate(innertailMatrix, [0, 0.5, 0]);
    innertailMatrix = Matrix4.scale(innertailMatrix, [1, 0.5, 0.5]);
    innertailMatrix = Matrix4.translate(innertailMatrix, [0, 0.5, 0]);
    drawMesh(createEar(1, 1, 1.5, 32), blue, innertailMatrix);
    
} // <-- Penutup drawJolteon
/**
 * Menggambar kurva 3D menggunakan LINE_STRIP.
 * Menambahkan opsi untuk ketebalan dengan menggambar multiple lines.
 */
function drawCurve(vertices, color, transform, thickness = 1) {
    if (!vertices || vertices.length < 6) return;

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    const aNormal = gl.getAttribLocation(program, 'aNormal'); // Disable normal for lines
    if (aPosition < 0) { console.warn("aPosition attribute not found for drawCurve."); return; }
    if (aNormal >= 0) gl.disableVertexAttribArray(aNormal); // Nonaktifkan normal untuk garis

    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uModel'), false, transform);
    gl.uniform3fv(gl.getUniformLocation(program, 'uColor'), new Float32Array(color));

    // Membuat buffer sekali di luar loop jika vertex sama
    const posBuffer = createBuffer(vertices, gl.ARRAY_BUFFER);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

    // Menggambar garis utama
    gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

    // Menggambar garis offset untuk efek ketebalan
    if (thickness > 1) {
        const offsetAmount = 0.5; // Jarak offset untuk setiap garis tambahan

        // Ini akan sedikit boros mem-buffer ulang, tapi cukup untuk demo
        // Untuk performa lebih baik, bisa pre-calculate semua offset vertices
        for (let i = 1; i < thickness; i++) {
            const offset = i * offsetAmount;

            // Offset ke arah X positif
            const offsetVerticesX_pos = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesX_pos[j] = vertices[j] + offset;
                offsetVerticesX_pos[j+1] = vertices[j+1];
                offsetVerticesX_pos[j+2] = vertices[j+2];
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesX_pos, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

            // Offset ke arah X negatif
            const offsetVerticesX_neg = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesX_neg[j] = vertices[j] - offset;
                offsetVerticesX_neg[j+1] = vertices[j+1];
                offsetVerticesX_neg[j+2] = vertices[j+2];
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesX_neg, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

                // Offset ke arah Y positif
            const offsetVerticesY_pos = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesY_pos[j] = vertices[j];
                offsetVerticesY_pos[j+1] = vertices[j+1] + offset;
                offsetVerticesY_pos[j+2] = vertices[j+2];
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesY_pos, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

            // Offset ke arah Y negatif
            const offsetVerticesY_neg = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesY_neg[j] = vertices[j];
                offsetVerticesY_neg[j+1] = vertices[j+1] - offset;
                offsetVerticesY_neg[j+2] = vertices[j+2];
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesY_neg, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

            // Offset ke arah Z positif
            const offsetVerticesZ_pos = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesZ_pos[j] = vertices[j];
                offsetVerticesZ_pos[j+1] = vertices[j+1];
                offsetVerticesZ_pos[j+2] = vertices[j+2] + offset;
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesZ_pos, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);

            // Offset ke arah Z negatif
            const offsetVerticesZ_neg = new Float32Array(vertices.length);
            for(let j=0; j<vertices.length; j+=3) {
                offsetVerticesZ_neg[j] = vertices[j];
                offsetVerticesZ_neg[j+1] = vertices[j+1];
                offsetVerticesZ_neg[j+2] = vertices[j+2] - offset;
            }
            gl.bufferData(gl.ARRAY_BUFFER, offsetVerticesZ_neg, gl.STATIC_DRAW);
            gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 3);
        }
    }


    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.disableVertexAttribArray(aPosition);
    gl.deleteBuffer(posBuffer);
}