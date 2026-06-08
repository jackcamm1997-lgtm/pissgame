import { Bladder } from './entities/bladder.js';
import { Paper   } from './entities/paper.js';

// Converts a level config + bowl geometry into live entity instances.
// wallPosition and widthRatio are normalised; this turns them into world pixels.
export function loadLevel(config, bowl) {
  const bladder = new Bladder(config.bladderCapacity);

  const papers = config.papers.map((cfg, i) => {
    const worldY     = bowl.rimY + cfg.wallPosition * bowl.bowlHeight;
    const walls      = bowl.innerWidthAtY(worldY);
    const innerWidth = walls.right - walls.left;

    const width = cfg.widthRatio * innerWidth;
    const x     = cfg.side === 'left'
      ? walls.left
      : walls.right - width;

    return new Paper({
      id:       i,
      x,
      y:        worldY - cfg.heightPx / 2, // centre the paper on its wall position
      width,
      height:   cfg.heightPx,
      side:     cfg.side,
      skidmarks: cfg.skidmarks,
    });
  });

  return { bladder, papers };
}
