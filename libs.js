
// ============= LIBS.JS - Advanced WebGL Utilities =============

    // <<< Fungsi Helper Vektor 3D (di luar Matrix4) >>>
    const Vec3 = {
        subtract: function(a, b) {
            return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
        },
        normalize: function(a) {
            const len = Math.sqrt(a[0]*a[0] + a[1]*a[1] + a[2]*a[2]);
            if (len === 0) return [0, 0, 0];
            return [a[0] / len, a[1] / len, a[2] / len];
        },
        cross: function(a, b) {
            return [
                a[1] * b[2] - a[2] * b[1],
                a[2] * b[0] - a[0] * b[2],
                a[0] * b[1] - a[1] * b[0]
            ];
        },
        dot: function(a, b) {
            return a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
        }
    };
    // <<< Akhir Fungsi Helper Vektor >>>

const Matrix4 = {
    identity: function() {
        return new Float32Array([
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        ]);
    },
    
    perspective: function(fovy, aspect, near, far) {
        const f = 1.0 / Math.tan(fovy / 2);
        const nf = 1 / (near - far);
        return new Float32Array([
            f / aspect, 0, 0, 0,
            0, f, 0, 0,
            0, 0, (far + near) * nf, -1,
            0, 0, 2 * far * near * nf, 0
        ]);
    },
    
    multiply: function(a, b) {
        const out = new Float32Array(16);
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                out[i * 4 + j] = 0;
                for (let k = 0; k < 4; k++) {
                    out[i * 4 + j] += a[i * 4 + k] * b[k * 4 + j];
                }
            }
        }
        return out;
    },
    
    translate: function(mat, vec) {
        const out = new Float32Array(mat);
        out[12] = mat[0] * vec[0] + mat[4] * vec[1] + mat[8] * vec[2] + mat[12];
        out[13] = mat[1] * vec[0] + mat[5] * vec[1] + mat[9] * vec[2] + mat[13];
        out[14] = mat[2] * vec[0] + mat[6] * vec[1] + mat[10] * vec[2] + mat[14];
        out[15] = mat[3] * vec[0] + mat[7] * vec[1] + mat[11] * vec[2] + mat[15];
        return out;
    },
    
    rotateX: function(mat, angle) {
        const s = Math.sin(angle);
        const c = Math.cos(angle);
        const out = new Float32Array(mat);
        const a10 = mat[4], a11 = mat[5], a12 = mat[6], a13 = mat[7];
        const a20 = mat[8], a21 = mat[9], a22 = mat[10], a23 = mat[11];
        out[4] = a10 * c + a20 * s;
        out[5] = a11 * c + a21 * s;
        out[6] = a12 * c + a22 * s;
        out[7] = a13 * c + a23 * s;
        out[8] = a20 * c - a10 * s;
        out[9] = a21 * c - a11 * s;
        out[10] = a22 * c - a12 * s;
        out[11] = a23 * c - a13 * s;
        return out;
    },
    
    rotateY: function(mat, angle) {
        const s = Math.sin(angle);
        const c = Math.cos(angle);
        const out = new Float32Array(mat);
        const a00 = mat[0], a01 = mat[1], a02 = mat[2], a03 = mat[3];
        const a20 = mat[8], a21 = mat[9], a22 = mat[10], a23 = mat[11];
        out[0] = a00 * c - a20 * s;
        out[1] = a01 * c - a21 * s;
        out[2] = a02 * c - a22 * s;
        out[3] = a03 * c - a23 * s;
        out[8] = a00 * s + a20 * c;
        out[9] = a01 * s + a21 * c;
        out[10] = a02 * s + a22 * c;
        out[11] = a03 * s + a23 * c;
        return out;
    },
    
    rotateZ: function(mat, angle) {
        const s = Math.sin(angle);
        const c = Math.cos(angle);
        const out = new Float32Array(mat);
        const a00 = mat[0], a01 = mat[1], a02 = mat[2], a03 = mat[3];
        const a10 = mat[4], a11 = mat[5], a12 = mat[6], a13 = mat[7];
        out[0] = a00 * c + a10 * s;
        out[1] = a01 * c + a11 * s;
        out[2] = a02 * c + a12 * s;
        out[3] = a03 * c + a13 * s;
        out[4] = a10 * c - a00 * s;
        out[5] = a11 * c - a01 * s;
        out[6] = a12 * c - a02 * s;
        out[7] = a13 * c - a03 * s;
        return out;
    },
    
    scale: function(mat, vec) {
        const out = new Float32Array(mat);
        out[0] = mat[0] * vec[0];
        out[1] = mat[1] * vec[0];
        out[2] = mat[2] * vec[0];
        out[3] = mat[3] * vec[0];
        out[4] = mat[4] * vec[1];
        out[5] = mat[5] * vec[1];
        out[6] = mat[6] * vec[1];
        out[7] = mat[7] * vec[1];
        out[8] = mat[8] * vec[2];
        out[9] = mat[9] * vec[2];
        out[10] = mat[10] * vec[2];
        out[11] = mat[11] * vec[2];
        return out;
    },
        // ... (identity, perspective, multiply, translate, rotateX, Y, Z, scale tetap sama) ...
        
        // <<< Fungsi Baru: lookAt >>>
        lookAt: function(eye, center, up) {
            // Hitung vektor arah pandang (zAxis), sumbu kanan (xAxis), dan sumbu atas (yAxis) kamera
            const zAxis = Vec3.normalize(Vec3.subtract(eye, center)); // Vektor dari center ke eye
            const xAxis = Vec3.normalize(Vec3.cross(up, zAxis)); // Vektor ke kanan kamera
            const yAxis = Vec3.normalize(Vec3.cross(zAxis, xAxis)); // Vektor ke atas kamera (re-cross untuk ortogonalitas)

            // Buat matriks view (lookAt)
            return new Float32Array([
                xAxis[0], yAxis[0], zAxis[0], 0,
                xAxis[1], yAxis[1], zAxis[1], 0,
                xAxis[2], yAxis[2], zAxis[2], 0,
                -Vec3.dot(xAxis, eye), -Vec3.dot(yAxis, eye), -Vec3.dot(zAxis, eye), 1
            ]);
        }
        // <<< Akhir Fungsi Baru >>>
    }; // Akhir dari object Matrix4


