// --- SALIN DAN GANTI FUNGSI LAMA ANDA DENGAN YANG INI ---

function drawLeafeon(time, baseTransform) { // <-- Nama fungsi diubah
    // =================================================================
    // === PALET WARNA LEAFEON (Baru) ===
    // =================================================================
    const cream = [0.96, 0.94, 0.84];     // (Badan, kepala, paha, betis)
    const leafGreen = [0.6, 0.9, 0.75];   // (Daun di telinga, dahi, badan, ekor)
    const brown = [0.54, 0.27, 0.07];     // (Telapak kaki & dalam telinga)
    const darkBrown = [0.2, 0.1, 0.05];   // (Hidung & pupil)
    const white = [1.0, 1.0, 1.0];        // (Highlight mata)
    // =================================================================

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
    drawMesh(createEllipsoid(1, 1, 1, 20), cream, bodyMatrix); // <-- Warna diubah

    let bodyLeafMatrix = Matrix4.translate(bodyMatrix, [0, 1, 0.5]); // Posisikan di dahi
    bodyLeafMatrix = Matrix4.rotateX(bodyLeafMatrix, -Math.PI / 8); 
    bodyLeafMatrix = Matrix4.scale(bodyLeafMatrix, [0.1, 0.7, 0.1]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, bodyLeafMatrix);

    let bodyLeaffrontMatrix = Matrix4.translate(bodyMatrix, [0, -0.1, 1]); // Posisikan di dahi
    bodyLeaffrontMatrix = Matrix4.rotateX(bodyLeaffrontMatrix, Math.PI / 2); 
    bodyLeaffrontMatrix = Matrix4.rotateY(bodyLeaffrontMatrix, -Math.PI/9); 
    bodyLeaffrontMatrix = Matrix4.scale(bodyLeaffrontMatrix, [0.2, 0.5, 0.1]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, bodyLeaffrontMatrix);

    // =================================================================
    // === KEPALA & BAGIANNYA ===
    // =================================================================
    let headMatrix = Matrix4.translate(rootMatrix, [0, 11, 15]);
        // --- Gambar CRANIUM (bagian utama kepala, anak dari headMatrix) ---
    let craniumMatrix = Matrix4.scale(headMatrix, [8, 7, 8.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), cream, craniumMatrix); // <-- Warna diubah

    let neckMatrix = Matrix4.translate(rootMatrix, [0, 2, 10.]);
        // --- Gambar CRANIUM (bagian utama kepala, anak dari headMatrix) ---
    neckMatrix = Matrix4.scale(neckMatrix, [5, 6, 5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), cream, neckMatrix); // <-- Warna diubah
    
    // --- Gambar MONCONG (anak dari headMatrix) ---
    let snoutMatrix = Matrix4.translate(headMatrix, [0, -2.5, 3.3]); 
    snoutMatrix = Matrix4.rotateX(snoutMatrix, 0.15);
    snoutMatrix = Matrix4.scale(snoutMatrix, [5, 2, 7]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), cream, snoutMatrix); // <-- Warna diubah
    
    // --- Gambar MONCONG KEDUA (anak dari headMatrix) ---
    let snout2Matrix = Matrix4.translate(headMatrix, [0, -4.5, 2.5]); 
    snout2Matrix = Matrix4.rotateX(snout2Matrix, -0.1);
    snout2Matrix = Matrix4.scale(snout2Matrix, [5, 2.5, 6.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), cream, snout2Matrix); // <-- Warna diubah
    
    // --- Gambar HIDUNG (anak dari headMatrix) ---
    let noseMatrix = Matrix4.translate(headMatrix, [0, -3, 10]); 
    noseMatrix = Matrix4.scale(noseMatrix, [1.5, 1, 1]);
    drawMesh(createEllipsoid(1, 1, 1, 12), brown, noseMatrix); // <-- Warna diubah
    
    // --- Gambar TELINGA KANAN (anak dari headMatrix) ---
    let earRightMatrix = Matrix4.translate(headMatrix, [9, 13, -2]); 
    earRightMatrix = Matrix4.rotateY(earRightMatrix, 0);
    earRightMatrix = Matrix4.rotateX(earRightMatrix, 0.01);
    earRightMatrix = Matrix4.rotateZ(earRightMatrix, -0.55);
    earRightMatrix = Matrix4.scale(earRightMatrix, [13, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), leafGreen, earRightMatrix); // <-- Warna diubah (Luar telinga = daun)
    
    
    // --- Gambar INNER EAR KANAN (anak dari headMatrix) ---
    let innerEarRightMatrix = Matrix4.translate(headMatrix, [9.5, 13, -1.5]); 
    innerEarRightMatrix = Matrix4.rotateY(innerEarRightMatrix, 0);
    innerEarRightMatrix = Matrix4.rotateX(innerEarRightMatrix, 0.01);
    innerEarRightMatrix = Matrix4.rotateZ(innerEarRightMatrix, -0.55);
    innerEarRightMatrix = Matrix4.scale(innerEarRightMatrix, [7, 5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), brown, innerEarRightMatrix); // <-- Warna diubah (Dalam telinga = coklat)

    // --- Gambar TELINGA KIRI (anak dari headMatrix) ---
    let earLeftMatrix = Matrix4.translate(headMatrix, [-9, 13, -2]); 
    earLeftMatrix = Matrix4.rotateY(earLeftMatrix, 0);
    earLeftMatrix = Matrix4.rotateX(earLeftMatrix, -0.01);
    earLeftMatrix = Matrix4.rotateZ(earLeftMatrix, 0.55);
    earLeftMatrix = Matrix4.scale(earLeftMatrix, [13, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), leafGreen, earLeftMatrix); // <-- Warna diubah (Luar telinga = daun)
    
    // --- Gambar INNER EAR KIRI (anak dari headMatrix) ---
    let innerEarLeftMatrix = Matrix4.translate(headMatrix, [-9.5, 13, -1.5]); 
    innerEarLeftMatrix = Matrix4.rotateY(innerEarLeftMatrix, 0);
    innerEarLeftMatrix = Matrix4.rotateX(innerEarLeftMatrix, -0.01);
    innerEarLeftMatrix = Matrix4.rotateZ(innerEarLeftMatrix, 0.55);
    innerEarLeftMatrix = Matrix4.scale(innerEarLeftMatrix, [7, 5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), brown, innerEarLeftMatrix); // <-- Warna diubah (Dalam telinga = coklat)
    
    // --- Gambar PUPIL KIRI (anak dari headMatrix) ---
    let pupilLeftMatrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeftMatrix = Matrix4.rotateX(pupilLeftMatrix, 89.6);
    pupilLeftMatrix = Matrix4.rotateY(pupilLeftMatrix, 15.5);
    pupilLeftMatrix = Matrix4.rotateZ(pupilLeftMatrix, 7);
    pupilLeftMatrix = Matrix4.scale(pupilLeftMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), darkBrown, pupilLeftMatrix); // <-- Warna diubah
    
    let pupilLeft2Matrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeft2Matrix = Matrix4.rotateX(pupilLeft2Matrix, 89.6);
    pupilLeft2Matrix = Matrix4.rotateY(pupilLeft2Matrix, 15.5);
    pupilLeft2Matrix = Matrix4.rotateZ(pupilLeft2Matrix, 9.8);
    pupilLeft2Matrix = Matrix4.scale(pupilLeft2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), darkBrown, pupilLeft2Matrix); // <-- Warna diubah
    
    // --- Gambar PUPIL KANAN (anak dari headMatrix) ---
    let pupilRightMatrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRightMatrix = Matrix4.rotateX(pupilRightMatrix, -89.6);
    pupilRightMatrix = Matrix4.rotateY(pupilRightMatrix, 15.5);
    pupilRightMatrix = Matrix4.rotateZ(pupilRightMatrix, -12.2);
    pupilRightMatrix = Matrix4.scale(pupilRightMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), darkBrown, pupilRightMatrix); // <-- Warna diubah
    
    let pupilRight2Matrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRight2Matrix = Matrix4.rotateX(pupilRight2Matrix, -89.6);
    pupilRight2Matrix = Matrix4.rotateY(pupilRight2Matrix, 15.5);
    pupilRight2Matrix = Matrix4.rotateZ(pupilRight2Matrix, -15.1);
    pupilRight2Matrix = Matrix4.scale(pupilRight2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), darkBrown, pupilRight2Matrix); // <-- Warna diubah
    
    // --- Gambar HIGHLIGHT MATA KIRI (anak dari headMatrix) ---
    let hlLeftMatrix = Matrix4.translate(headMatrix, [-7, 1.8, 4.7]); 
    hlLeftMatrix = Matrix4.rotateY(hlLeftMatrix, 90);
    hlLeftMatrix = Matrix4.rotateZ(hlLeftMatrix, -1);
    hlLeftMatrix = Matrix4.scale(hlLeftMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), white, hlLeftMatrix); // <-- Warna diubah
    
    // --- Gambar HIGHLIGHT MATA KANAN (anak dari headMatrix) ---
    let hlRightMatrix = Matrix4.translate(headMatrix, [7, 1.8, 4.7]); 
    hlRightMatrix = Matrix4.rotateY(hlRightMatrix, -90);
    hlRightMatrix = Matrix4.rotateZ(hlRightMatrix, 1);
    hlRightMatrix = Matrix4.scale(hlRightMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), white, hlRightMatrix); // <-- Warna diubah

    const numObjectsx = 14;
    const radiusx = 0;
    const centerYx_relative = 3;
    const centerZx_relative = -1;
    const tiltAnglex = -0.1;
    for (let i = 0; i < numObjectsx; i++) {
        const angle = (i / numObjectsx) * Math.PI * 2;
        const skipStartAngle = 0.25 * Math.PI;
        const skipEndAngle = 0.8 * Math.PI;
        if (angle > skipStartAngle && angle < skipEndAngle) {
            const x = Math.cos(angle) * radiusx;
            const y = Math.sin(angle) * radiusx;
            
            let bodySpikeMatrix = Matrix4.translate(headMatrix, [x, centerYx_relative + y, centerZx_relative]);
            bodySpikeMatrix = Matrix4.rotateZ(bodySpikeMatrix, angle - (Math.PI / 2)); 
            bodySpikeMatrix = Matrix4.rotateX(bodySpikeMatrix, tiltAnglex); 
            bodySpikeMatrix = Matrix4.scale(bodySpikeMatrix, [2.5, 12, 2.5]); 
            drawMesh(createEllipticCone(1, 1, 1, 12), white, bodySpikeMatrix);
        }
    }

    let centerLeafMatrix = Matrix4.translate(headMatrix, [0, 10, 5]); // Posisikan di dahi
    centerLeafMatrix = Matrix4.rotateX(centerLeafMatrix, -Math.PI / 8); 
    centerLeafMatrix = Matrix4.scale(centerLeafMatrix, [2.5, 7, 1]); 
    drawMesh(createBentCone(1, 1, 0.7, 16, 16), leafGreen, centerLeafMatrix);

    let centerLeafMatrix2 = Matrix4.translate(headMatrix, [0, 10, 5]); // Posisikan di dahi
    centerLeafMatrix2 = Matrix4.rotateX(centerLeafMatrix2, Math.PI); 
    centerLeafMatrix2 = Matrix4.rotateY(centerLeafMatrix2, Math.PI );
    centerLeafMatrix2 = Matrix4.scale(centerLeafMatrix2, [2.5, 5, 1]); 
    drawMesh(createBentCone(1, 1, 0.7, 16, 16), leafGreen, centerLeafMatrix2);

    // =================================================================
    // === KAKI-KAKI DEPAN (Hierarki & Animasi Paha + Betis) ===
    // =================================================================
    
    // --- PAHA DEPAN KIRI ---
    let pahaDepanKiriMatrix = Matrix4.translate(rootMatrix, [-4.5, -5, 8]); 
    pahaDepanKiriMatrix = Matrix4.rotateX(pahaDepanKiriMatrix, bounceDiagonal1 * thighSwingFactor); 
    const pahaDepanKiriIndukMatrix = new Float32Array(pahaDepanKiriMatrix);
    pahaDepanKiriMatrix = Matrix4.translate(pahaDepanKiriMatrix, [0, -7, 0]); 
    pahaDepanKiriMatrix = Matrix4.scale(pahaDepanKiriMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), cream, pahaDepanKiriMatrix); // <-- Warna diubah

    // --- TULANG KERING DEPAN KIRI (Anak dari Paha Kiri) ---
    let betisDepanKiriMatrix = Matrix4.translate(pahaDepanKiriIndukMatrix, [0, -6, -0.2]); 
    betisDepanKiriMatrix = Matrix4.rotateX(betisDepanKiriMatrix, bounceDiagonal1 * (1 - thighSwingFactor)); 
    const betisDepanKiriIndukMatrix = new Float32Array(betisDepanKiriMatrix); 
    betisDepanKiriMatrix = Matrix4.scale(betisDepanKiriMatrix, [1., 8, 2.]);
    betisDepanKiriMatrix = Matrix4.translate(betisDepanKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), cream, betisDepanKiriMatrix); // <-- Warna diubah (Betis = krem)

    let betisDepanKiriLeafMatrix = Matrix4.translate(betisDepanKiriMatrix, [0, 1, -0.5]); // Posisikan di dahi
    betisDepanKiriLeafMatrix = Matrix4.rotateY(betisDepanKiriLeafMatrix, -Math.PI / 2);
    betisDepanKiriLeafMatrix = Matrix4.rotateX(betisDepanKiriLeafMatrix, Math.PI / 2);
    betisDepanKiriLeafMatrix = Matrix4.scale(betisDepanKiriLeafMatrix, [0.5, 3, 0.2]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisDepanKiriLeafMatrix);

    let betisDepanKiriLeafMatrix2 = Matrix4.translate(betisDepanKiriIndukMatrix, [0, 1, 0]); // Posisikan di dahi
    betisDepanKiriLeafMatrix2 = Matrix4.rotateZ(betisDepanKiriLeafMatrix2, -Math.PI /2);
    betisDepanKiriLeafMatrix2 = Matrix4.rotateX(betisDepanKiriLeafMatrix2, Math.PI/2);
    betisDepanKiriLeafMatrix2 = Matrix4.rotateY(betisDepanKiriLeafMatrix2, Math.PI/4);
    betisDepanKiriLeafMatrix2 = Matrix4.scale(betisDepanKiriLeafMatrix2, [1, 5, 1]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisDepanKiriLeafMatrix2);

    // --- TELAPAK KAKI DEPAN KIRI (Anak dari Betis Kiri) ---
    let telapakDepanKiriMatrix = Matrix4.translate(betisDepanKiriIndukMatrix, [0, -6.8, 0.5]); 
    telapakDepanKiriMatrix = Matrix4.rotateZ(telapakDepanKiriMatrix, 0.1);
    telapakDepanKiriMatrix = Matrix4.scale(telapakDepanKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), brown, telapakDepanKiriMatrix); // <-- Warna diubah (Telapak = coklat)

    // --- PAHA DEPAN KANAN ---
    let pahaDepanKananMatrix = Matrix4.translate(rootMatrix, [4.5, -5, 8]); 
    pahaDepanKananMatrix = Matrix4.rotateX(pahaDepanKananMatrix, bounceDiagonal2 * thighSwingFactor);
    const pahaDepanKananIndukMatrix = new Float32Array(pahaDepanKananMatrix); 
    pahaDepanKananMatrix = Matrix4.translate(pahaDepanKananMatrix, [0, -7, 0]); 
    pahaDepanKananMatrix = Matrix4.scale(pahaDepanKananMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), cream, pahaDepanKananMatrix); // <-- Warna diubah

    // --- TULANG KERING DEPAN KANAN (Anak dari Paha Kanan) ---
    let betisDepanKananMatrix = Matrix4.translate(pahaDepanKananIndukMatrix, [0, -6, -0.2]); 
    betisDepanKananMatrix = Matrix4.rotateX(betisDepanKananMatrix, bounceDiagonal2 * (1- thighSwingFactor)); 
    const betisDepanKananIndukMatrix = new Float32Array(betisDepanKananMatrix); 
    betisDepanKananMatrix = Matrix4.scale(betisDepanKananMatrix, [1., 8, 2.]);
    betisDepanKananMatrix = Matrix4.translate(betisDepanKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), cream, betisDepanKananMatrix); // <-- Warna diubah (Betis = krem)

    let betisDepanKananLeafMatrix = Matrix4.translate(betisDepanKananMatrix, [0, 1, -0.5]); // Posisikan di dahi
    betisDepanKananLeafMatrix = Matrix4.rotateY(betisDepanKananLeafMatrix, -Math.PI / 2);
    betisDepanKananLeafMatrix = Matrix4.rotateX(betisDepanKananLeafMatrix, Math.PI / 2);
    betisDepanKananLeafMatrix = Matrix4.scale(betisDepanKananLeafMatrix, [0.5, 3, 0.2]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisDepanKananLeafMatrix);

    let betisDepanKananLeafMatrix2 = Matrix4.translate(betisDepanKananIndukMatrix, [0, 1, 0]); // Posisikan di dahi
    betisDepanKananLeafMatrix2 = Matrix4.rotateZ(betisDepanKananLeafMatrix2, -Math.PI /2);
    betisDepanKananLeafMatrix2 = Matrix4.rotateX(betisDepanKananLeafMatrix2, Math.PI/2);
    betisDepanKananLeafMatrix2 = Matrix4.rotateY(betisDepanKananLeafMatrix2, Math.PI/4);
    betisDepanKananLeafMatrix2 = Matrix4.scale(betisDepanKananLeafMatrix2, [1, 5, 1]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisDepanKananLeafMatrix2);

    // --- TELAPAK KAKI DEPAN KANAN (Anak dari Betis Kanan) ---
    let telapakDepanKananMatrix = Matrix4.translate(betisDepanKananIndukMatrix, [0, -6.8, 0.5]); 
    telapakDepanKananMatrix = Matrix4.rotateZ(telapakDepanKananMatrix, -0.1);
    telapakDepanKananMatrix = Matrix4.scale(telapakDepanKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), brown, telapakDepanKananMatrix); // <-- Warna diubah (Telapak = coklat)

    // =================================================================
    // === KAKI-KAKI BELAKANG (Hierarki & Animasi Paha + Betis) ===
    // =================================================================
    
    // --- PAHA BELAKANG KIRI ---
    let pahaBelakangKiriMatrix = Matrix4.translate(rootMatrix, [-3.6, -5, -8]); 
    pahaBelakangKiriMatrix = Matrix4.rotateX(pahaBelakangKiriMatrix, baseAngleBackThigh + bounceDiagonal2 * thighSwingFactor); 
    const pahaBelakangKiriIndukMatrix = new Float32Array(pahaBelakangKiriMatrix); 
    pahaBelakangKiriMatrix = Matrix4.translate(pahaBelakangKiriMatrix, [0,-7,0]); 
    pahaBelakangKiriMatrix = Matrix4.scale(pahaBelakangKiriMatrix, [2., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), cream, pahaBelakangKiriMatrix); // <-- Warna diubah

    // --- TULANG KERING BELAKANG KIRI (Anak dari Paha Kiri) ---
    let betisBelakangKiriMatrix = Matrix4.translate(pahaBelakangKiriIndukMatrix, [0, -6.5, 0.1]); 
    betisBelakangKiriMatrix = Matrix4.rotateX(betisBelakangKiriMatrix, baseAngleBackShin + bounceDiagonal2 * (1 - thighSwingFactor)); 
    const betisBelakangKiriIndukMatrix = new Float32Array(betisBelakangKiriMatrix); 
    betisBelakangKiriMatrix = Matrix4.scale(betisBelakangKiriMatrix, [2., 8, 2.]);
    betisBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), cream, betisBelakangKiriMatrix); // <-- Warna diubah (Betis = krem)

    let betisBelakangKiriLeafMatrix = Matrix4.translate(betisBelakangKiriMatrix, [0, 1, -0.5]); // Posisikan di dahi
    betisBelakangKiriLeafMatrix = Matrix4.rotateY(betisBelakangKiriLeafMatrix, -Math.PI / 2);
    betisBelakangKiriLeafMatrix = Matrix4.rotateX(betisBelakangKiriLeafMatrix, Math.PI / 2);
    betisBelakangKiriLeafMatrix = Matrix4.scale(betisBelakangKiriLeafMatrix, [0.5, 3, 0.2]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisBelakangKiriLeafMatrix);
    

    // --- TELAPAK KAKI BELAKANG KIRI (Anak dari Betis Kiri) ---
    let telapakBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKiriMatrix = Matrix4.rotateZ(telapakBelakangKiriMatrix, 0.1);
    telapakBelakangKiriMatrix = Matrix4.scale(telapakBelakangKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), brown, telapakBelakangKiriMatrix); // <-- Warna diubah (Telapak = coklat)

    // --- PAHA BELAKANG KANAN ---
    let pahaBelakangKananMatrix = Matrix4.translate(rootMatrix, [3.6, -5, -8]); 
    pahaBelakangKananMatrix = Matrix4.rotateX(pahaBelakangKananMatrix, baseAngleBackThigh + bounceDiagonal1 * thighSwingFactor); 
    const pahaBelakangKananIndukMatrix = new Float32Array(pahaBelakangKananMatrix); 
    pahaBelakangKananMatrix = Matrix4.translate(pahaBelakangKananMatrix, [0,-7,0]); 
    pahaBelakangKananMatrix = Matrix4.scale(pahaBelakangKananMatrix, [2., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), cream, pahaBelakangKananMatrix); // <-- Warna diubah

    // --- TULANG KERING BELAKANG KANAN (Anak dari Paha Kanan) ---
    let betisBelakangKananMatrix = Matrix4.translate(pahaBelakangKananIndukMatrix, [0, -6.5, 0.1]); 
    betisBelakangKananMatrix = Matrix4.rotateX(betisBelakangKananMatrix, baseAngleBackShin + bounceDiagonal1 * (1 - thighSwingFactor)); 
    const betisBelakangKananIndukMatrix = new Float32Array(betisBelakangKananMatrix); 
    betisBelakangKananMatrix = Matrix4.scale(betisBelakangKananMatrix, [2., 8, 2.]);
    betisBelakangKananMatrix = Matrix4.translate(betisBelakangKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), cream, betisBelakangKananMatrix); // <-- Warna diubah (Betis = krem)
    
    let betisBelakangKananLeafMatrix = Matrix4.translate(betisBelakangKananMatrix, [0, 1, -0.5]); // Posisikan di dahi
    betisBelakangKananLeafMatrix = Matrix4.rotateY(betisBelakangKananLeafMatrix, -Math.PI / 2);
    betisBelakangKananLeafMatrix = Matrix4.rotateX(betisBelakangKananLeafMatrix, -Math.PI / 2);
    betisBelakangKananLeafMatrix = Matrix4.scale(betisBelakangKananLeafMatrix, [0.5, 3, 0.2]); 
    drawMesh(createBentCone(1, 1, 1, 16, 16), leafGreen, betisBelakangKananLeafMatrix);
    

    // --- TELAPAK KAKI BELAKANG KANAN (Anak dari Betis Kanan) ---
    let telapakBelakangKananMatrix = Matrix4.translate(betisBelakangKananIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKananMatrix = Matrix4.rotateZ(telapakBelakangKananMatrix, -0.1);
    telapakBelakangKananMatrix = Matrix4.scale(telapakBelakangKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), brown, telapakBelakangKananMatrix); // <-- Warna diubah (Telapak = coklat)
    
    // =================================================================
    // === EKOR (TAIL) ===
    // =================================================================
    let tailMatrix = Matrix4.translate(rootMatrix, [0, 0.5, -45]);
    tailMatrix = Matrix4.rotateX(tailMatrix, Math.PI / 2);
    tailMatrix = Matrix4.scale(tailMatrix, [5, 18, 1]);
    tailMatrix = Matrix4.translate(tailMatrix, [0, 0.5, 0]);
    drawMesh(createModifCone(1, 1, 1.5, 32), leafGreen, tailMatrix); // <-- Warna diubah (Ekor = daun)

    const innertailindukMatrix = new Float32Array(tailMatrix);
    let innertailMatrix = Matrix4.translate(innertailindukMatrix, [0, -0.75, -0.65]);
    innertailMatrix = Matrix4.translate(innertailMatrix, [0, 0.5, 0]);
    innertailMatrix = Matrix4.scale(innertailMatrix, [1, 0.5, 0.5]);
    innertailMatrix = Matrix4.translate(innertailMatrix, [0, 0.5, 0]);
    drawMesh(createEar(1, 1, 1.5, 32), leafGreen, innertailMatrix); // <-- Warna diubah
    
} // <-- Penutup drawLeafeon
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