// TAB SWITCH
function showTab(name){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));

  document.getElementById('tab-'+name).classList.add('active');
  event.target.classList.add('active');
}


// ====================
// 3D ANIMATION
// ====================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / 300,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ alpha:true });
renderer.setSize(window.innerWidth,300);
document.getElementById("three-container").appendChild(renderer.domElement);

// OBJECT
const geometry = new THREE.TorusKnotGeometry(1,0.3,100,16);
const material = new THREE.MeshStandardMaterial({
  color:0x7C3AED,
  wireframe:true
});

const mesh = new THREE.Mesh(geometry,material);
scene.add(mesh);

// LIGHT
const light = new THREE.PointLight(0xffffff,1);
light.position.set(5,5,5);
scene.add(light);

camera.position.z = 5;

// ANIMATION
function animate(){
  requestAnimationFrame(animate);

  mesh.rotation.x += 0.01;
  mesh.rotation.y += 0.01;

  renderer.render(scene,camera);
}

animate();

// RESPONSIVE
window.addEventListener("resize",()=>{
  renderer.setSize(window.innerWidth,300);
  camera.aspect = window.innerWidth / 300;
  camera.updateProjectionMatrix();
});