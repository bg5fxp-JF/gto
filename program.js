// GTO program data. Edit freely: LIB = exercises, DAYS = weekly plan.
// Block item tuple: [exerciseId, workSeconds, restAfterSeconds, target, onlyFromMinutes]
// Block: { t: title, sub, r: [rounds@30, rounds@60, rounds@90], rr: rest between rounds, f: fixed (no deload), i: items }
// Exercise: { n: name, s: 1 if per side, c: cues, w: note, park/gym: swap at that place, nobar: home swap without a pull-up bar }

const LIB = {
  // ---------- warm-up & mobility ----------
  jointCircles: { n: 'Joint circles, head to toe', c: ['Neck, shoulders, elbows, wrists, hips, knees, ankles', '5 each way per joint, small then big'], w: 'The Soviet zaryadka: the morning routine broadcast daily on Soviet radio.' },
  jacks: { n: 'Jacks into pogo hops', c: ['20 jumping jacks, then quick small hops', 'Stay on the balls of your feet'] },
  inchworm: { n: 'Inchworm to push-up', c: ['Fold down, walk your hands out to a plank', 'One push-up, walk your feet to your hands'] },
  wgs: { n: "World's greatest stretch", s: 1, c: ['Big lunge, hand on the floor inside your front foot', 'Rotate and reach the other arm to the ceiling'] },
  legSwings: { n: 'Leg swings', s: 1, c: ['Hold a wall or door frame', '10 front to back, then 10 side to side, getting bigger'] },
  cossack: { n: 'Cossack squat', c: ['Wide stance, sit into one hip, other leg straight with toes up', 'Alternate sides, heel down, chest up'], w: 'From the Cossack dance. The hip range wrestlers and footballers need.' },
  glBridge: { n: 'Glute bridge', c: ['Feet flat, drive through your heels', 'Squeeze your glutes for 2 s at the top'] },
  bearCrawl: { n: 'Bear crawl', c: ['Knees hover a few cm off the floor, back flat', 'Short on space: 3 steps forward, 3 back, then sideways'] },
  shrimp: { n: 'Shrimping', c: ['On your back, push off one foot, drive your hips away onto your side', 'Frame with your hands, alternate sides'], w: 'The hip escape from Sambo and wrestling.' },
  pullApart: { n: 'Band pull-apart', c: ['Lightest band, arms straight at shoulder height', 'Pull it to your chest, squeeze your shoulder blades'] },
  scapPush: { n: 'Scap push-ups', c: ['Plank, arms locked straight', 'Let your chest sink between your shoulder blades, then push the floor away'] },
  openBook: { n: 'Open book', s: 1, c: ['Lie on your side, knees bent and stacked', 'Open the top arm across to the other side, breathe out'] },
  catCow: { n: 'Cat-cow', c: ['On hands and knees', 'Round your spine up, then arch down, slowly'] },
  hipCars: { n: 'Hip circles', s: 1, c: ['On hands and knees', 'Draw the biggest slow circle you can with your knee, keep the rest still'] },
  ankleRock: { n: 'Knee-to-wall ankle rocks', s: 1, c: ['Foot a hand-width from the wall', 'Drive your knee to the wall, heel stays down'] },
  slBalance: { n: 'Single-leg balance', s: 1, c: ['Stand on one leg, eyes closed if you can', 'Soft knee, foot grips the floor'] },

  // ---------- calisthenics skills ----------
  handstand: { n: 'Wall handstand hold', c: ['Chest to the wall: walk your feet up, hands close to the wall', 'Push the floor away, squeeze your glutes, ribs in. Build to 60 s'], w: 'The base for handstand push-ups and a freestanding handstand.' },
  lsit: { n: 'L-sit', c: ['Hands on two chairs or the floor, push down hard, shoulders down', 'Legs straight out in front. Easier: tuck one or both knees'] },
  pseudoPlanche: { n: 'Pseudo planche push-up', c: ['Hands turned out beside your hips, lean your shoulders well past your hands', 'Keep the lean as you lower and press'], w: 'The bridge from push-ups to planche strength.' },
  tableRow: { n: 'Table row', c: ['Lie under a sturdy table and grip the edge', 'Body straight, pull your chest to the table. Feet on a chair is harder'], park: 'invRow', gym: 'invRow' },

  // ---------- MMA ----------
  shadowMMA: { n: 'Shadow MMA', c: ['Punch combos, then add kicks, knees and a level change every few combos', 'Stay in stance, move your head, breathe out on every strike'] },
  penStep: { n: 'Level change & penetration step', c: ['From stance, drop your hips straight down with a straight back', 'Step deep, knee to the floor, then back up to stance. Alternate lead leg'], w: 'The wrestling shot behind every MMA takedown.' },
  techStand: { n: 'Technical stand-up', s: 1, c: ['Sit, one hand posted behind you, opposite foot planted', 'Lift your hips, swing the leg back through, land in stance with your guard up'], w: 'How fighters get up safely from the ground.' },

  // ---------- power & agility ----------
  squatJump: { n: 'Squat jump', c: ['Quick dip, explode straight up', 'Land soft and quiet, reset fully between reps'], w: 'Verkhoshansky\'s "shock method", the Soviet origin of plyometrics. Quality, not fatigue.', park: 'broadJump', gym: 'boxJump' },
  broadJump: { t: '3 max jumps', n: 'Broad jump', c: ['Swing your arms and jump as far forward as you can', 'Stick the landing for 2 s, walk back'] },
  boxJump: { t: '5 jumps, step down', n: 'Box jump', c: ['Explode onto the box, land soft in a quarter squat', 'Step down, never jump down'] },
  skater: { n: 'Skater bounds', c: ['Bound sideways off one leg onto the other', 'Stick each landing for 1 s, hips low'] },
  pogo: { n: 'Pogo hops', c: ['Small fast hops, knees almost straight', 'Spend as little time on the floor as possible'] },
  dropSquat: { n: 'Snap-down', c: ['Up on your toes, arms high', 'Snap down into an athletic stance and freeze. That is braking power'] },
  fastFeet: { n: 'Fast feet', c: ['Athletic stance, chop your feet as fast as possible', 'Stay low, pump your arms'] },
  lateralShuffle: { n: 'Lateral shuffle', c: ['3 quick shuffles one way, touch the floor, 3 back', 'Hips low, feet never cross'] },
  lineHops: { n: 'Line hops', c: ['Pick a line on the floor', 'Hop side to side over it, then front to back, fast'] },
  sprint: { t: '1 hard sprint, walk back', n: 'Sprint', c: ['20 to 30 m at 90%, walk back', 'Tall posture, drive your arms'] },
  plyoPush: { t: '5 explosive reps', n: 'Plyo push-up', c: ['Lower under control, explode so your hands leave the floor', 'Too hard? Knees down'] },
  dbPushPress: { n: 'Dumbbell push press', c: ['Dumbbells at your shoulders, small dip with your legs', 'Drive up hard, let your legs launch the weights overhead'], park: 'pullupX' },
  pullupX: { t: '3–5 fast reps', n: 'Explosive pull-up', c: ['From a dead hang, pull as fast as you can', 'Aim chest to the bar, lower slowly'] },
  dbSnatch: { n: 'Dumbbell snatch', s: 1, c: ['Dumbbell between your feet, hinge with a flat back', 'One fast movement from floor to overhead, hips do the work'], park: 'sprint', gym: 'kbSnatch' },
  kbSnatch: { t: '5 each side', n: 'Kettlebell snatch', s: 1, c: ['Hike the bell back, snap your hips', 'Punch through at the top so it does not bang your wrist'] },
  dbCleanPress: { n: 'Dumbbell clean & press', s: 1, c: ['Explode the dumbbell from your knee to your shoulder', 'Then press overhead, squeeze your glutes'], park: 'plyoPush', gym: 'kbCleanPress' },
  kbCleanPress: { t: '5 each side', n: 'Kettlebell clean & press', s: 1, c: ['Clean to your shoulder, forearm vertical', 'Squeeze your glutes and fist, press straight up'], w: 'Girya sport: the old Soviet kettlebell discipline.' },
  bandPunch: { n: 'Band speed punches', c: ['Door anchor behind you at chest height, a handle in each hand', 'Snap straight punches, return fast, breathe out on each'], park: 'speedPunch' },
  speedPunch: { t: 'Max speed', n: 'Speed punches', c: ['Fighting stance, fast one-twos', 'Snap back to guard, breathe out on every punch'] },
  rotChop: { n: 'Band rotational chop', s: 1, c: ['Door anchor at chest height, stand side-on, hands together on a handle', 'Explode the turn from your hips, control it back'], park: 'rotJump', gym: 'mbThrow' },
  rotJump: { t: '3 each way', n: '180° jump', c: ['Jump and turn 180° in the air', 'Stick the landing, then turn back the other way'] },
  mbThrow: { t: '5 each side', n: 'Med ball rotational throw', s: 1, c: ['Stand side-on to a wall', 'Rotate from your hips and throw it hard into the wall'] },

  // ---------- lower strength ----------
  gobletSquat: { n: 'Goblet squat', c: ['One heavy dumbbell held at your chest', '3 s down, heels planted, drive up'], park: 'pistol', gym: 'backSquat' },
  pistol: { t: '5–8 each leg', n: 'Pistol squat', s: 1, c: ['Other leg straight out in front, sit down slowly', 'Hold a post if needed'] },
  backSquat: { t: '5–8 reps, heavy', n: 'Barbell back squat', c: ['Bar on your upper back, brace hard', 'Sit down between your heels, drive up'] },
  dbRdl: { n: 'Dumbbell Romanian deadlift', c: ['Soft knees, push your hips back', 'Dumbbells slide down your thighs, flat back, feel the hamstring stretch'], park: 'slHipThrust', gym: 'deadlift' },
  deadlift: { t: '5–8 reps, heavy', n: 'Deadlift', c: ['Brace, push the floor away', 'Hips and shoulders rise together'] },
  slHipThrust: { t: '10–12 each leg', n: 'Single-leg hip thrust', s: 1, c: ['Shoulders on a bench, one foot down', 'Drive up, squeeze your glute for 2 s'] },
  bulgarian: { n: 'Bulgarian split squat', s: 1, c: ['Back foot on a chair or couch, dumbbells in hands', 'Drop the back knee straight down, front heel stays down'] },
  hipThrust: { n: 'Dumbbell hip thrust', c: ['Shoulders on the couch, dumbbell on your hips', 'Drive up, chin tucked, 2 s squeeze'], park: 'slHipThrust' },
  slRdl: { n: 'Single-leg RDL', s: 1, c: ['Dumbbell in the opposite hand', 'Hinge on one leg, hips square, reach long'] },
  nordic: { n: 'Nordic curl', c: ['Kneel, heels hooked under the couch', 'Lower your body as slowly as you can, catch yourself, push back up'], w: 'The best-proven drill for preventing hamstring tears in sprinting sports.' },
  copenhagen: { n: 'Copenhagen plank', s: 1, c: ['Side plank with your top leg on a chair, bottom leg hovering', 'Easier: knee on the chair'], w: 'Groin injury prevention, standard in football.' },
  tibRaise: { n: 'Tibialis raise', c: ['Back against a wall, heels out in front', 'Lift your toes high, lower slowly'] },
  calfRaise: { n: 'Single-leg calf raise', s: 1, c: ['Dumbbell in one hand, hold a wall', 'Full stretch at the bottom, pause at the top'] },

  // ---------- upper strength ----------
  floorPress: { n: 'Dumbbell floor press', c: ['Lie on the floor, elbows at 45°', 'Lower until your upper arms touch the floor, pause, press'], park: 'dips', gym: 'benchPress' },
  dips: { t: '8–12 reps', n: 'Dips', c: ['Two sturdy chairs, a counter corner, or parallel bars', 'Lean slightly forward, lower until your shoulders are below your elbows'] },
  benchPress: { t: '6–10 reps', n: 'Bench press', c: ['Shoulder blades pinched, feet planted', 'Bar to lower chest, press up'] },
  archer: { n: 'Archer push-up', s: 1, c: ['Wide hands, shift onto one arm, other arm straight', 'Easier: hands on a chair'] },
  fistPush: { n: 'Slow fist push-up', c: ['On your first two knuckles, wrists straight', '5 s down, 5 s up, breathe steadily'], w: 'A Systema staple.' },
  dbOhp: { n: 'Standing dumbbell press', c: ['Squeeze your glutes, ribs down', 'Press straight overhead, biceps by your ears'], park: 'pikePush' },
  pikePush: { t: '8–10 reps', n: 'Pike push-up', c: ['Hips high, head goes forward of your hands', 'Harder: feet on a chair'] },
  dbRow: { t: '10–12 each arm', n: 'One-arm dumbbell row', s: 1, c: ['Hand and knee on a chair, back flat', 'Pull the dumbbell to your hip, pause'], park: 'invRow' },
  invRow: { t: '8–12 reps', n: 'Inverted row', c: ['Under a low bar, body straight', 'Pull your chest to the bar, squeeze your shoulder blades'] },
  bandPulldown: { t: '12–15 reps', n: 'Band lat pulldown', c: ['Door anchor at the top of the door, kneel, EzBar overhead', 'Pull the bar to your upper chest, elbows down and back'], park: 'pullup', gym: 'pullup' },
  pullup: { t: '6–10 reps', n: 'Pull-up', c: ['Dead hang, no kipping', 'Chin over the bar, 2 s down. Wear a loaded backpack when it gets easy'], nobar: 'dbRow' },
  renegade: { n: 'Renegade row', c: ['Plank on the dumbbells, feet wide', 'Row one side then the other, hips stay square'], park: 'pullup' },
  lateralRaise: { n: 'Lateral raise', c: ['Slight lean forward, soft elbows', 'Raise to shoulder height, 2 s down'], park: 'yRaise' },
  yRaise: { t: '12–15 reps', n: 'Y-raise', c: ['Face down on a bench or the floor', 'Lift your arms in a Y, thumbs up, hold 1 s'] },
  dbCurl: { n: 'Dumbbell curl', c: ['Elbows pinned to your sides', 'Curl, squeeze, 2 s down. Hammer grip every other set'], park: 'chinup' },
  chinup: { t: '6–10 reps', n: 'Chin-up', c: ['Palms facing you', 'Chest to the bar, lower slowly'], nobar: 'bandPulldown' },
  skull: { n: 'Dumbbell skull crusher', c: ['Lie on the floor, dumbbells above your shoulders', 'Bend only at the elbows to lower beside your head, press back up'], park: 'benchDip' },
  benchDip: { t: '12–15 reps', n: 'Bench dip', c: ['Hands on a bench behind you', 'Lower until elbows reach 90°, press up'] },
  facePull: { t: '15–20 reps', n: 'Band face pull', c: ['Door anchor at face height, handles or EzBar', 'Pull to your forehead, thumbs back. Shoulder armour'], park: 'scapPull' },
  scapPull: { t: '10–12 reps', n: 'Scap pull-ups', c: ['Dead hang, arms straight', 'Pull your shoulders down and back, lift 3 to 5 cm'], nobar: 'facePull' },
  pullover: { n: 'Dumbbell pullover', c: ['Lie on the floor, one dumbbell held in both hands', 'Lower it behind your head with long arms, pull back over your chest'], park: 'chinup', gym: 'pullup' },
  farmer: { n: 'Farmer carry', c: ['Heaviest dumbbells you can hold, walk tall', 'Around the house, or march on the spot'], park: 'deadHang' },
  deadHang: { t: 'Hold', n: 'Dead hang', c: ['Hang from the bar, shoulders active', 'Grip hard and breathe'] },
  suitcase: { n: 'Suitcase carry', s: 1, c: ['One heavy dumbbell, do not lean', 'Walk or march, ribs down'], park: 'hangKnee' },
  hangKnee: { t: '8–12 reps', n: 'Hanging knee raise', c: ['Dead hang, no swinging', 'Knees to chest, lower slowly. Harder: straight legs'], nobar: 'vups' },
  tgu: { n: 'Turkish get-up', s: 1, c: ['Dumbbell locked out above your shoulder, eyes on it', 'Floor to standing and back, slow'], w: 'A classic of the old Russian strongmen.' },
  neckIso: { n: 'Neck isometrics', c: ['Hand on your head, push into it without moving', '10 s each: front, back, left, right, at half effort'], w: 'A combat-sports staple: a strong neck helps you absorb hits.' },

  // ---------- core ----------
  hollow: { n: 'Hollow hold', c: ['Lower back glued to the floor', 'Shoulders and legs a few cm up, arms overhead'] },
  plank: { n: 'Hard plank', c: ['Squeeze glutes, quads and fists', 'Pull your elbows toward your toes'] },
  sidePlank: { n: 'Side plank', s: 1, c: ['Elbow under your shoulder', 'Hips high, body in one line'] },
  pallof: { n: 'Band Pallof press', s: 1, c: ['Door anchor at chest height, stand side-on', 'Press the handle straight out, resist the twist, 2 s hold'] },
  deadbug: { n: 'Dead bug', c: ['Lower back flat on the floor', 'Lower the opposite arm and leg slowly, alternate'] },
  birdDog: { n: 'Bird dog', c: ['On hands and knees', 'Reach the opposite arm and leg long, hold 2 s, alternate'] },
  vups: { t: '10–15 reps', n: 'V-ups', c: ['Lie flat, reach hands to feet in one movement', 'Lower slowly. Easier: tuck-ups'] },
  russianTwist: { n: 'Russian twist', c: ['Lean back, feet up, light dumbbell at your chest', 'Rotate side to side under control'] },
  archHold: { n: 'Arch hold', c: ['Face down, lift your chest and legs', 'Squeeze your glutes, neck long'] },

  // ---------- conditioning ----------
  shadowEasy: { n: 'Easy shadowboxing', c: ['Relaxed pace: you can breathe through your nose', 'Keep moving the whole round, work on technique'] },
  sprawl: { n: 'Sprawls', c: ['From fight stance, kick your legs back and drop your hips to the floor', 'Pop straight back up to stance'], w: 'Wrestling takedown defence.' },
  upDowns: { n: 'Up-downs', c: ['Chop your feet fast', 'Every 5 s drop your chest to the floor, pop up, keep chopping'], w: 'The classic football conditioning drill.' },
  burpee: { n: 'Burpees', c: ['Chest to the floor, jump at the top', 'Steady rhythm, do not stop'] },
  mtnClimber: { n: 'Mountain climbers', c: ['Plank, drive your knees to your chest fast', 'Hips low'] },
  dbComplex: { n: 'Dumbbell complex', c: ['6 deadlifts, 6 rows, 6 hang cleans, 6 front squats, 6 presses', 'Never put the dumbbells down. Go light'], park: 'sprint' },

  // ---------- cooldown ----------
  breath: { n: 'Box breathing', c: ['In through your nose 4, hold 4, out 4, hold 4', 'Let your heart rate settle'], w: 'Systema and special-forces breathing.' },
  couch: { n: 'Couch stretch', s: 1, c: ['Back knee against the couch, that foot up behind you', 'Squeeze that glute, push your hips forward gently'] },
  pigeon: { n: 'Pigeon pose', s: 1, c: ['Front shin across in front of you, back leg straight', 'Sit tall, then sink your hips'] },
  childPose: { n: "Child's pose", c: ['Sit back onto your heels, arms forward', 'Slow breaths into your lower back'] },
  doorPec: { n: 'Doorway chest stretch', s: 1, c: ['Forearm on the door frame, elbow at shoulder height', 'Step through until you feel your chest open'] },
  threadNeedle: { n: 'Thread the needle', s: 1, c: ['On hands and knees', 'Slide one arm under your body, shoulder to the floor'] },
  neckStretch: { n: 'Neck stretch', s: 1, c: ['Ear toward your shoulder', 'Opposite hand reaches down to the floor'] },
  spinalTwist: { n: 'Lying spinal twist', s: 1, c: ['On your back, drop one knee across your body', 'Both shoulders stay on the floor'] },
  hamBand: { n: 'Band hamstring stretch', s: 1, c: ['On your back, band around one foot', 'Pull the straight leg toward you'] },
  frog: { n: 'Frog stretch', c: ['On all fours, knees wide, ankles in line with knees', 'Rock your hips back slowly'] },
  halfSplit: { n: 'Half splits', s: 1, c: ['Kneel, front leg straight, toes up', 'Fold forward with a long back'] },
  deepSquat: { n: 'Deep squat hold', c: ['Heels down, hold the door frame if needed', 'Elbows push your knees out'] },
  straddle: { n: 'Straddle stretch', c: ['Sit with your legs as wide as they go, kneecaps up', 'Walk your hands forward with a flat back. This frees up your kicks'] },
  bridge: { n: 'Back bridge', c: ['Hands by your ears, push up into a bridge', 'Easier: glute bridge with arms overhead'], w: "The wrestler's bridge: spine flexibility and strength." },
};