// Ellipsoid - untuk kepala, mata, badan
function createEllipsoid(rx, ry, rz, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    for (let lat = 0; lat <= segments; lat++) {
        const theta = lat * Math.PI / segments;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);
        
        for (let lon = 0; lon <= segments; lon++) {
            const phi = lon * 2 * Math.PI / segments;
            const sinPhi = Math.sin(phi);
            const cosPhi = Math.cos(phi);
            
            const x = cosPhi * sinTheta;
            const y = cosTheta;
            const z = sinPhi * sinTheta;
            
            vertices.push(rx * x, ry * y, rz * z);
            
            // Normal untuk ellipsoid
            const nx = x / rx;
            const ny = y / ry;
            const nz = z / rz;
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
            normals.push(nx / len, ny / len, nz / len);
        }
    }
    
    for (let lat = 0; lat < segments; lat++) {
        for (let lon = 0; lon < segments; lon++) {
            const first = lat * (segments + 1) + lon;
            const second = first + segments + 1;
            
            indices.push(first, second, first + 1);
            indices.push(second, second + 1, first + 1);
        }
    }
    
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), normals: new Float32Array(normals) };
}

// Elliptic Cone - untuk telinga dan spike yang meruncing
function createEllipticCone(rx, rz, height, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    // Puncak cone
    vertices.push(0, height, 0);
    normals.push(0, 1, 0);
    
    // Base circle dengan ellipse
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const x = Math.cos(angle) * rx;
        const z = Math.sin(angle) * rz;
        
        vertices.push(x, 0, z);
        
        // Normal untuk cone surface
        const len = Math.sqrt(x * x + height * height + z * z);
        normals.push(x / len, height / len, z / len);
    }
    
    // Side triangles
    for (let i = 0; i < segments; i++) {
        indices.push(0, i + 1, i + 2);
    }
    
    // Base
    const baseCenter = vertices.length / 3;
    vertices.push(0, 0, 0);
    normals.push(0, -1, 0);
    
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        vertices.push(Math.cos(angle) * rx, 0, Math.sin(angle) * rz);
        normals.push(0, -1, 0);
    }
    
    for (let i = 0; i < segments; i++) {
        indices.push(baseCenter, baseCenter + i + 2, baseCenter + i + 1);
    }
    
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), normals: new Float32Array(normals) };
}

