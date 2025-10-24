
function drawJolteon(time, baseTransform) {
    // Warna Jolteon
    const yellow = [1.0, 0.85, 0.0];
    const black = [0.05, 0.05, 0.05];
    const white = [1.0, 1.0, 0.98];
    const darkYellow = [0.8, 0.7, 0.0]; // Untuk telapak kaki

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
    let bodyMatrix = Matrix4.scale(rootMatrix, [8, 7, 16]);
    drawMesh(createEllipsoid(1, 1, 1, 20), yellow, bodyMatrix);

    // =================================================================
    // === KEPALA & BAGIANNYA (Tidak berubah) ===
    // =================================================================
    let headMatrix = Matrix4.translate(rootMatrix, [0, 3, 20]);
        // --- Gambar CRANIUM (bagian utama kepala, anak dari headMatrix) ---
    let craniumMatrix = Matrix4.scale(headMatrix, [8, 7, 8.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), yellow, craniumMatrix); 
    
    // --- Gambar MONCONG (anak dari headMatrix) ---
    let snoutMatrix = Matrix4.translate(headMatrix, [0, -2.5, 3.3]); 
    snoutMatrix = Matrix4.rotateX(snoutMatrix, 0.15);
    snoutMatrix = Matrix4.scale(snoutMatrix, [5, 2, 7]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), yellow, snoutMatrix); 
    
    // --- Gambar MONCONG KEDUA (anak dari headMatrix) ---
    let snout2Matrix = Matrix4.translate(headMatrix, [0, -4.5, 2.5]); 
    snout2Matrix = Matrix4.rotateX(snout2Matrix, -0.1);
    snout2Matrix = Matrix4.scale(snout2Matrix, [5, 2.5, 6.5]); 
    drawMesh(createEllipsoid(1, 1, 1, 20), yellow, snout2Matrix);
    
    // --- Gambar HIDUNG (anak dari headMatrix) ---
    let noseMatrix = Matrix4.translate(headMatrix, [0, -3, 10]); 
    noseMatrix = Matrix4.scale(noseMatrix, [1.5, 1, 1]);
    drawMesh(createEllipsoid(1, 1, 1, 12), black, noseMatrix);
    
    // --- Gambar TELINGA KANAN (anak dari headMatrix) ---
    let earRightMatrix = Matrix4.translate(headMatrix, [4, 11, -2]); 
    earRightMatrix = Matrix4.rotateY(earRightMatrix, 1);
    earRightMatrix = Matrix4.rotateX(earRightMatrix, 0.01);
    earRightMatrix = Matrix4.rotateZ(earRightMatrix, -0.35);
    earRightMatrix = Matrix4.scale(earRightMatrix, [10, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), yellow, earRightMatrix);
    
    // --- Gambar INNER EAR KANAN (anak dari headMatrix) ---
    let innerEarRightMatrix = Matrix4.translate(headMatrix, [4.5, 11, -2]); 
    innerEarRightMatrix = Matrix4.rotateY(innerEarRightMatrix, 1);
    innerEarRightMatrix = Matrix4.rotateX(innerEarRightMatrix, 0.01);
    innerEarRightMatrix = Matrix4.rotateZ(innerEarRightMatrix, -0.35);
    innerEarRightMatrix = Matrix4.scale(innerEarRightMatrix, [7, 6.5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), black, innerEarRightMatrix);

    // --- Gambar TELINGA KIRI (anak dari headMatrix) ---
    let earLeftMatrix = Matrix4.translate(headMatrix, [-4, 11, -2]); 
    earLeftMatrix = Matrix4.rotateY(earLeftMatrix, -1);
    earLeftMatrix = Matrix4.rotateX(earLeftMatrix, -0.01);
    earLeftMatrix = Matrix4.rotateZ(earLeftMatrix, 0.35);
    earLeftMatrix = Matrix4.scale(earLeftMatrix, [10, 8, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), yellow, earLeftMatrix);
    
    // --- Gambar INNER EAR KIRI (anak dari headMatrix) ---
    let innerEarLeftMatrix = Matrix4.translate(headMatrix, [-4.5, 11, -2]); 
    innerEarLeftMatrix = Matrix4.rotateY(innerEarLeftMatrix, -1);
    innerEarLeftMatrix = Matrix4.rotateX(innerEarLeftMatrix, -0.01);
    innerEarLeftMatrix = Matrix4.rotateZ(innerEarLeftMatrix, 0.35);
    innerEarLeftMatrix = Matrix4.scale(innerEarLeftMatrix, [7, 6.5, 1]);
    drawMesh(createEar(0.3, 0.6, 1.5, 32), black, innerEarLeftMatrix);
    
    // --- Gambar PUPIL KIRI (anak dari headMatrix) ---
    let pupilLeftMatrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeftMatrix = Matrix4.rotateX(pupilLeftMatrix, 89.6);
    pupilLeftMatrix = Matrix4.rotateY(pupilLeftMatrix, 15.5);
    pupilLeftMatrix = Matrix4.rotateZ(pupilLeftMatrix, 7);
    pupilLeftMatrix = Matrix4.scale(pupilLeftMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), black, pupilLeftMatrix);
    
    let pupilLeft2Matrix = Matrix4.translate(headMatrix, [-7, 2, 4.1]); 
    pupilLeft2Matrix = Matrix4.rotateX(pupilLeft2Matrix, 89.6);
    pupilLeft2Matrix = Matrix4.rotateY(pupilLeft2Matrix, 15.5);
    pupilLeft2Matrix = Matrix4.rotateZ(pupilLeft2Matrix, 9.8);
    pupilLeft2Matrix = Matrix4.scale(pupilLeft2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), black, pupilLeft2Matrix);
    
    // --- Gambar PUPIL KANAN (anak dari headMatrix) ---
    let pupilRightMatrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRightMatrix = Matrix4.rotateX(pupilRightMatrix, -89.6);
    pupilRightMatrix = Matrix4.rotateY(pupilRightMatrix, 15.5);
    pupilRightMatrix = Matrix4.rotateZ(pupilRightMatrix, -12.2);
    pupilRightMatrix = Matrix4.scale(pupilRightMatrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), black, pupilRightMatrix);
    
    let pupilRight2Matrix = Matrix4.translate(headMatrix, [7, 2, 4.1]); 
    pupilRight2Matrix = Matrix4.rotateX(pupilRight2Matrix, -89.6);
    pupilRight2Matrix = Matrix4.rotateY(pupilRight2Matrix, 15.5);
    pupilRight2Matrix = Matrix4.rotateZ(pupilRight2Matrix, -15.1);
    pupilRight2Matrix = Matrix4.scale(pupilRight2Matrix, [2., 0.53, 1]);
    drawMesh(createEllipticCone(0.2, 2, 8, 32), black, pupilRight2Matrix);
    
    // --- Gambar HIGHLIGHT MATA KIRI (anak dari headMatrix) ---
    let hlLeftMatrix = Matrix4.translate(headMatrix, [-7, 1.8, 4.7]); 
    hlLeftMatrix = Matrix4.rotateY(hlLeftMatrix, 90);
    hlLeftMatrix = Matrix4.rotateZ(hlLeftMatrix, -1);
    hlLeftMatrix = Matrix4.scale(hlLeftMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), white, hlLeftMatrix);
    
    // --- Gambar HIGHLIGHT MATA KANAN (anak dari headMatrix) ---
    let hlRightMatrix = Matrix4.translate(headMatrix, [7, 1.8, 4.7]); 
    hlRightMatrix = Matrix4.rotateY(hlRightMatrix, -90);
    hlRightMatrix = Matrix4.rotateZ(hlRightMatrix, 1);
    hlRightMatrix = Matrix4.scale(hlRightMatrix, [0.4, 1.1, 0.2]);
    drawMesh(createEllipsoid(1, 1, 1, 8), white, hlRightMatrix);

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
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), yellow, pahaDepanKiriMatrix);

    // --- TULANG KERING DEPAN KIRI (Anak dari Paha Kiri) ---
    // <<< Posisi relatif terhadap Paha (turun dari pivot paha) >>>
    let betisDepanKiriMatrix = Matrix4.translate(pahaDepanKiriIndukMatrix, [0, -6, -0.2]); // Sesuaikan Y dan Z relatif
    // <<< Terapkan rotasi betis (sudut penuh) RELATIF terhadap paha >>>
    betisDepanKiriMatrix = Matrix4.rotateX(betisDepanKiriMatrix, bounceDiagonal1 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisDepanKiriIndukMatrix = new Float32Array(betisDepanKiriMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisDepanKiriMatrix = Matrix4.scale(betisDepanKiriMatrix, [1., 8, 2.]);
    betisDepanKiriMatrix = Matrix4.translate(betisDepanKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), yellow, betisDepanKiriMatrix);

    // --- TELAPAK KAKI DEPAN KIRI (Anak dari Betis Kiri) ---
    // <<< Posisi relatif terhadap Betis >>>
    let telapakDepanKiriMatrix = Matrix4.translate(betisDepanKiriIndukMatrix, [0, -6.8, 0.5]); // Y relatif dari pivot betis
    telapakDepanKiriMatrix = Matrix4.rotateZ(telapakDepanKiriMatrix, 0.1);
    telapakDepanKiriMatrix = Matrix4.scale(telapakDepanKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkYellow, telapakDepanKiriMatrix);

    // --- PAHA DEPAN KANAN ---
    let pahaDepanKananMatrix = Matrix4.translate(rootMatrix, [4.5, -5, 8]); // <<< Pivot sedikit naik
    // <<< Terapkan rotasi paha (sudut kecil) >>>
    pahaDepanKananMatrix = Matrix4.rotateX(pahaDepanKananMatrix, bounceDiagonal2 * thighSwingFactor);
    const pahaDepanKananIndukMatrix = new Float32Array(pahaDepanKananMatrix); // Simpan untuk betis
    // Scale dan gambar paha
    pahaDepanKananMatrix = Matrix4.translate(pahaDepanKananMatrix, [0, -7, 0]); // <<< Translasi lokal
    pahaDepanKananMatrix = Matrix4.scale(pahaDepanKananMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.7, 16), yellow, pahaDepanKananMatrix);

    // --- TULANG KERING DEPAN KANAN (Anak dari Paha Kanan) ---
    // <<< Posisi relatif terhadap Paha >>>
    let betisDepanKananMatrix = Matrix4.translate(pahaDepanKananIndukMatrix, [0, -6, -0.2]); 
    // <<< Terapkan rotasi betis (sudut penuh) RELATIF terhadap paha >>>
    betisDepanKananMatrix = Matrix4.rotateX(betisDepanKananMatrix, bounceDiagonal2 * (1- thighSwingFactor)); // Sisa ayunan
    const betisDepanKananIndukMatrix = new Float32Array(betisDepanKananMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisDepanKananMatrix = Matrix4.scale(betisDepanKananMatrix, [1., 8, 2.]);
    betisDepanKananMatrix = Matrix4.translate(betisDepanKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), yellow, betisDepanKananMatrix);

    // --- TELAPAK KAKI DEPAN KANAN (Anak dari Betis Kanan) ---
    // <<< Posisi relatif terhadap Betis >>>
    let telapakDepanKananMatrix = Matrix4.translate(betisDepanKananIndukMatrix, [0, -6.8, 0.5]); 
    telapakDepanKananMatrix = Matrix4.rotateZ(telapakDepanKananMatrix, -0.1);
    telapakDepanKananMatrix = Matrix4.scale(telapakDepanKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkYellow, telapakDepanKananMatrix);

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
    pahaBelakangKiriMatrix = Matrix4.scale(pahaBelakangKiriMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), yellow, pahaBelakangKiriMatrix);

    // --- TULANG KERING BELAKANG KIRI (Anak dari Paha Kiri) ---
    // <<< Posisi relatif terhadap Paha >>>
    let betisBelakangKiriMatrix = Matrix4.translate(pahaBelakangKiriIndukMatrix, [0, -6.5, 0.1]); // Sesuaikan Y relatif
    // <<< Terapkan rotasi betis (sudut penuh + sudut dasar) RELATIF terhadap paha >>>
    betisBelakangKiriMatrix = Matrix4.rotateX(betisBelakangKiriMatrix, baseAngleBackShin + bounceDiagonal2 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisBelakangKiriIndukMatrix = new Float32Array(betisBelakangKiriMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisBelakangKiriMatrix = Matrix4.scale(betisBelakangKiriMatrix, [1., 8, 2.]);
    betisBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), yellow, betisBelakangKiriMatrix);

    // --- TELAPAK KAKI BELAKANG KIRI (Anak dari Betis Kiri) ---
        // <<< Posisi relatif terhadap Betis >>>
    let telapakBelakangKiriMatrix = Matrix4.translate(betisBelakangKiriIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKiriMatrix = Matrix4.rotateZ(telapakBelakangKiriMatrix, 0.1);
    telapakBelakangKiriMatrix = Matrix4.scale(telapakBelakangKiriMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkYellow, telapakBelakangKiriMatrix);

    // --- PAHA BELAKANG KANAN ---
    let pahaBelakangKananMatrix = Matrix4.translate(rootMatrix, [3.6, -5, -8]); // <<< Pivot naik
        // <<< Terapkan rotasi paha (sudut kecil + sudut dasar) >>>
    pahaBelakangKananMatrix = Matrix4.rotateX(pahaBelakangKananMatrix, baseAngleBackThigh + bounceDiagonal1 * thighSwingFactor); // Menggunakan bounce1
    const pahaBelakangKananIndukMatrix = new Float32Array(pahaBelakangKananMatrix); // Simpan untuk betis
        // Scale dan gambar paha
    pahaBelakangKananMatrix = Matrix4.translate(pahaBelakangKananMatrix, [0,-7,0]); // <<< Translasi lokal
    pahaBelakangKananMatrix = Matrix4.scale(pahaBelakangKananMatrix, [1., 13, 2.]);
    drawMesh(createHalfHyperboloid(1, 1, 0.4, 16), yellow, pahaBelakangKananMatrix);

    // --- TULANG KERING BELAKANG KANAN (Anak dari Paha Kanan) ---
        // <<< Posisi relatif terhadap Paha >>>
    let betisBelakangKananMatrix = Matrix4.translate(pahaBelakangKananIndukMatrix, [0, -6.5, 0.1]); 
        // <<< Terapkan rotasi betis (sudut penuh + sudut dasar) RELATIF terhadap paha >>>
    betisBelakangKananMatrix = Matrix4.rotateX(betisBelakangKananMatrix, baseAngleBackShin + bounceDiagonal1 * (1 - thighSwingFactor)); // Sisa ayunan
    const betisBelakangKananIndukMatrix = new Float32Array(betisBelakangKananMatrix); // Simpan untuk telapak
    // Scale dan gambar betis
    betisBelakangKananMatrix = Matrix4.scale(betisBelakangKananMatrix, [1., 8, 2.]);
    betisBelakangKananMatrix = Matrix4.translate(betisBelakangKananMatrix, [0, -1, 0]); 
    drawMesh(createCylinderWithCaps(1, 1, 16), yellow, betisBelakangKananMatrix);
    
    // --- TELAPAK KAKI BELAKANG KANAN (Anak dari Betis Kanan) ---
        // <<< Posisi relatif terhadap Betis >>>
    let telapakBelakangKananMatrix = Matrix4.translate(betisBelakangKananIndukMatrix, [0, -7.5, 0.4]);
    telapakBelakangKananMatrix = Matrix4.rotateZ(telapakBelakangKananMatrix, -0.1);
    telapakBelakangKananMatrix = Matrix4.scale(telapakBelakangKananMatrix, [2, 2, 3]);
    drawMesh(createEllipsoid(1, 1, 1, 16), darkYellow, telapakBelakangKananMatrix);
    
    // =================================================================
    // === SPIKES & EFEK PETIR (Tidak berubah) ===
    // =================================================================
    // ... (Kode untuk head spikes, neck spikes, body spikes, dan lightning tetap sama) ...
        // === HEAD SPIKES (anak dari headMatrix) ===
    const numObjectss = 20;
    const radiuss = 3;
    const centerZs_relative = 1.3; 
    const tiltAngles = -0.8; 
    for (let i = 0; i < numObjectss; i++) {
        const angle = (i / numObjectss) * Math.PI * 2;
        const skipStartAngle = 1.3 * Math.PI;
        const skipEndAngle = 1.7 * Math.PI;
        if (angle < skipStartAngle || angle > skipEndAngle) {
            const x = Math.cos(angle) * radiuss; 
            const y = Math.sin(angle) * radiuss; 
            
            let headSpikeMatrix = Matrix4.translate(headMatrix, [x, y, centerZs_relative]);
            headSpikeMatrix = Matrix4.rotateZ(headSpikeMatrix, angle - (Math.PI / 2)); 
            headSpikeMatrix = Matrix4.rotateX(headSpikeMatrix, tiltAngles); 
            headSpikeMatrix = Matrix4.scale(headSpikeMatrix, [3, 10, 2]); 
            drawMesh(createEllipticCone(1, 1, 1, 12), yellow, headSpikeMatrix);
        }
    }
    
    // === NECK SPIKES (anak dari rootMatrix/badan) ===
    const numObjects = 15;
    const radius = 1;
    const centerY_relative = 1; 
    const centerZ_relative_neck = 16.5; 
    const tiltAngle = -0.7; 
    for (let i = 0; i < numObjects; i++) {
        const angle = (i / numObjects) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        let neckSpikeMatrix = Matrix4.translate(rootMatrix, [x, centerY_relative + y, centerZ_relative_neck]);
        neckSpikeMatrix = Matrix4.rotateZ(neckSpikeMatrix, angle - (Math.PI / 2)); 
        neckSpikeMatrix = Matrix4.rotateX(neckSpikeMatrix, tiltAngle);
        neckSpikeMatrix = Matrix4.scale(neckSpikeMatrix, [3, 15, 3]); 
        drawMesh(createEllipticCone(1, 1, 1, 12), white, neckSpikeMatrix);
    }
    
    // === BODY SPIKES (anak dari rootMatrix/badan) ===
    const numObjectsx = 10;
    const radiusx = 1;
    const centerYx_relative = 3;
    const centerZx_relative = -10;
    const tiltAnglex = -0.8;
    for (let i = 0; i < numObjectsx; i++) {
        const angle = (i / numObjectsx) * Math.PI * 2;
        const skipStartAngle = 1.4 * Math.PI;
        const skipEndAngle = 1.7 * Math.PI;
        if (angle < skipStartAngle || angle > skipEndAngle) {
            const x = Math.cos(angle) * radiusx;
            const y = Math.sin(angle) * radiusx;
            
            let bodySpikeMatrix = Matrix4.translate(rootMatrix, [x, centerYx_relative + y, centerZx_relative]);
            bodySpikeMatrix = Matrix4.rotateZ(bodySpikeMatrix, angle - (Math.PI / 2)); 
            bodySpikeMatrix = Matrix4.rotateX(bodySpikeMatrix, tiltAnglex); 
            bodySpikeMatrix = Matrix4.scale(bodySpikeMatrix, [2.5, 16, 2.5]); 
            drawMesh(createEllipticCone(1, 1, 1, 12), yellow, bodySpikeMatrix);
        }
    }

    // === EFEK PETIR (3D CURVE - BEZIER) ===
    const lightningColor = [1.0, 1.0, 0.5]; 
    const lightningSegments = 5; 
    const wiggle = Math.sin(time * 25) ;
    // --- Petir 1 ---
    const l1_p0 = [-5+wiggle, 5+wiggle, -5];   
    const l1_p1 = [-2+wiggle, 15+wiggle, 0];   
    const l1_p2 = [ 2, 15, 5];   
    const l1_p3 = [ 5, 5, 10];   
    const lightning1Vertices = createBezierCurveGeometry(l1_p0, l1_p1, l1_p2, l1_p3, lightningSegments);
    if (lightning1Vertices.length > 0) drawCurve(lightning1Vertices, yellow, rootMatrix, 2);
    
    // --- Petir 2 ---
    const l2_p0 = [8, 0, 0];    
    const l2_p1 = [15, 5, -5]; 
    const l2_p2 = [10+wiggle, -5+wiggle, -10]; 
    const l2_p3 = [12+wiggle, 0+wiggle, -15]; 
    const lightning2Vertices = createBezierCurveGeometry(l2_p0, l2_p1, l2_p2, l2_p3, lightningSegments);
    if (lightning2Vertices.length > 0) drawCurve(lightning2Vertices, yellow, rootMatrix, 2);

    // --- Petir 3 ---
    const l3_p0 = [-8, -8, 5];   
    const l3_p1 = [-15 , -5, 0]; 
    const l3_p2 = [-10+wiggle, 5 + wiggle, -5]; 
    const l3_p3 = [-5+wiggle, 10-wiggle, -10]; 
    const lightning3Vertices = createBezierCurveGeometry(l3_p0, l3_p1, l3_p2, l3_p3, lightningSegments);
    if (lightning3Vertices.length > 0) drawCurve(lightning3Vertices, yellow, rootMatrix, 2);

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