import * as THREE from "three";
import type { Grid, Tile, TileCoord } from "./grid";

export interface PointerEventLike {
  x: number;
  y: number;
}

export class InputRouter {
  readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private lastPicked: Tile | null = null;

  private readonly canvas: HTMLElement;
  private readonly grid: Grid;
  private readonly camera: THREE.Camera;
  private readonly handlers: {
    onHover: (tile: Tile | null) => void;
    onClick: (tile: Tile) => void;
    onKey: (key: string) => void;
  };

  constructor(
    canvas: HTMLElement,
    grid: Grid,
    camera: THREE.Camera,
    handlers: {
      onHover: (tile: Tile | null) => void;
      onClick: (tile: Tile) => void;
      onKey: (key: string) => void;
    },
  ) {
    this.canvas = canvas;
    this.grid = grid;
    this.camera = camera;
    this.handlers = handlers;
    canvas.addEventListener("pointermove", this.onPointerMove);
    canvas.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("keydown", this.onKeyDown);
  }

  dispose() {
    this.canvas.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("keydown", this.onKeyDown);
  }

  private pickTile(ev: PointerEventLike): Tile | null {
    const rect = (this.canvas as HTMLElement).getBoundingClientRect();
    this.ndc.x = ((ev.x - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -(((ev.y - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.grid.pickMeshes(), false);
    if (!hits.length) return null;
    const coord = hits[0].object.userData.tileCoord as TileCoord | undefined;
    if (!coord) return null;
    return this.grid.tileAt(coord);
  }

  private onPointerMove = (ev: PointerEvent) => {
    const tile = this.pickTile(ev);
    if (tile !== this.lastPicked) {
      this.lastPicked = tile;
      this.handlers.onHover(tile);
    }
  };

  private onPointerDown = (ev: PointerEvent) => {
    if (ev.button !== 0) return;
    const tile = this.pickTile(ev);
    if (tile) this.handlers.onClick(tile);
  };

  private onKeyDown = (ev: KeyboardEvent) => {
    this.handlers.onKey(ev.key);
  };
}