// Hyperboloid of One Sheet - untuk kaki belakang dan ekor
function createHyperboloid(r, height, waist, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * 2 - 1; // -1 to 1
        const y = t * height / 2;
        
        // Hyperboloid equation: x² + z² = r² * (1 + (y/waist)²)
        const radiusAtY = r * Math.sqrt(1 + (y / waist) * (y / waist));
        
        for (let j = 0; j <= segments; j++) {
            const angle = (j / segments) * Math.PI * 2;
            const x = Math.cos(angle) * radiusAtY;
            const z = Math.sin(angle) * radiusAtY;
            
            vertices.push(x, y, z);
            
            // Approximate normal
            const dradius = r * y / (waist * waist * Math.sqrt(1 + (y / waist) * (y / waist)));
            const nx = Math.cos(angle);
            const ny = -dradius / radiusAtY;
            const nz = Math.sin(angle);
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
            normals.push(nx / len, ny / len, nz / len);
        }
    }
    
    for (let i = 0; i < segments; i++) {
        for (let j = 0; j < segments; j++) {
            const first = i * (segments + 1) + j;
            const second = first + segments + 1;
            
            indices.push(first, second, first + 1);
            indices.push(second, second + 1, first + 1);
        }
    }
    
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), normals: new Float32Array(normals) };
}

// Cylinder untuk kaki depan
/**
 * Membuat silinder dengan tutup atas dan bawah (tidak kopong).
 */
function createCylinderWithCaps(radius, height, segments) {
const vertices = [];
const indices = [];
const normals = [];
let vertexOffset = 0;

// --- SISI (KODE LAMA) ---
const sideVertexOffset = vertexOffset;
for (let i = 0; i <= segments; i++) { // Loop Y
const y = (i / segments) * height;
for (let j = 0; j <= segments; j++) { // Loop Angle
    const angle = (j / segments) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    vertices.push(x, y, z);
    normals.push(Math.cos(angle), 0, Math.sin(angle));
}
}
vertexOffset += (segments + 1) * (segments + 1);

for (let i = 0; i < segments; i++) { // Indices for sides
for (let j = 0; j < segments; j++) {
    const first = sideVertexOffset + i * (segments + 1) + j;
    const second = first + segments + 1;
    indices.push(first, second, first + 1);
    indices.push(second, second + 1, first + 1);
}
}

// --- ALAS BAWAH (di Y=0) ---
const bottomCenter = vertexOffset;
vertices.push(0, 0, 0); // Titik tengah
normals.push(0, -1, 0); // Normal ke bawah
vertexOffset++;

for (let j = 0; j <= segments; j++) {
const angle = (j / segments) * Math.PI * 2;
const x = Math.cos(angle) * radius;
const z = Math.sin(angle) * radius;
vertices.push(x, 0, z);
normals.push(0, -1, 0);
}
vertexOffset += (segments + 1);

for (let j = 0; j < segments; j++) {
indices.push(bottomCenter, bottomCenter + j + 2, bottomCenter + j + 1);
}

// --- TUTUP ATAS (di Y=height) ---
const topCenter = vertexOffset;
vertices.push(0, height, 0); // Titik tengah
normals.push(0, 1, 0); // Normal ke atas
vertexOffset++;

for (let j = 0; j <= segments; j++) {
const angle = (j / segments) * Math.PI * 2;
const x = Math.cos(angle) * radius;
const z = Math.sin(angle) * radius;
vertices.push(x, height, z);
normals.push(0, 1, 0);
}

for (let j = 0; j < segments; j++) {
// Urutan dibalik (top, +1, +2) agar normal menghadap ke atas
indices.push(topCenter, topCenter + j + 1, topCenter + j + 2); 
}

return { 
vertices: new Float32Array(vertices), 
indices: new Uint16Array(indices), 
normals: new Float32Array(normals) 
};
}

