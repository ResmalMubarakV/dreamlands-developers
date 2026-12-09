import React, { useEffect, useRef } from "react";

interface ArchitecturalPlanCanvasProps {
  progressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const subP = (p: number, s: number, e: number) => clamp01((p - s) / (e - s));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function ArchitecturalPlanCanvas({
  progressRef,
  pointerRef,
}: ArchitecturalPlanCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let smoothYaw = 0;
    let smoothElev = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const render = (timeMs: number) => {
      const tSec = timeMs * 0.001;
      const p = clamp01(progressRef.current);

      smoothYaw += (pointerRef.current.x * 0.08 - smoothYaw) * 0.08;
      smoothElev += (pointerRef.current.y * 0.05 - smoothElev) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const cx = width * 0.5;
      const cy = isDesktop ? height * 0.54 : height * 0.56;
      const scale = isDesktop
        ? Math.min(width * 0.86, height * 0.86) / 450
        : Math.min(width / 460, height / 310);

      // Tilt from 89deg top-down CAD view (0–20%) -> 31deg isometric elevation (20–45%)
      const tiltT = easeInOutCubic(subP(p, 0.18, 0.44));
      const elevRad =
        ((89 - tiltT * 58) * Math.PI) / 180 + (tiltT > 0.2 ? smoothElev : 0);
      const yawRad =
        ((-4 - tiltT * 34) * Math.PI) / 180 + (tiltT > 0.2 ? smoothYaw : 0);

      const cosY = Math.cos(yawRad);
      const sinY = Math.sin(yawRad);
      const sinE = Math.sin(elevRad);
      const cosE = Math.cos(elevRad);

      const proj = (x: number, y: number, z: number): [number, number] => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        return [cx + x1 * scale, cy + (z1 * sinE - y * cosE) * scale];
      };

      const drawSeg = (
        a: [number, number],
        b: [number, number],
        prog: number,
        stroke: string,
        lw = 1,
        dash: number[] = []
      ) => {
        if (prog <= 0.005) return;
        const t = clamp01(prog);
        const ex = a[0] + (b[0] - a[0]) * t;
        const ey = a[1] + (b[1] - a[1]) * t;
        ctx.save();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        if (dash.length) ctx.setLineDash(dash);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.restore();
      };

      const drawPoly = (
        pts: [number, number][],
        fill: string,
        stroke?: string,
        lw = 0.8
      ) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.stroke();
        }
      };

      const drawBox = (
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        topCol: string,
        frontCol: string,
        sideCol: string,
        edgeCol = "rgba(27, 67, 50, 0.25)"
      ) => {
        if (h <= 0.1) return;
        const p000 = proj(x, y, z);
        const p100 = proj(x + w, y, z);
        const p101 = proj(x + w, y, z + d);
        const p001 = proj(x, y, z + d);

        const p010 = proj(x, y + h, z);
        const p110 = proj(x + w, y + h, z);
        const p111 = proj(x + w, y + h, z + d);
        const p011 = proj(x, y + h, z + d);

        drawPoly([p001, p101, p111, p011], frontCol, edgeCol, 0.75);
        drawPoly([p100, p101, p111, p110], sideCol, edgeCol, 0.75);
        drawPoly([p010, p110, p111, p011], topCol, edgeCol, 0.75);
        void p000;
      };

      // =========================================================================
      // STAGE 01 (0%–20%): 2D MASTER PLOT & FLOOR PLAN (Emerald #1B4332 & Sage #52B788)
      // =========================================================================
      const cadFade = 1 - easeOutCubic(subP(p, 0.36, 0.58));

      if (cadFade > 0.02) {
        ctx.save();
        ctx.globalAlpha = cadFade;

        const b1 = subP(p, 0.0, 0.06);
        const b2 = subP(p, 0.04, 0.12);
        const b3 = subP(p, 0.09, 0.17);
        const b4 = subP(p, 0.13, 0.2);

        // Plot Boundary & Setback Grid (#52B788 Fresh Sage)
        const pb0 = proj(-185, 0, -140);
        const pb1 = proj(185, 0, -140);
        const pb2 = proj(185, 0, 140);
        const pb3 = proj(-185, 0, 140);
        drawSeg(pb0, pb1, b1, "rgba(82, 183, 136, 0.75)", 1.1, [6, 5]);
        drawSeg(pb1, pb2, b1, "rgba(82, 183, 136, 0.75)", 1.1, [6, 5]);
        drawSeg(pb2, pb3, b1, "rgba(82, 183, 136, 0.75)", 1.1, [6, 5]);
        drawSeg(pb3, pb0, b1, "rgba(82, 183, 136, 0.75)", 1.1, [6, 5]);

        // Structural Wall Plan Lines (#1B4332 Deep Botanical Emerald)
        const wf = [
          [proj(-140, 0, -100), proj(140, 0, -100)],
          [proj(140, 0, -100), proj(140, 0, 100)],
          [proj(140, 0, 100), proj(-140, 0, 100)],
          [proj(-140, 0, 100), proj(-140, 0, -100)],
          [proj(-134, 0, -94), proj(134, 0, -94)],
          [proj(134, 0, -94), proj(134, 0, 94)],
          [proj(134, 0, 94), proj(-134, 0, 94)],
          [proj(-134, 0, 94), proj(-134, 0, -94)],
        ];
        wf.forEach(([s, e]) => drawSeg(s, e, b2, "#1B4332", 1.35));

        // Interior Room Zone Partitions
        const partitions: [[number, number, number], [number, number, number]][] = [
          [[-38, 0, -36], [38, 0, -36]],
          [[38, 0, -36], [38, 0, 36]],
          [[38, 0, 36], [-38, 0, 36]],
          [[-38, 0, 36], [-38, 0, -36]],
          [[-134, 0, 18], [-38, 0, 18]],
          [[38, 0, -10], [134, 0, -10]],
          [[-48, 0, 36], [-48, 0, 94]],
          [[48, 0, 36], [48, 0, 94]],
        ];
        partitions.forEach(([s, e]) =>
          drawSeg(proj(...s), proj(...e), b3, "#52B788", 1.15)
        );

        // CAD Door Swings, Room Labels & Site Coordinates
        if (b4 > 0.05) {
          ctx.save();
          ctx.globalAlpha = cadFade * b4;

          const dwL = proj(-140, 0, -122);
          const dwR = proj(140, 0, -122);
          drawSeg(dwL, dwR, 1, "rgba(27, 67, 50, 0.5)", 0.9);
          drawSeg(proj(-140, 0, -128), proj(-140, 0, -116), 1, "#1B4332", 1);
          drawSeg(proj(140, 0, -128), proj(140, 0, -116), 1, "#1B4332", 1);

          // Door Swing Arc
          const doorPivot = proj(-18, 0, 94);
          ctx.strokeStyle = "rgba(82, 183, 136, 0.7)";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(doorPivot[0], doorPivot[1], 18 * scale, -Math.PI * 0.5, 0);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = `500 ${Math.max(8, Math.round(9.5 * scale))}px "JetBrains Mono", monospace`;
          ctx.textAlign = "center";

          const dimMid = proj(0, 0, -128);
          ctx.fillStyle = "#1B4332";
          ctx.fillText("PALAKKAD  •  MASTER PLOT LAYOUT", dimMid[0], dimMid[1]);

          const labels: [string, number, number, string][] = [
            ["COURTYARD", 0, 4, "#1B4332"],
            ["LIVING", -86, -38, "#52B788"],
            ["MASTER SUITE", 86, -50, "#52B788"],
            ["DINING", 86, 40, "#52B788"],
            ["VERANDA", 0, 74, "#1B4332"],
          ];
          labels.forEach(([txt, lx, lz, col]) => {
            const pt = proj(lx, 0, lz);
            ctx.fillStyle = col;
            ctx.fillText(txt, pt[0], pt[1]);
          });

          // Site North Compass
          const comp = proj(168, 0, -118);
          ctx.strokeStyle = "#1B4332";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(comp[0], comp[1], 13 * scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(comp[0], comp[1] - 16 * scale);
          ctx.lineTo(comp[0], comp[1] + 10 * scale);
          ctx.stroke();
          ctx.fillStyle = "#1B4332";
          ctx.fillText("N", comp[0], comp[1] - 20 * scale);

          ctx.restore();
        }

        ctx.restore();
      }

      // =========================================================================
      // STAGE 02 (20%–45%): ISOMETRIC STRUCTURAL FRAME & FOUNDATION PLINTH
      // =========================================================================
      const plinthP = easeOutCubic(subP(p, 0.2, 0.32));
      const colP = easeOutCubic(subP(p, 0.26, 0.38));
      const wallP = easeOutCubic(subP(p, 0.31, 0.46));
      const lawnP = easeOutCubic(subP(p, 0.72, 0.92));

      // Pale Botanical Lawn Surround (blooms softly in Stage 04)
      if (lawnP > 0.01) {
        drawPoly(
          [
            proj(-195, -0.8, -148),
            proj(195, -0.8, -148),
            proj(195, -0.8, 148),
            proj(-195, -0.8, 148),
          ],
          `rgba(230, 240, 234, ${0.9 * lawnP})`,
          `rgba(82, 183, 136, ${0.35 * lawnP})`,
          0.8
        );
      }

      // Soft Ambient Ground Shadow under Foundation
      if (plinthP > 0.02) {
        drawPoly(
          [
            proj(-154, -0.5, -112),
            proj(162, -0.5, -112),
            proj(162, -0.5, 118),
            proj(-154, -0.5, 118),
          ],
          `rgba(27, 67, 50, ${0.14 * plinthP})`
        );
      }

      // Dressed Stone & Warm Natural Teak-Tone Foundation Plinth
      const plinthH = 18 * plinthP;
      if (plinthP > 0.01) {
        drawBox(
          -144,
          0,
          -104,
          288,
          plinthH,
          208,
          "#E6F0EA",
          "#9C6B3E",
          "#7D542E",
          "rgba(27,67,50,0.22)"
        );
        // Veranda Arrival Steps
        drawBox(-42, 0, 104, 84, 10 * plinthP, 18, "#F2F7F4", "#B58456", "#8F633B");
      }

      // Structural RCC Columns
      const groundWallH = 72;
      if (colP > 0.01) {
        const colPts: [number, number][] = [
          [-138, -98],
          [-138, 90],
          [-46, 90],
          [40, 90],
          [132, 90],
          [132, -98],
          [-44, -40],
          [38, -40],
        ];
        colPts.forEach(([cxp, czp]) => {
          drawBox(
            cxp,
            plinthH,
            czp,
            8,
            groundWallH * colP,
            8,
            "#FFFFFF",
            "#DCE8E1",
            "#BDD3C6",
            "rgba(27,67,50,0.35)"
          );
        });
      }

      // Extruded Crisp White Architectural Walls surrounding Central Courtyard
      if (wallP > 0.01) {
        const wh = groundWallH * wallP;
        drawBox(-134, plinthH, -94, 90, wh, 152, "#FFFFFF", "#F2F7F4", "#DCE8E1");
        drawBox(44, plinthH, -94, 90, wh, 152, "#FFFFFF", "#F2F7F4", "#DCE8E1");
        drawBox(-44, plinthH, -94, 88, wh, 52, "#F2F7F4", "#E6F0EA", "#CFE0D6");

        // Central Courtyard Basin & Reflecting Water
        if (wallP > 0.35) {
          drawPoly(
            [
              proj(-38, plinthH + 0.6, -36),
              proj(38, plinthH + 0.6, -36),
              proj(38, plinthH + 0.6, 36),
              proj(-38, plinthH + 0.6, 36),
            ],
            "#52B788",
            "#1B4332",
            0.8
          );
        }
      }

      // =========================================================================
      // STAGE 03 (45%–75%): SLOPED KERALA ROOF, CANTILEVERS & COURTYARD
      // =========================================================================
      const slabP = easeOutCubic(subP(p, 0.45, 0.56));
      const louverP = easeOutCubic(subP(p, 0.5, 0.64));
      const upperP = easeOutCubic(subP(p, 0.52, 0.64));
      const roofP = easeOutCubic(subP(p, 0.57, 0.75));

      const slabY = plinthH + groundWallH;

      // Cantilevered Modern White Concrete Slabs
      if (slabP > 0.01) {
        const drop = (1 - slabP) * 26;
        drawBox(-152, slabY + drop, -104, 114, 9, 206, "#FFFFFF", "#E6F0EA", "#C9DDD1");
        drawBox(38, slabY + drop, -104, 114, 9, 206, "#FFFFFF", "#E6F0EA", "#C9DDD1");
        drawBox(-52, slabY - 6 + drop, 54, 104, 8, 56, "#FFFFFF", "#DCE8E1", "#BDD3C6");

        // Soft Ambient Shadow Band under Cantilevers
        ctx.save();
        ctx.globalAlpha = slabP * 0.25;
        drawBox(-134, slabY - 5, 58, 90, 5, 1, "#1B4332", "#1B4332", "#1B4332");
        drawBox(44, slabY - 5, 58, 90, 5, 1, "#1B4332", "#1B4332", "#1B4332");
        ctx.restore();
      }

      // Upper Mezzanine Volume
      const upperY = slabY + 9;
      const upperH = 54;
      if (upperP > 0.01) {
        drawBox(-124, upperY, -90, 82, upperH * upperP, 118, "#FFFFFF", "#F2F7F4", "#DCE8E1");
        drawBox(42, upperY, -90, 82, upperH * upperP, 118, "#FFFFFF", "#F2F7F4", "#DCE8E1");
        drawBox(-42, upperY, -90, 84, upperH * upperP, 42, "#F2F7F4", "#E6F0EA", "#CFE0D6");
      }

      // Vertical Teak Louver Screens (#9C6B3E Warm Natural Teak)
      if (louverP > 0.01) {
        for (let i = 0; i < 8; i++) {
          drawBox(
            52 + i * 9,
            upperY + 4,
            32,
            2.4,
            46 * louverP,
            4,
            "#BA8453",
            "#9C6B3E",
            "#7D542E"
          );
        }
        for (let i = 0; i < 6; i++) {
          drawBox(
            -114 + i * 9,
            plinthH + 10,
            60,
            2.4,
            56 * louverP,
            4,
            "#BA8453",
            "#9C6B3E",
            "#7D542E"
          );
        }
      }

      // Multi-Tiered Kerala Pitched Clay-Tile Roofs
      const drawKeralaRoof = (
        rx: number,
        ry: number,
        rz: number,
        rw: number,
        rd: number,
        rh: number,
        prog: number
      ) => {
        if (prog <= 0.01) return;
        const drop = (1 - prog) * 34;
        const y0 = ry + drop;
        const rY = y0 + rh;
        const inset = Math.min(rw, rd) * 0.34;

        const cFL = proj(rx, y0, rz + rd);
        const cFR = proj(rx + rw, y0, rz + rd);
        const cBR = proj(rx + rw, y0, rz);
        const cBL = proj(rx, y0, rz);

        const rL = proj(rx + inset, rY, rz + rd / 2);
        const rR = proj(rx + rw - inset, rY, rz + rd / 2);

        ctx.save();
        ctx.globalAlpha = prog;

        drawPoly([cBL, cBR, rR, rL], "#7B512C", "rgba(27,67,50,0.35)", 0.7);
        drawPoly([cFR, cBR, rR], "#8B5C34", "rgba(27,67,50,0.35)", 0.7);
        drawPoly([cFL, cFR, rR, rL], "#A87446", "rgba(27,67,50,0.4)", 0.8);
        drawPoly([cFL, cBL, rL], "#9C6B3E", "rgba(27,67,50,0.35)", 0.7);

        // Fine Ribbed Clay-Tile Courses
        ctx.strokeStyle = "rgba(27, 67, 50, 0.22)";
        ctx.lineWidth = 0.75;
        const ribs = 9;
        for (let i = 1; i < ribs; i++) {
          const f = i / ribs;
          const bx = cFL[0] + (cFR[0] - cFL[0]) * f;
          const by = cFL[1] + (cFR[1] - cFL[1]) * f;
          const tx = rL[0] + (rR[0] - rL[0]) * f;
          const ty = rL[1] + (rR[1] - rL[1]) * f;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }

        // Deep Emerald Ridge Cap
        ctx.strokeStyle = "#1B4332";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(rL[0], rL[1]);
        ctx.lineTo(rR[0], rR[1]);
        ctx.stroke();

        ctx.restore();
      };

      const upperRoofY = upperY + upperH;
      if (roofP > 0.01) {
        drawKeralaRoof(-134, upperRoofY, -98, 102, 134, 38, roofP);
        drawKeralaRoof(32, upperRoofY, -98, 102, 134, 38, roofP);
        // Courtyard Sky-Lit Pergola Louvers
        for (let s = 0; s < 5; s++) {
          drawBox(-32, upperRoofY - 4, -30 + s * 14, 64, 3, 3, "#BA8453", "#9C6B3E", "#7D542E");
        }
      }

      // =========================================================================
      // STAGE 04 (75%–100%): WARM ILLUMINATION & LANDSCAPING
      // =========================================================================
      const glassP = easeOutCubic(subP(p, 0.72, 0.85));
      const bioGlowP = easeOutCubic(subP(p, 0.78, 0.98));

      if (glassP > 0.01) {
        const glassFill =
          bioGlowP > 0.05
            ? `rgba(255, 224, 168, ${0.42 + bioGlowP * 0.45})`
            : `rgba(149, 213, 178, ${0.42 * glassP})`;

        drawPoly(
          [
            proj(-126, plinthH + 6, 58.6),
            proj(-54, plinthH + 6, 58.6),
            proj(-54, plinthH + 6 + 54 * glassP, 58.6),
            proj(-126, plinthH + 6 + 54 * glassP, 58.6),
          ],
          glassFill,
          "#1B4332",
          0.9
        );

        drawPoly(
          [
            proj(54, plinthH + 6, 58.6),
            proj(124, plinthH + 6, 58.6),
            proj(124, plinthH + 6 + 54 * glassP, 58.6),
            proj(54, plinthH + 6 + 54 * glassP, 58.6),
          ],
          glassFill,
          "#1B4332",
          0.9
        );

        drawPoly(
          [
            proj(-114, upperY + 8, 28.6),
            proj(-52, upperY + 8, 28.6),
            proj(-52, upperY + 8 + 34 * glassP, 28.6),
            proj(-114, upperY + 8 + 34 * glassP, 28.6),
          ],
          glassFill,
          "#1B4332",
          0.8
        );

        ctx.save();
        ctx.globalAlpha = glassP * 0.6;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.6;
        const g1 = proj(-116, plinthH + 14, 59);
        const g2 = proj(-92, plinthH + 54, 59);
        ctx.beginPath();
        ctx.moveTo(g1[0], g1[1]);
        ctx.lineTo(g2[0], g2[1]);
        ctx.stroke();
        ctx.restore();
      }

      // Minimalist Tropical Courtyard Greenery + Warm Ambient Glow
      if (bioGlowP > 0.02) {
        ctx.save();
        ctx.globalAlpha = bioGlowP;

        // Courtyard Canopy Tree & Flanking Tropical Planters
        const drawBotanicalTree = (tx: number, tz: number, h: number, r: number) => {
          const base = proj(tx, plinthH, tz);
          const sway = Math.sin(tSec * 1.4 + tx * 0.05) * 2.2 * scale;
          const top = proj(tx, plinthH + h, tz);

          ctx.strokeStyle = "#7D542E";
          ctx.lineWidth = 2.6 * scale;
          ctx.beginPath();
          ctx.moveTo(base[0], base[1]);
          ctx.lineTo(top[0] + sway, top[1]);
          ctx.stroke();

          ctx.fillStyle = "rgba(82, 183, 136, 0.88)";
          ctx.beginPath();
          ctx.arc(top[0] + sway, top[1], r * scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(149, 213, 178, 0.65)";
          ctx.beginPath();
          ctx.arc(top[0] + sway - r * 0.3 * scale, top[1] - r * 0.25 * scale, r * 0.62 * scale, 0, Math.PI * 2);
          ctx.fill();
        };

        drawBotanicalTree(0, 0, 38, 17);
        drawBotanicalTree(-165, 65, 58, 22);
        drawBotanicalTree(168, 48, 52, 20);

        // Warm Soffit Glow Cones
        [
          [-90, slabY - 8, 72],
          [0, slabY - 12, 86],
          [90, slabY - 8, 72],
        ].forEach(([lx, ly, lz]) => {
          const spot = proj(lx, ly, lz);
          const cone = ctx.createRadialGradient(
            spot[0],
            spot[1] + 16 * scale,
            2,
            spot[0],
            spot[1] + 22 * scale,
            36 * scale
          );
          cone.addColorStop(0, "rgba(255, 210, 134, 0.55)");
          cone.addColorStop(1, "rgba(255, 210, 134, 0)");
          ctx.fillStyle = cone;
          ctx.beginPath();
          ctx.arc(spot[0], spot[1] + 18 * scale, 36 * scale, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      ro.disconnect();
    };
  }, [progressRef, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full block"
      aria-label="Interactive master plot layout to modern villa construction animation"
    />
  );
}