// Demo photos (start + end frame) from free-exercise-db (public domain), stored in img/<folder>/0.jpg and 1.jpg.
const IMG = { inchworm: 'Inchworm', wgs: 'Worlds_Greatest_Stretch', glBridge: 'Butt_Lift_Bridge', pullApart: 'Band_Pull_Apart', catCow: 'Cat_Stretch', tableRow: 'Inverted_Row', squatJump: 'Freehand_Jump_Squat', broadJump: 'Standing_Long_Jump', boxJump: 'Front_Box_Jump', skater: 'Lateral_Bound', lineHops: 'Lateral_Cone_Hops', plyoPush: 'Plyo_Push-up', dbPushPress: 'Double_Kettlebell_Push_Press', pullupX: 'Pullups', dbSnatch: 'One-Arm_Kettlebell_Snatch', kbSnatch: 'One-Arm_Kettlebell_Snatch', dbCleanPress: 'Dumbbell_Clean', kbCleanPress: 'One-Arm_Kettlebell_Clean', rotChop: 'Standing_Cable_Wood_Chop', gobletSquat: 'Goblet_Squat', pistol: 'Kettlebell_Pistol_Squat', backSquat: 'Barbell_Squat', dbRdl: 'Stiff-Legged_Dumbbell_Deadlift', deadlift: 'Barbell_Deadlift', slHipThrust: 'Single_Leg_Glute_Bridge', bulgarian: 'Split_Squat_with_Dumbbells', hipThrust: 'Barbell_Hip_Thrust', slRdl: 'Kettlebell_One-Legged_Deadlift', nordic: 'Natural_Glute_Ham_Raise', calfRaise: 'Standing_Dumbbell_Calf_Raise', floorPress: 'Dumbbell_Floor_Press', dips: 'Dips_-_Chest_Version', benchPress: 'Barbell_Bench_Press_-_Medium_Grip', fistPush: 'Pushups', dbOhp: 'Standing_Dumbbell_Press', dbRow: 'One-Arm_Dumbbell_Row', invRow: 'Inverted_Row', bandPulldown: 'Full_Range-Of-Motion_Lat_Pulldown', pullup: 'Pullups', renegade: 'Alternating_Renegade_Row', lateralRaise: 'Side_Lateral_Raise', dbCurl: 'Dumbbell_Bicep_Curl', chinup: 'Chin-Up', skull: 'Lying_Dumbbell_Tricep_Extension', benchDip: 'Bench_Dips', facePull: 'Face_Pull', scapPull: 'Scapular_Pull-Up', pullover: 'Straight-Arm_Dumbbell_Pullover', farmer: 'Farmers_Walk', hangKnee: 'Hanging_Leg_Raise', tgu: 'Kettlebell_Turkish_Get-Up_Lunge_style', neckIso: 'Isometric_Neck_Exercise_-_Front_And_Back', plank: 'Plank', sidePlank: 'Side_Bridge', pallof: 'Pallof_Press', deadbug: 'Dead_Bug', vups: 'Jackknife_Sit-Up', russianTwist: 'Russian_Twist', archHold: 'Superman', mtnClimber: 'Mountain_Climbers', childPose: 'Childs_Pose', neckStretch: 'Side_Neck_Stretch', hamBand: 'Hamstring_Stretch', straddle: 'The_Straddle' };