// Torus untuk neck fur collar
function createTorus(majorRadius, minorRadius, majorSegments, minorSegments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    for (let i = 0; i <= majorSegments; i++) {
        const u = (i / majorSegments) * Math.PI * 2;
        const cu = Math.cos(u);
        const su = Math.sin(u);
        
        for (let j = 0; j <= minorSegments; j++) {
            const v = (j / minorSegments) * Math.PI * 2;
            const cv = Math.cos(v);
            const sv = Math.sin(v);
            
            const x = (majorRadius + minorRadius * cv) * cu;
            const y = minorRadius * sv;
            const z = (majorRadius + minorRadius * cv) * su;
            
            vertices.push(x, y, z);
            
            const nx = cv * cu;
            const ny = sv;
            const nz = cv * su;
            normals.push(nx, ny, nz);
        }
    }
    
    for (let i = 0; i < majorSegments; i++) {
        for (let j = 0; j < minorSegments; j++) {
            const first = i * (minorSegments + 1) + j;
            const second = first + minorSegments + 1;
            
            indices.push(first, second, first + 1);
            indices.push(second, second + 1, first + 1);
        }
    }
    
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), normals: new Float32Array(normals) };
}

function createEar(rx, rz, height, segments, innerScale = 0.7) {
    // --- Outer ear (kuning) ---
    const coneOuter1 = createEllipticCone(rx, rz, height, segments);
    const coneOuter2 = createEllipticCone(rx, rz, height, segments);

    // --- Inner ear (hitam) ---
    const coneInner1 = createEllipticCone(rx * innerScale, rz * innerScale, height * 0.9, segments);
    const coneInner2 = createEllipticCone(rx * innerScale, rz * innerScale, height * 0.9, segments);

    const vertices = [];
    const normals = [];
    const indices = [];
    let offset = 0;

    function pushMesh(mesh, flipY = false) {
        const baseOffset = offset;
        for (let i = 0; i < mesh.vertices.length; i += 3) {
            const x = mesh.vertices[i];
            const y = flipY ? -mesh.vertices[i + 1] : mesh.vertices[i + 1];
            const z = mesh.vertices[i + 2];
            vertices.push(x, y, z);
        }
        normals.push(...mesh.normals);
        indices.push(...mesh.indices.map(idx => idx + baseOffset));
        offset += mesh.vertices.length / 3;
    }

    // Outer (2 cone)
    pushMesh(coneOuter1, false);
    pushMesh(coneOuter2, true);

    // Inner (2 cone)
    pushMesh(coneInner1, false);
    pushMesh(coneInner2, true);

    return {
        vertices: new Float32Array(vertices),
        normals: new Float32Array(normals),
        indices: new Uint16Array(indices)
    };
}

function createModifCone(rx, rz, height, segments, innerScale = 0.7) {
    // --- Outer ear (kuning) ---
    const coneOuter1 = createEllipticCone(rx, rz, height, segments);
    const coneOuter2 = createEllipticCone(rx, rz, height/2, segments);

    // --- Inner ear (hitam) ---
    const coneInner1 = createEllipticCone(rx * innerScale, rz * innerScale, height * 0.9, segments);
    const coneInner2 = createEllipticCone(rx * innerScale, rz * innerScale, height * 0.9, segments);

    const vertices = [];
    const normals = [];
    const indices = [];
    let offset = 0;

    function pushMesh(mesh, flipY = false) {
        const baseOffset = offset;
        for (let i = 0; i < mesh.vertices.length; i += 3) {
            const x = mesh.vertices[i];
            const y = flipY ? -mesh.vertices[i + 1] : mesh.vertices[i + 1];
            const z = mesh.vertices[i + 2];
            vertices.push(x, y, z);
        }
        normals.push(...mesh.normals);
        indices.push(...mesh.indices.map(idx => idx + baseOffset));
        offset += mesh.vertices.length / 3;
    }

    // Outer (2 cone)
    pushMesh(coneOuter1, false);
    pushMesh(coneOuter2, true);

    // Inner (2 cone)
    // pushMesh(coneInner1, false);
    // pushMesh(coneInner2, true);

    return {
        vertices: new Float32Array(vertices),
        normals: new Float32Array(normals),
        indices: new Uint16Array(indices)
    };
}

