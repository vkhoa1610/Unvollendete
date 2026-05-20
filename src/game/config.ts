export const CONFIG = {
  grid: {
    width: 10,
    depth: 10,
    tileSize: 1,
    tileGap: 0.02,
  },
  camera: {
    orthoSize: 8,
    azimuthDeg: 45,
    elevationDeg: 35.264,
    distance: 30,
    rotateMs: 250,
  },
  colors: {
    tile: 0x3a3a3a,
    tileEven: 0x444444,
    tileHover: 0x7a6a3a,
    tileSelected: 0xaa8844,
    character: 0xcc4444,
    sky: 0x111118,
    ambient: 0x404050,
    sun: 0xffeecc,
  },
} as const;
