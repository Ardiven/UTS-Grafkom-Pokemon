
// ============= MAIN.JS - Realistic Jolteon 3D Model =============

let gl, program;
let projectionMatrix, viewMatrix;
let rotationX = 0.4, rotationY = 0;
let distance = 180;
let isDragging = false;
let lastX, lastY;
let animating = false;
let animationTime = 0;
let wireframe = false;
let cameraTarget = 'rock'; // <<< TAMBAHKAN INI (default follow Jolteon)


const vertexShaderSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    uniform mat4 uProjection;
    uniform mat4 uView;
    uniform mat4 uModel;
    uniform vec3 uColor;
    uniform vec3 uLightDir;
    uniform vec3 uLightDir2;
    varying vec3 vColor;
    
    void main() {
        gl_Position = uProjection * uView * uModel * vec4(aPosition, 1.0);
        
        vec3 normal = normalize((uModel * vec4(aNormal, 0.0)).xyz);
        
        // Multiple light sources
        float diffuse1 = max(dot(normal, uLightDir), 0.0);
        float diffuse2 = max(dot(normal, uLightDir2), 0.0) * 0.5;
        float ambient = 0.35;
        float rim = pow(1.0 - max(dot(normal, vec3(0, 0, 1)), 0.0), 3.0) * 0.3;
        
        float lighting = ambient + diffuse1 * 0.7 + diffuse2 + rim;
        
        vColor = uColor * lighting;
    }
`;

const fragmentShaderSource = `
    precision mediump float;
    varying vec3 vColor;
    
    void main() {
        gl_FragColor = vec4(vColor, 1.0);
    }
