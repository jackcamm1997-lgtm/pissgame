// Draws all toilet paper segments with saturation tinting, skidmarks, and rotation.
export function drawPapers(ctx, papers) {
  for (const paper of papers) {
    ctx.save();

    // Rotate falling/settling paper around its centre
    if (paper.angle !== 0) {
      const cx = paper.x + paper.width  / 2;
      const cy = paper.y + paper.height / 2;
      ctx.translate(cx, cy);
      ctx.rotate(paper.angle);
      ctx.translate(-cx, -cy);
    }

    const satT = Math.min(1, paper.saturation / paper.saturationNeeded);

    // Drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(paper.x + 3, paper.y + 3, paper.width, paper.height);

    // Paper body — white fades to yellow as it gets wetter
    const g = Math.round(255 - satT * 90);
    const b = Math.round(255 - satT * 210);
    ctx.fillStyle = `rgb(255,${g},${b})`;
    ctx.fillRect(paper.x, paper.y, paper.width, paper.height);

    // Perforation lines (horizontal, spaced every ~6px)
    ctx.strokeStyle = 'rgba(200,195,185,0.45)';
    ctx.lineWidth   = 0.6;
    const lines = Math.max(1, Math.floor(paper.height / 6));
    for (let i = 1; i < lines; i++) {
      const ly = paper.y + (i / lines) * paper.height;
      ctx.beginPath();
      ctx.moveTo(paper.x + 3, ly);
      ctx.lineTo(paper.x + paper.width - 3, ly);
      ctx.stroke();
    }

    // Skidmarks (brown smear patches)
    for (const sm of paper.skidmarkRects) {
      ctx.fillStyle = `rgba(70,35,5,${0.45 + (1 - satT) * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(
        paper.x + sm.x + sm.w / 2,
        paper.y + sm.y + sm.h / 2,
        sm.w / 2, sm.h / 2,
        0, 0, Math.PI * 2,
      );
      ctx.fill();
    }

    // Wet sheen overlay (semi-transparent yellow wash)
    if (satT > 0.05) {
      ctx.fillStyle = `rgba(210,170,20,${satT * 0.28})`;
      ctx.fillRect(paper.x, paper.y, paper.width * satT, paper.height);
    }

    // Border
    ctx.strokeStyle = 'rgba(190,185,175,0.7)';
    ctx.lineWidth   = 1;
    ctx.strokeRect(paper.x, paper.y, paper.width, paper.height);

    // "Attached" indicator — tiny clip mark on the wall side
    if (paper.state === 'attached') {
      ctx.fillStyle = '#aaa8a4';
      const cx = paper.side === 'right' ? paper.x + paper.width - 2 : paper.x;
      ctx.fillRect(cx, paper.y - 4, 4, paper.height + 8);
    }

    ctx.restore();
  }
}