const WU_LOWER = [['jointCircles', 60, 5], ['jacks', 40, 5], ['legSwings', 30, 5, '', 60], ['wgs', 30, 5], ['cossack', 40, 5], ['glBridge', 30, 5, '', 60], ['pogo', 20, 5, '', 60], ['ankleRock', 25, 5, '', 90]];
const WU_UPPER = [['jointCircles', 60, 5], ['jacks', 40, 5], ['inchworm', 45, 5], ['pullApart', 40, 5], ['scapPush', 30, 5, '', 60], ['openBook', 30, 5, '', 60], ['bearCrawl', 30, 5, '', 60], ['shrimp', 30, 5, '', 90]];
const WU_FIGHT = [['jointCircles', 60, 5], ['jacks', 40, 5], ['shrimp', 40, 5], ['wgs', 30, 5], ['bearCrawl', 30, 5, '', 60], ['shadowEasy', 60, 5, 'Loosen up', 60], ['legSwings', 25, 5, '', 90]];
const WU_FLOW = [['jointCircles', 90, 5], ['catCow', 45, 5], ['hipCars', 30, 5], ['wgs', 30, 5], ['openBook', 30, 5, '', 60]];
const CD_LOWER = [['breath', 60, 5], ['couch', 45, 5], ['pigeon', 45, 5, '', 60], ['hamBand', 40, 5, '', 60], ['deepSquat', 60, 5, '', 90], ['childPose', 45, 0]];
const CD_UPPER = [['breath', 60, 5], ['doorPec', 40, 5], ['threadNeedle', 30, 5, '', 60], ['neckStretch', 30, 5, '', 60], ['spinalTwist', 40, 5, '', 90], ['childPose', 45, 0]];
const CD_FULL = [['breath', 60, 5], ['couch', 45, 5], ['pigeon', 45, 5, '', 60], ['doorPec', 30, 5, '', 60], ['spinalTwist', 30, 5, '', 90], ['childPose', 45, 0]];
const warm = (i) => ({ t: 'Warm-up', sub: 'Zaryadka: wake every joint up', r: [1, 1, 1], f: 1, i });
const cool = (i) => ({ t: 'Cooldown', sub: 'Systema breathing and stretching', r: [1, 1, 1], f: 1, i });

