import * as THREE from "three";
import { CONFIG } from "./game/config";
import { IsometricCamera } from "./game/camera";
import { Grid } from "./game/grid";
import { InputRouter } from "./game/input";
import { CharacterSprite } from "./game/spriteAnimator";

const appEl = document.getElementById("app")!;
const coordEl = document.getElementById("hud-coord")!;

const viewport = () => ({ width: window.innerWidth, height: window.innerHeight });

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(viewport().width, viewport().height);
appEl.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(CONFIG.colors.sky);

const isoCam = new IsometricCamera(viewport());

scene.add(new THREE.AmbientLight(CONFIG.colors.ambient, 1));
const sun = new THREE.DirectionalLight(CONFIG.colors.sun, 1.2);
sun.position.set(8, 12, 4);
scene.add(sun);

const grid = new Grid(CONFIG.grid.width, CONFIG.grid.depth);
scene.add(grid.group);

const character = new CharacterSprite(CONFIG.colors.character);
scene.add(character.sprite);

const placeAt = (x: number, z: number) => {
  const p = grid.topCenter({ x, z });
  character.setFootPosition(p);
};
placeAt(Math.floor(CONFIG.grid.width / 2), Math.floor(CONFIG.grid.depth / 2));

const input = new InputRouter(renderer.domElement, grid, isoCam.camera, {
  onHover: (tile) => grid.setHover(tile),
  onClick: (tile) => {
    grid.setSelected(tile);
    placeAt(tile.coord.x, tile.coord.z);
    coordEl.textContent = `tile: (${tile.coord.x}, ${tile.coord.z}) h=${tile.height.toFixed(2)}`;
  },
  onKey: (key) => {
    if (key === "q" || key === "Q") isoCam.rotate(-1);
    else if (key === "e" || key === "E") isoCam.rotate(1);
  },
});

window.addEventListener("resize", () => {
  renderer.setSize(viewport().width, viewport().height);
  isoCam.resize(viewport());
});

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = clock.getDelta();
  isoCam.update(dt * 1000);
  renderer.render(scene, isoCam.camera);
});

void input;
