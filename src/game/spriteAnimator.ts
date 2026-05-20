import * as THREE from "three";

/**
 * Placeholder billboard character. A colored sprite that always faces the camera.
 * Later: swap material.map for a sprite sheet + UV offset per direction/frame.
 */
export class CharacterSprite {
  readonly sprite: THREE.Sprite;
  private readonly height: number;

  constructor(color = 0xcc4444, height = 1.6) {
    this.height = height;
    const tex = this.makePlaceholderTexture(color);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    this.sprite = new THREE.Sprite(mat);
    this.sprite.scale.set(0.8, height, 1);
  }

  /** Place feet at the given world position. */
  setFootPosition(p: THREE.Vector3) {
    this.sprite.position.set(p.x, p.y + this.height / 2, p.z);
  }

  private makePlaceholderTexture(color: number): THREE.CanvasTexture {
    const c = document.createElement("canvas");
    c.width = 32;
    c.height = 64;
    const ctx = c.getContext("2d")!;
    const hex = "#" + color.toString(16).padStart(6, "0");
    // Body
    ctx.fillStyle = hex;
    ctx.fillRect(8, 16, 16, 40);
    // Head
    ctx.fillStyle = "#e7c0a8";
    ctx.fillRect(10, 4, 12, 14);
    // Feet
    ctx.fillStyle = "#222";
    ctx.fillRect(8, 56, 7, 6);
    ctx.fillRect(17, 56, 7, 6);
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
  }
}
