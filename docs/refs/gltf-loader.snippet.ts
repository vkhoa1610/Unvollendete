// Extracted from projects/forest-census/public/forest/index.html (loadManifest + loadGltf).
// Pattern: assets.json manifest → resolve relative paths → cache parsed GLTF → return cloned scene per call.
// Use when adding 3D props (gothic Schloss tiles, vampire decor, etc).

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";

interface GltfEntry {
  scene: THREE.Object3D;
  animations: THREE.AnimationClip[];
}

export class AssetLoader {
  private readonly loader = new GLTFLoader();
  private readonly cache = new Map<string, GltfEntry>();

  async loadGltf(key: string, url: string): Promise<{ root: THREE.Object3D; animations: THREE.AnimationClip[] }> {
    const cached = this.cache.get(key);
    if (cached) {
      return { root: cloneSkinned(cached.scene), animations: cached.animations };
    }
    const gltf = await this.loader.loadAsync(url);
    gltf.scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mat?.map) mat.map.colorSpace = THREE.SRGBColorSpace;
    });
    this.cache.set(key, { scene: gltf.scene, animations: gltf.animations ?? [] });
    return { root: cloneSkinned(gltf.scene), animations: gltf.animations ?? [] };
  }
}

// Manifest resolution pattern — adapt the field shape to Unvollendete's asset tree.
export async function loadManifest<T>(url: string, resolveRel: (rel: string) => string): Promise<T> {
  const raw = await fetch(url).then((r) => r.json());
  // Recursively resolve string values that look like relative paths.
  const walk = (node: unknown): unknown => {
    if (typeof node === "string") return resolveRel(node);
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(node)) out[k] = walk(v);
      return out;
    }
    return node;
  };
  return walk(raw) as T;
}
