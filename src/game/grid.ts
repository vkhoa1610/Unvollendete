import * as THREE from "three";
import { CONFIG } from "./config";

export interface TileCoord {
  x: number;
  z: number;
}

export interface Tile {
  coord: TileCoord;
  height: number;
  mesh: THREE.Mesh;
  baseColor: number;
}

export class Grid {
  readonly group = new THREE.Group();
  readonly tiles: Tile[][] = [];
  private hovered: Tile | null = null;
  private selected: Tile | null = null;

  readonly width: number;
  readonly depth: number;

  constructor(width: number, depth: number) {
    this.width = width;
    this.depth = depth;
    const geo = new THREE.BoxGeometry(
      CONFIG.grid.tileSize - CONFIG.grid.tileGap,
      1,
      CONFIG.grid.tileSize - CONFIG.grid.tileGap,
    );
    for (let x = 0; x < width; x++) {
      const row: Tile[] = [];
      for (let z = 0; z < depth; z++) {
        const height = this.sampleHeight(x, z);
        const isEven = (x + z) % 2 === 0;
        const baseColor = isEven ? CONFIG.colors.tile : CONFIG.colors.tileEven;
        const mat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.9 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.scale.y = height;
        const worldX = (x - (width - 1) / 2) * CONFIG.grid.tileSize;
        const worldZ = (z - (depth - 1) / 2) * CONFIG.grid.tileSize;
        mesh.position.set(worldX, height / 2, worldZ);
        mesh.userData.tileCoord = { x, z };
        this.group.add(mesh);
        row.push({ coord: { x, z }, height, mesh, baseColor });
      }
      this.tiles.push(row);
    }
  }

  private sampleHeight(x: number, z: number): number {
    // Simple deterministic height variation for visual depth.
    const center = (this.width - 1) / 2;
    const d = Math.hypot(x - center, z - center);
    if (d < 1.5) return 1.2;
    if (x === 0 || z === 0 || x === this.width - 1 || z === this.depth - 1) return 0.5;
    return 1.0;
  }

  tileAt(coord: TileCoord): Tile | null {
    if (coord.x < 0 || coord.x >= this.width) return null;
    if (coord.z < 0 || coord.z >= this.depth) return null;
    return this.tiles[coord.x][coord.z];
  }

  /** World position of the top center of the given tile (where a unit stands). */
  topCenter(coord: TileCoord, out = new THREE.Vector3()): THREE.Vector3 {
    const tile = this.tileAt(coord);
    if (!tile) return out.set(0, 0, 0);
    return out.copy(tile.mesh.position).setY(tile.height);
  }

  pickMeshes(): THREE.Object3D[] {
    return this.group.children;
  }

  setHover(tile: Tile | null) {
    if (this.hovered === tile) return;
    this.clearTint(this.hovered);
    this.hovered = tile;
    this.applyTint(tile, CONFIG.colors.tileHover);
  }

  setSelected(tile: Tile | null) {
    this.clearTint(this.selected);
    this.selected = tile;
    this.applyTint(tile, CONFIG.colors.tileSelected);
  }

  private applyTint(tile: Tile | null, color: number) {
    if (!tile) return;
    if (tile === this.selected && color === CONFIG.colors.tileHover) return;
    (tile.mesh.material as THREE.MeshStandardMaterial).color.setHex(color);
  }

  private clearTint(tile: Tile | null) {
    if (!tile) return;
    if (tile === this.selected && tile !== this.hovered) return;
    (tile.mesh.material as THREE.MeshStandardMaterial).color.setHex(tile.baseColor);
  }
}
