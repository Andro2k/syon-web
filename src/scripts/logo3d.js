import { WebGLRenderer, Scene, PerspectiveCamera, AmbientLight, DirectionalLight, Group, Mesh, MeshStandardMaterial, ExtrudeGeometry, Box3, Vector3 } from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

// Extruye el logo de SYON y lo deja girar con el puntero. Devuelve una función para detenerlo.
export function iniciar(contenedor, svg) {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render = new WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio, 2));
  const escena = new Scene();
  const camara = new PerspectiveCamera(35, 1, 0.1, 50);
  camara.position.z = 6;
  escena.add(new AmbientLight(0xffffff, 1.3));
  const luz = new DirectionalLight(0xffffff, 2.6);
  luz.position.set(2, 3, 5);
  escena.add(luz);
  const luz2 = new DirectionalLight(0xff5a4d, 1.5);
  luz2.position.set(-4, -2, 2);
  escena.add(luz2);
  const luz3 = new DirectionalLight(0x3ddc84, 1.3);
  luz3.position.set(4, -1, 2);
  escena.add(luz3);

  const material = new MeshStandardMaterial({ color: 0xf2f2f2, metalness: 0.3, roughness: 0.35 });
  const pieza = new Group();
  for (const trazo of new SVGLoader().parse(svg).paths) {
    for (const forma of trazo.toShapes()) {
      const geo = new ExtrudeGeometry(forma, { depth: 90, curveSegments: 18, bevelEnabled: true, bevelThickness: 16, bevelSize: 12, bevelSegments: 5 });
      pieza.add(new Mesh(geo, material));
    }
  }
  const caja = new Box3().setFromObject(pieza);
  const centro = caja.getCenter(new Vector3());
  const lado = Math.max(...caja.getSize(new Vector3()).toArray().slice(0, 2));
  pieza.position.set(-centro.x, -centro.y, -centro.z);
  const volteo = new Group(); // el eje Y del SVG apunta hacia abajo
  volteo.rotation.x = Math.PI;
  volteo.scale.setScalar(2.6 / lado);
  volteo.add(pieza);
  const gira = new Group();
  gira.add(volteo);
  escena.add(gira);

  let arrastre = null, vx = 0, vy = 0, visible = true, tras = 0;
  gira.rotation.set(0.15, -0.5, 0);
  const lienzo = render.domElement;
  lienzo.addEventListener('pointerdown', (e) => { arrastre = [e.clientX, e.clientY]; lienzo.setPointerCapture(e.pointerId); lienzo.dataset.arrastre = '1'; });
  lienzo.addEventListener('pointermove', (e) => {
    if (!arrastre) return;
    vy = (e.clientX - arrastre[0]) * 0.01; vx = (e.clientY - arrastre[1]) * 0.01;
    gira.rotation.y += vy; gira.rotation.x = Math.max(-1.2, Math.min(1.2, gira.rotation.x + vx));
    arrastre = [e.clientX, e.clientY];
  });
  const suelta = () => { arrastre = null; delete lienzo.dataset.arrastre; };
  lienzo.addEventListener('pointerup', suelta);
  lienzo.addEventListener('pointercancel', suelta);

  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = contenedor;
    render.setSize(w, h, false);
    camara.aspect = w / h; camara.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(contenedor);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(contenedor);
  contenedor.append(lienzo);
  ajustar();

  const cuadro = () => {
    tras = requestAnimationFrame(cuadro);
    if (!visible || document.hidden) return;
    if (!arrastre) {
      gira.rotation.y += vy; vy *= 0.94;
      gira.rotation.x += (0.15 - gira.rotation.x) * 0.03 + vx; vx *= 0.94;
      if (!reducido) gira.rotation.y += 0.006;
    }
    render.render(escena, camara);
  };
  cuadro();
  return () => { cancelAnimationFrame(tras); render.dispose(); };
}