`;

function initGL() {
    const canvas = document.getElementById('glCanvas');
    gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

    if (!gl) {
        alert('WebGL not supported');
        return;
    }
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
    
    gl.enable(gl.DEPTH_TEST);
    // gl.enable(gl.CULL_FACE);
    
    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    
    program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);
    
    projectionMatrix = Matrix4.perspective(40 * Math.PI / 180, canvas.width / canvas.height, 0.1, 1000);
    
    setupInteraction(canvas);
}

function createShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
}

function createBuffer(data, type = gl.ARRAY_BUFFER) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(type, buffer);
    gl.bufferData(type, data, gl.STATIC_DRAW);
    return buffer;
}

function render() {
    if (animating) {
        animationTime += 0.01;
    }
    
    gl.clearColor(0.1, 0.11, 0.18, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    
    // --- 1. Hitung Posisi Semua Target ---
    
    const lookAtOffsetY = 15.0; // Offset dari kaki ke kepala (target kamera)
    const rockCenterPos = [0, 10 + 7.9, 0];

    // --- Posisi Jolteon 1 ---
    const orbitRadius1 = 200.0;
    const orbitSpeed1 = 0.1;
    const orbitAngle1 = animationTime * orbitSpeed1;
    const orbitX1 = Math.cos(orbitAngle1) * orbitRadius1;
    const orbitZ1 = Math.sin(orbitAngle1) * orbitRadius1;
    const jolteonBaseY1 = 8.0; 
    const jolteonTargetPos1 = [orbitX1, jolteonBaseY1 + lookAtOffsetY, orbitZ1];

    // --- Posisi Jolteon 2 (Posisi berbeda) ---
    const orbitRadius2 = 90.0; // Radius lebih kecil
    const orbitSpeed2 = 0.50; // Arah dan kecepatan berbeda
    const orbitAngle2 = animationTime * orbitSpeed2;
    const orbitX2 = Math.cos(orbitAngle2) * orbitRadius2;
    const orbitZ2 = Math.sin(orbitAngle2) * orbitRadius2;
    const jolteonBaseY2 = 8.0; // Ketinggian sama
    const jolteonTargetPos2 = [orbitX2, jolteonBaseY2 + lookAtOffsetY, orbitZ2];

     // --- Posisi Jolteon 3 (Posisi berbeda) ---
    const orbitRadius3 = 150.0; // Radius lebih kecil
    const orbitSpeed3 = 0.2; // Arah dan kecepatan berbeda
    const orbitAngle3 = animationTime * orbitSpeed3;
    const orbitX3 = Math.cos(orbitAngle3) * orbitRadius3;
    const orbitZ3 = Math.sin(orbitAngle3) * orbitRadius3;
    const jolteonBaseY3 = 8.0; // Ketinggian sama
    const jolteonTargetPos3 = [orbitX3, jolteonBaseY3 + lookAtOffsetY, orbitZ3];

     // --- Posisi Jolteon 3 (Posisi berbeda) ---
    const orbitRadius4 = 250.0; // Radius lebih kecil
    const orbitSpeed4 = 0.1; // Arah dan kecepatan berbeda
    const orbitAngle4 = animationTime * orbitSpeed4;
    const orbitX4 = Math.cos(orbitAngle4) * orbitRadius4;
    const orbitZ4 = Math.sin(orbitAngle4) * orbitRadius4;
    const jolteonBaseY4 = 8.0; // Ketinggian sama
    const jolteonTargetPos4 = [orbitX4, jolteonBaseY4 + lookAtOffsetY, orbitZ4];

    // --- 2. Tentukan Target Kamera Berdasarkan State ---
    let targetPosition;
    if (cameraTarget === 'jolteon') {
        targetPosition = jolteonTargetPos1;
    } else if (cameraTarget === 'glaceon') { // 'jolteon2'
        targetPosition = jolteonTargetPos2;
    }else if (cameraTarget === 'leafeon') { // 'jolteon2'
        targetPosition = jolteonTargetPos3;
    }else if (cameraTarget === 'eevee') { // 'jolteon2'
        targetPosition = jolteonTargetPos4;
    }else{
        targetPosition = rockCenterPos;
    }

    // --- 3. Hitung Posisi Kamera (Mengorbit di sekitar targetPosition) ---
    const camX = targetPosition[0] + distance * Math.sin(rotationY) * Math.cos(rotationX);
    const camY = targetPosition[1] + distance * Math.sin(rotationX);
    const camZ = targetPosition[2] + distance * Math.cos(rotationY) * Math.cos(rotationX);
    const cameraPos = [camX, camY, camZ];
    
    // --- 4. Hitung View Matrix menggunakan lookAt ---
    const upVector = [0, 1, 0];
    viewMatrix = Matrix4.lookAt(cameraPos, targetPosition, upVector);

    // --- 5. Set Uniforms ---
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uProjection'), false, projectionMatrix);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uView'), false, viewMatrix);
    gl.uniform3fv(gl.getUniformLocation(program, 'uLightDir'), new Float32Array([0.5, 0.7, 0.5]));
    gl.uniform3fv(gl.getUniformLocation(program, 'uLightDir2'), new Float32Array([-0.3, 0.5, -0.8]));
    
    // --- 6. Gambar Environment ---
    // Menggunakan Y dari Jolteon 1 sebagai referensi plane
    drawEnviroment(jolteonBaseY1 - 0.1); 
    
    // --- 7. Siapkan & Gambar Jolteon 1 ---
    let baseMatrix1 = Matrix4.identity();
    baseMatrix1 = Matrix4.translate(baseMatrix1, [orbitX1, jolteonBaseY1, orbitZ1]);
    baseMatrix1 = Matrix4.rotateY(baseMatrix1, -orbitAngle1 + Math.PI / 9); // Arah hadap Jolteon 1
    drawJolteon(animationTime, baseMatrix1); // Asumsi drawGlaceon adalah fungsi gambar Jolteon Anda
    
    // --- 8. Siapkan & Gambar Jolteon 2 ---
    let baseMatrix2 = Matrix4.identity();
    baseMatrix2 = Matrix4.translate(baseMatrix2, [orbitX2, jolteonBaseY2, orbitZ2]);
    baseMatrix2 = Matrix4.rotateY(baseMatrix2, -orbitAngle2 + Math.PI / 9); // Arah hadap Jolteon 2
    drawGlaceon(animationTime, baseMatrix2); // Gambar Jolteon kedua

    // --- 8. Siapkan & Gambar Jolteon 3 ---
    let baseMatrix3 = Matrix4.identity();
    baseMatrix3 = Matrix4.translate(baseMatrix3, [orbitX3, jolteonBaseY3, orbitZ3]);
    baseMatrix3 = Matrix4.rotateY(baseMatrix3, -orbitAngle3 + Math.PI / 9); // Arah hadap Jolteon 2
    drawLeafeon(animationTime, baseMatrix3); // Gambar Jolteon kedua

     // --- 8. Siapkan & Gambar Jolteon 3 ---
    let baseMatrix4 = Matrix4.identity();
    baseMatrix4 = Matrix4.translate(baseMatrix4, [orbitX4, jolteonBaseY4, orbitZ4]);
    baseMatrix4 = Matrix4.rotateY(baseMatrix4, -orbitAngle4 + Math.PI / 9); // Arah hadap Jolteon 2
    drawEevee(animationTime, baseMatrix4); // Gambar Jolteon kedua
    
    requestAnimationFrame(render);
}





function setCameraTarget(target) {
            cameraTarget = target;
        }


function setupInteraction(canvas) {
            canvas.addEventListener('mousedown', (e) => {
                isDragging = true;
                lastX = e.clientX;
                lastY = e.clientY; // lastY masih disimpan, tapi tidak dipakai untuk rotasi
            });
            
            canvas.addEventListener('mousemove', (e) => {
                if (isDragging) {
                    const dx = e.clientX - lastX;
                    // const dy = e.clientY - lastY; // <<< Komentari atau hapus baris ini
                    
                    // Hanya update rotationY (rotasi horizontal)
                    rotationY += dx * 0.01;
                    
                    // <<< Komentari atau hapus baris-baris ini >>>
                    // rotationX += dy * 0.01;
                    // rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotationX));
                    
                    lastX = e.clientX;
                    lastY = e.clientY; // Tetap update lastY jika diperlukan untuk fitur lain
                }
            });
            
            canvas.addEventListener('mouseup', () => isDragging = false);
            canvas.addEventListener('mouseleave', () => isDragging = false);
            
            // Event listener 'wheel' dan 'resize' tidak perlu diubah
            canvas.addEventListener('wheel', (e) => {
                e.preventDefault();
                distance += e.deltaY * 0.1;
                distance = Math.max(80, Math.min(400, distance));
            });
            
            window.addEventListener('resize', () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                gl.viewport(0, 0, canvas.width, canvas.height);
                projectionMatrix = Matrix4.perspective(40 * Math.PI / 180, canvas.width / canvas.height, 0.1, 1000);
            });
        }

function toggleAnimation() {
    animating = !animating;
}

function resetView() {
    rotationX = 0.4;
    rotationY = 0;
    distance = 180;
    animationTime = 0;
}

function toggleWireframe() {
    wireframe = !wireframe;
}

window.onload = () => {
    initGL();
    render();
};