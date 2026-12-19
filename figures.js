// Animated stick-figure demos. A pose is a set of absolute segment angles in degrees:
// 0 = pointing down, 90 = forward (right), 180 = up, -90 = back (left). Near-side limbs: ua/fa (arm), th/sh (leg);
// far side: ua2/fa2, th2/sh2 (default to the near side). t = torso (hip→neck), hd = head tilt, ft = foot,
// air = lift off the floor, dx = horizontal shift, armk = arm length factor. Exercise: [opts, ...keyframes].
// opts: s = loop seconds, front = facing the viewer, anchor = 'hang' | 'bars' | 'bench' (hands fixed), p = props.
const FIG = (() => {
  const GY = 112, BARY = 16, BARSY = 60, L = { torso: 34, neck: 5, head: 7, ua: 19, fa: 17, th: 25, sh: 24, foot: 9 };
  const rad = Math.PI / 180, dir = (a, l) => [Math.sin(a * rad) * l, Math.cos(a * rad) * l];

  // ---- base poses ----
  const ST = { t: 180, ua: 8, fa: 12, th: 0, sh: 0 };
  const FS = { t: 180, ua: 12, fa: 8, ua2: -12, fa2: -8, th: 4, sh: 0, th2: -4, sh2: 0, ft: 90, ft2: -90 };
  const AT = { t: 165, ua: 30, fa: 150, ua2: 20, fa2: 160, th: 35, sh: -15, th2: 15, sh2: -25 };
  const FIGHT = { t: 172, ua: 25, fa: 160, ua2: 15, fa2: 165, th: 22, sh: 0, th2: -18, sh2: -12, ft2: 70 };
  const SQ = { t: 150, ua: 80, fa: 80, th: 95, sh: -32 };
  const SQH = { t: 160, ua: 60, fa: 70, th: 60, sh: -25 };
  const HG = { t: 125, ua: 0, fa: 0, th: 30, sh: 10 };
  const PL = { t: 110, ua: 0, fa: 0, th: -70, sh: -70, ft: 20 };
  const PLL = { t: 100, ua: -60, fa: 45, th: -80, sh: -80, ft: 15 };
  const FP = { t: 103, ua: 0, fa: 90, th: -77, sh: -77, ft: 15 };
  const SUP = { t: 90, ua: -90, fa: -90, th: -90, sh: -90, ft: 180 };
  const SUPK = { t: 90, ua: -90, fa: -90, th: -135, sh: -20, ft: -90 };
  const PRO = { t: 90, ua: 95, fa: 95, th: -90, sh: -90, ft: 0 };
  const SIT = { t: 180, ua: 10, fa: 10, th: 90, sh: 90, ft: 180 };
  const KN = { t: 180, ua: 8, fa: 12, th: 0, sh: -90, ft: -90 };
  const QUAD = { t: 105, ua: 0, fa: 0, th: 0, sh: -90, ft: -90 };
  const HANG = { t: 180, ua: 180, fa: 180, th: 0, sh: 0 };
  const HANGT = { t: 180, ua: 15, fa: 175, th: 5, sh: 0 };
  const RACK = { ...ST, ua: 20, fa: 190 };
  const OVER = { ...ST, ua: 178, fa: 178 };
  const FOLD = { t: 40, ua: 55, fa: 55, th: 0, sh: 0 };

  const D = {
    jointCircles: [{ s: 3, front: 1 }, { ...FS, ua: 170, fa: 170, ua2: -170, fa2: -170 }, { ...FS, ua: 95, fa: 95, ua2: -95, fa2: -95 }, FS, { ...FS, ua: 95, fa: 95, ua2: -95, fa2: -95 }],
    jacks: [{ s: 0.9, front: 1 }, FS, { ...FS, ua: 160, fa: 170, ua2: -160, fa2: -170, th: 18, sh: 18, th2: -18, sh2: -18, air: 3 }],
    inchworm: [{ s: 5 }, ST, FOLD, PL, FOLD],
    wgs: [{ s: 3 }, { t: 125, ua: 0, fa: 0, th: 80, sh: 0, th2: -55, sh2: -60, ft2: 30 }, { t: 135, ua: 0, fa: 0, ua2: 180, fa2: 180, th: 80, sh: 0, th2: -55, sh2: -60, ft2: 30 }],
    legSwings: [{ s: 1.6, p: ['wall:44'] }, { ...ST, ua: 90, fa: 90, th: 70, sh: 70, th2: 0, sh2: 0 }, { ...ST, ua: 90, fa: 90, th: -35, sh: -35, th2: 0, sh2: 0 }],
    cossack: [{ s: 2.6, front: 1 }, { t: 185, ua: 30, fa: 150, ua2: -30, fa2: -150, th: 62, sh: 62, ft: 160, th2: -78, sh2: 28, ft2: -90 }, { t: 175, ua: 30, fa: 150, ua2: -30, fa2: -150, th: 78, sh: -28, ft: 90, th2: -62, sh2: -62, ft2: -160 }],
    glBridge: [{ s: 2 }, SUPK, { t: 72, hd: 18, ua: -95, fa: -95, th: -115, sh: -5, ft: -90 }],
    bearCrawl: [{ s: 1.4 }, { t: 85, ua: 15, fa: 15, ua2: -5, fa2: -5, th: 20, sh: -60, ft: 0, th2: 40, sh2: -50, ft2: 0 }, { t: 85, ua: -5, fa: -5, ua2: 15, fa2: 15, th: 40, sh: -50, ft: 0, th2: 20, sh2: -60, ft2: 0 }],
    shrimp: [{ s: 1.8 }, { ...SUPK, ua: 160, fa: 160 }, { t: 80, hd: 10, ua: 120, fa: 120, th: -100, sh: -95, ft: 180 }],
    pullApart: [{ s: 1.6, front: 1, p: ['bandH'] }, { ...FS, ua: 60, fa: 75, ua2: -60, fa2: -75 }, { ...FS, ua: 95, fa: 95, ua2: -95, fa2: -95 }],
    scapPush: [{ s: 1.4 }, { ...PL, t: 106 }, { ...PL, t: 114 }],
    openBook: [{ s: 2.6 }, { ...SUPK, ua: 180, fa: 180 }, { ...SUPK, ua: -100, fa: -100, ua2: 180, fa2: 180 }],
    catCow: [{ s: 2.6 }, { ...QUAD, t: 100, hd: 40 }, { ...QUAD, t: 110, hd: -35 }],
    hipCars: [{ s: 2.4 }, QUAD, { ...QUAD, th: 70, sh: -40 }, { ...QUAD, th: -45, sh: -110, ft: -150 }, { ...QUAD, th: -80, sh: -80 }],
    ankleRock: [{ s: 2, p: ['wall:44'] }, { t: 180, ua: 90, fa: 90, th: 90, sh: 0, th2: 0, sh2: -90, ft2: -90 }, { t: 178, ua: 70, fa: 90, th: 100, sh: -25, th2: 5, sh2: -90, ft2: -90 }],
    slBalance: [{ s: 3 }, { ...ST, ua: 70, fa: 80, th2: 85, sh2: 0, t: 177 }, { ...ST, ua: 75, fa: 85, th2: 85, sh2: 0, t: 183 }],

    handstand: [{ s: 3 }, { t: 25, ua: 0, fa: 0, th: -95, sh: -100, ft: -170 }, { t: 0, ua: 0, fa: 0, th: 180, sh: 180, ft: 90 }],
    lsit: [{ s: 2.4 }, { t: 180, ua: 0, fa: 0, th: 150, sh: 10 }, { t: 180, ua: 0, fa: 0, th: 90, sh: 90, ft: 180 }],
    pseudoPlanche: [{ s: 2.4 }, { ...PL, t: 106, ua: -30, fa: -30 }, { ...PLL, t: 97, ua: -80, fa: -5 }],
    tableRow: [{ s: 2, p: ['barTop'] }, { t: 105, ua: 180, fa: 180, th: -75, sh: -75, ft: 180 }, { t: 113, ua: -20, fa: 147, th: -67, sh: -67, ft: 180 }],

    shadowMMA: [{ s: 4.5 }, FIGHT, { ...FIGHT, ua: 90, fa: 90 }, FIGHT, { ...FIGHT, ua2: 90, fa2: 90, t: 168 }, FIGHT, { ...FIGHT, th: 100, sh: 95, ft: 150, t: 165 }, FIGHT, { ...SQH, ua: 40, fa: 150, ua2: 30, fa2: 155, th2: -10, sh2: -30 }],
    penStep: [{ s: 2 }, FIGHT, { t: 150, ua: 60, fa: 100, ua2: 50, fa2: 100, th: 85, sh: -10, th2: -5, sh2: -90, ft2: -90 }],
    techStand: [{ s: 2.6 }, { t: 170, ua: -30, fa: -30, th: 90, sh: 90, ft: 180, th2: 140, sh2: 0 }, { t: 145, ua: -15, fa: -15, ua2: 60, fa2: 150, th: 20, sh: -90, ft: -90, th2: 70, sh2: 0 }, FIGHT],

    squatJump: [{ s: 1.3 }, { ...SQH, ua: -40, fa: -40 }, { ...ST, ua: 155, fa: 165, air: 14, ft: 30 }],
    broadJump: [{ s: 1.8 }, { ...SQH, ua: -60, fa: -60, dx: -20 }, { t: 140, ua: 150, fa: 150, th: 40, sh: 10, air: 16, dx: 0 }, { ...SQH, ua: 80, fa: 80, dx: 20 }],
    boxJump: [{ s: 2.2, p: ['box:-4,34,25'] }, { ...SQH, ua: -60, fa: -60, dx: -40 }, { ...ST, ua: 150, fa: 150, air: 30, dx: -16 }, { ...SQH, ua: 80, fa: 80, air: 25 }],
    skater: [{ s: 1.6, front: 1 }, { t: 172, ua: 40, fa: 60, ua2: -100, fa2: -120, th: 20, sh: -10, ft: 90, th2: 15, sh2: 50, ft2: 90, dx: 22 }, { t: 188, ua: 100, fa: 120, ua2: -40, fa2: -60, th: -15, sh: -50, ft: -90, th2: -20, sh2: 10, ft2: -90, dx: -22 }],
    pogo: [{ s: 0.6 }, { ...ST, ua: -15, fa: -15 }, { ...ST, ua: -15, fa: -15, air: 10, ft: 20 }],
    dropSquat: [{ s: 1.5 }, { ...ST, ua: 155, fa: 165, ft: 30, air: 6 }, { ...SQH, ua: 40, fa: 120 }],
    fastFeet: [{ s: 0.4 }, { ...AT, th2: 20, sh2: -10 }, { ...AT, th: 55, sh: -20, air: 3 }],
    lateralShuffle: [{ s: 1.2, front: 1 }, { t: 180, ua: 25, fa: 70, ua2: -25, fa2: -70, th: 25, sh: -10, th2: -25, sh2: 10, dx: -20 }, { t: 180, ua: 25, fa: 70, ua2: -25, fa2: -70, th: 25, sh: -10, th2: -25, sh2: 10, dx: 20 }],
    lineHops: [{ s: 1.2, front: 1, p: ['mark'] }, { ...FS, th: 15, sh: -8, th2: -15, sh2: 8, ua: 30, fa: 60, ua2: -30, fa2: -60, dx: -12 }, { ...FS, ua: 30, fa: 60, ua2: -30, fa2: -60, air: 10 }, { ...FS, th: 15, sh: -8, th2: -15, sh2: 8, ua: 30, fa: 60, ua2: -30, fa2: -60, dx: 12 }, { ...FS, ua: 30, fa: 60, ua2: -30, fa2: -60, air: 10 }],
    sprint: [{ s: 0.7 }, { t: 165, ua: -50, fa: 40, ua2: 60, fa2: 150, th: 70, sh: -10, th2: -40, sh2: -80, air: 4 }, { t: 165, ua: 60, fa: 150, ua2: -50, fa2: 40, th: -40, sh: -80, th2: 70, sh2: -10, air: 4 }],
    plyoPush: [{ s: 1.4 }, PLL, { t: 125, ua: 10, fa: 10, th: -55, sh: -55, ft: 30 }],
    dbPushPress: [{ s: 1.8, p: ['db'] }, RACK, { ...RACK, t: 175, th: 25, sh: -15 }, OVER],
    pullupX: [{ s: 1.1, anchor: 'hang', p: ['bar'] }, HANG, HANGT],
    dbSnatch: [{ s: 1.8, p: ['db1'] }, { t: 115, ua: 0, fa: 0, th: 50, sh: -10 }, { ...ST, ua: 120, fa: 150, ft: 40, air: 3 }, { ...OVER, ua2: 8, fa2: 12 }],
    kbSnatch: [{ s: 1.8, p: ['kb1'] }, { t: 115, ua: 0, fa: 0, th: 50, sh: -10 }, { ...ST, ua: 120, fa: 150, ft: 40, air: 3 }, { ...OVER, ua2: 8, fa2: 12 }],
    dbCleanPress: [{ s: 2.2, p: ['db1'] }, { t: 150, ua: 0, fa: 0, th: 25, sh: -10 }, { ...RACK, ua2: 8, fa2: 12 }, { ...OVER, ua2: 8, fa2: 12 }],
    kbCleanPress: [{ s: 2.2, p: ['kb1'] }, { t: 150, ua: 0, fa: 0, th: 25, sh: -10 }, { ...RACK, ua2: 8, fa2: 12 }, { ...OVER, ua2: 8, fa2: 12 }],
    bandPunch: [{ s: 1.1, p: ['band:-44,62'] }, FIGHT, { ...FIGHT, ua: 90, fa: 90 }, FIGHT, { ...FIGHT, ua2: 90, fa2: 90 }],
    speedPunch: [{ s: 1 }, FIGHT, { ...FIGHT, ua: 90, fa: 90 }, FIGHT, { ...FIGHT, ua2: 90, fa2: 90 }],
    rotChop: [{ s: 1.2, p: ['band:-46,30'] }, { ...AT, ua: -150, fa: -150, ua2: -150, fa2: -150, t: 175 }, { ...AT, ua: 45, fa: 45, ua2: 45, fa2: 45 }],
    rotJump: [{ s: 1.8 }, { ...SQH, ua: -40, fa: -40 }, { ...ST, ua: 160, fa: 160, air: 14 }, { ...SQH, ua: -40, fa: -40, flip: 1 }, { ...ST, ua: 160, fa: 160, air: 14, flip: 1 }],
    mbThrow: [{ s: 1.4, p: ['ball', 'wall:62'] }, { ...AT, ua: -60, fa: -20, ua2: -50, fa2: -20 }, { ...AT, t: 170, ua: 90, fa: 90, ua2: 90, fa2: 90 }],

    gobletSquat: [{ s: 2.4, p: ['dbc'] }, { ...ST, ua: 20, fa: 190 }, { ...SQ, ua: 40, fa: 190 }],
    pistol: [{ s: 3 }, { ...ST, ua: 90, fa: 90, th2: 30, sh2: 30 }, { t: 140, ua: 95, fa: 95, th: 100, sh: -35, th2: 90, sh2: 90, ft2: 160 }],
    backSquat: [{ s: 2.4, p: ['bbBack'] }, { ...ST, ua: -45, fa: 160 }, { ...SQ, t: 145, ua: -20, fa: 175 }],
    dbRdl: [{ s: 2.6, p: ['db'] }, { ...ST, ua: 0, fa: 0 }, HG],
    deadlift: [{ s: 2.4, p: ['bb'] }, { t: 130, ua: 0, fa: 0, th: 65, sh: -15 }, { ...ST, ua: 0, fa: 0 }],
    slHipThrust: [{ s: 2, p: ['bench:22,34,24'] }, { t: 120, ua: 80, fa: 80, th: -140, sh: -5, ft: -90, th2: -125, sh2: -125 }, { t: 95, ua: 80, fa: 80, th: -95, sh: 0, ft: -90, th2: -85, sh2: -85 }],
    bulgarian: [{ s: 2.4, p: ['db', 'bench:-62,24,24'] }, { ...ST, ua: 0, fa: 0, th: 15, sh: 0, th2: -25, sh2: -75, ft2: -10 }, { t: 178, ua: 0, fa: 0, th: 80, sh: -5, th2: -10, sh2: -110, ft2: -20 }],
    hipThrust: [{ s: 2, p: ['bench:22,34,24', 'hipPlate'] }, { t: 120, ua: 80, fa: 80, th: -140, sh: -5, ft: -90 }, { t: 95, ua: 80, fa: 80, th: -95, sh: 0, ft: -90 }],
    slRdl: [{ s: 2.6, p: ['db1'] }, { ...ST, ua: 0, fa: 0 }, { t: 100, ua: 0, fa: 0, th: 10, sh: 0, th2: -78, sh2: -78, ft2: 0 }],
    nordic: [{ s: 3.5, p: ['anchor'] }, KN, { ...KN, t: 125, th: -55, ua: 100, fa: 110 }],
    copenhagen: [{ s: 2.4, p: ['bench:-70,24,22'] }, { ...FP, th2: -60, sh2: -60 }, { ...FP, th2: -77, sh2: -77 }],
    tibRaise: [{ s: 1.6, p: ['wall:-14'] }, { t: 190, ua: -10, fa: -10, th: 15, sh: 15, ft: 100 }, { t: 190, ua: -10, fa: -10, th: 15, sh: 15, ft: 145 }],
    calfRaise: [{ s: 1.8, p: ['db1'] }, { ...ST, ua: 0, fa: 0, th2: -10, sh2: -80 }, { ...ST, ua: 0, fa: 0, th2: -10, sh2: -80, air: 7, ft: 30 }],

    floorPress: [{ s: 2.2, p: ['db'] }, { ...SUPK, ua: -100, fa: 180 }, { ...SUPK, ua: 180, fa: 180 }],
    dips: [{ s: 2.2, anchor: 'bars', p: ['bars'] }, { t: 180, ua: 0, fa: 0, th: -10, sh: -80 }, { t: 160, ua: -60, fa: 15, th: -10, sh: -80 }],
    benchPress: [{ s: 2.2, p: ['bb', 'bench:-6,46,20'] }, { t: 90, ua: 180, fa: 180, th: -100, sh: 0, ft: -90 }, { t: 90, ua: -100, fa: 175, th: -100, sh: 0, ft: -90 }],
    archer: [{ s: 2.4 }, { ...PL, ua2: 25, fa2: 25 }, { ...PLL, ua2: 70, fa2: 70 }],
    fistPush: [{ s: 5 }, PL, PLL],
    dbOhp: [{ s: 2, p: ['db'] }, RACK, OVER],
    pikePush: [{ s: 2.2 }, { t: 50, ua: 20, fa: 20, th: -20, sh: -20, ft: 40 }, { t: 35, ua: -25, fa: 40, th: -20, sh: -20, ft: 40 }],
    dbRow: [{ s: 2, p: ['db1', 'bench:10,40,26'] }, { t: 95, ua: 0, fa: 0, ua2: 5, fa2: 5, th: 10, sh: 0, th2: 0, sh2: -90, ft2: -90 }, { t: 95, ua: -60, fa: 10, ua2: 5, fa2: 5, th: 10, sh: 0, th2: 0, sh2: -90, ft2: -90 }],
    invRow: [{ s: 2, p: ['barTop'] }, { t: 105, ua: 180, fa: 180, th: -75, sh: -75, ft: 180 }, { t: 113, ua: -20, fa: 147, th: -67, sh: -67, ft: 180 }],
    bandPulldown: [{ s: 2, p: ['band:12,6'] }, { ...KN, ua: 170, fa: 170 }, { ...KN, ua: 30, fa: 170 }],
    pullup: [{ s: 2.2, anchor: 'hang', p: ['bar'] }, HANG, HANGT],
    renegade: [{ s: 2, p: ['db'] }, PL, { ...PL, ua: -60, fa: 10 }],
    lateralRaise: [{ s: 2, front: 1, p: ['db'] }, FS, { ...FS, ua: 90, fa: 90, ua2: -90, fa2: -90 }],
    yRaise: [{ s: 2 }, { ...PRO, ua: 92, fa: 92 }, { ...PRO, t: 95, ua: 118, fa: 118 }],
    dbCurl: [{ s: 1.8, p: ['db'] }, { ...ST, ua: 3, fa: 5 }, { ...ST, ua: 5, fa: 165 }],
    chinup: [{ s: 2.2, anchor: 'hang', p: ['bar'] }, HANG, HANGT],
    skull: [{ s: 2.2, p: ['db'] }, { ...SUPK, ua: 170, fa: 170 }, { ...SUPK, ua: 165, fa: 95 }],
    benchDip: [{ s: 2, anchor: 'bench', p: ['bench:-34,24,26'] }, { t: 180, ua: -10, fa: -10, th: 70, sh: 85, ft: 175 }, { t: 175, ua: -55, fa: 10, th: 75, sh: 85, ft: 175 }],
    facePull: [{ s: 2, p: ['band:62,30'] }, { ...ST, ua: 90, fa: 90 }, { ...ST, ua: -95, fa: 150 }],
    scapPull: [{ s: 1.6, anchor: 'hang', p: ['bar'] }, HANG, { ...HANG, armk: 0.86 }],
    pullover: [{ s: 2.4, p: ['dbc'] }, { ...SUPK, ua: 180, fa: 180 }, { ...SUPK, ua: 100, fa: 100 }],
    farmer: [{ s: 1, p: ['db'] }, { ...ST, ua: 0, fa: 0, th: 22, sh: -5, th2: -18, sh2: -10 }, { ...ST, ua: 0, fa: 0, th: -18, sh: -10, th2: 22, sh2: -5 }],
    deadHang: [{ s: 3, anchor: 'hang', p: ['bar'] }, HANG, { ...HANG, t: 177 }],
    suitcase: [{ s: 1, p: ['db1'] }, { ...ST, ua: 0, fa: 0, th: 22, sh: -5, th2: -18, sh2: -10 }, { ...ST, ua: 0, fa: 0, th: -18, sh: -10, th2: 22, sh2: -5 }],
    hangKnee: [{ s: 2, anchor: 'hang', p: ['bar'] }, HANG, { ...HANG, th: 110, sh: -5 }],
    tgu: [{ s: 8, p: ['db1'] }, { ...SUPK, ua: 180, fa: 180 }, { t: 125, ua: 180, fa: 180, ua2: -20, fa2: 60, th: -150, sh: -20, ft: -90, th2: -90, sh2: -90 }, { t: 150, ua: 180, fa: 180, ua2: -40, fa2: -40, th: -150, sh: -20, ft: -90, th2: -90, sh2: -90 }, { t: 180, ua: 180, fa: 180, ua2: 8, fa2: 12, th: 80, sh: 0, th2: -10, sh2: -90, ft2: -90 }, { ...OVER, ua2: 8, fa2: 12 }],
    neckIso: [{ s: 2 }, { ...ST, ua: 60, fa: 165 }, { ...ST, ua: 60, fa: 165, hd: 10 }],

    hollow: [{ s: 2.4 }, { t: 96, ua: 96, fa: 96, th: -96, sh: -96, ft: -150 }, { t: 102, ua: 102, fa: 102, th: -102, sh: -102, ft: -150 }],
    plank: [{ s: 3 }, FP, { ...FP, t: 105 }],
    sidePlank: [{ s: 3 }, { ...FP, fa: 40, ua2: 180, fa2: 180 }, { ...FP, t: 106, fa: 40, ua2: 180, fa2: 180 }],
    pallof: [{ s: 2, p: ['band:-48,52'] }, { ...AT, ua: 20, fa: 170, ua2: 20, fa2: 170, t: 178 }, { ...AT, ua: 90, fa: 90, ua2: 90, fa2: 90, t: 178 }],
    deadbug: [{ s: 2.6 }, { t: 90, ua: 180, fa: 180, th: 180, sh: -90, ft: 180 }, { t: 90, ua: 95, fa: 95, ua2: 180, fa2: 180, th: -95, sh: -95, ft: -160, th2: 180, sh2: -90, ft2: 180 }],
    birdDog: [{ s: 2.6 }, QUAD, { ...QUAD, ua: 95, fa: 95, th2: -95, sh2: -95, ft2: -60 }],
    vups: [{ s: 1.8 }, { ...SUP, ua: 90, fa: 90 }, { t: 135, ua: -135, fa: -135, th: -135, sh: -135, ft: -45 }],
    russianTwist: [{ s: 1.6, p: ['dbc'] }, { t: 200, ua: 50, fa: 120, th: 130, sh: 80, ft: 160 }, { t: 200, ua: -10, fa: 70, th: 130, sh: 80, ft: 160 }],
    archHold: [{ s: 2.4 }, { ...PRO, ua: 92, fa: 92 }, { t: 102, ua: 108, fa: 108, th: -102, sh: -102, ft: -20 }],

    shadowEasy: [{ s: 2.8 }, FIGHT, { ...FIGHT, ua: 90, fa: 90 }, FIGHT, { ...FIGHT, ua2: 90, fa2: 90, t: 168 }, FIGHT, { ...FIGHT, th: 95, sh: 90, ft: 150, t: 165 }],
    sprawl: [{ s: 1.6 }, FIGHT, { t: 124, ua: 0, fa: 90, ua2: 0, fa2: 90, th: -90, sh: -90, ft: 0 }],
    upDowns: [{ s: 2.2 }, { ...AT, th2: 20, sh2: -10 }, { ...AT, th: 55, sh: -20, air: 3 }, { t: 92, ua: -80, fa: 70, th: -88, sh: -88, ft: 10 }, { ...AT, th2: 20, sh2: -10 }],
    burpee: [{ s: 3.5 }, ST, { ...SQ, ua: 10, fa: 10 }, PL, PLL, PL, { ...SQ, ua: 10, fa: 10 }, { ...ST, ua: 175, fa: 175, air: 12, ft: 30 }],
    mtnClimber: [{ s: 0.7 }, { ...PL, th: 45, sh: -55, ft: 0 }, { ...PL, th2: 45, sh2: -55, ft2: 0 }],
    dbComplex: [{ s: 6, p: ['db'] }, HG, { ...HG, ua: -60, fa: 10 }, { ...ST, ua: 0, fa: 0 }, RACK, { ...SQ, ua: 20, fa: 190 }, RACK, OVER],

    breath: [{ s: 4, p: ['lung'] }, { t: 180, ua: 20, fa: 60, th: 90, sh: -90, ft: -90, lr: 3 }, { t: 182, ua: 25, fa: 65, th: 90, sh: -90, ft: -90, lr: 9 }],
    couch: [{ s: 3, p: ['bench:-40,22,34'] }, { t: 180, ua: 60, fa: 0, th: 80, sh: 0, th2: 5, sh2: 175, ft2: -100 }, { t: 186, ua: 60, fa: 0, th: 70, sh: -5, th2: -12, sh2: 175, ft2: -100 }],
    pigeon: [{ s: 3.5 }, { t: 175, ua: 0, fa: 0, th: 90, sh: -90, ft: -90, th2: -90, sh2: -90, ft2: 0 }, { t: 105, ua: 100, fa: 100, th: 90, sh: -90, ft: -90, th2: -90, sh2: -90, ft2: 0 }],
    childPose: [{ s: 4 }, { t: 82, ua: 95, fa: 95, th: 70, sh: -90, ft: -90 }, { t: 72, ua: 95, fa: 95, th: 75, sh: -90, ft: -90 }],
    doorPec: [{ s: 3, p: ['wall:-8'] }, { ...ST, ua: -90, fa: 180 }, { ...ST, t: 172, ua: -100, fa: 175 }],
    threadNeedle: [{ s: 3 }, { ...QUAD, ua: 170, fa: 170 }, { ...QUAD, t: 85, hd: 30, ua: -40, fa: -90 }],
    neckStretch: [{ s: 3, front: 1 }, { ...FS, ua: 150, fa: -120 }, { ...FS, ua: 150, fa: -120, hd: 28 }],
    spinalTwist: [{ s: 3 }, SUP, { ...SUP, th: 175, sh: -95, ft: -150, ua: 180, fa: 180 }],
    hamBand: [{ s: 3, p: ['bandFoot'] }, { ...SUP, th: 145, sh: 145, ft: 60, ua: 165, fa: 155 }, { ...SUP, th: 165, sh: 165, ft: 80, ua: 175, fa: 168 }],
    frog: [{ s: 3 }, QUAD, { ...QUAD, t: 95, th: 30, sh: -90, hd: 10 }],
    halfSplit: [{ s: 3 }, { t: 172, ua: 0, fa: 0, th: 60, sh: 60, ft: 160, th2: 0, sh2: -90, ft2: -90 }, { t: 115, ua: 10, fa: 10, th: 60, sh: 60, ft: 160, th2: 0, sh2: -90, ft2: -90 }],
    straddle: [{ s: 3 }, { ...SIT, ua: 80, fa: 80 }, { ...SIT, t: 120, ua: 105, fa: 105 }],
    deepSquat: [{ s: 3 }, { ...SQ, ua: 40, fa: 150 }, { ...SQ, t: 158, ua: 45, fa: 150 }],
    bridge: [{ s: 3 }, { ...SUPK, ua: 140, fa: -110 }, { t: 45, hd: 30, ua: 50, fa: 40, th: -30, sh: 0, ft: 90 }],
  };

  // ---- geometry ----
  const norm = (p) => {
    const q = { hd: 0, air: 0, dx: 0, armk: 1, lr: 0, ...p };
    for (const k of ['ua', 'fa', 'th', 'sh']) q[k + '2'] ??= q[k];
    q.ft ??= q.sh + 90; q.ft2 ??= q.sh2 + 90;
    return q;
  };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  function joints(p, front) {
    const H = [p.dx, 0], N = add(H, dir(p.t, L.torso)), head = add(N, dir(p.t + p.hd, L.neck + L.head));
    const sw = front ? 9 : 0, hw = front ? 5 : 0, k = p.armk;
    const S1 = add(N, [sw, 0]), S2 = add(N, [-sw, 0]), H1 = add(H, [hw, 0]), H2 = add(H, [-hw, 0]);
    const E1 = add(S1, dir(p.ua, L.ua * k)), W1 = add(E1, dir(p.fa, L.fa * k)), E2 = add(S2, dir(p.ua2, L.ua * k)), W2 = add(E2, dir(p.fa2, L.fa * k));
    const K1 = add(H1, dir(p.th, L.th)), A1 = add(K1, dir(p.sh, L.sh)), T1 = add(A1, dir(p.ft, L.foot));
    const K2 = add(H2, dir(p.th2, L.th)), A2 = add(K2, dir(p.sh2, L.sh)), T2 = add(A2, dir(p.ft2, L.foot));
    return { H, N, head, S1, S2, H1, H2, E1, W1, E2, W2, K1, A1, T1, K2, A2, T2 };
  }
  const PTS = ['H', 'N', 'E1', 'W1', 'E2', 'W2', 'K1', 'A1', 'T1', 'K2', 'A2', 'T2'];
  function place(j, p, o) {
    // vertical anchor
    let dy;
    if (o.anchor === 'hang') dy = BARY - j.W1[1];
    else if (o.anchor === 'bars') dy = BARSY - j.W1[1];
    else if (o.anchor === 'bench') dy = GY - o.benchH - j.W1[1];
    else dy = GY - p.air - Math.max(...PTS.map((k) => j[k][1]), j.head[1] + 3);
    const out = {};
    for (const k in j) out[k] = [(p.flip ? -j[k][0] : j[k][0]), j[k][1] + dy];
    return out;
  }

  const cache = {};
  function prep(id) {
    if (cache[id]) return cache[id];
    const [o, ...ks] = D[id];
    const frames = ks.map(norm);
    const opts = { ...o, p: o.p || [] };
    const bench = opts.p.find((x) => x.startsWith('bench:'));
    if (opts.anchor === 'bench') opts.benchH = +bench.split(',')[2];
    // centre horizontally over every keyframe and the props
    let lo = 1e9, hi = -1e9;
    for (const f of frames) { const j = place(joints(f, o.front), f, opts); for (const k of [...PTS, 'head']) { lo = Math.min(lo, j[k][0]); hi = Math.max(hi, j[k][0]); } }
    for (const pr of opts.p) {
      const [name, a, b] = pr.split(/[:,]/); const x = +a;
      if (/^(bench|box)$/.test(name)) { lo = Math.min(lo, x); hi = Math.max(hi, x + +b); }
      if (/^(wall|band)$/.test(name)) { lo = Math.min(lo, x); hi = Math.max(hi, x); }
    }
    opts.cx = 80 - (lo + hi) / 2;
    return (cache[id] = { frames, opts });
  }

  const ease = (x) => x * x * (3 - 2 * x);
  function poseAt(id, time) {
    const { frames, opts } = prep(id);
    if (frames.length === 1) return frames[0];
    const n = frames.length, u = ((time / 1000) / opts.s % 1) * n, i = Math.floor(u), f = ease(u - i);
    const a = frames[i], b = frames[(i + 1) % n], out = {};
    for (const k in a) out[k] = typeof a[k] === 'number' && typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * f : a[k];
    out.flip = f < 0.5 ? a.flip : b.flip;
    return out;
  }

  const C = { near: '#f3f3f1', far: '#7c7c84', prop: '#ef5a3c', kit: '#3a3a42', floor: '#34343a' };
  const ln = (a, b, c, w = 5) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circ = (c, r, stroke, fill = 'none', w = 3) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r}" stroke="${stroke}" stroke-width="${w}" fill="${fill}"/>`;
  function draw(id, p) {
    const { opts } = prep(id), front = opts.front;
    const j0 = place(joints(p, front), p, opts), j = {};
    for (const k in j0) j[k] = [j0[k][0] + opts.cx, j0[k][1]];
    const rx = opts.cx; // props are positioned relative to the hip's resting x
    const limb = (s, e, w, k, c) => ln(s, e, c) + ln(e, w, c) + ln(k[0], k[1], c) + ln(k[1], k[2], c) + ln(k[2], k[3], c, 4);
    let back = `<line x1="4" y1="${GY + 3}" x2="156" y2="${GY + 3}" stroke="${C.floor}" stroke-width="2"/>`, fore = '';
    for (const pr of opts.p) {
      const [name, a, b, c] = pr.split(/[:,]/);
      if (name === 'bench' || name === 'box') back += `<rect x="${rx + +a}" y="${GY + 3 - +c}" width="${b}" height="${c}" rx="2" fill="${C.kit}"/>`;
      if (name === 'wall') back += ln([rx + +a, GY + 3], [rx + +a, 6], C.kit, 4);
      if (name === 'mark') back += ln([80, GY + 3], [80, GY - 4], C.prop, 3);
      if (name === 'band') fore += ln(j.W1, [rx + +a, +b], C.prop, 2);
      if (name === 'bandH') fore += ln(j.W1, j.W2, C.prop, 2);
      if (name === 'bandFoot') fore += ln(j.W1, j.T1, C.prop, 2);
      if (name === 'db') fore += circ(j.W1, 4.5, C.prop, C.prop, 1) + circ(j.W2, 4.5, C.prop, C.prop, 1);
      if (name === 'db1') fore += circ(j.W1, 4.5, C.prop, C.prop, 1);
      if (name === 'dbc') fore += circ(j.W1, 5.5, C.prop, C.prop, 1);
      if (name === 'kb1') fore += circ([j.W1[0], j.W1[1] + 5], 5.5, C.prop, C.prop, 1) + ln(j.W1, [j.W1[0], j.W1[1] + 2], C.prop, 2);
      if (name === 'bb') fore += circ(j.W1, 11, C.prop, 'none', 3);
      if (name === 'bbBack') fore += circ([j.N[0] - 3, j.N[1] + 2], 11, C.prop, 'none', 3);
      if (name === 'hipPlate') fore += circ([j.H[0], j.H[1] - 6], 8, C.prop, 'none', 3);
      if (name === 'ball') fore += circ(j.W1, 6.5, C.prop, C.prop, 1);
      if (name === 'bar') back += ln([j.W1[0] - 24, BARY], [j.W1[0] + 24, BARY], C.kit, 4) + circ([j.W1[0], BARY], 3, C.prop, C.prop, 1);
      if (name === 'barTop') back += ln([j.W1[0] - 22, j.W1[1] - 2], [j.W1[0] + 22, j.W1[1] - 2], C.kit, 5);
      if (name === 'bars') back += ln([j.W1[0], BARSY], [j.W1[0], GY + 3], C.kit, 4) + circ([j.W1[0], BARSY], 3, C.prop, C.prop, 1);
      if (name === 'anchor') back += `<rect x="${j.A1[0] - 14}" y="${j.A1[1] - 9}" width="22" height="6" rx="2" fill="${C.kit}"/>`;
      if (name === 'lung') fore += circ([(j.N[0] + j.H[0]) / 2 + 4, (j.N[1] * 2 + j.H[1]) / 3], p.lr.toFixed(1), C.prop, 'none', 1.5);
    }
    const farC = front ? C.near : C.far;
    const body = limb(j.S2, j.E2, j.W2, [j.H2, j.K2, j.A2, j.T2], farC)
      + ln(j.H, j.N, C.near, 6) + (front ? ln(j.S1, j.S2, C.near, 5) + ln(j.H1, j.H2, C.near, 5) : '')
      + `<circle cx="${j.head[0].toFixed(1)}" cy="${j.head[1].toFixed(1)}" r="${L.head}" fill="${C.near}"/>`
      + limb(j.S1, j.E1, j.W1, [j.H1, j.K1, j.A1, j.T1], C.near);
    return back + body + fore;
  }

  const VB = 'viewBox="0 -36 160 156"';
  const svg = (id) => D[id] ? `<svg class="fig" ${VB} data-fig="${id}" aria-hidden="true">${draw(id, prep(id).frames[0])}</svg>` : '';
  const frame = (id, i) => `<svg ${VB}>${draw(id, prep(id).frames[i])}</svg>`;
  function tick(now) {
    for (const el of document.querySelectorAll('svg.fig')) if (el.getClientRects().length) el.innerHTML = draw(el.dataset.fig, poseAt(el.dataset.fig, now));
    requestAnimationFrame(tick);
  }
  if (typeof requestAnimationFrame !== 'undefined') requestAnimationFrame(tick);
  return { D, svg, frame, has: (id) => !!D[id] };
})();
if (typeof module !== 'undefined') module.exports = { FIG };
