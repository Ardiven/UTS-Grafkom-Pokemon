function drawEnviroment(){
// Gambar Lantai Rumput
            const planeSize = 1000;
            const planeSegments = 10;
            const grassColor = [0.1, 0.6, 0.2];
            const planeGeometry = createPlane(planeSize, planeSegments);
            let planeMatrix = Matrix4.identity();
            // <<< Kita naikkan sedikit Y plane agar dasar batu pas di 8.0 >>>
            planeMatrix = Matrix4.translate(planeMatrix, [0, 7.9, 0]);
            drawMesh(planeGeometry, grassColor, planeMatrix);
            
            // <<< Gambar Batu di Pusat >>>
            const rockColor = [0.4, 0.4, 0.45]; // Warna abu-abu batu
            const rockSegments = 16; // Cukup detail untuk batu
            const rockGeometry = createEllipsoid(1, 1, 1, rockSegments); // Gunakan radius 1 dulu
            
            // Buat matriks transformasi untuk batu
            let rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [0, 10 + 7.9, 0]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            

            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [2, 10, 0]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            
      
            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [-2, 10, 3]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            


            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [10, 20, 10]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            
            
            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [10, 10, 3]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            drawMesh(rockGeometry, rockColor, rockMatrix);

            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [-12, 20, 0]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            
            
            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [12, 30, 3]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            


            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [1, 20, 10]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            
            
            drawMesh(rockGeometry, rockColor, rockMatrix);
            rockMatrix = Matrix4.identity();
            rockMatrix = Matrix4.translate(rockMatrix, [0, 35, -5]);
            rockMatrix = Matrix4.rotateY(rockMatrix, 0.5);
            rockMatrix = Matrix4.rotateX(rockMatrix, 0.1);
            rockMatrix = Matrix4.scale(rockMatrix, [15, 10, 12]); 
            drawMesh(rockGeometry, rockColor, rockMatrix);
            // <<< Akhir Kode Batu >>>
}