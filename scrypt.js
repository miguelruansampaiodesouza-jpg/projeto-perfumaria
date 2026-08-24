document.addEventListener("DOMContentLoaded", () => {
    
    // 1. THREE.JS CONFIGURATION
    const container3D = document.getElementById('canvas-3d-container');
    
    if (container3D) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container3D.clientWidth / container3D.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container3D.clientWidth, container3D.clientHeight);
        container3D.appendChild(renderer.domElement);

        const bottleGeometry = new THREE.CylinderGeometry(1, 1, 2.5, 32);
        const bottleMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xd4af37, 
            shininess: 100, 
            transparent: true, 
            opacity: 0.85 
        });
        const bottle = new THREE.Mesh(bottleGeometry, bottleMaterial);

        const capGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.8);
        const capMaterial = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.9, roughness: 0.1 });
        const cap = new THREE.Mesh(capGeometry, capMaterial);
        cap.position.y = 1.55;

        const perfumeGroup = new THREE.Group();
        perfumeGroup.add(bottle);
        perfumeGroup.add(cap);
        scene.add(perfumeGroup);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffd700, 1.2);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        camera.position.z = 4.5;

        function animate3D() {
            requestAnimationFrame(animate3D);
            perfumeGroup.rotation.y += 0.01;
            perfumeGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
            renderer.render(scene, camera);
        }
        animate3D();

        window.addEventListener('resize', () => {
            const width = container3D.clientWidth;
            const height = container3D.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        });
    }

    // 2. SLIDER CONTROL
    const sliderWrapper = document.getElementById('slider-wrapper');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const totalSlides = 4;
    let currentSlide = 0;

    function updateSlider() {
        if (sliderWrapper) {
            sliderWrapper.style.transform = `translateX(-${currentSlide * 25}%)`;
        }
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        });

        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }, 4000);
    }

    // 3. THEME TOGGLE
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');

        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });
    }
});