/**
 * Membuat bentuk kerucut dengan alas elips.
 * @param {number} rx - Radius elips pada sumbu X.
 * @param {number} rz - Radius elips pada sumbu Z.
 * @param {number} height - Tinggi kerucut.
 * @param {number} segments - Jumlah segmen (sisi) alas. (Jika 4, alasnya jadi segiempat).
 */
function createEllipticCone(rx, rz, height, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    // 1. TITIK PUNCAK KERUCUT
    // Puncak kerucut ada di [0, height, 0]
    vertices.push(0, height, 0);
    normals.push(0, 1, 0); // Normal di puncak menghadap ke atas
    
    // 2. VERTEX UNTUK SISI KERUCUT
    // Membuat lingkaran elips di y=0 (alas)
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const x = Math.cos(angle) * rx;
        const z = Math.sin(angle) * rz;
        
        vertices.push(x, 0, z); // Posisi vertex di alas
        
        // Normal untuk permukaan samping (miring)
        const len = Math.sqrt(x * x + height * height + z * z);
        normals.push(x / len, height / len, z / len);
    }
    
    // 3. INDICES UNTUK SISI KERUCUT (Segitiga Samping)
    // Menyambungkan Puncak (indeks 0) ke setiap segmen di alas
    for (let i = 0; i < segments; i++) {
        indices.push(0, i + 1, i + 2);
    }
    
    // 4. VERTEX UNTUK ALAS (Bagian yang akan kita pakai untuk mata)
    // Kita perlu membuat vertex baru untuk alas agar normal-nya benar (menghadap ke bawah)
    
    // Titik tengah alas
    const baseCenter = vertices.length / 3; // (Jumlah vertex / 3)
    vertices.push(0, 0, 0);
    normals.push(0, -1, 0); // Normal di tengah alas menghadap ke bawah
    
    // Vertex keliling alas (lagi)
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        vertices.push(Math.cos(angle) * rx, 0, Math.sin(angle) * rz);
        normals.push(0, -1, 0); // Semua normal alas menghadap ke bawah
    }
    
    // 5. INDICES UNTUK ALAS (Segitiga Alas)
    // Menyambungkan titik tengah alas ke vertex kelilingnya
    for (let i = 0; i < segments; i++) {
        // [tengah, titik luar 2, titik luar 1] (urutan penting untuk hadap normal)
        indices.push(baseCenter, baseCenter + i + 2, baseCenter + i + 1);
    }
    
    return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), normals: new Float32Array(normals) };
}

function createBezierCurveGeometry(p0, p1, p2, p3, numSegments) {
    const vertices = [];
    for (let i = 0; i <= numSegments; i++) {
        const t = i / numSegments;
        const tInv = 1 - t;
        const tInv3 = tInv * tInv * tInv;
        const t3 = t * t * t;
        const tInv2t3 = 3 * tInv * tInv * t;
        const tInvt23 = 3 * tInv * t * t;
        const x = tInv3 * p0[0] + tInv2t3 * p1[0] + tInvt23 * p2[0] + t3 * p3[0];
        const y = tInv3 * p0[1] + tInv2t3 * p1[1] + tInvt23 * p2[1] + t3 * p3[1];
        const z = tInv3 * p0[2] + tInv2t3 * p1[2] + tInvt23 * p2[2] + t3 * p3[2];
        vertices.push(x, y, z);
    }
    return new Float32Array(vertices);
}