// Monday = index 0 (matches the app's week strip)
const DAYS = [
  {
    d: 'Mon', name: 'Legs & Power', tag: 'High', focus: 'Jumps, squats, hinges and hamstring armour',
    blocks: [
      warm(WU_LOWER),
      { t: 'Shock', sub: 'Explosive jumps. Full rest, every rep max effort', r: [2, 4, 6], rr: 60, i: [['squatJump', 20, 40, '5 max-height jumps'], ['skater', 30, 0, '3 each way, stick each landing']] },
      { t: 'Strength', sub: 'Hypertrophy range: stop 2 reps before failure', r: [4, 5, 7], rr: 75, i: [['gobletSquat', 50, 45, '8–12 reps · 3 s down'], ['dbRdl', 50, 0, '8–12 reps · 3 s down']] },
      { t: 'Single leg', sub: 'Balance and leg drive, one side at a time', r: [0, 3, 5], rr: 45, i: [['bulgarian', 40, 20, '8–10 each leg'], ['hipThrust', 45, 0, '12–15 reps · 2 s squeeze']] },
      { t: 'Calves & feet', sub: 'Springs for sprinting and jumping', r: [0, 2, 3], rr: 30, i: [['calfRaise', 40, 20, '12–15 each leg · pause at top'], ['pogo', 20, 0, 'Fast and stiff']] },
      { t: 'Armour', sub: 'Injury-proofing for sprinting, cutting and landing', r: [1, 2, 4], rr: 30, i: [['nordic', 30, 20, '3–5 slow lowers'], ['copenhagen', 20, 20, 'Hold'], ['tibRaise', 30, 0, '15–20 reps']] },
      cool(CD_LOWER),
    ],
  },
  {
    d: 'Tue', name: 'Pull & Push', tag: 'Medium', focus: 'Pull-ups, pressing, muscle, calisthenics skill',
    blocks: [
      warm(WU_UPPER),
      { t: 'Skill', sub: 'Calisthenics practice while fresh. Never to failure', r: [1, 2, 3], rr: 30, i: [['handstand', 30, 30, 'Hold'], ['lsit', 20, 0, 'Hold']] },
      { t: 'Power', sub: 'Fast and crisp, stop before you slow down', r: [2, 3, 4], rr: 60, i: [['plyoPush', 20, 30, '5 explosive reps'], ['dbPushPress', 25, 0, '5 fast reps']] },
      { t: 'Strength', sub: 'Stop 1–2 reps before failure', r: [4, 5, 6], rr: 60, i: [['pullup', 45, 45, '6–10 reps · 2 s down'], ['floorPress', 50, 0, '8–12 reps · pause at the bottom']] },
      { t: 'Builder', sub: 'Shoulders and lats', r: [0, 4, 5], rr: 45, i: [['dbOhp', 45, 30, '8–12 reps'], ['chinup', 45, 0, 'Max clean reps minus 2']] },
      { t: 'Pump', sub: 'Hypertrophy: chase the burn, short rests', r: [1, 3, 4], rr: 30, i: [['lateralRaise', 40, 15, '15–20 reps'], ['dbCurl', 40, 15, '10–12 reps'], ['skull', 40, 15, '10–12 reps'], ['facePull', 40, 0, '15–20 reps']] },
      { t: 'Engine', sub: 'Hard MMA rounds', r: [0, 0, 3], rr: 60, i: [['shadowMMA', 120, 0, 'Strikes, kicks, level changes']] },
      { t: 'Core', sub: 'Brace', r: [0, 1, 3], rr: 20, i: [['hangKnee', 30, 15, '8–12 slow reps'], ['hollow', 30, 0, 'Hold']] },
      cool(CD_UPPER),
    ],
  },
  {
    d: 'Wed', name: 'Flow & Engine', tag: 'Low', focus: 'Ground movement, aerobic base, flexibility',
    blocks: [
      warm(WU_FLOW),
      { t: 'Skill', sub: 'Little and often builds skill fastest', r: [0, 1, 2], rr: 30, i: [['handstand', 30, 30, 'Hold'], ['lsit', 20, 0, 'Hold']] },
      { t: 'Ground flow', sub: 'Move like an animal, get up like a fighter', r: [2, 3, 5], rr: 30, i: [['bearCrawl', 40, 15], ['techStand', 20, 15, '3–4 each side'], ['shrimp', 40, 15], ['cossack', 40, 0, 'Alternate sides']] },
      { t: 'Engine', sub: 'Easy MMA rounds: nose breathing only', r: [2, 6, 7], rr: 60, i: [['shadowEasy', 180, 0, '3-minute round, add kicks']] },
      { t: 'Core control', sub: 'Slow and precise', r: [1, 3, 4], rr: 20, i: [['deadbug', 40, 15, 'Lower back flat'], ['birdDog', 40, 15, 'Alternate, 2 s hold'], ['pallof', 30, 0, '2 s hold each rep']] },
      { t: 'Long stretch', sub: 'Splits, hips and spine', r: [1, 1, 3], rr: 15, i: [['frog', 60, 10], ['halfSplit', 45, 10], ['straddle', 60, 10], ['deepSquat', 60, 10], ['bridge', 30, 0, 'Hold', 60]] },
      { t: 'Breathe', sub: 'Systema', r: [1, 1, 1], f: 1, i: [['breath', 90, 0]] },
    ],
  },
  {
    d: 'Thu', name: 'Athlete', tag: 'High', focus: 'Agility, rotation, single-leg strength, carries',
    blocks: [
      warm(WU_LOWER),
      { t: 'Footwork', sub: 'Agility: sharp and quick, full rest', r: [2, 3, 5], rr: 45, i: [['fastFeet', 15, 15, 'Max speed'], ['lateralShuffle', 20, 20, 'Touch the floor each end'], ['dropSquat', 20, 20, '5 snap-downs, freeze each'], ['lineHops', 20, 0, 'Side to side, then front to back']] },
      { t: 'Rotational power', sub: 'Strikes and takedowns start in the hips', r: [2, 3, 5], rr: 60, i: [['rotChop', 15, 10, '5 explosive reps'], ['penStep', 20, 10, '4 fast shots', 60], ['dbSnatch', 20, 0, '4–5 fast reps']] },
      { t: 'Single-leg strength', sub: 'Stop 1–2 reps before failure', r: [2, 4, 5], rr: 60, i: [['pistol', 40, 30, '5–8 each leg · to the couch if needed'], ['slRdl', 40, 0, '8 each leg']] },
      { t: 'Carry & get up', sub: 'Grip, trunk and total-body control', r: [1, 3, 4], rr: 30, i: [['farmer', 45, 20, 'Heaviest you can hold'], ['suitcase', 30, 20, 'Hold'], ['tgu', 45, 0, '1–2 slow reps each side', 60]] },
      { t: 'Finisher', sub: 'Repeat-sprint ability', r: [0, 0, 4], rr: 45, i: [['upDowns', 30, 0, 'Drop every 5 s']] },
      cool(CD_LOWER),
    ],
  },
  {
    d: 'Fri', name: 'Calisthenics & Armour', tag: 'Medium', focus: 'Dips, chin-ups, planche and handstand work, neck',
    blocks: [
      warm(WU_UPPER),
      { t: 'Skill', sub: 'Calisthenics practice while fresh. Never to failure', r: [1, 2, 2], rr: 30, i: [['handstand', 30, 30, 'Hold'], ['lsit', 20, 0, 'Hold']] },
      { t: 'Power', sub: 'Speed is the goal', r: [2, 3, 4], rr: 60, i: [['bandPunch', 20, 20, 'Max speed'], ['dbCleanPress', 25, 0, '4 each side, explosive']] },
      { t: 'Strength', sub: 'Stop 1–2 reps before failure', r: [3, 5, 6], rr: 60, i: [['dips', 45, 40, '8–12 reps · 3 s down'], ['chinup', 45, 0, '6–10 reps · 2 s down']] },
      { t: 'Builder', sub: 'Calisthenics hypertrophy', r: [0, 3, 5], rr: 45, i: [['pseudoPlanche', 40, 20, '6–10 reps'], ['tableRow', 45, 20, '10–15 reps'], ['archer', 30, 0, '5–6 each side']] },
      { t: 'Pump', sub: 'Slow and controlled', r: [1, 2, 3], rr: 30, i: [['lateralRaise', 40, 15, '15–20 reps'], ['pullover', 40, 15, '12–15 reps'], ['fistPush', 50, 15, '4 reps: 5 s down, 5 s up'], ['facePull', 40, 0, '15–20 reps']] },
      { t: 'Engine', sub: 'Hard MMA rounds', r: [0, 0, 2], rr: 60, i: [['shadowMMA', 120, 0, 'Strikes, kicks, level changes']] },
      { t: 'Fighter armour', sub: 'Neck and trunk', r: [1, 2, 3], rr: 20, i: [['neckIso', 40, 15], ['russianTwist', 30, 15, 'Controlled'], ['plank', 45, 0, 'Squeeze everything']] },
      cool(CD_UPPER),
    ],
  },
  {
    d: 'Sat', name: 'Fight Conditioning', tag: 'High', focus: 'Rounds, sprawls, up-downs, work capacity',
    blocks: [
      warm(WU_FIGHT),
      { t: 'Fight rounds', sub: 'Hard rounds: strike, sprawl, get up', r: [2, 4, 6], rr: 60, i: [['shadowMMA', 120, 15, 'Strikes, kicks, level changes'], ['sprawl', 30, 15, '1 sprawl every 3 s'], ['techStand', 15, 0, 'Fast, guard up', 60]] },
      { t: 'Up-downs & complex', sub: 'Work capacity', r: [3, 4, 6], rr: 60, i: [['dbComplex', 60, 45, '1 full complex, light'], ['upDowns', 30, 0, 'Drop every 5 s']] },
      { t: 'Strength endurance', sub: 'Strong when tired', r: [0, 0, 3], rr: 60, i: [['gobletSquat', 40, 20, '15 reps'], ['renegade', 45, 30, '8 each arm'], ['farmer', 45, 0, 'Heaviest you can hold']] },
      { t: 'Tabata', sub: '20 s all out, 10 s rest', r: [4, 8, 8], rr: 10, i: [['burpee', 20, 10], ['mtnClimber', 20, 0]] },
      { t: 'Core', sub: 'Finish strong', r: [0, 3, 4], rr: 20, i: [['vups', 30, 15, 'Controlled'], ['sidePlank', 25, 15, 'Hold'], ['archHold', 30, 0, 'Hold']] },
      cool(CD_FULL),
    ],
  },
  {
    d: 'Sun', name: 'Restore', tag: 'Low', focus: 'Mobility, easy movement, breathing',
    blocks: [
      warm(WU_FLOW),
      { t: 'Easy movement', sub: 'Get the blood moving', r: [0, 2, 4], rr: 15, i: [['shadowEasy', 300, 0, 'Easy pace, or go for a walk']] },
      { t: 'Balance & feet', sub: 'Ankles that never roll', r: [0, 1, 2], rr: 20, i: [['slBalance', 30, 5, 'Eyes closed if you can'], ['calfRaise', 40, 5, '15 slow reps each'], ['ankleRock', 25, 0, '10 each']] },
      { t: 'Mobility flow', sub: 'Each pass a little deeper', r: [2, 3, 4], rr: 20, i: [['wgs', 30, 5], ['cossack', 45, 5, 'Alternate sides'], ['frog', 60, 5], ['pigeon', 45, 5], ['couch', 45, 5], ['halfSplit', 40, 5], ['straddle', 45, 5, '', 60], ['spinalTwist', 40, 5], ['hamBand', 40, 5, '', 60], ['deepSquat', 60, 0]] },
      { t: 'Breathe', sub: 'Systema', r: [1, 1, 1], f: 1, i: [['breath', 120, 0]] },
    ],
  },
];

