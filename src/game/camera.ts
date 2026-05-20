import * as THREE from "three";
import { CONFIG } from "./config";

const QUARTER = Math.PI / 2;

export class IsometricCamera {
  readonly camera: THREE.OrthographicCamera;
  private azimuth: number;
  private targetAzimuth: number;
  private rotateStart = 0;
  private rotateDuration = 0;
  private rotateFrom = 0;
  private readonly elevation: number;
  private readonly distance: number;
  private readonly target = new THREE.Vector3(0, 0, 0);

  constructor(viewport: { width: number; height: number }) {
    const aspect = viewport.width / viewport.height;
    const s = CONFIG.camera.orthoSize;
    this.camera = new THREE.OrthographicCamera(-s * aspect, s * aspect, s, -s, 0.1, 200);
    this.azimuth = THREE.MathUtils.degToRad(CONFIG.camera.azimuthDeg);
    this.targetAzimuth = this.azimuth;
    this.elevation = THREE.MathUtils.degToRad(CONFIG.camera.elevationDeg);
    this.distance = CONFIG.camera.distance;
    this.applyPosition();
  }

  rotate(direction: 1 | -1) {
    this.targetAzimuth += direction * QUARTER;
    this.rotateFrom = this.azimuth;
    this.rotateStart = performance.now();
    this.rotateDuration = CONFIG.camera.rotateMs;
  }

  /** Returns canonical azimuth index 0..3 (each step = 90° around Y, CCW from start). */
  facingIndex(): number {
    const start = THREE.MathUtils.degToRad(CONFIG.camera.azimuthDeg);
    const delta = this.targetAzimuth - start;
    return ((Math.round(delta / QUARTER) % 4) + 4) % 4;
  }

  update(_dtMs: number) {
    if (this.rotateDuration > 0) {
      const t = Math.min(1, (performance.now() - this.rotateStart) / this.rotateDuration);
      const eased = t * t * (3 - 2 * t);
      this.azimuth = this.rotateFrom + (this.targetAzimuth - this.rotateFrom) * eased;
      if (t >= 1) {
        this.azimuth = this.targetAzimuth;
        this.rotateDuration = 0;
      }
      this.applyPosition();
    }
  }

  resize(viewport: { width: number; height: number }) {
    const aspect = viewport.width / viewport.height;
    const s = CONFIG.camera.orthoSize;
    this.camera.left = -s * aspect;
    this.camera.right = s * aspect;
    this.camera.top = s;
    this.camera.bottom = -s;
    this.camera.updateProjectionMatrix();
  }

  private applyPosition() {
    const r = this.distance;
    const horiz = r * Math.cos(this.elevation);
    const y = r * Math.sin(this.elevation);
    this.camera.position.set(
      this.target.x + horiz * Math.cos(this.azimuth),
      this.target.y + y,
      this.target.z + horiz * Math.sin(this.azimuth),
    );
    this.camera.lookAt(this.target);
  }
}