function createHyperboloid(r, height, waist, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    // Loop dari -1 sampai 1 (bawah ke atas)
    for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * 2 - 1; // -1 to 1
        const y = t * height / 2;
        
        // Persamaan Hyperboloid: x² + z² = r² * (1 + (y/waist)²)
        // Ini menghitung radius lingkaran di ketinggian 'y'
        const radiusAtY = r * Math.sqrt(1 + (y / waist) * (y / waist));
        
        // Loop untuk membuat lingkaran di ketinggian 'y'
        for (let j = 0; j <= segments; j++) {
            const angle = (j / segments) * Math.PI * 2;
            const x = Math.cos(angle) * radiusAtY;
            const z = Math.sin(angle) * radiusAtY;
            
            vertices.push(x, y, z);
            
            // Perkiraan Normal (turunan parsial dari persamaan)
            const dradius = r * y / (waist * waist * Math.sqrt(1 + (y / waist) * (y / waist)));
            const nx = Math.cos(angle);
            const ny = -dradius / radiusAtY;
            const nz = Math.sin(angle);
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
            normals.push(nx / len, ny / len, nz / len);
        }
    }
    
    // Membuat Indices (menyambungkan segiempat)
    for (let i = 0; i < segments; i++) {
        for (let j = 0; j < segments; j++) {
            const first = i * (segments + 1) + j;
            const second = first + segments + 1;
            
            indices.push(first, second, first + 1);
            indices.push(second, second + 1, first + 1);
        }
    }
    
    return { 
        vertices: new Float32Array(vertices), 
        indices: new Uint16Array(indices), 
        normals: new Float32Array(normals) 
    };
}

/**
 * Membuat SETENGAH hyperboloid satu sisi (misal, dari pinggang ke atas).
 * Bentuk ini mulai dari radius 'r' di y=0 dan melebar ke atas.
 * @param {number} r - Radius di bagian dasar (pinggang).
 *a * @param {number} height - Ketinggian total dari dasar ke atas.
* @param {number} waist - Faktor seberapa cepat melebar (sesuai fungsi asli).
* @param {number} segments - Jumlah segmen (kerumitan).
*/
function createHalfHyperboloid(r, height, waist, segments) {
    const vertices = [];
    const indices = [];
    const normals = [];
    
    // Loop dari 0 sampai 1 (hanya setengah bagian atas)
    for (let i = 0; i <= segments; i++) {
        // PERUBAHAN: t sekarang dari 0 ke 1
        const t = (i / segments); // 0 to 1
        
        // PERUBAHAN: y sekarang dari 0 ke height
        const y = t * height; 
        
        // Persamaan Hyperboloid: x² + z² = r² * (1 + (y/waist)²)
        const radiusAtY = r * Math.sqrt(1 + (y / waist) * (y / waist));
        
        // Loop untuk membuat lingkaran di ketinggian 'y'
        for (let j = 0; j <= segments; j++) {
            const angle = (j / segments) * Math.PI * 2;
            const x = Math.cos(angle) * radiusAtY;
            const z = Math.sin(angle) * radiusAtY;
            
            vertices.push(x, y, z);
            
            // Perkiraan Normal
            const dradius = r * y / (waist * waist * Math.sqrt(1 + (y / waist) * (y / waist)));
            const nx = Math.cos(angle);
            const ny = -dradius / radiusAtY;
            const nz = Math.sin(angle);
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
            normals.push(nx / len, ny / len, nz / len);
        }
    }
    
    // Membuat Indices (menyambungkan segiempat) - Kode ini tetap sama
    for (let i = 0; i < segments; i++) {
        for (let j = 0; j < segments; j++) {
            const first = i * (segments + 1) + j;
            const second = first + segments + 1;
            
            indices.push(first, second, first + 1);
            indices.push(second, second + 1, first + 1);
        }
    }
    
    // === TAMBAHAN: Membuat ALAS di y=0 ===
    // (Agar bagian bawahnya tidak bolong)
    const baseCenter = vertices.length / 3; 
    vertices.push(0, 0, 0); // Titik tengah alas di y=0
    normals.push(0, -1, 0); // Normal menghadap ke bawah
    
    // Radius di y=0 adalah 'r'
    const baseRadius = r; 
    
    for (let j = 0; j <= segments; j++) {
        const angle = (j / segments) * Math.PI * 2;
        const x = Math.cos(angle) * baseRadius;
        const z = Math.sin(angle) * baseRadius;
        vertices.push(x, 0, z); // Vertex di keliling alas
        normals.push(0, -1, 0); // Normal menghadap ke bawah
    }

    // Indices untuk alas
    for (let j = 0; j < segments; j++) {
        indices.push(baseCenter, baseCenter + j + 2, baseCenter + j + 1);
    }

    return { 
        vertices: new Float32Array(vertices), 
        indices: new Uint16Array(indices), 
        normals: new Float32Array(normals) 
    };
}