const PHASES = [
  { n: 'Build', tip: 'Find your weights and bands: finish every set with 3 reps left in the tank.' },
  { n: 'Push', tip: 'Add 1–2 reps per set, or a bit more weight or a thicker band.' },
  { n: 'Peak', tip: 'Heaviest week. Finish sets with 1 rep left. Jumps stay crisp.' },
  { n: 'Deload', tip: 'Recovery week: one round less, lighter weights. This is where you get stronger.' },
];

const DURS = [30, 60, 90];

// Swaps carry their own prescription (t); the slot's target only fits the planned exercise.
function resolve(id, place, bar) {
  const e = LIB[id];
  if (!e) throw new Error('Unknown exercise ' + id);
  const alt = place === 'home' ? !bar && e.nobar : e[place];
  return alt ? { ...LIB[alt], id: alt, swap: 1 } : { ...e, id };
}
const target = (it, e) => (e.swap ? e.t : it[3]) || '';

const spoken = (t) => (t || '').replace(/–/g, ' to ').replace(/·/g, ',').replace(/(\d) s\b/g, '$1 seconds');

// Expand a day into a flat timeline of intervals.
function build(day, place, dur, deload, bar) {
  const di = DURS.indexOf(dur);
  const blocks = [];
  for (const b of day.blocks) {
    const R = b.r[di] - (deload && !b.f && b.r[di] > 1 ? 1 : 0);
    const items = b.i.filter((it) => !it[4] || dur >= it[4]);
    if (R > 0 && items.length) blocks.push({ ...b, R, items });
  }
  const tl = [];
  blocks.forEach((b, bi) => {
    const letter = String.fromCharCode(65 + bi);
    const bt = [];
    for (let r = 1; r <= b.R; r++) {
      b.items.forEach((it, ii) => {
        const e = resolve(it[0], place, bar);
        const tg = target(it, e);
        const sides = e.s ? ['Left side', 'Right side'] : [null];
        // a per-side swap for a two-sided exercise splits the time instead of doubling it
        const d = e.s && !LIB[it[0]].s ? Math.ceil(it[1] / 10) * 5 : it[1];
        sides.forEach((sd, si) => {
          if (si) bt.push({ k: 'rest', d: 5, name: 'Switch sides', say: 'Switch sides.' });
          bt.push({
            k: 'work', d, id: e.id, name: e.n, side: sd, target: tg, cues: e.c, w: e.w,
            letter, block: b.t, round: r, rounds: b.R,
            say: si ? 'Go.' : `${e.n}${sd ? ', left side' : ''}. ${tg === 'Hold' ? `Hold ${d} seconds` : spoken(tg) || d + ' seconds'}.`,
          });
        });
        const lastItem = ii === b.items.length - 1;
        const rest = lastItem ? (r === b.R ? 0 : b.rr ?? it[2]) : it[2];
        if (rest > 0) bt.push({ k: 'rest', d: rest, name: lastItem ? 'Round rest' : 'Rest', letter, block: b.t });
      });
    }
    const secs = bt.reduce((s, x) => s + x.d, 0);
    const mins = Math.max(1, Math.round(secs / 60));
    const intro = bi === 0 ? 10 : 15;
    tl.push({ k: 'prep', d: intro, name: b.t, sub: b.sub, letter, block: b.t, rounds: b.R, say: `${bi === 0 ? '' : 'Next section. '}${letter}: ${b.t}. ${b.R > 1 ? b.R + ' rounds, ' : ''}about ${mins} minute${mins > 1 ? 's' : ''}.` });
    tl.push(...bt);
  });
  // fill "next up" on non-work intervals
  for (let i = tl.length - 1, next = null; i >= 0; i--) {
    const x = tl[i];
    if (x.k === 'work') { next = x; continue; }
    x.next = next;
    if (x.k === 'rest' && !x.say) x.say = x.d >= 10 ? `Rest ${x.d} seconds. Next: ${next.name}.` : `Next: ${next.name}.`;
  }
  const total = tl.reduce((s, x) => s + x.d, 0);
  tl[0].say = `${day.name}. ${Math.round(total / 60)} minutes. ` + tl[0].say;
  return { tl, blocks, total };
}

if (typeof module !== 'undefined') module.exports = { LIB, IMG, DAYS, PHASES, DURS, build, resolve, target };