// <<< Fungsi Baru: Membuat Plane Datar >>>
        function createPlane(size, segments) {
            const vertices = [];
            const normals = [];
            const indices = [];
            const halfSize = size / 2;
            const segmentSize = size / segments;

            for (let i = 0; i <= segments; i++) {
                const z = i * segmentSize - halfSize;
                for (let j = 0; j <= segments; j++) {
                    const x = j * segmentSize - halfSize;
                    vertices.push(x, 0, z); // Y=0 untuk plane datar
                    normals.push(0, 1, 0); // Normal menghadap lurus ke atas
                }
            }

            for (let i = 0; i < segments; i++) {
                for (let j = 0; j < segments; j++) {
                    const row1 = i * (segments + 1);
                    const row2 = (i + 1) * (segments + 1);
                    // Segitiga 1
                    indices.push(row1 + j, row1 + j + 1, row2 + j + 1);
                    // Segitiga 2
                    indices.push(row1 + j, row2 + j + 1, row2 + j);
                }
            }

            return {
                vertices: new Float32Array(vertices),
                indices: new Uint16Array(indices),
                normals: new Float32Array(normals)
            };
        }
        // <<< Akhir Fungsi Baru >>>



function drawMesh(geometry, color, transform) {
    const posBuffer = createBuffer(geometry.vertices);
    const normalBuffer = createBuffer(geometry.normals);
    const indexBuffer = createBuffer(geometry.indices, gl.ELEMENT_ARRAY_BUFFER);
    
    const aPosition = gl.getAttribLocation(program, 'aPosition');
    const aNormal = gl.getAttribLocation(program, 'aNormal');
    
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);
    
    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
    gl.enableVertexAttribArray(aNormal);
    gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);
    
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uModel'), false, transform);
    gl.uniform3fv(gl.getUniformLocation(program, 'uColor'), new Float32Array(color));
    
    if (wireframe) {
        for (let i = 0; i < geometry.indices.length; i += 3) {
            gl.drawElements(gl.LINE_LOOP, 3, gl.UNSIGNED_SHORT, i * 2);
        }
    } else {
        gl.drawElements(gl.TRIANGLES, geometry.indices.length, gl.UNSIGNED_SHORT, 0);
    }
}

/**
 * Membuat mesh kerucut yang melengkung (bent cone) di sepanjang sumbu Y.
 * Lengkungan mengikuti kurva sinus, membengkok di sumbu X.
 *
 * @param {number} baseRadius Radius dasar kerucut.
 * @param {number} height Ketinggian kerucut.
 * @param {number} bendAmount Jarak maksimum lengkungan (offset X di tengah).
 * @param {number} radialSegments Jumlah segmen untuk melingkari kerucut.
 * @param {number} heightSegments Jumlah segmen untuk ketinggian kerucut.
 * @returns {object} { vertices, normals, indices }
 */
function createBentCone(baseRadius, height, bendAmount, radialSegments, heightSegments) {
    const vertices = [];
    const normals = [];
    const indices = [];

    const R = baseRadius;
    const H = height;
    const B = bendAmount;

    // --- Turunan (Derivatif) untuk Kalkulasi Normal ---
    // Diperlukan untuk mengetahui bagaimana permukaan miring.
    
    // dr/dy: Seberapa cepat radius 'r' berubah seiring perubahan 'y'
    // r(y) = R * (1 - y/H)  =>  dr/dy = -R/H
    const r_prime = -R / H; 
    
    // d(offsetX)/dy: Seberapa cepat offset 'x' berubah seiring perubahan 'y'
    // offsetX(y) = B * sin(y/H * PI) => d(offsetX)/dy = B * cos(y/H * PI) * (PI/H)
    const offsetX_prime_factor = (B * Math.PI) / H;

    
    // --- 1. Membuat Vertices dan Normal untuk Sisi Kerucut ---
    
    for (let j = 0; j <= heightSegments; j++) {
        const t = j / heightSegments; // Parameter 0.0 (dasar) -> 1.0 (puncak)
        const y = t * H;

        // Radius saat ini (linear dari R ke 0)
        const r = R * (1.0 - t);
        
        // Offset lengkungan (menggunakan sin agar mulus 0 -> B -> 0)
        const offsetX = B * Math.sin(t * Math.PI);
        
        // Turunan offset pada titik y ini
        const offsetX_prime = offsetX_prime_factor * Math.cos(t * Math.PI);

        for (let i = 0; i <= radialSegments; i++) {
            const angle = (i / radialSegments) * 2.0 * Math.PI;
            const c = Math.cos(angle);
            const s = Math.sin(angle);

            // (A) Hitung Posisi Vertex
            const x = c * r + offsetX;
            const z = s * r;
            vertices.push(x, y, z);

            // (B) Hitung Normal Vector
            if (j === heightSegments) {
                // Di puncak, normal lurus ke atas
                normals.push(0, 1, 0);
            } else {
                // Gunakan cross product dari dua tangent vector (vektor singgung)
                // untuk menemukan normal yang tegak lurus dengan permukaan.
                
                // Tangent 1: Sepanjang sumbu Y (naik ke atas kerucut)
                const Ty = [c * r_prime + offsetX_prime, 1, s * r_prime];
                
                // Tangent 2: Melingkari kerucut (pada radius r)
                const Ta = [-s * r, 0, c * r];

                // Normal = Ty x Ta (Cross Product)
                let Nx = Ty[1] * Ta[2] - Ty[2] * Ta[1]; // c * r
                let Ny = Ty[2] * Ta[0] - Ty[0] * Ta[2]; // -r*r_prime - c*r*offsetX_prime
                let Nz = Ty[0] * Ta[1] - Ty[1] * Ta[0]; // s * r

                // Normalisasi (buat panjangnya menjadi 1)
                const len = Math.sqrt(Nx * Nx + Ny * Ny + Nz * Nz);
                if (len > 0) {
                    Nx /= len;
                    Ny /= len;
                    Nz /= len;
                }
                normals.push(Nx, Ny, Nz);
            }
        }
    }

    // --- 2. Membuat Indices untuk Sisi (Menghubungkan Vertices) ---
    
    for (let j = 0; j < heightSegments; j++) {
        for (let i = 0; i < radialSegments; i++) {
            const p1 = j * (radialSegments + 1) + i;
            const p2 = (j + 1) * (radialSegments + 1) + i;
            const p3 = (j + 1) * (radialSegments + 1) + (i + 1);
            const p4 = j * (radialSegments + 1) + (i + 1);

            // Membuat dua segitiga untuk membentuk satu 'segi' (quad)
            indices.push(p1, p2, p3);
            indices.push(p1, p3, p4);
        }
    }

    // --- 3. Membuat Indices untuk Tutup Bawah (Opsional, tapi bagus) ---
    
    // Tambahkan satu vertex di pusat bawah
    const baseCenterIndex = vertices.length / 3;
    vertices.push(0, 0, 0);
    normals.push(0, -1, 0); // Normal menghadap ke bawah

    // Hubungkan sisi luar dasar (ring 0) ke pusat dasar
    for (let i = 0; i < radialSegments; i++) {
        const p1 = i;
        const p2 = baseCenterIndex;
        const p3 = (i + 1); // Indeks 0...(radialSegments-1)
        indices.push(p1, p2, p3);
    }
    
    return {
        vertices: new Float32Array(vertices),
        normals: new Float32Array(normals),
        indices: new Uint16Array(indices),
    };
}