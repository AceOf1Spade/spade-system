/* SPADE SYSTEM V1 - Local-first single page app */
const STORAGE_KEY = "spadeSystemV3Genesis";
const VERSION = 1;
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const uid = (p="id") => `${p}_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
const money = n => `$${Number(n||0).toFixed(2)}`;
const clamp = (n,a,b)=>Math.min(Math.max(n,a),b);
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[m]));

const schedule = {
  1:[{name:"Live Sound",course:"MUSB 1371-001",start:"1:40 PM",end:"2:55 PM",location:"J. Longwith Radio/TV/Film 125"}],
  2:[
    {name:"Composition II",course:"ENGL 1302-047",start:"9:25 AM",end:"10:40 AM",location:"Gonzales Hall 201"},
    {name:"Introduction to Advertising",course:"COMM 2327-002",start:"12:15 PM",end:"1:30 PM",location:"J. Longwith Radio/TV/Film 202"},
    {name:"Solar System",course:"ASTR 1304-012",start:"1:40 PM",end:"2:55 PM",location:"Chemistry & Geology 004",startsOn:"2026-10-19"}
  ],
  3:[
    {name:"Live Sound",course:"MUSB 1371-001",start:"1:40 PM",end:"2:55 PM",location:"J. Longwith Radio/TV/Film 125"},
    {name:"Live Sound",course:"MUSB 1371-001",start:"3:05 PM",end:"3:55 PM",location:"J. Longwith Radio/TV/Film 125"}
  ],
  4:[
    {name:"Composition II",course:"ENGL 1302-047",start:"9:25 AM",end:"10:40 AM",location:"Gonzales Hall 201"},
    {name:"Introduction to Advertising",course:"COMM 2327-002",start:"12:15 PM",end:"1:30 PM",location:"J. Longwith Radio/TV/Film 202"},
    {name:"Solar System",course:"ASTR 1304-012",start:"1:40 PM",end:"2:55 PM",location:"Chemistry & Geology 004",startsOn:"2026-10-19"}
  ]
};

const skillDefs = {
  Strength:["Push-Ups","Pull-Ups","Dips","Core Strength","Weight Training","Explosive Power"],
  Agility:["Mobility","Flexibility","Speed","Coordination","Movement Flow"],
  Endurance:["Running","Cardio","Muscular Endurance","Recovery","Work Capacity"],
  Intellect:["Vocabulary","Grammar","Speaking","Typing","Computer Literacy","HTML","CSS","JavaScript","Web Design","Academics","Business","Finance","Music Theory"],
  Discipline:["Routines","Time Management","Focus","Consistency","Responsibility","Self-Control"],
  Creativity:["DJing","Music Production","Songwriting","Vocals","Design","Content Creation"],
  Charisma:["Conversation","Confidence","Networking","Sales","Performance","Leadership"],
  Combat:["Stance & Guard","Footwork","Jab","Cross","Hooks","Defense","Conditioning","Combinations"]
};

const questPool = {
  physical:[
    ["Hunter Training","Complete one focused strength-training session.","Normal",30,1,{strength:20,endurance:8,discipline:5}],
    ["Mobility Protocol","Complete at least 10 minutes of full-body mobility.","Easy",15,1,{agility:15,discipline:4}],
    ["Roadwork","Run or jog for at least 1 mile.","Normal",25,1,{endurance:18,agility:8}],
    ["Pulling Power","Complete 3 controlled sets of pull-ups or pull-up practice.","Normal",25,1,{strength:18,discipline:4}]
  ],
  intellect:[
    ["Scholar Session","Complete 25 minutes of focused studying or coursework.","Normal",20,1,{intellect:18,discipline:5}],
    ["Expand the Vocabulary","Learn 5 useful words and use each in a sentence.","Easy",15,1,{intellect:16}],
    ["Keyboard Training","Complete 10 minutes of focused typing practice.","Easy",15,1,{intellect:12,discipline:3}],
    ["Skill Study","Spend 20 focused minutes learning a useful concept.","Normal",20,1,{intellect:16}]
  ],
  creativity:[
    ["Creative Session","Spend 25 minutes creating music, writing, designing, or producing.","Normal",20,1,{creativity:20}],
    ["DJ Practice","Practice transitions, set building, or mixing for 20 minutes.","Normal",20,1,{creativity:18,discipline:4}],
    ["Eight Bars","Write at least 8 usable bars, lyrics, or song ideas.","Normal",20,1,{creativity:16,intellect:6}],
    ["Producer's Hour","Spend 30 focused minutes developing a song or beat.","Normal",25,1,{creativity:20,discipline:5}]
  ],
  wildcard:[
    ["Priority Target","Complete one important task you have been putting off.","Normal",20,1,{discipline:20}],
    ["Restore Order","Spend 15 focused minutes cleaning or organizing your space.","Easy",10,0,{discipline:12}],
    ["Professional Contact","Send one useful professional message, follow-up, or outreach.","Easy",15,1,{charisma:14,discipline:3}],
    ["Speak With Intent","Practice speaking clearly for 5 minutes without filler words.","Easy",15,1,{charisma:12,intellect:5}]
  ]
};

const integrityMessages = [
  "Record what happened. Earn what you claim.",
  "Progress only matters when it is real.",
  "No shortcuts today.",
  "Mastery requires proof.",
  "Consistency creates growth.",
  "Log completed work, not intended work.",
  "Your stats should reflect reality.",
  "Do the work first. Record it second."
];

const shadeMessages = [
  "Complete one priority objective before optional ones.",
  "One meaningful objective is worth more than five unfinished ones.",
  "Your strongest path is built through consistency.",
  "Choose one skill requirement and move it forward.",
  "Recovery counts when it is intentional.",
  "Handle the highest-priority deadline first."
];

const TRAINING_DIFFICULTIES=["Beginner","Intermediate","Hard","Very Hard","Expert"];

const exerciseLibrary = [
  {id:"incline_diamond_pushup",name:"Incline Diamond Push-Up",family:"Push",focus:"Chest / Triceps",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"pushup",name:"Push-Up",family:"Push",focus:"Chest / Triceps / Shoulders",difficulty:"Beginner",metric:"reps",target:12,sets:3,stat:"strength"},
  {id:"bench_dip",name:"Bench Dip",family:"Push",focus:"Triceps",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"straight_arm_side_plank_raise",name:"Straight-Arm Side Plank Raise",family:"Push",focus:"Shoulders / Core",difficulty:"Beginner",metric:"reps",target:8,sets:2,stat:"agility"},
  {id:"dumbbell_bench_press",name:"Dumbbell Bench Press",family:"Push",focus:"Chest",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"dumbbell_shoulder_press",name:"Dumbbell Shoulder Press",family:"Push",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:8,sets:3,stat:"strength"},
  {id:"dumbbell_lateral_raise",name:"Dumbbell Lateral Raise",family:"Push",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:10,sets:2,stat:"strength"},
  {id:"pike_pushup",name:"Pike Push-Up",family:"Push",focus:"Shoulders / Chest",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"strength",requires:["pushup"]},
  {id:"dip",name:"Dips",family:"Push",focus:"Chest / Triceps",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"strength",requires:["bench_dip"]},
  {id:"explosive_pushup",name:"Explosive Push-Up",family:"Push",focus:"Chest / Power",difficulty:"Intermediate",metric:"reps",target:5,sets:3,stat:"strength",requires:["pushup"]},
  {id:"wall_walk",name:"Wall Walk",family:"Push",focus:"Shoulders / Body Control",difficulty:"Intermediate",metric:"reps",target:3,sets:3,stat:"agility",requires:["pike_pushup"]},
  {id:"hindu_pushup",name:"Hindu Push-Up",family:"Push",focus:"Chest / Shoulders / Mobility",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"agility"},
  {id:"straight_bar_dip",name:"Straight Bar Dip",family:"Push",focus:"Chest / Triceps",difficulty:"Hard",metric:"reps",target:8,sets:3,stat:"strength",requires:["dip"]},
  {id:"archer_pushup",name:"Archer Push-Up",family:"Push",focus:"Chest / Unilateral Strength",difficulty:"Hard",metric:"reps",target:6,sets:3,stat:"strength",requires:["pushup","explosive_pushup"]},
  {id:"elevated_pike_pushup",name:"Elevated Pike Push-Up",family:"Push",focus:"Shoulders",difficulty:"Hard",metric:"reps",target:6,sets:3,stat:"strength",requires:["pike_pushup"]},
  {id:"handstand_pushup",name:"Handstand Push-Up",family:"Push",focus:"Shoulders / Upper Body",difficulty:"Very Hard",metric:"reps",target:3,sets:3,stat:"strength",requires:["wall_walk","elevated_pike_pushup"]},
  {id:"one_arm_pushup",name:"One-Arm Push-Up",family:"Push",focus:"Chest / Triceps / Core",difficulty:"Expert",metric:"reps",target:3,sets:3,stat:"strength",requires:["archer_pushup"]},

  {id:"passive_hang",name:"Passive Hang",family:"Pull",focus:"Grip / Shoulders",difficulty:"Beginner",metric:"seconds",target:30,sets:2,stat:"strength"},
  {id:"high_body_row",name:"High Body Row",family:"Pull",focus:"Back / Biceps",difficulty:"Beginner",metric:"reps",target:12,sets:3,stat:"strength"},
  {id:"db_single_arm_row",name:"Single-Arm Dumbbell Row",family:"Pull",focus:"Back",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"db_bicep_curl",name:"Dumbbell Bicep Curl",family:"Pull",focus:"Biceps",difficulty:"Beginner",metric:"reps",target:10,sets:2,stat:"strength"},
  {id:"hammer_curl",name:"Hammer Curl",family:"Pull",focus:"Biceps / Forearms",difficulty:"Beginner",metric:"reps",target:10,sets:2,stat:"strength"},
  {id:"low_body_row",name:"Low Body Row",family:"Pull",focus:"Back / Biceps",difficulty:"Intermediate",metric:"reps",target:10,sets:3,stat:"strength",requires:["high_body_row"]},
  {id:"pullup",name:"Pull-Up",family:"Pull",focus:"Back / Lats / Biceps",difficulty:"Intermediate",metric:"reps",target:5,sets:3,stat:"strength",requires:["high_body_row","passive_hang"]},
  {id:"chinup",name:"Chin-Up",family:"Pull",focus:"Biceps / Lats",difficulty:"Intermediate",metric:"reps",target:5,sets:3,stat:"strength",requires:["high_body_row"]},
  {id:"australian_face_pull",name:"Australian Face Pull",family:"Pull",focus:"Rear Delts / Upper Back",difficulty:"Intermediate",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"typewriter_pullup",name:"Typewriter Pull-Up",family:"Pull",focus:"Back / Control",difficulty:"Hard",metric:"reps",target:4,sets:3,stat:"strength",requires:["pullup"]},
  {id:"archer_pullup",name:"Archer Pull-Up",family:"Pull",focus:"Back / Unilateral Strength",difficulty:"Very Hard",metric:"reps",target:3,sets:3,stat:"strength",requires:["typewriter_pullup"]},
  {id:"front_lever_raise",name:"Front Lever Raise",family:"Pull",focus:"Lats / Core",difficulty:"Very Hard",metric:"reps",target:4,sets:3,stat:"strength",requires:["pullup"]},

  {id:"squat",name:"Bodyweight Squat",family:"Legs",focus:"Quads / Glutes",difficulty:"Beginner",metric:"reps",target:15,sets:3,stat:"strength"},
  {id:"reverse_lunge",name:"Reverse Lunge",family:"Legs",focus:"Quads / Glutes",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"glute_bridge",name:"Glute Bridge",family:"Legs",focus:"Glutes / Hamstrings",difficulty:"Beginner",metric:"reps",target:12,sets:3,stat:"strength"},
  {id:"calf_raise",name:"Calf Raise",family:"Legs",focus:"Calves",difficulty:"Beginner",metric:"reps",target:15,sets:3,stat:"strength"},
  {id:"goblet_squat",name:"Dumbbell Goblet Squat",family:"Legs",focus:"Quads / Glutes",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"db_rdl",name:"Dumbbell Romanian Deadlift",family:"Legs",focus:"Hamstrings / Glutes",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"jump_squat",name:"Jump Squat",family:"Legs",focus:"Explosive Legs",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"agility",requires:["squat"]},
  {id:"bulgarian_split_squat",name:"Bulgarian Split Squat",family:"Legs",focus:"Quads / Glutes",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"strength",requires:["reverse_lunge"]},
  {id:"single_leg_rdl",name:"Single-Leg Romanian Deadlift",family:"Legs",focus:"Hamstrings / Balance",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"agility",requires:["db_rdl"]},
  {id:"box_jump",name:"Box Jump",family:"Legs",focus:"Explosive Power",difficulty:"Intermediate",metric:"reps",target:5,sets:3,stat:"agility",requires:["squat"]},
  {id:"assisted_pistol",name:"Assisted Pistol Squat",family:"Legs",focus:"Single-Leg Strength",difficulty:"Hard",metric:"reps",target:6,sets:3,stat:"strength",requires:["bulgarian_split_squat"]},
  {id:"pistol_squat",name:"Pistol Squat",family:"Legs",focus:"Quads / Balance",difficulty:"Very Hard",metric:"reps",target:5,sets:3,stat:"strength",requires:["assisted_pistol"]},
  {id:"db_hip_thrust",name:"Dumbbell Hip Thrust",family:"Legs",focus:"Glutes / Hip Extension",difficulty:"Intermediate",metric:"reps",target:12,sets:3,stat:"strength",requires:["glute_bridge"]},
  {id:"single_leg_glute_bridge",name:"Single-Leg Glute Bridge",family:"Legs",focus:"Glutes / Hamstrings",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"strength",requires:["glute_bridge"]},
  {id:"side_lying_leg_raise",name:"Side-Lying Leg Raise",family:"Legs",focus:"Glute Medius / Hip Stability",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"agility"},
  {id:"wall_sit",name:"Wall Sit",family:"Legs",focus:"Quad Endurance",difficulty:"Intermediate",metric:"seconds",target:40,sets:3,stat:"endurance",requires:["squat"]},
  {id:"skater_jump",name:"Skater Jump",family:"Legs",focus:"Lateral Power / Balance",difficulty:"Intermediate",metric:"reps",target:6,sets:3,stat:"agility",requires:["reverse_lunge"]},
  {id:"broad_jump",name:"Broad Jump",family:"Legs",focus:"Horizontal Power",difficulty:"Intermediate",metric:"reps",target:3,sets:3,stat:"agility",requires:["squat"]},
  {id:"high_knees",name:"High Knees",family:"Conditioning",focus:"Leg Speed / Conditioning",difficulty:"Beginner",metric:"seconds",target:20,sets:3,stat:"endurance"},

  {id:"plank",name:"Plank",family:"Core",focus:"Core Stability",difficulty:"Beginner",metric:"seconds",target:30,sets:3,stat:"discipline"},
  {id:"dead_bug",name:"Dead Bug",family:"Core",focus:"Deep Core",difficulty:"Beginner",metric:"reps",target:8,sets:3,stat:"agility"},
  {id:"bird_dog",name:"Bird Dog",family:"Core",focus:"Core / Balance",difficulty:"Beginner",metric:"reps",target:8,sets:2,stat:"agility"},
  {id:"knee_raise",name:"Knee Raise",family:"Core",focus:"Lower Core",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"side_plank",name:"Side Plank",family:"Core",focus:"Obliques / Stability",difficulty:"Intermediate",metric:"seconds",target:25,sets:2,stat:"discipline",requires:["plank"]},
  {id:"russian_twist",name:"Russian Twist",family:"Core",focus:"Rotational Core",difficulty:"Intermediate",metric:"reps",target:16,sets:3,stat:"agility"},
  {id:"hollow_hold",name:"Hollow Body Hold",family:"Core",focus:"Total Core",difficulty:"Intermediate",metric:"seconds",target:20,sets:3,stat:"strength",requires:["plank"]},
  {id:"vup",name:"V-Up",family:"Core",focus:"Abs / Compression",difficulty:"Hard",metric:"reps",target:8,sets:3,stat:"strength",requires:["hollow_hold"]},
  {id:"lying_leg_raise",name:"Lying Leg Raise",family:"Core",focus:"Lower Core / Hip Flexors",difficulty:"Intermediate",metric:"reps",target:10,sets:3,stat:"strength",requires:["knee_raise"]},
  {id:"reverse_crunch",name:"Reverse Crunch",family:"Core",focus:"Lower Abs",difficulty:"Intermediate",metric:"reps",target:10,sets:3,stat:"strength",requires:["dead_bug"]},

  {id:"cat_cow",name:"Cat-Cow",family:"Mobility",focus:"Spine",difficulty:"Beginner",metric:"reps",target:8,sets:1,stat:"agility"},
  {id:"shoulder_cars",name:"Shoulder CARs",family:"Mobility",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility"},
  {id:"hip_9090",name:"90/90 Hip Switch",family:"Mobility",focus:"Hips",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility"},
  {id:"ankle_rocks",name:"Ankle Rocks",family:"Mobility",focus:"Ankles",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility"},
  {id:"worlds_greatest",name:"World's Greatest Stretch",family:"Mobility",focus:"Full Body",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility"},
  {id:"deep_squat_hold",name:"Deep Squat Hold",family:"Mobility",focus:"Hips / Ankles",difficulty:"Intermediate",metric:"seconds",target:30,sets:2,stat:"agility"},
  {id:"cossack_squat",name:"Cossack Squat",family:"Mobility",focus:"Hips / Adductors",difficulty:"Intermediate",metric:"reps",target:6,sets:2,stat:"agility",requires:["hip_9090"]},
  {id:"single_leg_stand",name:"Single-Leg Stand",family:"Balance",focus:"Balance",difficulty:"Beginner",metric:"seconds",target:30,sets:2,stat:"agility"},
  {id:"heel_toe_walk",name:"Heel-to-Toe Walk",family:"Balance",focus:"Dynamic Balance",difficulty:"Beginner",metric:"reps",target:15,sets:1,stat:"agility"},

  {id:"cable_row",name:"Cable Row",family:"Pull",focus:"Back / Biceps",difficulty:"Beginner",metric:"reps",target:12,sets:3,stat:"strength"},
  {id:"db_overhead_press",name:"Dumbbell Overhead Press",family:"Push",focus:"Shoulders / Triceps",difficulty:"Beginner",metric:"reps",target:8,sets:3,stat:"strength"},
  {id:"close_grip_pushup",name:"Close-Grip Push-Up",family:"Push",focus:"Triceps / Chest",difficulty:"Intermediate",metric:"reps",target:10,sets:2,stat:"strength",requires:["pushup"]},
  {id:"slow_pullup_negative",name:"Slow Pull-Up Negative",family:"Pull",focus:"Back / Eccentric Strength",difficulty:"Intermediate",metric:"reps",target:2,sets:2,stat:"strength",requires:["passive_hang"]},
  {id:"hollow_rock",name:"Hollow Rock",family:"Core",focus:"Core Control",difficulty:"Intermediate",metric:"reps",target:10,sets:2,stat:"strength",requires:["plank"]},

  {id:"jumping_jacks",name:"Jumping Jacks",family:"Conditioning",focus:"Cardio",difficulty:"Beginner",metric:"seconds",target:45,sets:3,stat:"endurance"},
  {id:"mountain_climbers",name:"Mountain Climbers",family:"Conditioning",focus:"Cardio / Core",difficulty:"Beginner",metric:"seconds",target:30,sets:3,stat:"endurance"},
  {id:"steady_jog",name:"Steady Jog / Run",family:"Conditioning",focus:"Aerobic Base",difficulty:"Beginner",metric:"minutes",target:10,sets:1,stat:"endurance"},
  {id:"burpee",name:"Burpees",family:"Conditioning",focus:"Full Body",difficulty:"Intermediate",metric:"reps",target:8,sets:3,stat:"endurance"},
  {id:"sprint_interval",name:"Sprint Intervals",family:"Conditioning",focus:"Anaerobic Power",difficulty:"Hard",metric:"seconds",target:20,sets:6,stat:"endurance",requires:["steady_jog"]},
  {id:"bag_jab",name:"Heavy Bag: Jab Only",family:"Combat",focus:"Jab Mechanics",difficulty:"Beginner",metric:"seconds",target:60,sets:3,stat:"agility"},
  {id:"bag_fixed_punch",name:"Heavy Bag: Fixed Punch Drill",family:"Combat",focus:"Technique",difficulty:"Beginner",metric:"seconds",target:60,sets:3,stat:"agility"},
  {id:"bag_12_exit",name:"Heavy Bag: 1-2, Exit, Re-Enter",family:"Combat",focus:"Footwork / Range",difficulty:"Intermediate",metric:"seconds",target:90,sets:3,stat:"agility",requires:["bag_jab"]},
  {id:"bag_slip_combo",name:"Heavy Bag: Punches + Slips",family:"Combat",focus:"Defense / Head Movement",difficulty:"Intermediate",metric:"seconds",target:90,sets:3,stat:"agility",requires:["bag_jab"]},
  {id:"bag_stepback_counter",name:"Heavy Bag: Step-Back Counter",family:"Combat",focus:"Defense / Countering",difficulty:"Hard",metric:"seconds",target:90,sets:3,stat:"agility",requires:["bag_12_exit","bag_slip_combo"]},
  {id:"bag_feint_counter",name:"Heavy Bag: Feint, Attack, Defend, Counter",family:"Combat",focus:"Decision Making",difficulty:"Very Hard",metric:"seconds",target:120,sets:3,stat:"agility",requires:["bag_stepback_counter"]}
];

const WEEKLY_TRAINING_PROTOCOL = {
  0:{name:"Recovery · Full Body C available as Sunday alternative",families:["Mobility"],intensity:"Recovery"},
  1:{name:"Optional Core + Mobility",families:["Core","Mobility"],intensity:"Recovery"},
  2:{name:"Full Body A · Strength + Core Focus",families:["Push","Pull","Legs","Core"],intensity:"Normal"},
  3:{name:"Dedicated Rest Day",families:["Mobility"],intensity:"Recovery"},
  4:{name:"Full Body B · Calisthenics + Mobility",families:["Pull","Push","Legs","Core","Mobility"],intensity:"Control"},
  5:{name:"Optional Core + Mobility",families:["Core","Mobility"],intensity:"Recovery"},
  6:{name:"Full Body C · Strength + Athleticism",families:["Push","Pull","Legs","Core","Combat"],intensity:"Normal"}
};

// Structured templates preserve the user's training split and session sequence.
// Exercises are never silently replaced by an unrelated family just to fill slots.
const SPADE_STRUCTURED_DAYS = {
  4:[
    ["Warm-Up",[["warm_easy_cardio",1,120],["warm_arm_circles",1,10],["warm_scapular_pullup",1,8],["warm_squats",1,10]]],
    ["Pull · V-Taper",[["pullup",3,4],["chinup",3,4],["high_body_row",3,10],["australian_face_pull",2,10]]],
    ["Push · Shoulders + Chest",[["pushup",3,12],["pike_pushup",3,6],["dip",3,6],["wall_walk",2,3]]],
    ["Legs · Bodyweight Control",[["squat",3,12],["reverse_lunge",2,8],["glute_bridge",2,12],["calf_raise",2,15]]],
    ["Skills · Control + Balance",[["passive_hang",2,30],["single_leg_stand",2,30]]],
    ["Inside · Mobility",[["shoulder_cars",1,5],["thoracic_rotations",1,6],["cat_cow",1,8],["hip_9090",1,10],["cossack_squat",2,6],["deep_squat_hold",1,30],["ankle_rocks",1,10]]],
    ["Inside · Core",[["knee_raise",3,10],["dead_bug",2,8],["side_plank",2,25],["hollow_hold",2,20]]],
    ["Cooldown",[["cool_chest",1,30],["cool_lat",1,30],["cool_hip",1,30],["cool_hamstring",1,30],["cool_breath",1,5]]]
  ],
  5:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10],["warm_squats",1,10],["warm_scapular_pullup",1,8],["warm_pushup",1,8]]],
    ["Upper Body Strength",[["pullup",4,5],["dumbbell_bench_press",4,10],["db_chest_supported_row",4,10],["db_overhead_press",4,8],["dip",4,8]]],
    ["Strength Accessories",[["hammer_curl",3,10],["dumbbell_lateral_raise",3,10],["db_rdl",3,10],["goblet_squat",3,10]]],
    ["Athletic Finisher",[["explosive_pushup",2,5],["jump_squat",2,5],["bag_open_round",2,45]]],
    ["Inside · Mobility",[["neck_turns",1,5],["shoulder_cars",1,5],["thoracic_rotations",1,6],["cat_cow",1,8],["hip_cars",1,5],["hip_9090",1,10],["frog_rocks",1,10],["deep_squat_hold",1,30],["ankle_rocks",1,10]]],
    ["Inside · Core",[["lying_leg_raise",3,10],["dead_bug",3,8],["side_plank",3,25],["reverse_crunch",3,10],["hollow_hold",3,20]]],
    ["Cooldown",[["cool_chest",1,30],["cool_lat",1,30],["cool_hip",1,30],["cool_hamstring",1,30],["cool_frog",1,45],["cool_breath",1,5]]]
  ],
  6:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10],["warm_hip_circles",1,10]]],
    ["Conditioning",[["steady_jog",1,10],["jumping_jacks",3,45],["mountain_climbers",3,30]]],
    ["Boxing · Technique",[["bag_jab",2,45],["bag_fixed_punch",3,60],["bag_12_exit",3,60],["bag_slip_combo",3,60]]],
    ["Inside · Mobility",[["shoulder_cars",1,5],["hip_9090",1,10],["cat_cow",1,8]]],
    ["Inside · Core",[["plank",3,30],["dead_bug",2,8]]],
    ["Cooldown",[["cool_shoulder",1,30],["cool_hip",1,30],["cool_breath",1,5]]]
  ]
};

// V1.6: weekly templates are editable per device and preserved in the existing save.
const SPADE_WEEKLY_DEFAULTS = {
  0:[["Recovery Walk / Mobility",[["warm_easy_cardio",1,600],["cat_cow",1,8],["hip_9090",1,10],["cool_breath",1,5]]]],
  1:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10],["warm_scapular_pullup",1,8],["warm_pushup",1,8]]],
    ["Upper Body Strength",[["pullup",3,5],["pushup",3,12],["db_chest_supported_row",3,10],["db_overhead_press",3,8],["dip",3,8]]],
    ["Conditioning",[["steady_jog",1,10],["bag_open_round",2,45]]],
    ["Inside · Mobility",[["shoulder_cars",1,5],["thoracic_rotations",1,6],["hip_9090",1,10],["ankle_rocks",1,10]]],
    ["Inside · Core",[["dead_bug",3,8],["knee_raise",3,10],["side_plank",2,25]]],
    ["Cooldown",[["cool_chest",1,30],["cool_lat",1,30],["cool_breath",1,5]]]
  ],
  2:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_leg_swings",1,10],["warm_hip_circles",1,10],["warm_squats",1,10]]],
    ["Lower Body Strength",[["goblet_squat",3,10],["db_rdl",3,10],["bulgarian_split_squat",3,8],["glute_bridge",3,12],["calf_raise",3,15]]],
    ["Leg Accessories",[["reverse_lunge",2,10],["wall_sit",2,40]]],
    ["Inside · Mobility",[["hip_9090",1,10],["cat_cow",1,8],["ankle_rocks",1,10]]],
    ["Inside · Core",[["plank",3,30],["dead_bug",3,8]]],
    ["Cooldown",[["cool_hip",1,30],["cool_hamstring",1,30],["cool_breath",1,5]]]
  ],
  3:[["Recovery",[["cat_cow",1,8],["hip_9090",1,10],["shoulder_cars",1,5],["cool_breath",1,5]]]]
};
Object.assign(SPADE_STRUCTURED_DAYS,SPADE_WEEKLY_DEFAULTS);

// V1.8: time-efficient, full-body and career-friendly defaults. Custom templates win.
const SPADE_EFFICIENT_TEMPLATES={
  0:[["Optional Recovery",[["cat_cow",1,8],["hip_9090",1,10],["cool_breath",1,5]]]],
  1:[["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10]]],["Pull · V-Taper",[["pullup",3,5],["db_chest_supported_row",3,10]]],["Push · Shoulders + Chest",[["dumbbell_bench_press",3,10],["db_overhead_press",2,10]]],["Inside · Core",[["bench_garhammer",3,10],["side_plank",2,25]]],["Inside · Mobility",[["shoulder_cars",1,5],["thoracic_rotations",1,6],["hip_9090",1,10]]],["Cooldown",[["cool_lat",1,30],["cool_breath",1,5]]]],
  2:[["Warm-Up",[["warm_easy_cardio",1,180],["warm_leg_swings",1,10]]],["Lower Body Strength",[["goblet_squat",3,10],["db_rdl",3,10],["bulgarian_split_squat",2,8],["calf_raise",2,15]]],["Inside · Core",[["dead_bug",2,8],["side_plank",2,25]]],["Inside · Mobility",[["hip_9090",1,10],["ankle_rocks",1,10]]],["Cooldown",[["cool_hamstring",1,30],["cool_breath",1,5]]]],
  3:[["Recovery",[["cat_cow",1,8],["shoulder_cars",1,5],["hip_9090",1,10],["cool_breath",1,5]]]],
  4:[["Warm-Up",[["warm_easy_cardio",1,180],["warm_scapular_pullup",1,8],["warm_arm_circles",1,10]]],["Pull · V-Taper",[["pullup",3,5],["db_chest_supported_row",2,10]]],["Push · Shoulders + Chest",[["pushup",3,10],["pike_pushup",2,8]]],["Legs · Bodyweight Control",[["squat",2,12],["reverse_lunge",2,8]]],["Skills · Control + Balance",[["passive_hang",2,20]]],["Inside · Core",[["knee_raise",3,8],["hollow_hold",2,20]]],["Inside · Mobility",[["shoulder_cars",1,5],["thoracic_rotations",1,6],["hip_cars",1,5],["hip_9090",1,10],["frog_rocks",1,10]]],["Cooldown",[["cool_lat",1,30],["cool_hip",1,30]]]],
  5:[["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10]]],["Upper Body Strength",[["dumbbell_bench_press",3,10],["db_chest_supported_row",2,10],["db_overhead_press",2,8]]],["Strength Accessories",[["db_rdl",2,10],["goblet_squat",2,10]]],["Inside · Core",[["bench_reverse_crunch",3,12],["side_plank",2,25]]],["Inside · Mobility",[["cat_cow",1,8],["hip_9090",1,10]]],["Cooldown",[["cool_chest",1,30],["cool_breath",1,5]]]],
  6:[["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10]]],["Boxing · Technique",[["bag_jab",2,45],["bag_open_round",3,60]]],["Conditioning",[["jumping_jacks",2,45]]],["Inside · Mobility",[["shoulder_cars",1,5],["hip_9090",1,10]]],["Cooldown",[["cool_shoulder",1,30],["cool_breath",1,5]]]]
};
Object.assign(SPADE_STRUCTURED_DAYS,SPADE_EFFICIENT_TEMPLATES);
const SPADE_TRAINING_MINUTES={0:10,1:45,2:40,3:10,4:50,5:40,6:30};
// V1.9: Three nonconsecutive full-body sessions, with flexible event-day swaps.
// Rest-day custom templates are retained in the save but not used as hard workouts.
const SPADE_THREE_DAY_TEMPLATES={
  0:[["Optional Recovery",[["cat_cow",1,8],["hip_9090",1,10],["cool_breath",1,5]]]],
  1:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10]]],
    ["Pull · V-Taper",[["pullup",3,5],["db_chest_supported_row",2,10]]],
    ["Push · Shoulders + Chest",[["dumbbell_bench_press",3,10],["db_overhead_press",2,10]]],
    ["Legs · Strength",[["goblet_squat",3,10],["db_rdl",2,10]]],
    ["Inside · Core",[["bench_garhammer",2,10],["side_plank",2,25]]],
    ["Inside · Mobility",[["shoulder_cars",1,5],["hip_9090",1,10]]],
    ["Cooldown",[["cool_breath",1,5]]]
  ],
  2:[["Optional Mobility",[["shoulder_cars",1,5],["hip_9090",1,10],["cool_breath",1,5]]]],
  3:[["Rest / Optional Gentle Mobility",[["cat_cow",1,8],["cool_breath",1,5]]]],
  4:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_scapular_pullup",1,8]]],
    ["Pull · V-Taper",[["pullup",3,5],["db_chest_supported_row",2,10]]],
    ["Push · Shoulders + Chest",[["pushup",3,10],["pike_pushup",2,8]]],
    ["Legs · Bodyweight Control",[["squat",3,12],["reverse_lunge",2,8]]],
    ["Skills · Control + Balance",[["passive_hang",2,20]]],
    ["Inside · Core",[["knee_raise",2,10],["hollow_hold",2,20]]],
    ["Inside · Mobility",[["shoulder_cars",1,5],["hip_cars",1,5],["hip_9090",1,10],["frog_rocks",1,10]]],
    ["Cooldown",[["cool_lat",1,30]]]
  ],
  5:[["Optional Mobility",[["cat_cow",1,8],["hip_9090",1,10],["cool_breath",1,5]]]],
  6:[
    ["Warm-Up",[["warm_easy_cardio",1,180],["warm_arm_circles",1,10]]],
    ["Legs · Strength",[["goblet_squat",3,10],["db_rdl",2,10]]],
    ["Pull · V-Taper",[["chinup",3,5],["db_chest_supported_row",2,10]]],
    ["Push · Shoulders + Chest",[["dumbbell_bench_press",3,10],["dumbbell_lateral_raise",2,12]]],
    ["Inside · Core",[["bench_reverse_crunch",2,12],["side_plank",2,25]]],
    ["Athletic Finisher",[["bag_open_round",2,45]]],
    ["Inside · Mobility",[["thoracic_rotations",1,6],["hip_9090",1,10]]],
    ["Cooldown",[["cool_breath",1,5]]]
  ]
};
Object.assign(SPADE_STRUCTURED_DAYS,SPADE_THREE_DAY_TEMPLATES);
Object.assign(SPADE_TRAINING_MINUTES,{0:10,1:50,2:10,3:10,4:50,5:10,6:45});
// V2.0: Tuesday/Thursday/Saturday strength, Sunday alternate, optional short core Monday/Friday.
SPADE_STRUCTURED_DAYS[2]=JSON.parse(JSON.stringify(SPADE_THREE_DAY_TEMPLATES[1]));
// V2.0.1: Tuesday is a true full-body day with an extra, focused abdominal block.
// Three movements cover pelvic curl and lateral trunk stability without needing a decline bench.
SPADE_STRUCTURED_DAYS[2]=SPADE_STRUCTURED_DAYS[2].map(([phase,entries])=>
  phase==="Inside · Core"?["Inside · Core Focus",[["bench_garhammer",3,10],["bench_reverse_crunch",2,12],["side_plank",2,25]]]:[phase,entries]
);

SPADE_STRUCTURED_DAYS[1]=[["Optional Core",[["bench_garhammer",2,10],["side_plank",2,25]]],["Mobility",[["hip_9090",1,10],["shoulder_cars",1,5]]]];
SPADE_STRUCTURED_DAYS[5]=[["Optional Core",[["bench_reverse_crunch",2,12],["dead_bug",2,8]]],["Mobility",[["thoracic_rotations",1,6],["hip_9090",1,10]]]];
SPADE_STRUCTURED_DAYS[0]=[["Recovery / Easy Mobility",[["cat_cow",1,8],["hip_9090",1,10],["cool_breath",1,5]]]];
Object.assign(SPADE_TRAINING_MINUTES,{0:10,1:12,2:50,5:12});
// Side/hip specialization: rotate, rather than stack every oblique movement.
// Existing saved custom templates remain untouched; Restore Default to opt into these.
SPADE_STRUCTURED_DAYS[2]=SPADE_STRUCTURED_DAYS[2].map(([phase,entries])=>
  phase==="Inside · Core Focus"?[phase,[["bench_garhammer",3,10],["bench_reverse_crunch",2,12],["side_plank_hip_lift",2,10]]]:[phase,entries]
);
SPADE_STRUCTURED_DAYS[4]=SPADE_STRUCTURED_DAYS[4].map(([phase,entries])=>
  phase==="Inside · Core"?[phase,[["knee_raise",2,10],["suitcase_carry",2,30]]]:[phase,entries]
);
SPADE_STRUCTURED_DAYS[6]=SPADE_STRUCTURED_DAYS[6].map(([phase,entries])=>
  phase==="Inside · Core"?[phase,[["bench_reverse_crunch",2,12],["side_plank",2,25]]]:
  phase==="Inside · Mobility"?[phase,[["side_lying_hip_raise",2,12],...entries]]:[phase,entries]
);
SPADE_STRUCTURED_DAYS[1]=[["Optional Sides + Hips",[["side_plank_hip_lift",2,10],["side_lying_hip_raise",2,12]]],["Mobility",[["hip_9090",1,10]]]];
SPADE_STRUCTURED_DAYS[5]=[["Optional Core + Control",[["dead_bug",2,8],["standing_knee_elbow",2,10]]],["Mobility",[["thoracic_rotations",1,6]]]];
const SPADE_LIFT_DAYS=[2,4,6];
const SPADE_SESSION_NAMES={2:"Full Body A · Strength + Core Focus",4:"Full Body B · Calisthenics + Mobility",6:"Full Body C · Strength + Athleticism"};
const SPADE_WEEKDAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function weeklyTemplates(){
  ensureTraining();
  if(!data.training.weeklyTemplates || typeof data.training.weeklyTemplates!=="object")data.training.weeklyTemplates={};
  return data.training.weeklyTemplates;
}
function templateForDay(day){
  const saved=weeklyTemplates()[day];
  return SPADE_LIFT_DAYS.includes(Number(day))&&Array.isArray(saved)?saved:SPADE_STRUCTURED_DAYS[day];
}
function templateCatalog(){
  return [...exerciseLibrary,...Object.values(TRAINING_PHASE_LIBRARY).flat()]
    .filter((e,i,a)=>a.findIndex(x=>x.id===e.id)===i)
    .sort((a,b)=>a.name.localeCompare(b.name));
}
function openWeeklyTemplateEditor(day=new Date().getDay()){
  day=Number(day);
  const groups=templateForDay(day);
  const catalog=templateCatalog();
  const options=catalog.map(e=>`<option value="${esc(e.id)}">${esc(e.name)} · ${esc(e.family)}${isExerciseUnlocked(e)?"":" (locked)"}</option>`).join("");
  openModal("Weekly Training Templates",`
    <p class="meta">Edit your plan without changing completed workout history. V2.0.2 defaults use full-body strength on Tuesday, Thursday, and Saturday (or Sunday as a replacement). Monday and Friday offer optional short core. Saved custom templates remain yours. Old Tuesday customizations may still reflect the previous lower-body plan; tap Restore Default for Tuesday to switch. Changes apply to newly generated sessions, not the workout already in progress.</p>
    <div class="card-actions">${SPADE_WEEKDAYS.map((name,i)=>`<button class="${i===day?"primary-btn":"secondary-btn"}" data-template-day="${i}">${name.slice(0,3)}</button>`).join("")}</div>
    <div class="list-card"><strong>${SPADE_WEEKDAYS[day]} · ${esc(WEEKLY_TRAINING_PROTOCOL[day].name)}</strong><p class="meta">${day===3?"Rest day: optional easy recovery only.":day===0?"Optional recovery only.":"Training order follows the phases below."}</p></div>
    <div class="list-stack">${groups.map(([phase,entries],gi)=>`
      <section class="list-card">
        <div class="row-between"><strong>${esc(phase)}</strong><button class="secondary-btn" data-template-remove-phase="${day}|${gi}">Remove phase</button></div>
        ${entries.map(([id,sets,target],ei)=>{
          const item=catalog.find(e=>e.id===id);
          return `<div class="template-edit-row" style="margin:10px 0;padding:10px;border:1px solid #383340;border-radius:12px">
            <label class="meta">Exercise</label><select data-template-exercise="${gi}|${ei}" style="width:100%;padding:10px;border-radius:8px;background:#191720;color:white">${item?`<option value="${esc(id)}">${esc(item.name)}</option>`:`<option value="${esc(id)}">${esc(id)} (missing)</option>`}${options}</select>
            <div style="display:flex;gap:8px;margin-top:8px"><label style="flex:1">Sets<input type="number" min="1" max="10" value="${sets}" data-template-sets="${gi}|${ei}" style="width:100%"></label><label style="flex:1">Target<input type="number" min="1" max="3600" value="${target}" data-template-target="${gi}|${ei}" style="width:100%"></label></div>
            <button class="secondary-btn" data-template-remove="${gi}|${ei}" style="margin-top:8px">Remove exercise</button>
          </div>`;
        }).join("")}
        <button class="secondary-btn" data-template-add="${gi}">+ Add exercise</button>
      </section>`).join("")}</div>
    <div class="card-actions"><button class="secondary-btn" data-template-add-phase>+ Add phase</button><button class="primary-btn" data-template-save>Save ${SPADE_WEEKDAYS[day]} Template</button><button class="secondary-btn" data-template-reset>Restore Default</button></div>
  `,"WEEKLY PROGRAM");
  const modal=document.querySelector('[data-template-save]');
  if(modal)modal.dataset.templateSave=String(day);
  for(const el of document.querySelectorAll('[data-template-day],[data-template-add-phase],[data-template-reset]'))el.dataset.editingDay=String(day);
}
function readTemplateEditor(day){
  const groups=JSON.parse(JSON.stringify(templateForDay(day)));
  document.querySelectorAll("[data-template-exercise]").forEach(el=>{
    const [gi,ei]=el.dataset.templateExercise.split("|").map(Number);
    if(groups[gi]?.[1]?.[ei])groups[gi][1][ei][0]=el.value;
  });
  document.querySelectorAll("[data-template-sets]").forEach(el=>{
    const [gi,ei]=el.dataset.templateSets.split("|").map(Number);
    if(groups[gi]?.[1]?.[ei])groups[gi][1][ei][1]=Math.max(1,Math.min(10,Number(el.value)||1));
  });
  document.querySelectorAll("[data-template-target]").forEach(el=>{
    const [gi,ei]=el.dataset.templateTarget.split("|").map(Number);
    if(groups[gi]?.[1]?.[ei])groups[gi][1][ei][2]=Math.max(1,Math.min(3600,Number(el.value)||1));
  });
  return groups;
}
function persistTemplate(day,groups){
  weeklyTemplates()[day]=groups;
  save();
  openWeeklyTemplateEditor(day);
}
const SPADE_EXTRA_MOVEMENTS = [
  {id:"warm_scapular_pullup",name:"Scapular Pull-Ups",family:"Warm-Up",focus:"Shoulder Blades / Lats",difficulty:"Beginner",metric:"reps",target:8,sets:1,stat:"agility",simple:true},
  {id:"warm_pushup",name:"Easy Push-Ups",family:"Warm-Up",focus:"Upper Body Activation",difficulty:"Beginner",metric:"reps",target:8,sets:1,stat:"strength",simple:true},
  {id:"bag_open_round",name:"Heavy Bag: Mixed Combinations",family:"Combat",focus:"Jab / Cross / Hooks / Movement",difficulty:"Beginner",metric:"seconds",target:45,sets:2,stat:"agility"},
  {id:"db_chest_supported_row",name:"Chest-Supported Dumbbell Row",family:"Pull",focus:"Mid Back / Lats",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength"},
  {id:"neck_turns",name:"Neck Turns + Side Tilts",family:"Mobility",focus:"Neck",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility"},
  {id:"thoracic_rotations",name:"Thoracic Rotations",family:"Mobility",focus:"Upper Back",difficulty:"Beginner",metric:"reps",target:6,sets:1,stat:"agility"},
  {id:"hip_cars",name:"Hip CARs",family:"Mobility",focus:"Hip Control",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility"},
  {id:"frog_rocks",name:"Frog Stretch Rocks",family:"Mobility",focus:"Hip Adductors",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility"},
  {id:"cool_hamstring",name:"Hamstring Stretch",family:"Cooldown",focus:"Hamstrings",difficulty:"Beginner",metric:"seconds",target:30,sets:1,stat:"agility",simple:true}
];

const SPADE_BENCH_CORE=[
 {id:"bench_garhammer",name:"Flat-Bench Garhammer Raise",family:"Core",focus:"Abdominal Pelvic Curl",difficulty:"Beginner",metric:"reps",target:10,sets:3,stat:"strength",notes:"Hold bench securely; curl hips upward without swinging."},
 {id:"bench_reverse_crunch",name:"Flat-Bench Reverse Crunch",family:"Core",focus:"Abdominals / Pelvic Control",difficulty:"Beginner",metric:"reps",target:12,sets:3,stat:"strength",notes:"Bend knees and roll pelvis upward; lower slowly."}
];
// V2.0.4: obliques, anti-lateral flexion and outer-hip stability.
// These improve strength and control, not targeted fat loss.
const SPADE_LATERAL_CORE=[
 {id:"side_plank_hip_lift",name:"Side Plank Hip Lifts",family:"Core",focus:"Obliques / Lateral Trunk",difficulty:"Beginner",metric:"reps",target:10,sets:2,stat:"strength",notes:"Elbow under shoulder. Raise and lower hips slowly; count reps per side."},
 {id:"suitcase_carry",name:"Single-Dumbbell Suitcase Carry",family:"Core",focus:"Obliques / Grip / Anti-Side-Bend",difficulty:"Beginner",metric:"seconds",target:30,sets:2,stat:"strength",notes:"Hold one dumbbell, walk tall without leaning. Complete time on each side; use a safe clear path."},
 {id:"side_lying_hip_raise",name:"Side-Lying Leg Raise",family:"Legs",focus:"Outer Hip / Glute Medius",difficulty:"Beginner",metric:"reps",target:12,sets:2,stat:"strength",notes:"Lie on side and lift top leg slowly; keep pelvis stacked. Reps per side."},
 {id:"standing_knee_elbow",name:"Standing Cross-Body Knee-to-Elbow",family:"Core",focus:"Dynamic Obliques / Coordination",difficulty:"Beginner",metric:"reps",target:10,sets:2,stat:"agility",notes:"Move slowly without yanking neck or twisting forcefully; count per side."}
];
exerciseLibrary.push(...SPADE_LATERAL_CORE.filter(ex=>!exerciseLibrary.some(e=>e.id===ex.id)));
exerciseLibrary.push(...SPADE_BENCH_CORE.filter(ex=>!exerciseLibrary.some(e=>e.id===ex.id)));
exerciseLibrary.push(...SPADE_EXTRA_MOVEMENTS.filter(ex=>!exerciseLibrary.some(e=>e.id===ex.id)));

const TRAINING_PHASE_LIBRARY = {
  upperWarmup:[
    {id:"warm_arm_circles",name:"Arm Circles",family:"Warm-Up",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility",simple:true},
    {id:"warm_shoulder_cars",name:"Shoulder CARs",family:"Warm-Up",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility",simple:true},
    {id:"warm_thoracic_rotations",name:"Thoracic Rotations",family:"Warm-Up",focus:"Upper Back",difficulty:"Beginner",metric:"reps",target:6,sets:1,stat:"agility",simple:true},
    {id:"warm_cat_cow",name:"Cat-Cow",family:"Warm-Up",focus:"Spine",difficulty:"Beginner",metric:"reps",target:8,sets:1,stat:"agility",simple:true},
    {id:"warm_jumping_jacks",name:"Easy Jumping Jacks",family:"Warm-Up",focus:"Raise Heart Rate",difficulty:"Beginner",metric:"seconds",target:45,sets:1,stat:"endurance",simple:true}
  ],
  lowerWarmup:[
    {id:"warm_easy_cardio",name:"Easy Walk / Jog",family:"Warm-Up",focus:"Raise Heart Rate",difficulty:"Beginner",metric:"seconds",target:120,sets:1,stat:"endurance",simple:true},
    {id:"warm_leg_swings",name:"Leg Swings",family:"Warm-Up",focus:"Hips / Hamstrings",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility",simple:true},
    {id:"warm_hip_circles",name:"Hip Circles",family:"Warm-Up",focus:"Hips",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility",simple:true},
    {id:"warm_squats",name:"Easy Bodyweight Squats",family:"Warm-Up",focus:"Legs",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"strength",simple:true},
    {id:"warm_reverse_lunges",name:"Easy Reverse Lunges",family:"Warm-Up",focus:"Hips / Legs",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility",simple:true},
    {id:"warm_ankle_rocks",name:"Ankle Rocks",family:"Warm-Up",focus:"Ankles",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility",simple:true}
  ],
  fullWarmup:[
    {id:"warm_jacks_full",name:"Easy Jumping Jacks",family:"Warm-Up",focus:"Raise Heart Rate",difficulty:"Beginner",metric:"seconds",target:45,sets:1,stat:"endurance",simple:true},
    {id:"warm_shoulder_full",name:"Shoulder CARs",family:"Warm-Up",focus:"Shoulders",difficulty:"Beginner",metric:"reps",target:5,sets:1,stat:"agility",simple:true},
    {id:"warm_hip_full",name:"90/90 Hip Switches",family:"Warm-Up",focus:"Hips",difficulty:"Beginner",metric:"reps",target:10,sets:1,stat:"agility",simple:true}
  ],
  cooldown:[
    {id:"cool_chest",name:"Chest Stretch",family:"Cooldown",focus:"Chest",difficulty:"Beginner",metric:"seconds",target:30,sets:1,stat:"agility",simple:true},
    {id:"cool_shoulder",name:"Shoulder Stretch",family:"Cooldown",focus:"Shoulders",difficulty:"Beginner",metric:"seconds",target:30,sets:1,stat:"agility",simple:true},
    {id:"cool_lat",name:"Lat Stretch",family:"Cooldown",focus:"Back / Lats",difficulty:"Beginner",metric:"seconds",target:30,sets:1,stat:"agility",simple:true},
    {id:"cool_hip",name:"Hip Flexor Stretch",family:"Cooldown",focus:"Hips",difficulty:"Beginner",metric:"seconds",target:30,sets:1,stat:"agility",simple:true},
    {id:"cool_frog",name:"Frog Stretch",family:"Cooldown",focus:"Hips / Adductors",difficulty:"Beginner",metric:"seconds",target:45,sets:1,stat:"agility",simple:true},
    {id:"cool_breath",name:"Slow Deep Breaths",family:"Cooldown",focus:"Recovery",difficulty:"Beginner",metric:"breaths",target:5,sets:1,stat:"discipline",simple:true}
  ]
};



const defaultData = {
  version:VERSION,
  player:{name:"SPADE",title:"The Creator",level:1,xp:0,requiredXP:100,rank:"E-Rank",coins:0},
  body:{heightFeet:5,heightInches:9,weight:148.3,goal:"Lean Athletic",history:[]},
  finance:{accounts:[{id:"applecash",name:"Apple Cash",type:"cash",balance:0}],transactions:[],goals:[],savingsFloor:0},
  companion:{name:"SHADE",stage:"Dormant",bond:0,mood:"Focused",cosmetics:["Default Mark"],equipped:["Default Mark"]},
  daily:{date:null,focus:"Balanced",quests:[],integrity:null,recommendation:null,clearAwarded:false},
  stats:{strength:{level:1,xp:0},agility:{level:1,xp:0},endurance:{level:1,xp:0},intellect:{level:1,xp:0},discipline:{level:1,xp:0},creativity:{level:1,xp:0},charisma:{level:1,xp:0}},
  skills:{},
  weekly:{weekKey:null,quests:[]},
  customQuests:[],
  questHistory:[],
  bosses:[],
  bossSystem:{lastRollDate:null,pity:0,lastSpawnDate:null,defeatedSystemBosses:0},
  dungeons:[],
  goals:[
    {id:"artist",name:"Become a Complete Artist",type:"milestone",progress:0,status:"Primary"},
    {id:"athlete",name:"Become a Stronger Athlete",type:"milestone",progress:0,status:"Active"},
    {id:"school",name:"Finish School Strong",type:"milestone",progress:0,status:"Primary"},
    {id:"savings",name:"Build Savings",type:"numeric",current:0,target:10000,status:"Primary"}
  ],
  arcs:[
    {id:"artistArc",name:"The Artist Path",progress:0,chapters:["Foundations","Songwriter","Recording Artist","Performer"],boss:"First Original Live Performance"},
    {id:"developerArc",name:"The Developer Path",progress:0,chapters:["Foundations","Builder","Freelancer"],boss:"Professional Client Project"},
    {id:"athleteArc",name:"Athlete Ascension",progress:0,chapters:["Foundation","Capacity","Control","Performance"],boss:"Athlete Assessment"}
  ],
  lifeChapter:{name:"FALL 2026",subtitle:"The Awakening",start:todayKey()},
  timeline:[],
  achievements:[],
  titles:["The Creator"],
  equippedTitle:"The Creator",
  inventory:{consumables:{recoveryToken:0,streakShield:0,questReroll:0},keyItems:[],trophies:[]},
  rewards:{
    real:[
      {id:"movie",name:"Game / Movie Night",coins:200,cost:0},
      {id:"meal",name:"Favorite Meal",coins:300,cost:20},
      {id:"goout",name:"Go Out",coins:350,cost:30},
      {id:"drink",name:"Buy a Drink",coins:400,cost:10},
      {id:"small",name:"Small Purchase",coins:600,cost:40}
    ]
  },
  workouts:[],
  training:{
    completedSessions:0,
    readiness:{date:null,energy:3,soreness:1,time:60},
    exerciseProgress:{},
    performanceHistory:[],
    activeWorkout:null,
    lastGenerated:null
  },
  nutrition:{today:null,protein:0,water:0,meals:[],proteinTarget:120,waterTarget:96},
  calendarEvents:[],
  legacy:{quests:0,skillsMastered:0,bosses:0,dungeons:0,perfectClears:0,workouts:0,learningHours:0,performances:0,projects:0,skillIncome:0,longestStreak:0},
  settings:{integrity:true,notifications:true}
};

function mergeDeep(target,source){
  if(!source) return target;
  for(const k of Object.keys(source)){
    if(source[k] && typeof source[k]==="object" && !Array.isArray(source[k])){
      target[k]=mergeDeep(target[k]||{},source[k]);
    } else target[k]=source[k];
  }
  return target;
}
function load(){
  const raw=localStorage.getItem(STORAGE_KEY);
  if(!raw) return structuredClone(defaultData);
  try{return mergeDeep(structuredClone(defaultData),JSON.parse(raw));}
  catch{return structuredClone(defaultData);}
}
let data = load();
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}

function seedFromText(text){
  let s=0;
  for(let i=0;i<text.length;i++) s=(s*31+text.charCodeAt(i))>>>0;
  return s;
}
function rng(seed){
  let x=seed%2147483647;if(x<=0)x+=2147483646;
  return ()=>((x=x*16807%2147483647)-1)/2147483646;
}
function pick(arr,random){return structuredClone(arr[Math.floor(random()*arr.length)]);}
function todayClasses(){
  const d=new Date(), key=todayKey();
  return (schedule[d.getDay()]||[]).filter(x=>!x.startsOn||key>=x.startsOn);
}
function requiredXP(level){return 100+(level-1)*25+Math.floor(Math.pow(level-1,1.22)*12);}
function statRequired(level){return 100+(level-1)*50;}
function rankFor(level){if(level>=75)return"S-Rank";if(level>=50)return"A-Rank";if(level>=35)return"B-Rank";if(level>=20)return"C-Rank";if(level>=10)return"D-Rank";return"E-Rank";}
function setText(id,val){const e=document.getElementById(id);if(e)e.textContent=val;}
function toast(msg){
  const e=document.getElementById("systemToast");e.textContent=msg;e.style.display="block";
  clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",2600);
}
function addXP(n){
  if(!(n>0))return;
  data.player.xp+=n;
  while(data.player.xp>=data.player.requiredXP){
    data.player.xp-=data.player.requiredXP;data.player.level++;
    data.player.requiredXP=requiredXP(data.player.level);data.player.rank=rankFor(data.player.level);
    data.timeline.unshift({date:todayKey(),text:`Reached Level ${data.player.level}.`});
    toast(`LEVEL UP · LEVEL ${data.player.level}`);
  }
}
function addCoins(n){if(n>0)data.player.coins+=n;}
function addStat(stat,n){
  if(!data.stats[stat]||!(n>0))return;
  const s=data.stats[stat];s.xp+=n;
  while(s.xp>=statRequired(s.level)){s.xp-=statRequired(s.level);s.level++;toast(`${stat.toUpperCase()} · LEVEL ${s.level}`);}
}
function companionBond(n){data.companion.bond=Math.max(0,data.companion.bond+n);checkCompanionStage();}
const SHADE_STAGES=["Dormant","Awakened","Developed","Ascended","Elite","Mythic"];
function shadeEligibleStage(){
  const l=data.player.level,b=data.companion.bond,m=Object.values(data.skills).filter(s=>s.state==="Mastered").length;
  if(l>=75&&b>=20&&m>=20)return "Mythic";
  if(l>=50&&b>=15&&m>=15)return "Elite";
  if(l>=30&&b>=10&&m>=10)return "Ascended";
  if(l>=15&&b>=5&&m>=5)return "Developed";
  if(l>=5&&b>=2&&m>=1)return "Awakened";
  return "Dormant";
}
function checkCompanionStage(){
  data.companion.stage=data.companion.stage||"Dormant";
  const eligible=shadeEligibleStage();
  data.companion.pendingEvolution=SHADE_STAGES.indexOf(eligible)>SHADE_STAGES.indexOf(data.companion.stage)?eligible:null;
}
function awakenShade(){
  checkCompanionStage();const next=data.companion.pendingEvolution;if(!next)return;
  data.companion.stage=next;data.companion.pendingEvolution=null;
  data.timeline.unshift({date:todayKey(),text:`SHADE EVOLUTION · ${next}`});
  save();renderAll();renderShadeTab("evolution");toast(`SHADE HAS EVOLVED · ${next.toUpperCase()}`);
}

function getShadeProfile(stage){
  const map={
    "Dormant":{
      className:"stage-dormant",
      formName:"Dormant Familiar",
      role:"Observer",
      description:"A quiet system familiar, half-asleep and watching your first steps. It has not chosen its full shape yet.",
      traits:["Silent","Watchful","Adaptive"],
      resonance:"Potential is present, but still sleeping.",
      abilities:["Observe progress","Store intent","React to bond growth"]
    },
    "Awakened":{
      className:"stage-awakened",
      formName:"Awakened Wisp",
      role:"Guide",
      description:"Shade begins to take form as a floating spirit-beast, guiding momentum and rewarding consistency.",
      traits:["Curious","Reactive","Loyal"],
      resonance:"Responds to your first real milestones.",
      abilities:["Boost morale","Mark objectives","Strengthen focus"]
    },
    "Developed":{
      className:"stage-developed",
      formName:"Developed Sentinel",
      role:"Scout",
      description:"Shade has stabilized into a sharper and more alert entity. It begins to feel like a real presence rather than a symbol.",
      traits:["Focused","Protective","Intuitive"],
      resonance:"Feeds on discipline and mastered basics.",
      abilities:["Track streaks","Highlight opportunities","Protect progress"]
    },
    "Ascended":{
      className:"stage-ascended",
      formName:"Ascended Revenant",
      role:"Guardian",
      description:"A powerful guardian form with a stronger aura and a clearer will. Shade now mirrors your ambition.",
      traits:["Resolute","Commanding","Swift"],
      resonance:"Awakened through significant growth and trust.",
      abilities:["Guard momentum","Empower challenges","Fortify resolve"]
    },
    "Elite":{
      className:"stage-elite",
      formName:"Elite Sovereign",
      role:"Commander",
      description:"Shade becomes a regal shadow-beast, controlling its energy with precision and helping direct your higher-level path.",
      traits:["Strategic","Dominant","Unshaken"],
      resonance:"Built through major mastery and a deep bond.",
      abilities:["Direct campaigns","Enhance trials","Pressure bosses"]
    },
    "Mythic":{
      className:"stage-mythic",
      formName:"Mythic Eclipse Beast",
      role:"Mythic Companion",
      description:"The final mythic form. Shade is no longer just a companion — it is a living reflection of your complete path.",
      traits:["Transcendent","Ancient","Devoted"],
      resonance:"A once-hidden beast fully manifested.",
      abilities:["Empower legacy","Crown milestones","Open mythic trials"]
    }
  };
  return map[stage] || map["Dormant"];
}

function shadeEntityMarkup(){
  return `
    <div class="shade-aura-ring ring-1"></div>
    <div class="shade-aura-ring ring-2"></div>
    <div class="shade-aura-ring ring-3"></div>
    <div class="shade-ear ear-left"></div>
    <div class="shade-ear ear-right"></div>
    <div class="shade-side-wisp wisp-left"></div>
    <div class="shade-side-wisp wisp-right"></div>
    <div class="shade-tail"></div>
    <div class="shade-body"></div>
    <div class="shade-cloak"></div>
    <div class="shade-core"></div>
    <div class="shade-crown">♠</div>
    <div class="shade-eye eye-left"></div>
    <div class="shade-eye eye-right"></div>
  `;
}

function renderShadeHero(){
  const profile=getShadeProfile(data.companion.stage);
  const entity=document.getElementById("shadeEntity");
  if(entity){
    entity.className=`shade-entity ${profile.className}`;
    entity.innerHTML=shadeEntityMarkup();
  }
  setText("shadeFormName",profile.formName);
  setText("shadeFlavor",profile.description);
  const traitWrap=document.getElementById("shadeTraits");
  if(traitWrap){
    traitWrap.innerHTML=profile.traits.map(t=>`<span class="shade-pill">${esc(t)}</span>`).join("");
  }
}

function initSkills(){
  if(Object.keys(data.skills).length)return;
  Object.entries(skillDefs).forEach(([branch,names])=>{
    names.forEach((name,i)=>{
      const id=`${branch.toLowerCase()}_${name.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;
      data.skills[id]={id,branch,name,rarity:i<2?"Common":i<4?"Uncommon":"Rare",state:i===0?"Discovered":"Locked",xp:0,practice:0,best:null,lastPracticed:null};
    });
  });
}
// V1.7: local calendar-aware quest planning. No external calendar connection.
const LIFE_EVENT_TYPES=["Music","Gig","Production","Networking","School","Business","Fitness","Personal","Recovery"];
function dayInfo(date=todayKey()){
  const [y,m,d]=date.split('-').map(Number),weekday=new Date(y,m-1,d).getDay();
  const classes=(schedule[weekday]||[]).filter(x=>!x.startsOn||date>=x.startsOn);
  const events=(data.calendarEvents||[]).filter(e=>e.date===date);
  const demanding=events.filter(e=>/gig|production|music|network|business|event|work|performance/i.test(`${e.category} ${e.name}`));
  const busy=demanding.length>0||events.length>=2||classes.length>=3;
  return {date,weekday,classes,events,demanding,busy};
}
function plannedQuestsForDay(date=todayKey()){
  const p=dayInfo(date),id=x=>`${date}_adaptive_${x}`;
  const quest=(key,title,description,stats,xp=15)=>({id:id(key),title,description,difficulty:"Normal",xp,coins:1,stats,completed:false});
  const quests=[];
  const physical=!SPADE_LIFT_DAYS.includes(p.weekday);
  if(p.classes.length)quests.push(quest("class","Show Up for Class",`Attend your scheduled class${p.classes.length>1?"es":""} or complete the required class work.`,{intellect:10,discipline:6},20));
  if(p.demanding.length){
    const ev=p.demanding[0];
    quests.push(quest("career",`Career Mission: ${ev.name}`,`Complete meaningful work at this event. Log actual tasks and contacts afterward.`,{creativity:10,charisma:8,discipline:8},30));
  }else if(p.events.length){
    const ev=p.events[0];
    quests.push(quest("event",`Calendar Mission: ${ev.name}`,`Show up and complete your responsibilities for this scheduled event.`,{discipline:8},20));
  }else{
    quests.push(quest("music","Artist Progress","Practice DJing, production, songwriting, outreach, or live sound for 20 focused minutes.",{creativity:10,discipline:5},20));
  }
  if(physical){
    quests.push(quest("fitness","Recovery & Mobility","Rest and optionally complete 5–10 minutes of comfortable mobility. Rest alone satisfies today's recovery plan.",{agility:5,discipline:4},10));
  }else if(p.busy){
    quests.push(quest("fitness","Minimum Effective Movement","If recovered and time allows, do 10–20 minutes of mobility or a short workout. Otherwise reschedule training; don't claim an unperformed workout.",{agility:6,discipline:4},10));
  }else{
    const names=["Recovery & Mobility","Optional Core + Mobility","Full Body A · Strength + V-Taper","Recovery & Mobility","Full Body B · Calisthenics + Mobility","Optional Core + Mobility","Full Body C · Strength + Athleticism"];
    quests.push(quest("fitness",`Fitness: ${names[p.weekday]}`,`Complete your planned ${names[p.weekday].toLowerCase()} session. Adjust volume to recovery and time.`,{strength:8,agility:5,discipline:5},25));
  }
  if(!p.busy)quests.push(quest("life","Life Maintenance","Spend 10 focused minutes on school, organization, finances, or a personal goal.",{intellect:5,discipline:8},15));
  quests.push(quest("income","Make Money","Complete a paid delivery or gig, fulfill client work, or spend at least 20 focused minutes on a concrete revenue-generating business task or client outreach. Rest or skip when needed; no income minimum.",{discipline:6,intellect:6,charisma:4},20));
  return quests;
}
function replanToday(){
  if(data.daily.date!==todayKey())return;
  const old=data.daily.quests||[];
  const planned=plannedQuestsForDay();
  const completed=old.filter(q=>q.completed);
  const doneIds=new Set(completed.map(q=>q.id));
  data.daily.quests=[...completed,...planned.filter(q=>!doneIds.has(q.id))];
  // Existing daily-clear rewards remain awarded only once.
  save();renderAll();toast("QUESTS ADAPTED TO CALENDAR");
}
function renderAdaptivePlanner(){
  const p=dayInfo(),el=document.getElementById("adaptivePlanner");if(!el)return;
  const mode=p.busy?"CAREER / BUSY DAY":!SPADE_LIFT_DAYS.includes(p.weekday)?"MUSIC / RECOVERY DAY":"FULL-BODY TRAINING DAY";
  const tip=p.busy?"Your calendar takes priority. Complete event work, keep fitness flexible, and log meaningful accomplishments afterward.":!SPADE_LIFT_DAYS.includes(p.weekday)?"Three full-body sessions: Tuesday (core-focused), Thursday, and Saturday or Sunday. Optional Monday/Friday core is not required, especially if sore.":"Train efficiently, then spend your remaining time building your music and life goals.";
  el.innerHTML=`<div class="list-card"><p class="eyebrow">SHADE · ADAPTIVE DAY PLAN</p><strong>${mode}</strong><p class="meta">${tip}</p><p class="meta">${p.classes.length} class(es) · ${p.events.length} calendar event(s) · ${data.daily.quests.length} quests · ${(data.lifeLogs||[]).filter(x=>x.date===todayKey()).length} life logs</p><div class="card-actions"><button class="secondary-btn" data-quick-capture>Quick Life Log</button><button class="secondary-btn" data-life-history>Life History</button><button class="secondary-btn" data-replan-day>Refresh Plan</button><button class="secondary-btn" data-add="event">+ Calendar Event</button></div></div>`;
}
function openLifeHistory(){
 const logs=(data.lifeLogs||[]).slice(0,40);
 openModal("Life Progress History",logs.length?`<p class="meta">These are real accomplishments you recorded. They do not automatically complete workouts or nutrition logs.</p><div class="list-stack">${logs.map(x=>`<div class="list-card"><strong>${esc(x.category)} · ${esc(x.date)}</strong><p class="meta">${esc(x.notes)}</p><p class="meta">${x.rewarded?"One-time daily category credit":"No duplicate XP"}</p></div>`).join("")}</div>`:`<div class="list-card"><p class="meta">No life logs yet. Your first real-world accomplishment can go here.</p></div>`,"CAREER · LIFE · SKILLS");
}
function openQuickCapture(){
  openModal("Quick Life Log",`<p class="meta">Log meaningful work in under a minute, including yesterday's achievements. No invented calories, no automatic workout credit, and no penalties for unlogged days. Select yesterday or another past date if you are catching up.</p>
    <form id="quickCaptureForm"><div class="form-grid"><div class="field"><label>Date</label><input name="date" type="date" value="${todayKey()}" max="${todayKey()}" required></div><div class="field"><label>Area</label><select name="category"><option>Music</option><option>Live Sound</option><option>Career</option><option>Networking</option><option>School</option><option>Fitness</option><option>Life</option><option>Recovery</option></select></div></div>
    <div class="field"><label>What did you actually do?</label><textarea name="notes" maxlength="700" required placeholder="Mixed live sound on SQ-7, handled setup and breakdown, met bands and venue leadership..."></textarea></div>
    <div class="field"><label>Effort</label><select name="effort"><option value="1">Small step</option><option value="2" selected>Meaningful session</option><option value="3">Major milestone</option></select></div>
    <button class="primary-btn" type="submit">Record Real-Life Progress</button></form>`,'LIFE RPG · HONEST PROGRESS');
}
function logLifeCapture(form){
  const f=new FormData(form),date=String(f.get('date')||''),category=String(f.get('category')||'Life'),notes=String(f.get('notes')||'').trim(),effort=Math.max(1,Math.min(3,Number(f.get('effort'))||1));
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>todayKey()||!notes)return;
  if(!data.lifeLogs)data.lifeLogs=[];
  const log={id:uid('life'),date,category,notes:notes.slice(0,700),effort};
  data.lifeLogs.unshift(log);
  // Credit is limited, manual, and never silently marks a workout, meal or daily quest complete.
  const alreadyRewarded=data.lifeLogs.slice(1).some(x=>x.date===date&&x.category===category&&x.rewarded);
  const xp=alreadyRewarded?0:[0,8,16,25][effort];log.rewarded=xp>0;addXP(xp);
  const stat=/music|live sound/i.test(category)?'creativity':/career|network/i.test(category)?'charisma':/school/i.test(category)?'intellect':/fitness/i.test(category)?'strength':'discipline';
  if(xp)addStat(stat,Math.round(xp*.45));
  data.timeline.unshift({date,text:`${category}: ${notes.slice(0,110)}`});
  data.questHistory.unshift({date,title:`Real-life milestone: ${category}`,type:'Life Log',xp});
  save();closeModal();renderAll();toast(`REAL PROGRESS LOGGED · +${xp} XP`);
}
function initDaily(){
  const key=todayKey();
  if(data.daily.date===key && data.daily.quests.length){
    const income=plannedQuestsForDay(key).find(q=>q.id===`${key}_adaptive_income`);
    if(income&&!data.daily.quests.some(q=>q.id===income.id))data.daily.quests.push(income);
    return;
  }
  data.daily={...data.daily,date:key,quests:plannedQuestsForDay(key),clearAwarded:false};
  data.daily.integrity="Only record what you actually did. Recovery and real-world commitments matter.";
  data.daily.recommendation="Your calendar guides your quests. Fitness, music, and life progress together.";
}
function weekKey(){
  const d=new Date(),tmp=new Date(d.getFullYear(),d.getMonth(),d.getDate());
  const day=tmp.getDay()||7;tmp.setDate(tmp.getDate()+4-day);
  const yearStart=new Date(tmp.getFullYear(),0,1);
  const week=Math.ceil((((tmp-yearStart)/86400000)+1)/7);
  return `${tmp.getFullYear()}-W${String(week).padStart(2,"0")}`;
}
function initWeekly(){
  const wk=weekKey();
  if(data.weekly.weekKey===wk && data.weekly.quests.length)return;
  data.weekly={weekKey:wk,quests:[
    {id:uid("w"),title:"Consistency Protocol",description:"Complete 4 workouts or physical sessions this week.",target:4,progress:0,xp:100,coins:6,completed:false},
    {id:uid("w"),title:"Scholar's Pace",description:"Complete 3 learning or study sessions.",target:3,progress:0,xp:75,coins:5,completed:false},
    {id:uid("w"),title:"Creator Cycle",description:"Complete 3 creative sessions.",target:3,progress:0,xp:75,coins:5,completed:false}
  ]};
}
function initNutrition(){
  if(data.nutrition.today!==todayKey())data.nutrition={...data.nutrition,today:todayKey(),protein:0,water:0,meals:[]};
}
function initAchievements(){
  const add=(id,name,desc,rarity="Common")=>{
    if(!data.achievements.some(a=>a.id===id)){data.achievements.push({id,name,desc,rarity,date:todayKey()});data.timeline.unshift({date:todayKey(),text:`Achievement unlocked: ${name}`});toast(`ACHIEVEMENT · ${name}`);}
  };
  if(data.legacy.quests>=1)add("firstquest","First Clear","Complete your first quest.");
  if(data.player.level>=5)add("level5","Awakened","Reach Level 5.","Uncommon");
  if(data.player.coins>=100)add("coin100","System Reserve","Hold 100 System Coins.","Uncommon");
  if(data.legacy.workouts>=10)add("workout10","Iron Habit","Complete 10 workouts.","Rare");
  if(Object.values(data.skills).some(s=>s.state==="Mastered"))add("skillmaster","First Mastery","Master your first skill.","Rare");
}
function availableMoney(){return data.finance.accounts.reduce((a,b)=>a+Number(b.balance||0),0);}
function incomeTotal(){return data.finance.transactions.filter(t=>t.type==="income").reduce((a,b)=>a+Number(b.amount||0),0);}
function expenseTotal(){return data.finance.transactions.filter(t=>t.type==="expense").reduce((a,b)=>a+Number(b.amount||0),0);}
function skillIncomeTotal(){return data.finance.transactions.filter(t=>t.type==="income"&&t.skillIncome).reduce((a,b)=>a+Number(b.amount||0),0);}

function renderHome(){
  setText("playerTitle",data.equippedTitle||data.player.title);setText("playerLevel",data.player.level);setText("playerRank",data.player.rank);
  setText("currentXP",data.player.xp);setText("requiredXP",data.player.requiredXP);setText("systemCoins",data.player.coins);setText("financeCoinDisplay",data.player.coins);
  setText("shadeStage",data.companion.stage);setText("integrityMessage",data.daily.integrity||integrityMessages[0]);setText("shadeRecommendation",data.daily.recommendation||shadeMessages[0]);
  setText("homeHeight",`${data.body.heightFeet}'${data.body.heightInches}"`);setText("homeWeight",`${data.body.weight.toFixed(1)} lb`);setText("homeAvailable",money(availableMoney()));
  const xpPct=data.player.requiredXP?data.player.xp/data.player.requiredXP*100:0;document.getElementById("xpProgress").style.width=`${clamp(xpPct,0,100)}%`;
  const d=new Date();setText("todayDate",`${d.toLocaleDateString("en-US",{weekday:"long"})} · ${d.toLocaleDateString("en-US",{month:"long",day:"numeric"})}`);
  setText("focusButton",data.daily.focus);
  const done=data.daily.quests.filter(q=>q.completed).length;setText("dailyQuestComplete",done);setText("dailyQuestTotal",data.daily.quests.length);setText("dailyQuestHeaderCount",`${done} / ${data.daily.quests.length}`);
  document.getElementById("dailyQuestProgress").style.width=`${data.daily.quests.length?done/data.daily.quests.length*100:0}%`;
  setText("mainQuestName","Build the Foundation");const mp=Math.min(100,Math.round((data.player.level/10)*100));setText("mainQuestPercent",`${mp}%`);document.getElementById("mainQuestProgress").style.width=`${mp}%`;
  renderSchedule();renderDailyQuestList();renderAdaptivePlanner();renderUnlocks();
}
function renderSchedule(){
  const el=document.getElementById("scheduleList");const classes=todayClasses();
  const events=data.calendarEvents.filter(e=>e.date===todayKey()).sort((a,b)=>(a.time||"").localeCompare(b.time||""));
  const all=[...classes.map(x=>({...x,type:"School"})),...events.map(e=>({name:e.name,course:e.category||"Event",start:e.time||"All Day",end:"",location:e.notes||"",type:e.category||"Event"}))];
  if(!all.length){el.innerHTML=`<div class="list-card"><p class="eyebrow">NO SCHEDULED ITEMS</p><p class="meta">Your timeline is clear.</p></div>`;return;}
  el.innerHTML=all.map(x=>`<article class="schedule-item"><div class="schedule-time">${esc(x.start)}${x.end?`<small style="display:block">${esc(x.end)}</small>`:""}</div><div class="schedule-content"><h4>${esc(x.name)}</h4><p>${esc(x.course)}</p><p>${esc(x.location)}</p></div></article>`).join("");
}
function renderDailyQuestList(){
  const el=document.getElementById("dailyQuestList");
  el.innerHTML=data.daily.quests.map(q=>{
    const tags=Object.entries(q.stats||{}).map(([s,v])=>`<span class="tag">${s.slice(0,3).toUpperCase()} +${v}</span>`).join("");
    return `<article class="quest-card ${q.completed?"done":""}">
      <button class="quest-check" data-complete-daily="${q.id}" ${q.completed?"disabled":""}>${q.completed?"✓":"○"}</button>
      <div><div class="quest-title">${esc(q.title)}</div><div class="quest-desc">${esc(q.description)}</div><div class="quest-tags"><span class="tag">${esc(q.difficulty)}</span>${tags}</div></div>
      <div class="quest-reward">+${q.xp} XP<br>${q.coins?`◈ ${q.coins}`:""}</div>
    </article>`;
  }).join("");
  const done=data.daily.quests.filter(q=>q.completed).length;
  if(done===data.daily.quests.length&&done)el.innerHTML+=`<div class="clear-banner"><strong>DAILY QUEST SET CLEARED</strong><p class="meta">All System missions completed.</p></div>`;
}
function renderUnlocks(){
  const lvl=data.player.level;
  const list=[
    ["Boss Battles",data.bosses.length>0||lvl>=3,lvl>=3?"Unlocked":"Reach Level 3"],
    ["Dungeons",lvl>=5,lvl>=5?"Gate available · Enter via Quests":"Reach Level 5"],
    ["Rank Trial",lvl>=10,lvl>=10?"Available":"Reach Level 10"],
    ["Companion Evolution",data.companion.stage!=="Dormant",data.companion.pendingEvolution?"Evolution ready · SHADE tab":data.companion.stage!=="Dormant"?`${data.companion.stage} · SHADE tab`:"Requirements pending"]
  ];
  document.getElementById("unlockGrid").innerHTML=list.map(([n,u,t])=>`<div class="unlock-card ${u?"":"locked"}"><div><p class="eyebrow">SYSTEM FEATURE</p><strong>${n}</strong></div><span class="locked-badge">${u?"✓":"🔒"} ${t}</span></div>`).join("");
}


// ===== V1.4.4 SKILL EVENT ENGINE =====
// Quest completion is evidence too. Training logs remain the authority for measured
// physical performance; quests primarily credit knowledge, creativity, charisma,
// and discipline evidence so one action cannot be farmed across every branch.
const QUEST_SKILL_RULES = {
  "Attend Today's Class":["Academics","Time Management","Responsibility"],
  "Attend Today's Classes":["Academics","Time Management","Responsibility"],
  "Hunter Training":["Routines","Consistency"],
  "Mobility Protocol":["Mobility","Routines"],
  "Roadwork":["Running","Routines"],
  "Pulling Power":["Pull-Ups","Consistency"],
  "Scholar Session":["Academics","Focus"],
  "Expand the Vocabulary":["Vocabulary","Focus"],
  "Keyboard Training":["Typing","Focus"],
  "Skill Study":["Academics","Focus"],
  "Creative Session":["Focus","Routines"],
  "Make Money":["Business","Finance"],
  "DJ Practice":["DJing","Focus"],
  "Eight Bars":["Songwriting","Focus"],
  "Producer's Hour":["Music Production","Focus"],
  "Priority Target":["Responsibility","Focus"],
  "Restore Order":["Routines","Responsibility"],
  "Recovery Protocol":["Recovery","Routines"],
  "Professional Contact":["Networking","Conversation"],
  "Speak With Intent":["Speaking","Confidence"],
  "Consistency Protocol":["Consistency","Routines"],
  "Scholar's Pace":["Academics","Consistency"],
  "Creator Cycle":["Consistency","Focus"]
};

function inferCustomQuestSkills(q){
  const text=`${q?.name||''} ${q?.category||''} ${q?.notes||''}`.toLowerCase();
  const out=[];
  const add=n=>{if(n&&!out.includes(n))out.push(n)};
  if(/dj|mix|rekordbox|set\b|transition/.test(text))add("DJing");
  if(/produce|production|beat|logic|fl studio|track/.test(text))add("Music Production");
  if(/song|lyrics|bars|write music/.test(text))add("Songwriting");
  if(/vocal|sing|record vocals/.test(text))add("Vocals");
  if(/design|flyer|graphic|logo|website visual/.test(text))add("Design");
  if(/content|video|post|social media|tiktok|youtube/.test(text))add("Content Creation");
  if(/html/.test(text))add("HTML");
  if(/css/.test(text))add("CSS");
  if(/javascript|\bjs\b|coding|code\b/.test(text))add("JavaScript");
  if(/website|web design/.test(text))add("Web Design");
  if(/study|homework|assignment|class|school|exam|quiz/.test(text))add("Academics");
  if(/budget|money|finance|saving/.test(text))add("Finance");
  if(/business|client|quote|invoice|brand/.test(text))add("Business");
  if(/message|follow.?up|outreach|network|contact/.test(text))add("Networking");
  if(/perform|gig|show|stage|headliner|mc\b/.test(text))add("Performance");
  if(/lead|organize|club|team|volunteer/.test(text))add("Leadership");
  if(/conversation|talk|speak|call/.test(text))add("Conversation");
  if(/deadline|on time|schedule|appointment/.test(text))add("Time Management");
  if(/focus|deep work|practice|study|session/.test(text))add("Focus");

  // The selected quest stat is useful supporting evidence, but do not guess a
  // specific technical skill without textual evidence.
  const stat=(q?.stat||'').toLowerCase();
  if(stat==='discipline'&&!out.some(x=>["Routines","Time Management","Focus","Consistency","Responsibility","Self-Control"].includes(x)))add("Responsibility");
  if(stat==='charisma'&&!out.some(x=>["Conversation","Confidence","Networking","Sales","Performance","Leadership"].includes(x)))add("Confidence");
  if(stat==='intellect'&&!out.some(x=>["Vocabulary","Grammar","Speaking","Typing","Computer Literacy","HTML","CSS","JavaScript","Web Design","Academics","Business","Finance","Music Theory"].includes(x)))add("Academics");
  if(stat==='creativity'&&!out.some(x=>["DJing","Music Production","Songwriting","Vocals","Design","Content Creation"].includes(x)))add("Content Creation");
  return out.slice(0,3);
}

function questSkillNames(q){
  const exact=QUEST_SKILL_RULES[q?.title||q?.name];
  if(exact)return [...exact];
  return inferCustomQuestSkills(q);
}

function applyQuestSkillEvidence(q,{type="Daily",date=todayKey(),sourceId=null}={}){
  if(!q)return;
  const names=questSkillNames(q);
  const difficulty=q.difficulty||"Normal";
  const base={Easy:7,Normal:10,Challenging:12,Hard:14,"Very Hard":16,Elite:18}[difficulty]||10;
  names.forEach((name,i)=>{
    const s=findSkillByName(name); if(!s)return;
    ensureSkillDiscovered(s);
    s.practiceDays=s.practiceDays||[]; s.logs=s.logs||[];
    const key=`quest:${sourceId||q.id||q.title||q.name}:${name}`;
    if(s.logs.some(log=>log.sourceKey===key))return;
    if(!s.practiceDays.includes(date))s.practiceDays.push(date);
    s.practice=(s.practice||0)+1;
    const gain=Math.max(5,base-(i*2));
    s.xp=Math.min(100,(s.xp||0)+gain);
    s.lastPracticed=date;
    s.logs.unshift({date,minutes:0,quality:2,result:`Completed ${type.toLowerCase()} quest: ${q.title||q.name}`,notes:"Auto-logged from quest completion",xp:gain,sourceKey:key});
    if(s.xp>=100&&s.practice>=5&&s.practiceDays.length>=3){
      s.state="Mastered";data.legacy.skillsMastered=Object.values(data.skills).filter(x=>x.state==="Mastered").length;unlockRelatedSkills(s.branch);
    } else if(s.xp>=70)s.state="Proficient";
    else if(s.xp>=40)s.state="Developing";
    else s.state="Learning";
  });
}

function awardDailyClearSkill(date=todayKey()){
  const s=findSkillByName("Consistency"); if(!s)return;
  ensureSkillDiscovered(s); s.practiceDays=s.practiceDays||[]; s.logs=s.logs||[];
  const key=`daily-clear:${date}`;
  if(s.logs.some(log=>log.sourceKey===key))return;
  if(!s.practiceDays.includes(date))s.practiceDays.push(date);
  s.practice=(s.practice||0)+1; s.xp=Math.min(100,(s.xp||0)+12); s.lastPracticed=date;
  s.logs.unshift({date,minutes:0,quality:2,result:"Cleared all daily quests",notes:"System daily clear",xp:12,sourceKey:key});
  if(s.xp>=100&&s.practice>=5&&s.practiceDays.length>=3){s.state="Mastered";unlockRelatedSkills(s.branch)}
  else if(s.xp>=70)s.state="Proficient"; else if(s.xp>=40)s.state="Developing"; else s.state="Learning";
}

function reconcileCompletedQuestSkills(){
  // Current daily quests retain the richest evidence, so use them first.
  (data.daily?.quests||[]).filter(q=>q.completed).forEach(q=>applyQuestSkillEvidence(q,{type:"Daily",date:data.daily.date||todayKey(),sourceId:q.id}));
  if(data.daily?.clearAwarded)awardDailyClearSkill(data.daily.date||todayKey());

  // Backfill historical entries whose exact quest titles are known. The source
  // key prevents future reloads from awarding them again.
  (data.questHistory||[]).forEach((h,i)=>{
    if(!QUEST_SKILL_RULES[h.title])return;
    const pseudo={title:h.title,difficulty:"Normal"};
    applyQuestSkillEvidence(pseudo,{type:h.type||"Quest",date:h.date||todayKey(),sourceId:`history:${h.date}:${h.type}:${h.title}:${i}`});
  });
}

function completeDaily(id){
  const q=data.daily.quests.find(x=>x.id===id);if(!q||q.completed)return;
  if(q.title==="Make Money"&&!confirm("Confirm you completed paid work or meaningful revenue-generating business activity today?"))return;
  q.completed=true;addXP(q.xp);addCoins(q.coins);Object.entries(q.stats||{}).forEach(([s,v])=>addStat(s,v));
  applyQuestSkillEvidence(q,{type:"Daily",date:todayKey(),sourceId:q.id});
  data.legacy.quests++;data.questHistory.unshift({date:todayKey(),title:q.title,type:"Daily",xp:q.xp});
  if(/training|roadwork|mobility|pulling|recovery/i.test(q.title)){progressWeekly("Consistency Protocol");}
  if(/scholar|vocabulary|keyboard|skill study/i.test(q.title)){progressWeekly("Scholar's Pace");data.legacy.learningHours+=.4;}
  if(/creative|dj|bars|producer/i.test(q.title)){progressWeekly("Creator Cycle");}
  const done=data.daily.quests.filter(x=>x.completed).length;
  if(done===data.daily.quests.length&&!data.daily.clearAwarded){data.daily.clearAwarded=true;addXP(30);addCoins(3);companionBond(2);awardDailyClearSkill(todayKey());toast("DAILY CLEAR · +30 XP · +3 COINS · +2 BOND");}
  initAchievements();save();renderAll();if(window.spadeReward){const lines=[`Player XP +${q.xp}`,`System coins +${q.coins}`,...Object.entries(q.stats||{}).map(([k,v])=>`${k} XP +${v}`),...questSkillNames(q).map(k=>`${k} · practice evidence recorded`)];if(done===data.daily.quests.length)lines.push('Daily clear · +30 XP, +3 coins, +2 bond. Bonus choice available on Home.');window.spadeReward(q.title+' complete',lines);}
}
function progressWeekly(title){
  const q=data.weekly.quests.find(x=>x.title===title);if(!q||q.completed)return;
  q.progress=Math.min(q.target,q.progress+1);
  if(q.progress>=q.target){q.completed=true;addXP(q.xp);addCoins(q.coins);applyQuestSkillEvidence(q,{type:"Weekly",date:todayKey(),sourceId:q.id});data.questHistory.unshift({date:todayKey(),title:q.title,type:"Weekly",xp:q.xp});toast(`WEEKLY CLEAR · ${q.title}`);}
}

function renderQuestTab(tab="daily"){
  const el=document.getElementById("questTabContent");
  if(tab==="daily"){
    el.innerHTML=`<div class="panel"><div class="panel-heading"><div><p class="eyebrow">TODAY</p><h3>Generated Missions</h3></div></div><div class="daily-quest-list">${data.daily.quests.map(q=>`<article class="quest-card ${q.completed?"done":""}"><button class="quest-check" data-complete-daily="${q.id}" ${q.completed?"disabled":""}>${q.completed?"✓":"○"}</button><div><div class="quest-title">${esc(q.title)}</div><div class="quest-desc">${esc(q.description)}</div></div><div class="quest-reward">+${q.xp} XP</div></article>`).join("")}</div></div>`;
  } else if(tab==="weekly"){
    el.innerHTML=`<div class="list-stack">${data.weekly.quests.map(q=>`<article class="list-card"><div class="row-between"><strong>${esc(q.title)}</strong><span>${q.progress}/${q.target}</span></div><p class="meta">${esc(q.description)}</p><div class="mini-progress"><div class="mini-progress-fill" style="width:${q.progress/q.target*100}%"></div></div><p class="meta">Reward: +${q.xp} XP · ◈ ${q.coins}</p></article>`).join("")}</div>`;
  } else if(tab==="custom"){
    el.innerHTML=`<div class="list-stack">${data.customQuests.length?data.customQuests.map(q=>`<article class="list-card"><div class="row-between"><strong>${esc(q.name)}</strong><span class="tag">${esc(q.difficulty||"Normal")}</span></div><p class="meta">${esc(q.category||"Custom")} · ${esc(q.date||"No deadline")}</p><p class="meta">${esc(q.notes||"")}</p><div class="card-actions">${q.completed?"<span class='tag'>Completed</span>":`<button class="primary-btn" data-complete-custom="${q.id}">Complete</button>`}<button class="danger-btn" data-delete-custom="${q.id}">Delete</button></div></article>`).join(""):`<div class="list-card"><strong>No custom quests yet.</strong><p class="meta">Use + Custom for gigs, assignments, interviews, projects, appointments, or goals.</p></div>`}</div>`;
  } else if(tab==="bosses"){
    const unlocked=(data.player.level||1)>=3||data.bosses.length>0;
    if(unlocked){maybeSpawnSystemBoss();}
    const active=data.bosses.filter(b=>!b.defeated);
    const defeated=data.bosses.filter(b=>b.defeated).slice(0,5);
    el.innerHTML=!unlocked?`<div class="list-card"><strong>Boss System Locked</strong><p class="meta">Reach Level 3. Once unlocked, the System can generate real boss encounters automatically.</p></div>`:
    `<div class="list-stack">
      ${active.length?active.map(b=>b.source==="system"?systemBossCard(b):legacyBossCard(b)).join(""):`<div class="list-card"><strong>No active boss signal.</strong><p class="meta">The System rolls for a new Boss once per day. Failed rolls increase the next appearance chance.</p><button class="secondary-btn" style="margin-top:10px" data-force-boss-scan>Emergency Boss Scan</button></div>`}
      ${defeated.length?`<div class="list-card"><p class="eyebrow">DEFEATED BOSSES</p>${defeated.map(b=>`<p class="meta">✓ ${esc(b.name)} · ${esc(b.defeatedDate||"")}</p>`).join("")}</div>`:""}
    </div>`;
  } else if(tab==="dungeons"){
    const unlocked=data.player.level>=5;
    const active=data.dungeons.filter(d=>!d.cleared && d.progress<d.target);
    const cleared=data.dungeons.filter(d=>d.cleared||d.progress>=d.target);
    el.innerHTML=!unlocked?`<div class="list-card"><strong>Dungeons Locked</strong><p class="meta">Reach Level 5 to enter your first trial.</p></div>`:
    `<div class="list-stack">${active.length?active.map(dungeonCard).join(""):`<div class="list-card"><strong>Dungeon Gate Available</strong><p class="meta">Enter a five-room challenge. Rooms open only after completing real quests and skill sessions.</p><button class="primary-btn" style="margin-top:10px" data-generate-dungeon>Enter Dungeon</button></div>`}${cleared.length?`<div class="list-card"><p class="eyebrow">CLEARED DUNGEONS</p>${cleared.slice(-5).map(d=>`<p class="meta">✓ ${esc(d.name)}</p>`).join("")}</div>`:""}</div>`;
  } else {
    el.innerHTML=`<div class="list-stack">${data.questHistory.length?data.questHistory.slice(0,50).map(q=>`<article class="list-card"><strong>${esc(q.title)}</strong><p class="meta">${esc(q.type)} · ${esc(q.date)} · +${q.xp} XP</p></article>`).join(""):`<div class="list-card">No completed quests yet.</div>`}</div>`;
  }
}
function completeCustom(id){
  const q=data.customQuests.find(x=>x.id===id);if(!q||q.completed)return;
  q.completed=true;const xp={Easy:10,Normal:20,Challenging:30,Hard:40,"Very Hard":60,Elite:75}[q.difficulty]||20;addXP(xp);addCoins(q.difficulty==="Hard"?2:1);addStat(q.stat||"discipline",Math.max(5,Math.round(xp*.6)));applyQuestSkillEvidence(q,{type:"Custom",date:todayKey(),sourceId:q.id});data.legacy.quests++;data.questHistory.unshift({date:todayKey(),title:q.name,type:"Custom",xp});if(q.type==="Boss"){createBossFromQuest(q);}save();renderAll();toast(`QUEST COMPLETE · +${xp} XP`);if(window.spadeReward)window.spadeReward(q.name+" complete",[`Player XP +${xp}`,`System coins +${q.difficulty==="Hard"?2:1}`,`${q.stat||"discipline"} XP +${Math.max(5,Math.round(xp*.6))}`]);
}

const SYSTEM_BOSS_TEMPLATES = [
  {
    id:"iron_warden",name:"IRON WARDEN",title:"Keeper of the Unfinished Set",rank:"C-Rank",
    description:"A physical trial that tests whether your training is becoming real capacity instead of isolated effort.",
    theme:"Athlete",skills:["Weight Training","Core Strength","Running","Explosive Power"],
    requirements:[
      {kind:"trainingSessions",label:"Clear 2 complete training sessions",target:2},
      {kind:"skillXp",skill:"Weight Training",label:"Gain 18 Weight Training skill XP",target:18},
      {kind:"quests",label:"Complete 4 quests while the boss is active",target:4}
    ]
  },
  {
    id:"focus_reaper",name:"FOCUS REAPER",title:"Devourer of Split Attention",rank:"C-Rank",
    description:"It feeds on unfinished work. Defeat it by proving sustained focus across several real actions.",
    theme:"Discipline",skills:["Focus","Time Management","Responsibility","Consistency"],
    requirements:[
      {kind:"skillXp",skill:"Focus",label:"Gain 15 Focus skill XP",target:15},
      {kind:"skillXp",skill:"Time Management",label:"Gain 12 Time Management skill XP",target:12},
      {kind:"quests",label:"Complete 5 quests while the boss is active",target:5}
    ]
  },
  {
    id:"stage_phantom",name:"STAGE PHANTOM",title:"Echo Beneath the Spotlight",rank:"C-Rank",
    description:"A creative boss that only yields to practiced performance and finished artistic work.",
    theme:"Artist",skills:["DJing","Performance","Confidence","Content Creation"],
    requirements:[
      {kind:"skillXp",skill:"DJing",label:"Gain 15 DJing skill XP",target:15},
      {kind:"skillSessions",skill:"DJing",label:"Log 2 new DJing sessions",target:2},
      {kind:"quests",label:"Complete 3 creative or general quests",target:3}
    ]
  },
  {
    id:"scholar_sentinel",name:"SCHOLAR SENTINEL",title:"Guardian of the Closed Book",rank:"C-Rank",
    description:"A knowledge trial. It falls only when studying becomes measurable progress.",
    theme:"Scholar",skills:["Academics","Focus","Vocabulary","Speaking"],
    requirements:[
      {kind:"skillXp",skill:"Academics",label:"Gain 15 Academics skill XP",target:15},
      {kind:"skillSessions",skill:"Academics",label:"Log 2 new academic sessions",target:2},
      {kind:"quests",label:"Complete 4 quests while the boss is active",target:4}
    ]
  },
  {
    id:"network_broker",name:"THE NETWORK BROKER",title:"Collector of Silent Opportunities",rank:"C-Rank",
    description:"A social trial built around useful conversations, outreach, and showing up with intent.",
    theme:"Charisma",skills:["Networking","Conversation","Confidence","Performance"],
    requirements:[
      {kind:"skillXp",skill:"Networking",label:"Gain 12 Networking skill XP",target:12},
      {kind:"skillXp",skill:"Conversation",label:"Gain 10 Conversation skill XP",target:10},
      {kind:"quests",label:"Complete 3 quests while the boss is active",target:3}
    ]
  },
  {
    id:"creator_construct",name:"CREATOR CONSTRUCT",title:"The Half-Built Machine",rank:"C-Rank",
    description:"It represents projects that stay almost finished. Progress comes from shipping real creative work.",
    theme:"Creator",skills:["Content Creation","Design","HTML","CSS","JavaScript","Web Design"],
    requirements:[
      {kind:"skillXp",skill:"Content Creation",label:"Gain 12 Content Creation skill XP",target:12},
      {kind:"quests",label:"Complete 4 quests while the boss is active",target:4},
      {kind:"skillSessions",skill:"Focus",label:"Log 2 new Focus sessions",target:2}
    ]
  }
];

function ensureBossSystem(){
  data.bossSystem=data.bossSystem||{lastRollDate:null,pity:0,lastSpawnDate:null,defeatedSystemBosses:0};
  data.bosses=data.bosses||[];
}
function activeSystemBoss(){
  ensureBossSystem();
  return data.bosses.find(b=>b.source==="system"&&!b.defeated);
}
function skillSnapshot(name){
  const sk=findSkillByName(name);
  return {xp:sk?.xp||0,practice:sk?.practice||0,days:(sk?.practiceDays||[]).length};
}
function requirementBaseline(req){
  if(req.kind==="trainingSessions")return data.training?.completedSessions||0;
  if(req.kind==="quests")return data.legacy?.quests||0;
  if(req.kind==="skillXp")return skillSnapshot(req.skill).xp;
  if(req.kind==="skillSessions")return skillSnapshot(req.skill).practice;
  return 0;
}
function bossRequirementProgress(req){
  const base=Number(req.baseline||0);
  let now=base;
  if(req.kind==="trainingSessions")now=data.training?.completedSessions||0;
  if(req.kind==="quests")now=data.legacy?.quests||0;
  if(req.kind==="skillXp")now=skillSnapshot(req.skill).xp;
  if(req.kind==="skillSessions")now=skillSnapshot(req.skill).practice;
  return Math.max(0,now-base);
}
function requirementReady(req){return bossRequirementProgress(req)>=Number(req.target||1);}
function bossScale(){
  const lvl=data.player.level||1;
  if(lvl>=20)return{rank:"B-Rank",xp:150,coins:35,hp:450};
  if(lvl>=10)return{rank:"C-Rank",xp:125,coins:28,hp:375};
  return{rank:"C-Rank",xp:100,coins:20,hp:300};
}
function eligibleBossTemplates(){
  // Prefer bosses that use at least one already-discovered skill so every system boss is actionable.
  const usable=SYSTEM_BOSS_TEMPLATES.filter(t=>t.skills.some(name=>{const sk=findSkillByName(name);return sk&&sk.state!=="Locked";}));
  return usable.length?usable:SYSTEM_BOSS_TEMPLATES;
}
function spawnSystemBoss(force=false){
  ensureBossSystem();
  if((data.player.level||1)<3)return null;
  const existing=activeSystemBoss();if(existing)return existing;
  const key=todayKey();
  if(!force && data.bossSystem.lastRollDate===key)return null;

  const random=rng(seedFromText(`boss:${key}:${data.player.level}:${data.legacy.quests}:${data.bossSystem.defeatedSystemBosses}`));
  const chance=Math.min(.9,.42+(data.bossSystem.pity||0)*.18);
  data.bossSystem.lastRollDate=key;
  if(!force && random()>chance){data.bossSystem.pity=(data.bossSystem.pity||0)+1;save();return null;}

  const template=pick(eligibleBossTemplates(),random);
  const scale=bossScale();
  const reqs=template.requirements.map((r,i)=>({...r,id:`req_${i}_${uid("br")}`,baseline:requirementBaseline(r),claimed:false}));
  const boss={
    id:uid("boss"),source:"system",templateId:template.id,name:template.name,title:template.title,
    theme:template.theme,description:template.description,rank:scale.rank,hp:scale.hp,maxHp:scale.hp,
    createdDate:key,rewardXP:scale.xp,rewardCoins:scale.coins,requirements:reqs,defeated:false
  };
  data.bosses.unshift(boss);
  data.bossSystem.lastSpawnDate=key;data.bossSystem.pity=0;
  data.timeline.unshift({date:key,text:`System Boss appeared: ${boss.name}`});
  save();return boss;
}
function maybeSpawnSystemBoss(){
  ensureBossSystem();
  if((data.player.level||1)>=3&&!activeSystemBoss())spawnSystemBoss(false);
}
function bossPhaseDamage(b){return Math.ceil(b.maxHp/Math.max(1,b.requirements?.length||3));}
function claimBossRequirement(bossId,reqId){
  const b=data.bosses.find(x=>x.id===bossId);if(!b||b.defeated)return;
  const r=(b.requirements||[]).find(x=>x.id===reqId);if(!r||r.claimed)return;
  if(!requirementReady(r)){toast("REQUIREMENT NOT CLEARED YET");return;}
  r.claimed=true;b.hp=Math.max(0,b.hp-bossPhaseDamage(b));
  const all=(b.requirements||[]).every(x=>x.claimed);
  if(all||b.hp===0)defeatBoss(b);
  save();renderQuestTab("bosses");renderAll();
}
function defeatBoss(b){
  if(!b||b.defeated)return;
  b.defeated=true;b.hp=0;b.defeatedDate=todayKey();
  data.legacy.bosses++;if(b.source==="system")data.bossSystem.defeatedSystemBosses=(data.bossSystem.defeatedSystemBosses||0)+1;
  addXP(b.rewardXP||100);addCoins(b.rewardCoins||20);companionBond(10);
  data.inventory.trophies.push(`${b.name} Trophy`);
  data.timeline.unshift({date:todayKey(),text:`Boss defeated: ${b.name}`});
  toast(`BOSS DEFEATED · +${b.rewardXP||100} XP · ◈${b.rewardCoins||20}`);
}
function systemBossCard(b){
  const reqs=(b.requirements||[]).map((r,i)=>{
    const progress=bossRequirementProgress(r),ready=requirementReady(r),pct=Math.min(100,(progress/Math.max(1,r.target))*100);
    return `<div class="boss-requirement ${r.claimed?"claimed":""}">
      <div class="row-between"><strong>PHASE ${i+1} · ${esc(r.label)}</strong><span class="tag">${r.claimed?"CLEARED":`${Math.min(progress,r.target)}/${r.target}`}</span></div>
      <div class="mini-progress"><div class="mini-progress-fill" style="width:${r.claimed?100:pct}%"></div></div>
      ${!r.claimed?`<button class="${ready?"primary-btn":"secondary-btn"}" style="margin-top:10px" data-claim-boss-req="${b.id}|${r.id}" ${ready?"":"disabled"}>${ready?"Claim Phase":"Requirement Incomplete"}</button>`:""}
    </div>`;
  }).join("");
  const cleared=(b.requirements||[]).filter(r=>r.claimed).length,total=(b.requirements||[]).length;
  return `<article class="list-card boss-card">
    <div class="row-between"><div><p class="eyebrow">SYSTEM BOSS · ${esc(b.theme||"Trial")}</p><strong class="boss-name">${esc(b.name)}</strong><p class="meta">${esc(b.title||"")}</p></div><span class="tag">${esc(b.rank||"C-Rank")}</span></div>
    <p class="meta" style="margin-top:10px">${esc(b.description||"")}</p>
    <div class="progress-track" style="margin-top:14px"><div class="progress-fill" style="width:${100-(b.hp/b.maxHp*100)}%"></div></div>
    <p class="meta">HP ${b.hp}/${b.maxHp} · ${cleared}/${total} phases cleared</p>
    <div class="boss-requirements">${reqs}</div>
    <p class="meta boss-reward">REWARD · +${b.rewardXP||100} XP · ◈${b.rewardCoins||20} · Trophy · +10 SHADE Bond</p>
  </article>`;
}
function legacyBossCard(b){
  return `<article class="list-card"><div class="row-between"><strong>${esc(b.name)}</strong><span class="tag">${esc(b.rank||"E-Rank")}</span></div><p class="meta">${esc(b.description||"")}</p><div class="progress-track" style="margin-top:10px"><div class="progress-fill" style="width:${100-(b.hp/b.maxHp*100)}%"></div></div><p class="meta">HP ${b.hp}/${b.maxHp}</p><div class="card-actions"><button class="primary-btn" data-damage-boss="${b.id}">Complete Phase</button></div></article>`;
}
function createBossFromQuest(q){
  if(data.bosses.some(b=>b.sourceId===q.id))return;
  data.bosses.push({id:uid("boss"),sourceId:q.id,name:q.name,description:q.notes,rank:q.difficulty==="Elite"?"A-Rank":"C-Rank",hp:300,maxHp:300,phases:3});
}
function damageBoss(id){
  const b=data.bosses.find(x=>x.id===id);if(!b||b.defeated)return;
  if(b.source==="system"){toast("SYSTEM BOSSES REQUIRE PHASE CONDITIONS");return;}
  b.hp=Math.max(0,b.hp-Math.ceil(b.maxHp/(b.phases||3)));
  if(b.hp===0){b.rewardXP=b.rewardXP||100;b.rewardCoins=b.rewardCoins||20;defeatBoss(b);}
  save();renderQuestTab("bosses");renderAll();
}
const DUNGEON_ROOMS=[
  {name:"The First Gate",desc:"Complete 2 real quests after entering.",kind:"quests",target:2},
  {name:"Hall of Discipline",desc:"Complete 2 additional real quests.",kind:"quests",target:2},
  {name:"Chamber of Practice",desc:"Record 2 genuine skill practice sessions.",kind:"practice",target:2},
  {name:"The Long Corridor",desc:"Complete 1 more real quest.",kind:"quests",target:1},
  {name:"The Final Seal",desc:"Record 1 more skill practice session.",kind:"practice",target:1}
];
function dungeonEvidence(kind){
  if(kind==="quests")return data.questHistory.filter(q=>q.date && q.type!=="Dungeon").length;
  return Object.values(data.skills).reduce((sum,sk)=>sum+Number(sk.practice||0),0);
}
function dungeonCard(d){
  const rooms=d.rooms||[];const room=rooms[d.progress||0];
  if(d.cleared)return `<article class="list-card"><strong>✓ ${esc(d.name)}</strong><p class="meta">Dungeon cleared · Trophy secured</p></article>`;
  if(!room)return `<article class="list-card"><strong>${esc(d.name)}</strong><p class="meta">Legacy dungeon. Continue using the original room controls.</p><button class="secondary-btn" data-progress-dungeon="${d.id}">Clear Room (Legacy)</button></article>`;
  const count=Math.max(0,dungeonEvidence(room.kind)-room.start);
  return `<article class="list-card"><p class="eyebrow">ACTIVE DUNGEON · ROOM ${d.progress+1}/${rooms.length}</p><h3>${esc(d.name)}</h3><p class="meta">${esc(d.description||"")}</p><div class="mini-progress"><div class="mini-progress-fill" style="width:${d.progress/rooms.length*100}%"></div></div><div class="panel" style="margin-top:14px"><strong>${esc(room.name)}</strong><p class="meta">${esc(room.desc)}</p><p class="meta">Evidence: ${Math.min(count,room.target)}/${room.target}</p><button class="primary-btn" data-progress-dungeon="${d.id}" ${count<room.target?"disabled":""}>${count>=room.target?"Seal Room":"Requirement Incomplete"}</button></div></article>`;
}
function generateDungeon(){
  if(data.player.level<5){toast("LEVEL 5 REQUIRED");return;}
  if(data.dungeons.some(d=>!d.cleared && (!d.target||d.progress<d.target))){toast("FINISH YOUR ACTIVE DUNGEON FIRST");return;}
  const rooms=DUNGEON_ROOMS.map(r=>({...r,start:0}));rooms[0].start=dungeonEvidence(rooms[0].kind);
  data.dungeons.push({id:uid("dng"),name:"Iron Trial I",description:"Five rooms. Every seal requires verified real-life progress logged in SPADE SYSTEM.",progress:0,target:rooms.length,rooms,xp:150,coins:15,cleared:false});save();renderQuestTab("dungeons");
}
function progressDungeon(id){
  const d=data.dungeons.find(x=>x.id===id);if(!d||d.cleared)return;
  if(d.rooms){const room=d.rooms[d.progress];if(!room||dungeonEvidence(room.kind)-room.start<room.target){toast("ROOM REQUIREMENT NOT MET");return;}}
  if(d.progress>=d.target)return;
  d.progress++;
  if(d.rooms&&d.progress<d.target)d.rooms[d.progress].start=dungeonEvidence(d.rooms[d.progress].kind);
  if(d.progress>=d.target){d.cleared=true;data.legacy.dungeons++;addXP(d.xp);addCoins(d.coins);companionBond(8);data.inventory.trophies.push(`${d.name} · ${todayKey()}`);data.timeline.unshift({date:todayKey(),text:`Dungeon cleared: ${d.name}`});toast(`DUNGEON CLEAR · +${d.xp} XP · ◈${d.coins}`);}
  save();renderAll();renderQuestTab("dungeons");
}

function renderSkills(){
  document.getElementById("coreStatGrid").innerHTML=Object.entries(data.stats).map(([k,s])=>`<div class="stat-card"><p class="eyebrow">${k}</p><strong>${s.level}</strong><div class="mini-progress"><div class="mini-progress-fill" style="width:${s.xp/statRequired(s.level)*100}%"></div></div><p class="meta">${s.xp}/${statRequired(s.level)} stat XP</p></div>`).join("");
  const byBranch={};Object.values(data.skills).forEach(s=>(byBranch[s.branch]??=[]).push(s));
  document.getElementById("skillTrees").innerHTML=Object.entries(byBranch).map(([branch,skills])=>`<details class="skill-branch"><summary>${esc(branch)} · ${skills.filter(s=>s.state==="Mastered").length}/${skills.length} mastered</summary><div class="skill-list">${skills.map(s=>{
    s.practiceDays=s.practiceDays||[];
    const reqSessions=5,reqDays=3;
    const masteryReady=s.xp>=100&&s.practice>=reqSessions&&s.practiceDays.length>=reqDays;
    return `<div class="skill-row"><div class="row-between"><div><strong>${esc(s.name)}</strong><p class="meta rarity-${s.rarity.toLowerCase()}">${s.rarity}</p></div><span class="skill-state">${s.state}</span></div><div class="mini-progress"><div class="mini-progress-fill" style="width:${Math.min(100,s.xp)}%"></div></div><p class="meta">${s.xp}/100 skill XP · ${s.practice} sessions · ${s.practiceDays.length}/${reqDays} days</p>${s.state!=="Mastered"?`<p class="meta mastery-hint">${masteryReady?"Mastery requirements satisfied. Log a successful session to confirm mastery.":`Mastery needs 100 XP, ${reqSessions} sessions, and ${reqDays} separate days.`}</p>`:""}<div class="card-actions"><button class="secondary-btn" data-practice-skill="${s.id}" ${s.state==="Locked"?"disabled":""}>Log Progress</button></div></div>`;
  }).join("")}</div></details>`).join("");
  const specs=[
    ["Artist",avg(["creativity","intellect"])],
    ["Performer",avg(["creativity","charisma"])],
    ["Developer",avg(["intellect","discipline"])],
    ["Athlete",avg(["strength","agility","endurance"])],
    ["Entrepreneur",avg(["intellect","charisma","discipline"])],
    ["Combatant",Math.round((data.stats.strength.level+data.stats.agility.level+data.stats.endurance.level)/3)]
  ];
  document.getElementById("specializationList").innerHTML=`<div class="list-stack">${specs.map(([n,v])=>`<div class="list-card"><div class="row-between"><strong>${n}</strong><span>${v}</span></div><div class="mini-progress"><div class="mini-progress-fill" style="width:${Math.min(100,v/25*100)}%"></div></div></div>`).join("")}</div>`;
}
function avg(keys){return Math.round(keys.reduce((a,k)=>a+data.stats[k].level,0)/keys.length);}

function openSkillProgress(id){
  const s=data.skills[id];if(!s||s.state==="Locked")return;
  s.practiceDays=s.practiceDays||[];
  openModal(`Log ${s.name} Progress`,`<form id="skillProgressForm" data-skill-id="${s.id}">
    <div class="list-card"><div class="row-between"><strong>${esc(s.name)}</strong><span>${esc(s.state)}</span></div><p class="meta">${s.xp}/100 Skill XP · ${s.practice} sessions · ${s.practiceDays.length} practice days</p></div>
    <div class="form-grid" style="margin-top:14px">
      <div class="field"><label>Practice Minutes</label><input name="minutes" type="number" min="1" max="240" value="20" required></div>
      <div class="field"><label>Quality</label><select name="quality"><option value="1">Light / Review</option><option value="2" selected>Solid Practice</option><option value="3">Strong Session</option></select></div>
    </div>
    <div class="field"><label>Measured Result (optional)</label><input name="result" placeholder="Example: 6 pull-ups, 42 WPM, practiced transitions"></div>
    <div class="field"><label>Notes</label><textarea name="notes" placeholder="What did you actually practice?"></textarea></div>
    <button class="primary-btn" type="submit">Record Progress</button>
  </form>`,"SKILL PROGRESS");
}

function recordSkillProgress(id,minutes,quality,result,notes){
  const s=data.skills[id];if(!s||s.state==="Locked")return;
  s.practiceDays=s.practiceDays||[];
  s.logs=s.logs||[];
  const day=todayKey();
  if(!s.practiceDays.includes(day))s.practiceDays.push(day);
  s.practice++;
  const gain=Math.min(20,Math.max(5,Math.round(minutes/5)+quality*2));
  s.xp=Math.min(100,s.xp+gain);
  s.lastPracticed=day;
  s.logs.unshift({date:day,minutes,quality,result,notes,xp:gain});
  addXP(Math.max(5,Math.round(gain/2)));
  addStat(statForBranch(s.branch),Math.max(3,Math.round(gain/3)));
  if(s.xp>=100&&s.practice>=5&&s.practiceDays.length>=3){
    s.state="Mastered";
    data.legacy.skillsMastered=Object.values(data.skills).filter(x=>x.state==="Mastered").length;
    unlockRelatedSkills(s.branch);
    companionBond(3);
    toast(`SKILL MASTERED · ${s.name}`);
  } else if(s.xp>=70)s.state="Proficient";
  else if(s.xp>=40)s.state="Developing";
  else s.state="Learning";
  save();initAchievements();renderAll();
}
function statForBranch(branch){return ({Strength:"strength",Agility:"agility",Endurance:"endurance",Intellect:"intellect",Discipline:"discipline",Creativity:"creativity",Charisma:"charisma",Combat:"agility"})[branch]||"intellect";}
function unlockRelatedSkills(branch){
  const skills=Object.values(data.skills).filter(s=>s.branch===branch);
  const firstLocked=skills.find(s=>s.state==="Locked");if(firstLocked)firstLocked.state="Discovered";
}

function renderJourneyTab(tab="goals"){
  const el=document.getElementById("journeyTabContent");
  if(tab==="goals"){
    el.innerHTML=`<div class="list-stack">${data.goals.map(g=>`<article class="list-card"><div class="row-between"><strong>${esc(g.name)}</strong><span class="tag">${esc(g.status||"Active")}</span></div>${g.type==="numeric"?`<p class="meta">${money(g.current)} / ${money(g.target)}</p><div class="mini-progress"><div class="mini-progress-fill" style="width:${Math.min(100,g.current/g.target*100)}%"></div></div>`:`<p class="meta">Milestone-based objective</p>`}</article>`).join("")}</div>`;
  } else if(tab==="arcs"){
    el.innerHTML=`<div class="list-stack">${data.arcs.map(a=>`<article class="list-card"><div class="row-between"><strong>${esc(a.name)}</strong><span>${a.progress}%</span></div><div class="mini-progress"><div class="mini-progress-fill" style="width:${a.progress}%"></div></div><p class="meta">${a.chapters.map((c,i)=>`${i+1}. ${c}`).join(" · ")}</p><p class="meta">Final Boss: ${esc(a.boss)}</p></article>`).join("")}</div>`;
  } else if(tab==="chapter"){
    const since=data.lifeChapter.start;
    el.innerHTML=`<div class="panel"><p class="eyebrow">LIFE CHAPTER</p><h2>${esc(data.lifeChapter.name)}</h2><p class="meta">"${esc(data.lifeChapter.subtitle)}" · Started ${since}</p><div class="legacy-grid" style="margin-top:16px">${metric("Level",data.player.level)}${metric("Rank",data.player.rank)}${metric("Skills Mastered",data.legacy.skillsMastered)}${metric("Bosses",data.legacy.bosses)}${metric("Dungeons",data.legacy.dungeons)}${metric("Quests",data.legacy.quests)}</div></div>`;
  } else if(tab==="timeline"){
    el.innerHTML=`<div class="panel"><div class="timeline">${data.timeline.slice(0,60).map(t=>`<div class="timeline-item"><strong>${esc(t.text)}</strong><p class="meta">${esc(t.date)}</p></div>`).join("")}</div></div>`;
  } else {
    el.innerHTML=`<div class="legacy-grid">${metric("Quests",data.legacy.quests)}${metric("Skills",data.legacy.skillsMastered)}${metric("Bosses",data.legacy.bosses)}${metric("Dungeons",data.legacy.dungeons)}${metric("Workouts",data.legacy.workouts)}${metric("Learning Hours",data.legacy.learningHours.toFixed(1))}${metric("Performances",data.legacy.performances)}${metric("Projects",data.legacy.projects)}${metric("Skill Income",money(data.legacy.skillIncome))}</div>`;
  }
}
function metric(label,val){return `<div class="metric"><p class="eyebrow">${label}</p><strong>${val}</strong></div>`;}

function renderShadeTab(tab="overview"){
  setText("shadeLevel",data.player.level);setText("shadeStageFull",data.companion.stage);setText("shadeBond",data.companion.bond);
  document.getElementById("bondProgress").style.width=`${Math.min(100,data.companion.bond/20*100)}%`;
  renderShadeHero();
  const el=document.getElementById("shadeTabContent");
  const profile=getShadeProfile(data.companion.stage);

  if(tab==="overview"){
    const total=Object.values(data.stats).reduce((a,s)=>a+s.level,0)||1;
    el.innerHTML=`
      <div class="panel">
        <div class="row-between">
          <div><p class="eyebrow">FORM</p><h3>${esc(profile.formName)}</h3></div>
          <div><p class="eyebrow">ROLE</p><h3>${esc(profile.role)}</h3></div>
        </div>
        <p class="meta" style="margin-top:10px">${esc(profile.resonance)}</p>
      </div>

      <div class="panel">
        <p class="eyebrow">ABILITIES</p>
        <div class="list-stack" style="margin-top:12px">
          ${profile.abilities.map(a=>`<div class="list-card"><strong>${esc(a)}</strong></div>`).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="row-between">
          <div><p class="eyebrow">MOOD</p><h3>${esc(data.companion.mood)}</h3></div>
          <div><p class="eyebrow">STAGE</p><h3>${esc(data.companion.stage)}</h3></div>
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">AFFINITY</p>
        <div class="affinity-grid" style="margin-top:12px">
          ${Object.entries(data.stats).map(([k,s])=>`<div class="affinity-item"><div class="row-between"><span>${k}</span><strong>${Math.round(s.level/total*100)}%</strong></div></div>`).join("")}
        </div>
      </div>
    `;
  } else if(tab==="evolution"){
    const mastered=data.legacy.skillsMastered;
    const reqs=[
      ["Awakened","Level 5 · Bond 2 · 1 mastered skill",data.player.level>=5&&data.companion.bond>=2&&mastered>=1],
      ["Developed","Level 15 · Bond 5 · 5 mastered skills",data.player.level>=15&&data.companion.bond>=5&&mastered>=5],
      ["Ascended","Level 30 · Bond 10 · 10 mastered skills",data.player.level>=30&&data.companion.bond>=10&&mastered>=10],
      ["Elite","Level 50 · Bond 15 · 15 mastered skills",data.player.level>=50&&data.companion.bond>=15&&mastered>=15],
      ["Mythic","Level 75 · Bond 20 · 20 mastered skills",data.player.level>=75&&data.companion.bond>=20&&mastered>=20]
    ];
    checkCompanionStage();el.innerHTML=`${data.companion.pendingEvolution?`<div class="panel evolution-ceremony"><p class="eyebrow">EVOLUTION TRIAL COMPLETE</p><h3>SHADE · ${esc(data.companion.pendingEvolution)}</h3><p class="meta">The requirements are fulfilled. Confirm the transformation to unlock the next form.</p><button class="primary-btn" data-awaken-shade>Begin Evolution</button></div>`:`<div class="panel"><strong>Current form: ${esc(data.companion.stage)}</strong><p class="meta">Meet the next requirements to awaken a new form.</p></div>`}<div class="list-stack">${reqs.map(([n,r,ok])=>`<div class="list-card"><div class="row-between"><strong>${n}</strong><span>${ok?"✓":"🔒"}</span></div><p class="meta">${r}</p></div>`).join("")}</div>`;
  } else if(tab==="cosmetics"){
    el.innerHTML=`<div class="list-stack">${data.companion.cosmetics.map(c=>`<div class="list-card"><div class="row-between"><strong>${esc(c)}</strong><span>${data.companion.equipped.includes(c)?"Equipped":"Owned"}</span></div></div>`).join("")}</div>`;
  } else if(tab==="room"){
    el.innerHTML=`<div class="panel"><p class="eyebrow">SHADE'S ROOM</p><h3>Trophy Archive</h3><div class="list-stack" style="margin-top:12px">${data.inventory.trophies.length?data.inventory.trophies.map(t=>`<div class="list-card">${esc(t)}</div>`).join(""):`<div class="list-card"><p class="meta">No trophies yet. Bosses, dungeons, performances, and milestones will fill this room.</p></div>`}</div></div>`;
  } else {
    el.innerHTML=`<div class="panel"><div class="timeline">${data.timeline.filter(t=>/SHADE|Boss|Dungeon|Skill|Level|Achievement/i.test(t.text)).slice(0,40).map(t=>`<div class="timeline-item"><strong>${esc(t.text)}</strong><p class="meta">${t.date}</p></div>`).join("")}</div></div>`;
  }
}


function ensureTraining(){
  data.training=data.training||{};
  data.training.completedSessions=Number(data.training.completedSessions||0);
  data.training.readiness=data.training.readiness||{date:null,energy:3,soreness:1,time:60};
  data.training.exerciseProgress=data.training.exerciseProgress||{};
  data.training.performanceHistory=data.training.performanceHistory||[];
  data.training.recoveryDays=data.training.recoveryDays||[];
  if(data.training.activeWorkout===undefined)data.training.activeWorkout=null;
}
function exerciseProgress(id){
  ensureTraining();
  return data.training.exerciseProgress[id]||(data.training.exerciseProgress[id]={sessions:0,totalSets:0,best:0,last:null});
}
function difficultyIndex(d){return TRAINING_DIFFICULTIES.indexOf(d);}
function meetsExerciseBaseline(id){
  const ex=exerciseLibrary.find(x=>x.id===id);
  const p=exerciseProgress(id);
  if(!ex||!p||p.sessions<1)return false;
  // One clean measured session at roughly the programmed target is evidence of ability.
  return Number(p.best||0) >= Number(ex.target||1)*0.8;
}
function familyAbilityScore(family){
  let score=0;
  exerciseLibrary.filter(ex=>ex.family===family).forEach(ex=>{
    const p=exerciseProgress(ex.id);
    if(!p.sessions)return;
    if(meetsExerciseBaseline(ex.id))score += ex.difficulty==="Beginner" ? 1 : ex.difficulty==="Intermediate" ? 2 : ex.difficulty==="Hard" ? 3 : 4;
    if(p.sessions>=3)score += 1;
  });
  return score;
}
function completedIntermediateCount(){
  return Object.entries(data.training.exerciseProgress||{}).filter(([id,p])=>{
    const ex=exerciseLibrary.find(x=>x.id===id);return ex&&difficultyIndex(ex.difficulty)>=1&&p.sessions>=1&&meetsExerciseBaseline(id);
  }).length;
}
function familyTrainingTier(family){
  const score=familyAbilityScore(family);
  const n=data.training.completedSessions;
  if(score>=18&&completedIntermediateCount()>=4)return"Very Hard";
  if(score>=10&&completedIntermediateCount()>=2)return"Hard";
  if(score>=3||n>=3)return"Intermediate";
  return"Beginner";
}
function isExerciseUnlocked(ex){
  ensureTraining();
  if(ex.difficulty==="Beginner")return true;
  const prereqs=(ex.requires||[]).every(id=>meetsExerciseBaseline(id));
  if(!prereqs)return false;
  const familyTier=familyTrainingTier(ex.family);
  if(ex.difficulty==="Intermediate")return difficultyIndex(familyTier)>=1;
  if(ex.difficulty==="Hard")return difficultyIndex(familyTier)>=2;
  if(ex.difficulty==="Very Hard")return difficultyIndex(familyTier)>=3;
  if(ex.difficulty==="Expert")return data.training.completedSessions>=20&&completedIntermediateCount()>=6;
  return false;
}
function trainingTier(){
  ensureTraining();
  const families=["Push","Pull","Legs","Core","Conditioning","Combat"];
  return families.map(f=>familyTrainingTier(f)).sort((a,b)=>difficultyIndex(b)-difficultyIndex(a))[0]||"Beginner";
}
function readinessLabel(r){
  if(r.soreness>=3||r.energy<=1)return"Recovery";
  if(r.soreness>=2||r.energy===2)return"Reduced";
  if(r.energy>=4&&r.soreness===0)return"High";
  return"Good";
}
function poolForFamilies(families){
  return exerciseLibrary.filter(ex=>families.includes(ex.family)&&isExerciseUnlocked(ex));
}
function selectionPriority(ex){
  const tier=familyTrainingTier(ex.family);
  const gap=Math.abs(difficultyIndex(tier)-difficultyIndex(ex.difficulty));
  // Favor the highest demonstrated-safe difficulty, then foundations.
  return gap*10 - difficultyIndex(ex.difficulty);
}
function selectExercises(pool,count,used=new Set()){
  const out=[];
  const sorted=[...pool].sort((a,b)=>selectionPriority(a)-selectionPriority(b));
  for(const ex of sorted){
    if(out.length>=count)break;
    if(used.has(ex.id))continue;
    out.push(ex);used.add(ex.id);
  }
  return out;
}
function timeProfile(minutes){
  if(minutes<=30)return{label:"Express",warmup:3,main:3,accessory:0,core:1,cooldown:2,mainSets:3,accessorySets:2};
  if(minutes<=45)return{label:"Short",warmup:4,main:4,accessory:1,core:2,cooldown:3,mainSets:3,accessorySets:2};
  if(minutes<=60)return{label:"Standard",warmup:5,main:4,accessory:2,core:3,cooldown:4,mainSets:3,accessorySets:3};
  if(minutes<=75)return{label:"Extended",warmup:5,main:5,accessory:3,core:3,cooldown:4,mainSets:4,accessorySets:3};
  return{label:"Full Session",warmup:6,main:5,accessory:4,core:4,cooldown:5,mainSets:4,accessorySets:3};
}
function clonePhaseExercise(ex,phase){
  return {...ex,phase,completedSets:[],skipped:false};
}
function chooseWarmup(protocol,profile){
  const isLower=protocol.families.includes("Legs")&&!protocol.families.includes("Push");
  const isUpper=protocol.families.includes("Push")||protocol.families.includes("Pull");
  const base=isLower?TRAINING_PHASE_LIBRARY.lowerWarmup:isUpper?TRAINING_PHASE_LIBRARY.upperWarmup:TRAINING_PHASE_LIBRARY.fullWarmup;
  return base.slice(0,profile.warmup).map(ex=>clonePhaseExercise(ex,"Warm-Up"));
}
function chooseCooldown(profile){
  return TRAINING_PHASE_LIBRARY.cooldown.slice(0,profile.cooldown).map(ex=>clonePhaseExercise(ex,"Cooldown"));
}
function chooseExtendedMobility(protocol,profile){
  if(!protocol.families.includes("Legs")||profile.label==="Express"||profile.label==="Short")return[];
  const count=profile.label==="Full Session"?6:profile.label==="Extended"?5:3;
  const pool=exerciseLibrary.filter(ex=>ex.family==="Mobility"&&isExerciseUnlocked(ex));
  return selectExercises(pool,count,new Set()).map(ex=>{
    const item=clonePhaseExercise(ex,"Mobility Prep");
    item.sets=1;
    return item;
  });
}
function scaleForReadiness(ex,state){
  const copy={...ex};
  if(state==="Recovery"){
    copy.sets=Math.min(copy.sets,2);
    copy.target=copy.metric==="reps"?Math.max(5,Math.round(copy.target*.75)):copy.target;
  }else if(state==="Reduced"){
    // Keep a complete workout, but trim fatigue rather than deleting entire phases.
    if(["Push","Pull","Legs","Conditioning","Combat"].includes(copy.family)){
      copy.sets=Math.max(2,copy.sets-1);
      if(copy.metric==="reps")copy.target=Math.max(5,Math.round(copy.target*.85));
      if(copy.metric==="seconds")copy.target=Math.max(20,Math.round(copy.target*.85));
    }
  }else if(state==="High"){
    if(["Push","Pull","Legs"].includes(copy.family)&&copy.sets<4)copy.sets++;
  }
  return copy;
}
function chooseBalancedMain(protocol,state,profile){
  const families=[...protocol.families];
  let pool=poolForFamilies(families).filter(ex=>!["Core","Mobility","Balance"].includes(ex.family));
  if(state==="Recovery")return[];
  if(state==="Reduced"){
    // No high-fatigue techniques during noticeable soreness.
    pool=pool.filter(ex=>difficultyIndex(ex.difficulty)<=difficultyIndex("Intermediate")&&!["sprint_interval"].includes(ex.id));
  }

  const used=new Set(),out=[];
  const upper=families.includes("Push")&&families.includes("Pull");
  if(upper){
    const push=pool.filter(ex=>ex.family==="Push");
    const pull=pool.filter(ex=>ex.family==="Pull");
    const pushNeed=profile.main>=4?2:1;
    const pullNeed=profile.main>=4?2:1;
    out.push(...selectExercises(push,pushNeed,used));
    out.push(...selectExercises(pull,pullNeed,used));
  }

  const primaryFamilies=families.filter(f=>!["Core","Mobility","Balance"].includes(f));
  for(const fam of primaryFamilies){
    if(out.length>=profile.main)break;
    const pick=pool.find(ex=>ex.family===fam&&!used.has(ex.id));
    if(pick){out.push(pick);used.add(pick.id);}
  }
  if(out.length<profile.main)out.push(...selectExercises(pool,profile.main-out.length,used));

  return out.slice(0,profile.main).map(ex=>{
    const scaled=scaleForReadiness(ex,state);
    if(state!=="Reduced"&&state!=="Recovery")scaled.sets=Math.max(scaled.sets,profile.mainSets||scaled.sets);
    return clonePhaseExercise(scaled,"Main Training");
  });
}
function chooseAccessories(protocol,state,profile,usedIds){
  if(profile.accessory<=0||state==="Recovery")return[];
  let pool=poolForFamilies(protocol.families)
    .filter(ex=>!usedIds.has(ex.id)&&["Push","Pull","Legs","Conditioning","Combat"].includes(ex.family));
  if(state==="Reduced")pool=pool.filter(ex=>difficultyIndex(ex.difficulty)<=difficultyIndex("Intermediate"));
  return selectExercises(pool,profile.accessory,new Set(usedIds))
    .map(ex=>{
      const scaled=scaleForReadiness(ex,state);
      if(state!=="Reduced"&&state!=="Recovery")scaled.sets=Math.max(scaled.sets,profile.accessorySets||scaled.sets);
      return clonePhaseExercise(scaled,"Accessories");
    });
}
function chooseCoreMobility(protocol,state,profile,usedIds){
  let fams=["Core","Mobility"];
  if(state==="Recovery")fams=["Mobility","Balance","Core"];
  let pool=poolForFamilies(fams).filter(ex=>!usedIds.has(ex.id));
  const picks=[];
  const used=new Set(usedIds);
  // Always favor at least one actual core movement unless in pure recovery.
  if(state!=="Recovery"){
    const core=pool.find(ex=>ex.family==="Core");
    if(core){picks.push(core);used.add(core.id);}
  }
  for(const ex of pool){
    if(picks.length>=profile.core)break;
    if(used.has(ex.id))continue;
    picks.push(ex);used.add(ex.id);
  }
  return picks.slice(0,profile.core).map(ex=>clonePhaseExercise(scaleForReadiness(ex,state),"Core & Mobility"));
}
function spadeTemplateExercise(id,phase,sets,target,readiness){
  const ex=exerciseLibrary.find(x=>x.id===id)||TRAINING_PHASE_LIBRARY.cooldown.find(x=>x.id===id)||TRAINING_PHASE_LIBRARY.upperWarmup.find(x=>x.id===id)||Object.values(TRAINING_PHASE_LIBRARY).flat().find(x=>x.id===id);
  if(!ex)return null;
  const regression={pullup:"passive_hang",dip:"bench_dip",pike_pushup:"pushup",explosive_pushup:"pushup",bag_12_exit:"bag_fixed_punch",bag_slip_combo:"bag_fixed_punch",cossack_squat:"hip_9090",deep_squat_hold:"hip_9090",side_plank:"plank",hollow_hold:"plank",lying_leg_raise:"knee_raise",reverse_crunch:"dead_bug"};
  let chosen=ex;
  if(!ex.simple && !["Warm-Up","Cooldown","Mobility"].includes(ex.family) && !isExerciseUnlocked(ex)){
    chosen=exerciseLibrary.find(x=>x.id===regression[id]&&isExerciseUnlocked(x))||exerciseLibrary.find(x=>x.family===ex.family&&x.difficulty==="Beginner"&&x.id!==id)||null;
  }
  if(!chosen)return null;
  const item=clonePhaseExercise(scaleForReadiness(chosen,readiness.state),phase);
  item.sets=readiness.state==="High"&&["Push","Pull","Legs"].includes(item.family)?Math.min(4,sets+1):readiness.state==="Reduced"&&!["Warm-Up","Cooldown","Mobility"].includes(item.family)?Math.min(sets,2):sets;
  const base=chosen.id===id?target:chosen.target;
  item.target=readiness.state==="Reduced"&&["reps","seconds"].includes(item.metric)?Math.max(1,Math.round(base*.8)):base;
  if(chosen.notes&&!item.notes)item.notes=chosen.notes;
  if(chosen.id!==id)item.notes=`Progression toward ${ex.name}`;
  return item;
}
function trainingEstimate(exercises){
  return Math.ceil(exercises.reduce((n,e)=>n+45+e.sets*(e.metric==='seconds'?e.target:e.metric==='minutes'?60*e.target:4*e.target)+Math.max(0,e.sets-1)*(e.simple||e.family==='Mobility'?20:e.family==='Core'||e.family==='Balance'?60:90),0)/60);
}
function sorenessAllows(e,r){
  if(r.soreness<2||!r.soreArea||r.soreArea==='all')return true;
  const text=(e.name+' '+e.focus).toLowerCase();
  if(r.soreArea==='upper')return !['Push','Pull','Combat'].includes(e.family)&&! /shoulder|chest|scapular|lat stretch|arm circle|hang|plank|bird dog|carry|thoracic/.test(text);
  if(r.soreArea==='lower')return !['Legs','Conditioning','Combat','Balance'].includes(e.family)&&! /hip|ankle|squat|lunge|hamstring|calf|leg raise|knee raise|frog|jog|walk|carry|garhammer|reverse crunch/.test(text);
  if(r.soreArea==='core')return !['Core','Combat'].includes(e.family)&&! /plank|core|carry|rotation|dead bug|bird dog|romanian deadlift|goblet/.test(text);
  return true;
}
function spadeStructuredWorkout(day,readiness){
  const recovery=readiness.state==='Recovery', minutes=Number(readiness.time||60);
  const groups=recovery?[["Gentle Recovery",[["warm_easy_cardio",1,180],["cat_cow",1,8],["hip_9090",1,10],["shoulder_cars",1,5],["cool_breath",1,5]]]]:templateForDay(day);
  if(!groups)return null;
  const customized=Array.isArray(weeklyTemplates()[day]);
  const exercises=[], seen=new Set();
  const estimate=()=>trainingEstimate(exercises);
  const work=e=>!e.simple&&!['Mobility','Warm-Up','Cooldown'].includes(e.family);
  const add=(id,phase,sets,target,extra=false)=>{
    const item=spadeTemplateExercise(id,phase,sets,target,readiness);
    if(!item||seen.has(item.id)||!sorenessAllows(item,readiness))return false;
    if(extra&&item.id!==id)return false;
    item.sets=sets;
    if(item.simple)item.sets=1;
    if(readiness.state==='Reduced'&&work(item))item.sets=Math.min(2,item.sets);
    if(extra){item.notes=[item.notes,'Additional time / readiness block'].filter(Boolean).join(' · ');item.extension=true;}
    exercises.push(item);seen.add(item.id);return true;
  };
  const short=minutes<=30;
  groups.forEach(([phase,entries])=>{
    const cap=recovery?entries.length:short?1:minutes<=45?Math.max(1,Math.ceil(entries.length*.7)):entries.length;
    entries.slice(0,cap).forEach(([id,sets,target])=>add(id,phase,short?Math.min(sets,2):sets,target));
  });
  // Keep one movement per primary family where possible; trim extras before anchor sets.
  while(estimate()>minutes){
    const i=exercises.findLastIndex(e=>work(e)&&exercises.some(x=>x!==e&&x.family===e.family));
    if(i>=0){seen.delete(exercises[i].id);exercises.splice(i,1);continue;}
    const e=exercises.filter(e=>work(e)&&e.sets>1).sort((a,b)=>b.sets-a.sets)[0];
    if(e){e.sets--;continue;}
    const j=exercises.findLastIndex(e=>e.family==='Mobility'&&exercises.filter(x=>x.family==='Mobility').length>1);
    if(j>=0){seen.delete(exercises[j].id);exercises.splice(j,1);continue;}
    if(exercises.length>1){seen.delete(exercises.at(-1).id);exercises.pop();continue;}break;
  }
  if(!customized&&!recovery&&SPADE_LIFT_DAYS.includes(day)&&minutes>=40){
    const high=readiness.state==='High', good=readiness.state==='Good';
    const extras=day===2?[["dumbbell_lateral_raise","Strength Accessories",2,12],["hammer_curl","Strength Accessories",2,10],["dead_bug","Inside · Core Focus",2,8],["calf_raise","Strength Accessories",2,15]]:day===4?[["single_leg_stand","Skills · Control + Balance",2,30],["glute_bridge","Legs · Bodyweight Control",2,12],["dead_bug","Inside · Core",2,8],["hammer_curl","Strength Accessories",2,10]]:[["hammer_curl","Strength Accessories",2,10],["single_leg_stand","Skills · Control + Balance",2,30],["calf_raise","Strength Accessories",2,15],["dead_bug","Inside · Core",2,8]];
    const mobility=[["ankle_rocks","Inside · Mobility",1,10],["thoracic_rotations","Inside · Mobility",1,6],["cat_cow","Inside · Mobility",1,8],["hip_9090","Inside · Mobility",1,10]];
    const conditioning=[["bag_jab","Boxing · Technique",2,60],["steady_jog","Conditioning",1,5]];
    let count=0;const limit=minutes>=75?5:minutes>=60?3:1;
    const candidates=high?[...extras.slice(0,2),...conditioning,...extras.slice(2),...mobility]:good?[...extras.slice(0,1),...mobility,...extras.slice(1)]:mobility;
    for(const [id,phase,sets,target] of candidates){
      if(count>=limit)break;
      if(add(id,phase,sets,target,true)){
        if(estimate()>minutes){seen.delete(exercises.at(-1).id);exercises.pop();}else count++;
      }
    }
    if(high&&minutes>=60){const e=exercises.find(e=>!e.extension&&['Push','Pull','Legs'].includes(e.family)&&e.sets<4);if(e){e.sets++;if(estimate()>minutes)e.sets--;}}
    if(high||good){let upgrades=0;for(const e of exercises.filter(e=>!e.extension&&work(e)&&['Push','Pull','Legs'].includes(e.family))){
      const prev=[...data.workouts].reverse().map(w=>w.exerciseLog?.find(x=>x.id===e.id)).find(Boolean);
      if(upgrades>=2||!prev?.completedSets?.length||prev.completedSets.length<prev.sets||!prev.completedSets.every(v=>v>=prev.target)||!['reps','seconds'].includes(e.metric))continue;
      const step=e.metric==='seconds'?5:1,before=e.target;e.target=Math.max(before,Math.min(before+step,Number(prev.target)+step));
      if(estimate()>minutes)e.target=before;else if(e.target>before){upgrades++;e.notes=[e.notes,'Progression from previous completed targets'].filter(Boolean).join(' · ');}
    }}
  }
  // Place added strength/technique before private mobility/core and cooldown.
  const order=e=>e.phase==='Cooldown'?4:e.phase.startsWith('Inside')||e.phase==='Mobility'?3:e.phase==='Warm-Up'?0:e.phase.includes('Finisher')||e.phase.includes('Boxing')||e.phase==='Conditioning'?2:1;
  return exercises.sort((a,b)=>order(a)-order(b));
}
function generateRecommendedWorkout(readiness){
  ensureTraining();
  const day=Number(readiness.sessionDay??new Date().getDay());
  const protocol=WEEKLY_TRAINING_PROTOCOL[day];
  const state=(SPADE_LIFT_DAYS.includes(day)||[1,5].includes(day))?readinessLabel(readiness):"Recovery";
  const profile=timeProfile(readiness.time);
  let name=protocol.name;

  if(state==="Recovery")name="Recovery & Mobility Protocol";
  else if(state==="Reduced")name=`Reduced ${protocol.name}`;

  const structured=spadeStructuredWorkout(day,{...readiness,state});
  const warmup=structured?[]:chooseWarmup(protocol,profile);
  const mobilityPrep=structured?[]:chooseExtendedMobility(protocol,profile);
  const main=structured?[]:chooseBalancedMain(protocol,state,profile);
  const usedIds=new Set(main.map(e=>e.id));
  const accessory=structured?[]:chooseAccessories(protocol,state,profile,usedIds);
  accessory.forEach(e=>usedIds.add(e.id));
  const core=structured?[]:chooseCoreMobility(protocol,state,profile,usedIds);
  const cooldown=structured?[]:chooseCooldown(profile);

  const exercises=structured||[...warmup,...mobilityPrep,...main,...accessory,...core,...cooldown];
  const workout={
    id:uid("tw"),date:todayKey(),name,
    readiness:{...readiness,state},
    tier:trainingTier(),
    capabilityTier:protocol.families.includes("Legs")?familyTrainingTier("Legs"):trainingTier(),
    durationProfile:profile.label,
    targetMinutes:readiness.time,
    startedAt:new Date().toISOString(),
    exercises,
    completed:false
  };
  data.training.readiness={date:todayKey(),...readiness};
  data.training.activeWorkout=workout;
  data.training.lastGenerated=todayKey();
  save();
  return workout;
}
function isRecoveryDay(date=todayKey()){
  ensureTraining();
  return (data.training.recoveryDays||[]).includes(date);
}
function activateRecoveryDay(){
  ensureTraining();
  const day=todayKey();
  if(isRecoveryDay(day)){toast("RECOVERY PROTOCOL ALREADY ACTIVE");renderFitnessModal();return;}
  if(data.training.activeWorkout){
    toast("FINISH OR ABANDON THE ACTIVE WORKOUT FIRST");
    return;
  }
  data.training.recoveryDays.push(day);
  data.training.readiness={date:day,energy:data.training.readiness?.energy||3,soreness:data.training.readiness?.soreness||1,time:15,state:"Recovery"};

  // A planned rest day changes the physical daily quest instead of pretending
  // that recovery is a missed workout. XP is earned when the protocol is cleared.
  const physical=data.daily?.quests?.find(q=>q.id===`${day}_physical` && !q.completed);
  if(physical){
    physical.title="Recovery Protocol";
    physical.description="Honor the planned rest day: no hard training. Complete 5–10 min of light mobility or an easy walk, hydrate, eat normally with solid protein, and prioritize sleep.";
    physical.difficulty="Easy";
    physical.xp=10;
    physical.coins=0;
    physical.stats={discipline:5,endurance:3};
  }

  const recovery=findSkillByName("Recovery");
  ensureSkillDiscovered(recovery);
  data.timeline.unshift({date:day,text:"Recovery Protocol activated."});
  save();renderAll();renderFitnessModal();
  toast("SYSTEM STATUS · RECOVERY PROTOCOL ACTIVE");
}
function openReadinessCheck(){
  ensureTraining();
  const day=new Date().getDay();
  const last=[...data.workouts].reverse().find(w=>w.name?.includes('Full Body')&&w.date);
  const age=last?(Date.parse(todayKey())-Date.parse(last.date))/86400000:Infinity;
  const suggested=SPADE_LIFT_DAYS.includes(day)&&age>=1&&age<=3&&last.name.includes(SPADE_SESSION_NAMES[day])?(day===2?6:day===4?2:4):day;
  openModal("Training Readiness",`<form id="readinessForm">
    <div class="list-card"><strong>SHADE Calibration</strong><p class="meta">Your answers change today's workout. Recovery is valid progression.</p><div class="card-actions"><button class="secondary-btn" type="button" data-activate-recovery>Make Today a Recovery Day</button></div></div>
    <div class="form-grid" style="margin-top:14px">
      <div class="field"><label>Energy</label><select name="energy">
        <option value="1">1 · Drained</option><option value="2">2 · Low</option><option value="3" selected>3 · Normal</option><option value="4">4 · Good</option><option value="5">5 · Excellent</option>
      </select></div>
      <div class="field"><label>Soreness</label><select name="soreness">
        <option value="0">0 · Fresh</option><option value="1" selected>1 · Mild</option><option value="2">2 · Noticeable</option><option value="3">3 · Very Sore</option>
      </select></div>
    </div>
    <div class="field"><label>Where are you sore?</label><select name="soreArea"><option value="all">General / none</option><option value="upper">Upper body</option><option value="lower">Lower body</option><option value="core">Core</option></select><p class="meta">Noticeable soreness avoids loading the selected area. Very sore or drained means gentle recovery. Stop if a movement hurts.</p></div>
    <div class="field"><label>Today's Session</label><select name="sessionDay">
      <option value="${new Date().getDay()}" ${suggested===day?"selected":""}>${SPADE_LIFT_DAYS.includes(new Date().getDay())?"Scheduled: "+SPADE_SESSION_NAMES[new Date().getDay()]:"Recovery / No scheduled lifting"}</option>
      ${SPADE_LIFT_DAYS.filter(d=>d!==new Date().getDay()).map(d=>`<option value="${d}" ${suggested===d?"selected":""}>${suggested===d?"Suggested alternative · ":""}${new Date().getDay()===0&&d===6?"Sunday alternative":"Choose"}: ${SPADE_SESSION_NAMES[d]}</option>`).join("")}
      ${[1,5].includes(new Date().getDay())?"":`<option value="1">Optional 10–12 min Core + Mobility</option>`}
    </select><p class="meta">If you recently completed the scheduled session, another full-body template may be suggested. You can override it. Avoid stacking hard full-body sessions on consecutive days.</p></div>
    <div class="field"><label>Time Available</label><select name="time">${[15,20,30,40,45,50,60,75,90].map(n=>`<option value="${n}" ${n===(dayInfo().busy?20:SPADE_TRAINING_MINUTES[new Date().getDay()]||45)?"selected":""}>${n} min</option>`).join("")}</select></div>
    <button class="primary-btn" type="submit">Generate Today's Training</button>
  </form>`,"TRAINING ENGINE");
}
function targetText(ex){
  if(ex.simple)return `${ex.target} ${ex.metric}`;
  return `${ex.sets} × ${ex.target} ${ex.metric}`;
}
function phaseOrder(){
  return ["Warm-Up","Mobility Prep","Upper Body Strength","Strength Accessories","Athletic Finisher","Calisthenics Control","Pull · V-Taper","Push · Shoulders + Chest","Legs · Bodyweight Control","Skills · Control + Balance","Conditioning","Boxing · Technique","Main Training","Accessories","Inside · Mobility","Inside · Core","Core & Mobility","Cooldown"];
}
function renderActiveWorkout(){
  ensureTraining();
  const w=data.training.activeWorkout;
  if(!w){openReadinessCheck();return;}
  const done=w.exercises.reduce((a,e)=>a+e.completedSets.length,0);
  const total=w.exercises.reduce((a,e)=>a+e.sets,0);
  const sections=[...new Set(w.exercises.map(ex=>ex.phase))].map(phase=>{
    const items=w.exercises.map((ex,i)=>({ex,i})).filter(x=>x.ex.phase===phase);
    if(!items.length)return"";
    return `<section class="training-phase">
      <div class="phase-heading"><p class="eyebrow">${phase}</p><span>${items.length} movement${items.length===1?"":"s"}</span></div>
      <div class="training-exercise-list">${items.map(({ex,i})=>{
        const complete=ex.completedSets.length>=ex.sets;
        return `<article class="training-exercise ${complete?"exercise-complete":""}">
          <div class="row-between">
            <div><p class="eyebrow">${esc(ex.family)} · ${esc(ex.difficulty)}</p><h3>${esc(ex.name)}</h3><p class="meta">${esc(ex.focus)} · Target ${targetText(ex)}</p>${ex.notes?`<p class="meta">${esc(ex.notes)}</p>`:""}</div>
            <span class="set-count">${ex.completedSets.length}/${ex.sets}</span>
          </div>
          ${ex.completedSets.length?`<div class="logged-sets">${ex.completedSets.map((v,n)=>`<span>${ex.simple?"Done":`Set ${n+1}: ${v}`}</span>`).join("")}</div>`:""}
          ${ex.skipped?`<div class="clear-chip">SKIPPED · NO XP YET</div>`:complete?`<div class="clear-chip">CLEAR</div>`:ex.simple?
            `<button class="primary-btn simple-complete-btn" data-log-training-simple="${i}">Mark Complete</button>`:
            `<div class="set-entry"><input inputmode="decimal" id="setValue_${i}" placeholder="${ex.target} ${ex.metric}" type="number" min="0" step="0.1"><button class="primary-btn" data-log-training-set="${i}">Log Set</button></div>`
          }
          <div class="card-actions">${ex.skipped?`<button class="secondary-btn" data-undo-skip="${i}">Undo Skip</button><button class="secondary-btn" data-substitute-exercise="${i}">Choose Replacement</button>`:!complete&&!ex.simple?`<button class="secondary-btn" data-rest-timer="60">60s Rest</button><button class="secondary-btn" data-rest-timer="90">90s Rest</button><button class="secondary-btn" data-substitute-exercise="${i}">See Alternatives</button><button class="secondary-btn" data-skip-training="${i}">Skip</button>`:!complete?`<button class="secondary-btn" data-skip-training="${i}">Skip</button>`:""}</div>
        </article>`;
      }).join("")}</div>
    </section>`;
  }).join("");

  openModal(w.name,`
    <div class="training-header-card">
      <div><p class="eyebrow">ACTIVE TRAINING</p><h3>${esc(w.readiness.state)} Readiness · ${esc(w.capabilityTier||w.tier)} Capability</h3><p class="meta">${esc(w.durationProfile||"Session")} · Target ${w.targetMinutes||w.readiness.time} min · ${done}/${total} items logged</p><p class="meta">${w.exercises.length} movements · estimated ${trainingEstimate(w.exercises)} min including rest · ${w.exercises.filter(e=>e.extension).length} added movements</p></div>
      <button class="secondary-btn" data-abandon-workout>Regenerate</button>
    </div>
    <div class="training-progress"><div style="width:${total?done/total*100:0}%"></div></div>
    ${sections}
    <button class="primary-btn finish-training-btn" data-finish-training>Finish Training</button>
  `,"LIVE WORKOUT");
}
function logTrainingSet(index){
  const w=data.training.activeWorkout;if(!w)return;
  const ex=w.exercises[index];if(!ex||ex.completedSets.length>=ex.sets)return;
  const input=document.getElementById(`setValue_${index}`),value=Number(input?.value);
  if(!(value>0)){toast("ENTER THE REPS / TIME YOU ACTUALLY COMPLETED");return;}
  ex.completedSets.push(value);save();renderActiveWorkout();
}
function logSimpleTrainingItem(index){
  const w=data.training.activeWorkout;if(!w)return;
  const ex=w.exercises[index];if(!ex||ex.completedSets.length>=ex.sets)return;
  ex.completedSets.push(ex.target||1);save();renderActiveWorkout();
}
function trainingReplacementOptions(index){
  const w=data.training.activeWorkout;
  if(!w||!w.exercises[index])return [];
  const current=w.exercises[index];
  const used=new Set(w.exercises.filter((_,i)=>i!==index).map(ex=>ex.id));
  const words=(current.focus||"").toLowerCase().split(/[^a-z]+/).filter(x=>x.length>3);
  const pool=exerciseLibrary.filter(ex=>ex.family===current.family&&isExerciseUnlocked(ex)&&!used.has(ex.id)&&ex.id!==current.id);
  const score=ex=>words.filter(word=>(ex.focus||"").toLowerCase().includes(word)).length*4+(ex.difficulty===current.difficulty?2:0)-(difficultyIndex(ex.difficulty)>difficultyIndex(current.difficulty)?3:0);
  return pool.sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name));
}
function substituteTrainingExercise(index){
  const w=data.training.activeWorkout;if(!w)return;
  const current=w.exercises[index];if(!current)return;
  if(current.completedSets.length){toast("SETS ALREADY LOGGED · KEEP THIS EXERCISE OR FINISH ITS SETS");return;}
  const pool=trainingReplacementOptions(index);
  const items=pool.map(ex=>`<button class="secondary-btn" data-choose-substitution="${index}" data-replacement-id="${esc(ex.id)}" style="width:100%;text-align:left;display:block;margin-bottom:10px;padding:14px"><strong>${esc(ex.name)}</strong><span class="meta" style="display:block">${esc(ex.focus)} · ${esc(ex.difficulty)} · ${esc(ex.metric||"reps")}</span></button>`).join("");
  openModal("Choose Your Exercise",`
    <p class="meta">Replacing <strong>${esc(current.name)}</strong>. Viewing options does not skip anything or change your workout. You earn workout credit when you actually complete and log the replacement.</p>
    <div class="card-actions"><button class="secondary-btn" data-back-to-workout>Keep Original / Go Back</button></div>
    ${items||`<p class="meta">No other unlocked ${esc(current.family)} exercises available. You can undo a skip and keep the original.</p>`}
  `,"EXERCISE OPTIONS");
}
function chooseTrainingSubstitution(index,id){
  const w=data.training.activeWorkout;if(!w)return;
  const current=w.exercises[index];if(!current||current.completedSets.length)return;
  const replacement=trainingReplacementOptions(index).find(ex=>ex.id===id);
  if(!replacement){toast("THAT REPLACEMENT IS NOT AVAILABLE");return;}
  const next=clonePhaseExercise(scaleForReadiness(replacement,w.readiness.state),current.phase);
  next.sets=Math.min(current.sets,next.sets);
  next.notes=next.notes||"Log actual reps or seconds for credit.";
  next.substitutionHistory=[...(current.substitutionHistory||[]),current.id];
  w.exercises[index]=next;
  save();renderActiveWorkout();toast(`REPLACED WITH ${replacement.name} · LOG SETS TO EARN XP`);
}
function skipTrainingExercise(index){
  const w=data.training.activeWorkout;if(!w)return;
  const ex=w.exercises[index];if(!ex||ex.completedSets.length)return;
  if(!confirm(`Skip ${ex.name}? You can undo this or choose a replacement later. Skipping alone earns no XP.`))return;
  ex.skipped=true;save();renderActiveWorkout();toast("SKIPPED FOR NOW · UNDO OR REPLACE ANYTIME");
}
function undoTrainingSkip(index){
  const w=data.training.activeWorkout;if(!w)return;
  const ex=w.exercises[index];if(!ex||!ex.skipped)return;
  ex.skipped=false;save();renderActiveWorkout();toast("EXERCISE RESTORED");
}
let restTimerInterval=null;
function startRestTimer(seconds){
  clearInterval(restTimerInterval);
  let left=seconds;
  toast(`REST · ${left}s`);
  restTimerInterval=setInterval(()=>{left--;const t=document.getElementById("systemToast");if(t){t.textContent=`REST · ${left}s`;t.style.display="block";}if(left<=0){clearInterval(restTimerInterval);toast("REST COMPLETE · NEXT SET");}},1000);
}
function updateExerciseProgressFromWorkout(ex){
  const p=exerciseProgress(ex.id);
  if(ex.completedSets.length===0)return;
  p.sessions++;p.totalSets+=ex.completedSets.length;p.last=todayKey();
  p.best=Math.max(p.best||0,...ex.completedSets);
}
function trainingSkillKey(ex){
  const specific={
    pushup:"Push-Ups",incline_diamond_pushup:"Push-Ups",close_grip_pushup:"Push-Ups",
    explosive_pushup:"Explosive Power",pullup:"Pull-Ups",slow_pullup_negative:"Pull-Ups",
    dip:"Dips",bench_dip:"Dips",plank:"Core Strength",knee_raise:"Core Strength",
    dead_bug:"Core Strength",hollow_rock:"Core Strength",steady_jog:"Running",
    cable_row:"Weight Training",db_overhead_press:"Weight Training",db_bicep_curl:"Weight Training",
    hammer_curl:"Weight Training",dumbbell_lateral_raise:"Weight Training",bag_fixed_punch:"Conditioning"
  };
  if(ex?.id && specific[ex.id])return specific[ex.id];
  const map={Push:"Push-Ups",Pull:"Pull-Ups",Legs:"Weight Training",Core:"Core Strength",Mobility:"Mobility",Balance:"Coordination",Conditioning:"Running",Combat:"Conditioning"};
  return map[ex?.family]||null;
}
function findSkillByName(name){return Object.values(data.skills).find(x=>x.name===name)||null;}
function ensureSkillDiscovered(s){if(s&&s.state==="Locked")s.state="Discovered";}
function applySkillEvidence(skillName,{date=todayKey(),sets=1,result="",notes="",xpGain=null}={}){
  const s=findSkillByName(skillName);if(!s)return;
  ensureSkillDiscovered(s);s.practiceDays=s.practiceDays||[];s.logs=s.logs||[];
  if(!s.practiceDays.includes(date))s.practiceDays.push(date);
  const sameSession=s.logs.some(log=>log.date===date&&String(log.notes||"").includes("Performance import"));
  if(!sameSession)s.practice=(s.practice||0)+1;
  const gain=xpGain??Math.min(18,6+Math.max(1,sets)*2);
  s.xp=Math.min(100,(s.xp||0)+gain);s.lastPracticed=date;
  s.logs.unshift({date,minutes:0,quality:2,result,notes:notes||"Performance import",xp:gain});
  if(s.xp>=100&&s.practice>=5&&s.practiceDays.length>=3){s.state="Mastered";data.legacy.skillsMastered=Object.values(data.skills).filter(x=>x.state==="Mastered").length;unlockRelatedSkills(s.branch);}
  else if(s.xp>=70)s.state="Proficient";else if(s.xp>=40)s.state="Developing";else s.state="Learning";
}
function applyWorkoutSkillProgress(ex){
  const name=trainingSkillKey(ex);if(!name)return;
  applySkillEvidence(name,{date:todayKey(),sets:ex.completedSets.length,result:`${ex.name}: ${ex.completedSets.join(", ")}`,notes:"Auto-logged from Training Engine",xpGain:Math.min(12,4+ex.completedSets.length*2)});
}
function syncImportedSessionToSkills(session){
  if(!session||session.skillsSynced)return;
  const grouped={};
  (session.entries||[]).forEach(entry=>{
    if(!entry.exerciseId||!entry.values?.length)return;
    const ex=exerciseLibrary.find(x=>x.id===entry.exerciseId)||{id:entry.exerciseId,family:entry.family,name:entry.name};
    const skillName=trainingSkillKey(ex);if(!skillName)return;
    grouped[skillName]=grouped[skillName]||{sets:0,results:[]};
    grouped[skillName].sets+=entry.values.length;grouped[skillName].results.push(`${entry.name}: ${entry.raw||entry.values.join(", ")}`);
  });
  if(/\bcompleted full mobility block\b|\bfull mobility block\b/i.test(session.notes||"")){
    grouped["Mobility"]=grouped["Mobility"]||{sets:1,results:[]};grouped["Mobility"].results.push("Completed full mobility block");
  }
  Object.entries(grouped).forEach(([skillName,g])=>applySkillEvidence(skillName,{date:session.date||todayKey(),sets:g.sets,result:g.results.join(" · "),notes:`Performance import · ${session.name||"Workout"}`,xpGain:Math.min(20,6+Math.min(7,g.sets)*2)}));
  session.skillsSynced=true;session.skillsSyncedAt=new Date().toISOString();
}
function syncUnsyncedPerformanceHistory(){ensureTraining();(data.training.performanceHistory||[]).forEach(syncImportedSessionToSkills);}
function finishActiveWorkout(){
  ensureTraining();const w=data.training.activeWorkout;if(!w)return;
  const logged=w.exercises.filter(e=>e.completedSets.length>0);
  if(!logged.length){toast("LOG AT LEAST ONE REAL SET FIRST");return;}
  logged.filter(ex=>!ex.simple).forEach(ex=>{updateExerciseProgressFromWorkout(ex);applyWorkoutSkillProgress(ex);});
  const totalSets=logged.reduce((a,e)=>a+e.completedSets.length,0);
  const fatigueFlags=logged.filter(ex=>!ex.simple&&ex.completedSets.length>=2&&ex.completedSets[0]>0&&ex.completedSets[ex.completedSets.length-1]/ex.completedSets[0] < .55).map(ex=>ex.name);
  const xp=Math.min(60,15+totalSets*2);
  const minutes=Math.max(10,Math.round((Date.now()-new Date(w.startedAt).getTime())/60000));
  data.workouts.push({id:w.id,name:w.name,minutes,difficulty:w.readiness.state==="High"?"Hard":w.readiness.state==="Recovery"?"Easy":"Normal",notes:`Training Engine · ${logged.length}/${w.exercises.length} exercises · ${totalSets} sets`,date:todayKey(),exerciseLog:logged});
  data.training.completedSessions++;
  data.legacy.workouts++;
  addXP(xp);addStat("discipline",5);
  const stats=new Set(logged.map(e=>exerciseLibrary.find(x=>x.id===e.id)?.stat).filter(Boolean));
  stats.forEach(s=>addStat(s,8));
  progressWeekly("Consistency Protocol");
  data.timeline.unshift({date:todayKey(),text:`Training cleared: ${w.name}${fatigueFlags.length?` · Fatigue detected: ${fatigueFlags.join(", ")}`:""}`});
  data.training.activeWorkout=null;
  save();renderAll();closeModal();toast(`TRAINING CLEAR · +${xp} XP`);
}
function trainingSummaryHtml(){
  ensureTraining();
  const tier=trainingTier(),unlocked=exerciseLibrary.filter(isExerciseUnlocked).length;
  const protocol=WEEKLY_TRAINING_PROTOCOL[new Date().getDay()];
  return `<div class="training-overview">
    <div class="quick-grid">
      <div class="quick-card"><span class="quick-label">TRAINING TIER</span><strong class="quick-value">${tier}</strong><span class="quick-subtext">${data.training.completedSessions} sessions</span></div>
      <div class="quick-card"><span class="quick-label">TECHNIQUES</span><strong class="quick-value">${unlocked}</strong><span class="quick-subtext">${exerciseLibrary.length} total</span></div>
    </div>
    <div class="list-card"><p class="eyebrow">TODAY'S BASE PROTOCOL</p><strong>${esc(protocol.name)}</strong><p class="meta">Tuesday: full-body + core/obliques. Thursday: calisthenics + suitcase carries + mobility. Saturday OR Sunday: full-body + outer-hip stability. Monday/Friday: optional short core. Wednesday: rest. Busy event days can use a shorter or moved session.</p><p class="meta">${Array.isArray(weeklyTemplates()[new Date().getDay()])?"Custom workout template saved for today. Restore Default in Weekly Templates to use the latest plan.":"Using the current default workout template."}</p></div>
  </div>`;
}
function openModal(title,html,eyebrow="SYSTEM INPUT"){
  setText("modalTitle",title);setText("modalEyebrow",eyebrow);document.getElementById("modalBody").innerHTML=html;
  document.getElementById("modal").classList.add("open");document.body.style.overflow="hidden";
}
function closeModal(){document.getElementById("modal").classList.remove("open");document.body.style.overflow="";}
function addMenu(){
  openModal("Add Something",`<div class="add-grid">
    ${["task","event","quest","workout","meal","weight","income","expense","skill","goal"].map(x=>`<button data-add="${x}">${x.replace(/\b\w/g,m=>m.toUpperCase())}</button>`).join("")}
  </div>`);
}
function openAdd(type){
  if(type==="quest"||type==="task"){
    openModal("Create Quest",`<form id="questForm">
      <div class="field"><label>Name</label><input name="name" required></div>
      <div class="form-grid"><div class="field"><label>Category</label><select name="category"><option>Personal</option><option>School</option><option>Music</option><option>Business</option><option>Fitness</option><option>Learning</option></select></div>
      <div class="field"><label>Type</label><select name="type"><option>Custom</option><option>Boss</option><option>Event</option><option>Deadline</option></select></div></div>
      <div class="form-grid"><div class="field"><label>Difficulty</label><select name="difficulty"><option>Easy</option><option selected>Normal</option><option>Challenging</option><option>Hard</option><option>Very Hard</option><option>Elite</option></select></div>
      <div class="field"><label>Primary Stat</label><select name="stat">${Object.keys(data.stats).map(s=>`<option value="${s}">${s}</option>`).join("")}</select></div></div>
      <div class="field"><label>Date / Deadline</label><input name="date" type="date"></div><div class="field"><label>Notes</label><textarea name="notes"></textarea></div>
      <button class="primary-btn" type="submit">Create Quest</button></form>`);
  } else if(type==="event"){
    openModal("Add Event",`<form id="eventForm"><div class="field"><label>Name</label><input name="name" required></div><div class="form-grid"><div class="field"><label>Date</label><input name="date" type="date" required></div><div class="field"><label>Time</label><input name="time" type="time"></div></div><div class="field"><label>Category</label><select name="category">${LIFE_EVENT_TYPES.map(x=>`<option>${x}</option>`).join("")}</select></div><div class="field"><label>Notes</label><textarea name="notes"></textarea></div><button class="primary-btn">Add Event</button></form>`);
  } else if(type==="workout"){
    ensureTraining();
    if(data.training.activeWorkout)renderActiveWorkout();
    else openReadinessCheck();
  } else if(type==="meal"){
    openModal("Log Meal",`<form id="mealForm"><div class="field"><label>Meal</label><input name="name" required></div><div class="form-grid"><div class="field"><label>Protein (g)</label><input name="protein" type="number" min="0"></div><div class="field"><label>Calories (optional)</label><input name="calories" type="number" min="0"></div></div><button class="primary-btn">Log Meal</button></form>`);
  } else if(type==="weight"){
    openModal("Log Weight",`<form id="weightForm"><div class="field"><label>Weight (lb)</label><input name="weight" type="number" step=".1" value="${data.body.weight}" required></div><button class="primary-btn">Save Weight</button></form>`);
  } else if(type==="income"||type==="expense"){
    openModal(type==="income"?"Log Income":"Log Expense",`<form id="moneyForm" data-kind="${type}"><div class="field"><label>Description</label><input name="name" required></div><div class="form-grid"><div class="field"><label>Amount</label><input name="amount" type="number" step=".01" required></div><div class="field"><label>Account</label><select name="account">${data.finance.accounts.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join("")}</select></div></div>${type==="income"?`<div class="field"><label><input style="width:auto" type="checkbox" name="skillIncome"> Income from a learned skill / project</label></div>`:""}<button class="primary-btn">Save</button></form>`);
  } else if(type==="skill"){
    openModal("Log Skill Practice",`<div class="list-stack">${Object.values(data.skills).filter(s=>s.state!=="Locked").map(s=>`<button class="list-card" data-practice-skill="${s.id}"><strong>${esc(s.name)}</strong><p class="meta">${esc(s.branch)} · ${s.state}</p></button>`).join("")}</div>`);
  } else if(type==="goal"){
    openModal("Add Goal",`<form id="goalForm"><div class="field"><label>Goal</label><input name="name" required></div><div class="field"><label>Type</label><select name="type"><option value="milestone">Milestone</option><option value="numeric">Numeric</option></select></div><div class="field"><label>Target (for numeric goals)</label><input name="target" type="number"></div><button class="primary-btn">Add Goal</button></form>`);
  }
}

function openModule(name){
  if(name==="calendar")renderCalendarModal();
  if(name==="fitness")renderFitnessModal();
  if(name==="nutrition")renderNutritionModal();
  if(name==="finance")renderFinanceModal();
  if(name==="rewards")renderRewardsModal();
  if(name==="profile")renderProfileModal();
  if(name==="settings")renderSettingsModal();
}
function renderCalendarModal(){
  const classes=Object.entries(schedule).flatMap(([day,arr])=>arr.map(x=>({...x,day:Number(day)})));
  openModal("Calendar",`<button class="small-btn" data-add="event">+ Event</button><button class="small-btn" data-quick-capture>Quick Life Log</button><div class="list-stack" style="margin-top:12px"><div class="list-card"><strong>Recurring Classes</strong>${classes.map(c=>`<p class="meta">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][c.day]} · ${c.start} · ${esc(c.name)}</p>`).join("")}</div>${data.calendarEvents.map(e=>`<div class="list-card"><strong>${esc(e.name)}</strong><p class="meta">${e.date} · ${e.time||"All Day"} · ${esc(e.category||"Event")}</p><button class="secondary-btn" data-remove-event="${esc(e.id)}">Remove</button></div>`).join("")}</div>`,"CALENDAR");
}

function normalizeExerciseName(name){
  return String(name||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
function findExerciseByAlias(name){
  const n=normalizeExerciseName(name);
  const aliases={
    "run":"steady_jog","treadmill run":"steady_jog","jog":"steady_jog","running":"steady_jog",
    "pull ups":"pullup","pull up":"pullup","pullups":"pullup",
    "push ups":"pushup","push up":"pushup","pushups":"pushup",
    "cable rows":"cable_row","cable row":"cable_row",
    "dumbbell overhead press":"db_overhead_press","db overhead press":"db_overhead_press","overhead press":"db_overhead_press",
    "dips":"dip","dip":"dip",
    "dumbbell curls":"db_bicep_curl","db curls":"db_bicep_curl","bicep curls":"db_bicep_curl",
    "hammer curls":"hammer_curl","hammer curl":"hammer_curl",
    "dumbbell lateral raises":"dumbbell_lateral_raise","lateral raises":"dumbbell_lateral_raise","lateral raise":"dumbbell_lateral_raise",
    "close grip push ups":"close_grip_pushup","close grip push up":"close_grip_pushup",
    "explosive push ups":"explosive_pushup","explosive push up":"explosive_pushup",
    "slow pull up negatives":"slow_pullup_negative","pull up negatives":"slow_pullup_negative","slow pull up negative":"slow_pullup_negative",
    "heavy bag":"bag_fixed_punch","heavy bag round":"bag_fixed_punch",
    "knee raises":"knee_raise","hanging knee raises":"knee_raise","lying knee raises":"knee_raise",
    "dead bugs":"dead_bug","dead bug":"dead_bug",
    "plank":"plank","planks":"plank","normal plank":"plank",
    "hollow rocks":"hollow_rock","hollow rock":"hollow_rock"
  };
  const id=aliases[n];
  if(id)return exerciseLibrary.find(ex=>ex.id===id)||null;
  return exerciseLibrary.find(ex=>normalizeExerciseName(ex.name)===n)||null;
}
function parseHistoricalExerciseLines(text){
  return String(text||"").split(/\n+/).map(line=>line.trim()).filter(Boolean).map(line=>{
    const parts=line.split("|").map(x=>x.trim());
    const name=parts[0]||"Exercise";
    const raw=parts[1]||"";
    const detail=parts.slice(2).join(" | ");
    const values=(raw.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
    const ex=findExerciseByAlias(name);
    return {name,raw,detail,values,exerciseId:ex?.id||null,family:ex?.family||"Custom",metric:ex?.metric||"reps",stat:ex?.stat||null};
  });
}
function openHistoricalWorkoutImport(){
  ensureTraining();
  openModal("Import Previous Workout",`<form id="historicalWorkoutForm">
    <div class="list-card"><strong>Private Performance Import</strong><p class="meta">This saves into this browser only. It does not award Player XP, so you can safely use it to add detailed set data after a workout you already logged.</p></div>
    <div class="form-grid" style="margin-top:14px">
      <div class="field"><label>Date</label><input type="date" name="date" value="${todayKey()}" required></div>
      <div class="field"><label>Minutes</label><input type="number" name="minutes" min="1" value="75"></div>
    </div>
    <div class="field"><label>Workout Name</label><input name="name" value="Upper Body + Conditioning + Mobility" required></div>
    <div class="field"><label>Exercise Performance</label><textarea name="performance" class="performance-import" placeholder="One exercise per line:\nPull-Ups | 5,3,3\nPush-Ups | 15,10,8\nDumbbell Curls | 12,10 | 25 lb\nRun | 1 | mile"></textarea><p class="meta">Format: Exercise | set values | optional detail. Unknown exercises are still saved as custom performance records.</p></div>
    <div class="field"><label>Session Notes</label><textarea name="notes" placeholder="Soreness, substitutions, form notes, mobility, cooldown, etc."></textarea></div>
    <label class="import-check"><input type="checkbox" name="countSession" checked> Count this as one Training Engine session for technique unlock progression.</label>
    <button class="primary-btn" type="submit">Import Performance</button>
  </form>`,"HISTORICAL PERFORMANCE");
}
function importHistoricalWorkout(form){
  ensureTraining();
  const f=new FormData(form),date=f.get("date")||todayKey(),name=f.get("name")||"Imported Workout";
  const entries=parseHistoricalExerciseLines(f.get("performance"));
  if(!entries.length){toast("ADD AT LEAST ONE EXERCISE LINE");return false;}
  const duplicate=data.training.performanceHistory.some(h=>h.date===date&&h.name===name);
  if(duplicate){toast("THIS PERFORMANCE SESSION IS ALREADY IMPORTED");return false;}
  const session={id:uid("hist"),date,name,minutes:Number(f.get("minutes")||0),notes:f.get("notes")||"",entries,importedAt:new Date().toISOString()};
  data.training.performanceHistory.unshift(session);
  entries.forEach(entry=>{
    if(!entry.exerciseId||!entry.values.length)return;
    const p=exerciseProgress(entry.exerciseId);
    p.sessions++;
    p.totalSets+=entry.values.length;
    p.last=date;
    p.best=Math.max(p.best||0,...entry.values);
    p.lastValues=entry.values;
    p.lastDetail=entry.detail||"";
  });
  if(f.get("countSession"))data.training.completedSessions++;
  syncImportedSessionToSkills(session);
  data.timeline.unshift({date,text:`Performance imported: ${name}`});
  save();renderAll();return true;
}
function renderPerformanceHistory(){
  ensureTraining();
  const rows=data.training.performanceHistory.slice(0,10);
  openModal("Performance History",rows.length?`<div class="list-stack">${rows.map(h=>`<div class="list-card"><div class="row-between"><strong>${esc(h.name)}</strong><span>${h.date}</span></div><p class="meta">${h.entries.length} exercises · ${h.minutes||"—"} min</p><div class="performance-mini">${h.entries.slice(0,5).map(e=>`<span>${esc(e.name)}: ${esc(e.raw||e.values.join(", "))}</span>`).join("")}${h.entries.length>5?`<span>+${h.entries.length-5} more</span>`:""}</div></div>`).join("")}</div>`:`<div class="list-card"><p class="meta">No detailed performance sessions imported yet.</p></div>`,"HISTORY");
}
function renderFitnessModal(){
  ensureTraining();
  const hist=data.body.history.slice(-6).reverse();
  const recent=data.workouts.slice(-6).reverse();
  const recoveryActive=isRecoveryDay()||(!SPADE_LIFT_DAYS.includes(new Date().getDay())&&![0,1,5].includes(new Date().getDay()));
  openModal("Fitness & Training",`<p class="meta">TRAINING PLAN · v2.0.2 · Tue / Thu / Sat or Sun</p>${trainingSummaryHtml()}
    ${recoveryActive?`<div class="list-card recovery-status-card"><div class="row-between"><div><p class="eyebrow">SYSTEM STATUS</p><strong>RECOVERY PROTOCOL ACTIVE</strong></div><span class="tag">REST DAY</span></div><p class="meta">No hard training today. Light mobility or an easy walk is enough. Hydration, protein, and sleep count as the mission.</p></div>`:""}
    <div class="card-actions training-main-actions">
      ${recoveryActive?`<button class="primary-btn" data-go="quests">View Recovery Quest</button><button class="secondary-btn" data-start-training>Move / Start Full-Body Session</button>`:`<button class="primary-btn" data-start-training>${data.training.activeWorkout?"Resume Workout":"Start Today's Training"}</button><button class="secondary-btn" data-activate-recovery>Recovery Day</button>`}
      <button class="secondary-btn" data-edit-weekly>Weekly Templates</button><button class="secondary-btn" data-add="weight">Log Weight</button><button class="secondary-btn" data-import-performance>Import Previous Workout</button><button class="secondary-btn" data-performance-history>Performance History</button>
    </div>
    <div class="panel training-unlocks-panel">
      <div class="row-between"><div><p class="eyebrow">TECHNIQUE PROGRESSION</p><h3>Unlocked Library</h3></div><span class="tag">${trainingTier()}</span></div>
      <div class="technique-strip">${TRAINING_DIFFICULTIES.map(d=>{
        const total=exerciseLibrary.filter(e=>e.difficulty===d).length,open=exerciseLibrary.filter(e=>e.difficulty===d&&isExerciseUnlocked(e)).length;
        return `<div class="technique-tier"><strong>${d}</strong><span>${open}/${total}</span></div>`;
      }).join("")}</div>
    </div>
    <div class="list-stack" style="margin-top:14px">
      <div class="list-card"><strong>Goal</strong><p class="meta">${esc(data.body.goal)} · Fundamentals remain useful even after harder techniques unlock.</p></div>
      ${recent.map(w=>`<div class="list-card"><div class="row-between"><strong>${esc(w.name)}</strong><span>${w.minutes} min</span></div><p class="meta">${w.date} · ${w.difficulty}${w.exerciseLog?` · ${w.exerciseLog.length} exercises`:""}</p></div>`).join("")}
      ${hist.map(h=>`<div class="list-card"><strong>${h.weight} lb</strong><p class="meta">${h.date}</p></div>`).join("")}
    </div>`,"TRAINING");
}
function renderNutritionModal(){
  const p=Math.min(100,data.nutrition.protein/data.nutrition.proteinTarget*100),w=Math.min(100,data.nutrition.water/data.nutrition.waterTarget*100);
  openModal("Nutrition",`<div class="list-card"><div class="row-between"><strong>Protein</strong><span>${data.nutrition.protein}/${data.nutrition.proteinTarget}g</span></div><div class="mini-progress"><div class="mini-progress-fill" style="width:${p}%"></div></div></div><div class="list-card"><div class="row-between"><strong>Water</strong><span>${data.nutrition.water}/${data.nutrition.waterTarget}oz</span></div><div class="mini-progress"><div class="mini-progress-fill" style="width:${w}%"></div></div><div class="card-actions"><button class="secondary-btn" data-add-water="16">+16oz</button><button class="secondary-btn" data-add-water="24">+24oz</button></div></div><div class="card-actions"><button class="primary-btn" data-add="meal">Log Meal</button></div><div class="list-stack" style="margin-top:14px">${data.nutrition.meals.map(m=>`<div class="list-card"><strong>${esc(m.name)}</strong><p class="meta">${m.protein||0}g protein${m.calories?` · ${m.calories} cal`:""}</p></div>`).join("")}</div><div class="list-card" style="margin-top:12px"><strong>SHADE Suggestion</strong><p class="meta">${nutritionSuggestion()}</p></div>`,"NUTRITION");
}
function nutritionSuggestion(){
  const remaining=Math.max(0,data.nutrition.proteinTarget-data.nutrition.protein);
  if(remaining>50)return`Prioritize a protein-heavy meal next. About ${remaining}g remain today.`;
  if(remaining>20)return`A balanced meal with 25–35g protein would fit well now.`;
  return`Protein target is close. Focus on hydration and a balanced final meal.`;
}
function renderFinanceModal(){
  const avail=availableMoney();
  openModal("Finances",`<div class="quick-grid"><div class="quick-card"><span class="quick-label">AVAILABLE</span><strong class="quick-value">${money(avail)}</strong></div><div class="quick-card"><span class="quick-label">NET FLOW</span><strong class="quick-value">${money(incomeTotal()-expenseTotal())}</strong></div></div><div class="card-actions"><button class="primary-btn" data-add="income">+ Income</button><button class="secondary-btn" data-add="expense">+ Expense</button></div><div class="list-stack" style="margin-top:14px">${data.finance.accounts.map(a=>`<div class="list-card"><div class="row-between"><strong>${esc(a.name)}</strong><span>${money(a.balance)}</span></div></div>`).join("")}${data.finance.transactions.slice(-15).reverse().map(t=>`<div class="list-card"><div class="row-between"><strong>${esc(t.name)}</strong><span>${t.type==="income"?"+":"-"}${money(t.amount)}</span></div><p class="meta">${t.date}${t.skillIncome?" · Skill Income":""}</p></div>`).join("")}</div>`,"FINANCES");
}
function renderRewardsModal(){
  const avail=availableMoney();
  openModal("Rewards & Inventory",`<div class="list-card"><div class="row-between"><strong>System Coins</strong><span>◈ ${data.player.coins}</span></div><p class="meta">Coins cannot buy stats, rank, or mastery.</p></div><div class="list-stack" style="margin-top:12px">${data.rewards.real.map(r=>{const okCoins=data.player.coins>=r.coins,okMoney=avail-r.cost>=data.finance.savingsFloor;return`<div class="list-card"><div class="row-between"><strong>${esc(r.name)}</strong><span>◈ ${r.coins}</span></div><p class="meta">Real cost: ${money(r.cost)} · ${okCoins&&okMoney?"Available":!okCoins?"Need more coins":"Financial condition locked"}</p><div class="card-actions"><button class="primary-btn" data-buy-reward="${r.id}" ${okCoins&&okMoney?"":"disabled"}>Redeem</button></div></div>`}).join("")}</div><div class="list-card" style="margin-top:12px"><strong>Inventory</strong><p class="meta">Recovery Tokens: ${data.inventory.consumables.recoveryToken} · Streak Shields: ${data.inventory.consumables.streakShield} · Quest Rerolls: ${data.inventory.consumables.questReroll}</p></div>`,"REWARDS");
}
function renderProfileModal(){
  openModal("Player Profile",`<div class="quick-grid"><div class="quick-card"><span class="quick-label">LEVEL</span><strong class="quick-value">${data.player.level}</strong></div><div class="quick-card"><span class="quick-label">RANK</span><strong class="quick-value">${data.player.rank}</strong></div></div><div class="list-card" style="margin-top:12px"><strong>Body</strong><p class="meta">${data.body.heightFeet}'${data.body.heightInches}" · ${data.body.weight.toFixed(1)} lb · ${data.body.goal}</p></div><div class="list-card"><strong>Title</strong><p class="meta">${esc(data.equippedTitle)}</p></div><div class="list-card"><strong>Achievements</strong><p class="meta">${data.achievements.length} unlocked</p>${data.achievements.map(a=>`<span class="tag rarity-${a.rarity.toLowerCase()}">${esc(a.name)}</span>`).join(" ")}</div>`,"PLAYER");
}
function renderSettingsModal(){
  openModal("Settings",`<div class="list-card"><div class="row-between"><strong>Integrity Protocol</strong><span>${data.settings.integrity?"Active":"Reduced"}</span></div><p class="meta">Core XP validation and anti-farming rules stay active.</p></div><div class="list-card"><strong>Data</strong><p class="meta">All V1 data is stored locally in this browser.</p><div class="card-actions"><button class="secondary-btn" id="exportDataBtn">Export Save</button><button class="danger-btn" id="resetDataBtn">Reset System</button></div></div>`,"SETTINGS");
}
function redeemReward(id){
  const r=data.rewards.real.find(x=>x.id===id);if(!r)return;
  const avail=availableMoney();if(data.player.coins<r.coins||avail-r.cost<data.finance.savingsFloor){toast("REWARD LOCKED · Financial or coin requirement not met.");return;}
  data.player.coins-=r.coins;data.timeline.unshift({date:todayKey(),text:`Reward redeemed: ${r.name}`});save();renderRewardsModal();renderAll();toast(`REWARD REDEEMED · ${r.name}`);
}

function handleForms(e){
  if(e.target.id==="quickCaptureForm"){e.preventDefault();logLifeCapture(e.target);return;}
  if(e.target.id==="readinessForm"){e.preventDefault();const f=new FormData(e.target);generateRecommendedWorkout({energy:Number(f.get("energy")),soreness:Number(f.get("soreness")),time:Number(f.get("time")),soreArea:String(f.get("soreArea")||"all"),sessionDay:Number(f.get("sessionDay"))});renderActiveWorkout();return;}
  if(e.target.id==="historicalWorkoutForm"){e.preventDefault();if(importHistoricalWorkout(e.target)){closeModal();toast("PERFORMANCE IMPORTED · BASELINES UPDATED");}return;}
  if(e.target.id==="skillProgressForm"){e.preventDefault();const f=new FormData(e.target);recordSkillProgress(e.target.dataset.skillId,Number(f.get("minutes")||1),Number(f.get("quality")||2),f.get("result")||"",f.get("notes")||"");closeModal();toast("SKILL PROGRESS RECORDED");return;}
  if(e.target.id==="questForm"){e.preventDefault();const f=new FormData(e.target);data.customQuests.unshift({id:uid("q"),name:f.get("name"),category:f.get("category"),type:f.get("type"),difficulty:f.get("difficulty"),stat:f.get("stat"),date:f.get("date"),notes:f.get("notes"),completed:false});save();closeModal();renderQuestTab("custom");toast("QUEST ADDED");}
  if(e.target.id==="eventForm"){e.preventDefault();const f=new FormData(e.target);data.calendarEvents.push({id:uid("e"),name:f.get("name"),date:f.get("date"),time:f.get("time"),category:f.get("category"),notes:f.get("notes")});save();closeModal();if(f.get("date")===todayKey())replanToday();renderAll();toast("EVENT ADDED");}
  if(e.target.id==="workoutForm"){e.preventDefault();const f=new FormData(e.target);const mins=Number(f.get("minutes")||30);data.workouts.push({id:uid("w"),name:f.get("name"),minutes:mins,difficulty:f.get("difficulty"),notes:f.get("notes"),date:todayKey()});data.legacy.workouts++;addXP(f.get("difficulty")==="Hard"?40:25);addStat("strength",15);addStat("endurance",10);addStat("discipline",5);progressWeekly("Consistency Protocol");save();closeModal();renderAll();toast("WORKOUT LOGGED");}
  if(e.target.id==="mealForm"){e.preventDefault();const f=new FormData(e.target),p=Number(f.get("protein")||0);data.nutrition.meals.push({name:f.get("name"),protein:p,calories:f.get("calories")===""?null:Number(f.get("calories"))});data.nutrition.protein+=p;addStat("discipline",2);save();closeModal();renderAll();toast("MEAL LOGGED");}
  if(e.target.id==="weightForm"){e.preventDefault();const f=new FormData(e.target),w=Number(f.get("weight"));data.body.weight=w;data.body.history.push({date:todayKey(),weight:w});save();closeModal();renderAll();toast("WEIGHT UPDATED");}
  if(e.target.id==="moneyForm"){e.preventDefault();const f=new FormData(e.target),kind=e.target.dataset.kind,amount=Number(f.get("amount")),acc=data.finance.accounts.find(a=>a.id===f.get("account"));if(acc)acc.balance+=kind==="income"?amount:-amount;data.finance.transactions.push({id:uid("tx"),name:f.get("name"),amount,type:kind,date:todayKey(),skillIncome:!!f.get("skillIncome")});if(kind==="income"&&f.get("skillIncome")){data.legacy.skillIncome+=amount;}save();closeModal();renderAll();toast(kind==="income"?"INCOME LOGGED":"EXPENSE LOGGED");}
  if(e.target.id==="goalForm"){e.preventDefault();const f=new FormData(e.target);data.goals.push({id:uid("g"),name:f.get("name"),type:f.get("type"),current:0,target:Number(f.get("target")||0),status:"Active"});save();closeModal();renderJourneyTab("goals");toast("GOAL ADDED");}
}
function renderAll(){
  data.player.rank=rankFor(data.player.level);checkCompanionStage();initAchievements();renderHome();renderSkills();renderJourneyTab(activeJourneyTab);renderShadeTab(activeShadeTab);if(currentPage==="quests")renderQuestTab(activeQuestTab);save();
}
let currentPage="home",activeQuestTab="daily",activeJourneyTab="goals",activeShadeTab="overview";
function updateAddButton(page){
  const btn=document.getElementById("addButton");
  if(!btn)return;
  const hide=page==="shade"||page==="rpg";
  btn.classList.toggle("is-hidden",hide);
  btn.setAttribute("aria-hidden",hide?"true":"false");
}

function go(page){
  currentPage=page;document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.dataset.page===page));document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.go===page));window.scrollTo({top:0,behavior:"smooth"});
  updateAddButton(page);
  if(page==="quests")renderQuestTab(activeQuestTab);if(page==="skills")renderSkills();if(page==="journey")renderJourneyTab(activeJourneyTab);if(page==="shade")renderShadeTab(activeShadeTab);
}
document.addEventListener("click",e=>{
  const goBtn=e.target.closest("[data-go]");if(goBtn){go(goBtn.dataset.go);return;}
  if(e.target.closest("#addButton")){addMenu();return;}
  const add=e.target.closest("[data-add]");if(add){openAdd(add.dataset.add);return;}
  if(e.target.closest("[data-close-modal]")){closeModal();return;}
  const open=e.target.closest("[data-open]");if(open){openModule(open.dataset.open);return;}
  const q=e.target.closest("[data-complete-daily]");if(q){completeDaily(q.dataset.completeDaily);return;}
  const cc=e.target.closest("[data-complete-custom]");if(cc){completeCustom(cc.dataset.completeCustom);return;}
  const del=e.target.closest("[data-delete-custom]");if(del){data.customQuests=data.customQuests.filter(x=>x.id!==del.dataset.deleteCustom);save();renderQuestTab("custom");return;}
  const db=e.target.closest("[data-damage-boss]");if(db){damageBoss(db.dataset.damageBoss);return;}
  const cbr=e.target.closest("[data-claim-boss-req]");if(cbr){const [bossId,reqId]=cbr.dataset.claimBossReq.split("|");claimBossRequirement(bossId,reqId);return;}
  if(e.target.closest("[data-force-boss-scan]")){const b=spawnSystemBoss(true);save();renderQuestTab("bosses");renderAll();toast(b?`BOSS DETECTED · ${b.name}`:"NO BOSS AVAILABLE");return;}
  if(e.target.closest("[data-awaken-shade]")){awakenShade();return;}
  if(e.target.closest("[data-generate-dungeon]")){generateDungeon();return;}
  const pd=e.target.closest("[data-progress-dungeon]");if(pd){progressDungeon(pd.dataset.progressDungeon);return;}
  const ps=e.target.closest("[data-practice-skill]");if(ps){openSkillProgress(ps.dataset.practiceSkill);return;}
  if(e.target.closest("[data-quick-capture]")){openQuickCapture();return;}
  if(e.target.closest("[data-life-history]")){openLifeHistory();return;}
  if(e.target.closest("[data-replan-day]")){replanToday();return;}
  const evdel=e.target.closest("[data-remove-event]");if(evdel){if(confirm("Remove this calendar event?")){data.calendarEvents=data.calendarEvents.filter(x=>x.id!==evdel.dataset.removeEvent);save();replanToday();renderCalendarModal();renderAll();}return;}
  if(e.target.closest("[data-edit-weekly]")){openWeeklyTemplateEditor();return;}
  const tday=e.target.closest("[data-template-day]");if(tday){openWeeklyTemplateEditor(Number(tday.dataset.templateDay));return;}
  const tsave=e.target.closest("[data-template-save]");if(tsave){persistTemplate(Number(tsave.dataset.templateSave),readTemplateEditor(Number(tsave.dataset.templateSave)));toast("WEEKLY TEMPLATE SAVED");return;}
  const tadd=e.target.closest("[data-template-add]");if(tadd){const day=Number(document.querySelector("[data-template-save]").dataset.templateSave),groups=readTemplateEditor(day);groups[Number(tadd.dataset.templateAdd)][1].push(["pushup",2,10]);persistTemplate(day,groups);return;}
  const trem=e.target.closest("[data-template-remove]");if(trem){const day=Number(document.querySelector("[data-template-save]").dataset.templateSave),groups=readTemplateEditor(day),[gi,ei]=trem.dataset.templateRemove.split("|").map(Number);groups[gi][1].splice(ei,1);persistTemplate(day,groups);return;}
  const tp=e.target.closest("[data-template-add-phase]");if(tp){const day=Number(document.querySelector("[data-template-save]").dataset.templateSave),groups=readTemplateEditor(day);const phase=prompt("New phase name (e.g. Pull, Core, Mobility):");if(phase?.trim()){groups.push([phase.trim().slice(0,60),[]]);persistTemplate(day,groups);}return;}
  const trp=e.target.closest("[data-template-remove-phase]");if(trp){const day=Number(document.querySelector("[data-template-save]").dataset.templateSave),groups=readTemplateEditor(day),gi=Number(trp.dataset.templateRemovePhase.split("|")[1]);groups.splice(gi,1);persistTemplate(day,groups);return;}
  const tres=e.target.closest("[data-template-reset]");if(tres){const day=Number(document.querySelector("[data-template-save]").dataset.templateSave);if(confirm("Restore this day's default template?")){delete weeklyTemplates()[day];save();openWeeklyTemplateEditor(day);}return;}
  if(e.target.closest("[data-start-training]")){ensureTraining();data.training.activeWorkout?renderActiveWorkout():openReadinessCheck();return;}
  if(e.target.closest("[data-activate-recovery]")){activateRecoveryDay();return;}
  if(e.target.closest("[data-import-performance]")){openHistoricalWorkoutImport();return;}
  if(e.target.closest("[data-performance-history]")){renderPerformanceHistory();return;}
  const ls=e.target.closest("[data-log-training-set]");if(ls){logTrainingSet(Number(ls.dataset.logTrainingSet));return;}
  const simple=e.target.closest("[data-log-training-simple]");if(simple){logSimpleTrainingItem(Number(simple.dataset.logTrainingSimple));return;}
  if(e.target.closest("[data-back-to-workout]")){renderActiveWorkout();return;}
  const choose=e.target.closest("[data-choose-substitution]");if(choose){chooseTrainingSubstitution(Number(choose.dataset.chooseSubstitution),choose.dataset.replacementId);return;}
  const undo=e.target.closest("[data-undo-skip]");if(undo){undoTrainingSkip(Number(undo.dataset.undoSkip));return;}
  const skip=e.target.closest("[data-skip-training]");if(skip){skipTrainingExercise(Number(skip.dataset.skipTraining));return;}
  const sub=e.target.closest("[data-substitute-exercise]");if(sub){substituteTrainingExercise(Number(sub.dataset.substituteExercise));return;}
  const rt=e.target.closest("[data-rest-timer]");if(rt){startRestTimer(Number(rt.dataset.restTimer));return;}
  if(e.target.closest("[data-finish-training]")){finishActiveWorkout();return;}
  if(e.target.closest("[data-abandon-workout]")){if(data.training.activeWorkout?.exercises.some(x=>x.completedSets.length)){toast("FINISH LOGGED TRAINING BEFORE REGENERATING");return;}data.training.activeWorkout=null;save();openReadinessCheck();return;}
  const aw=e.target.closest("[data-add-water]");if(aw){data.nutrition.water+=Number(aw.dataset.addWater);save();renderNutritionModal();renderAll();return;}
  const br=e.target.closest("[data-buy-reward]");if(br){redeemReward(br.dataset.buyReward);return;}
  const tab=e.target.closest(".tab");if(tab){
    tab.parentElement.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
    const group=tab.parentElement.dataset.tabs,val=tab.dataset.tab;
    if(group==="questTabs"){activeQuestTab=val;renderQuestTab(val);}
    if(group==="journeyTabs"){activeJourneyTab=val;renderJourneyTab(val);}
    if(group==="shadeTabs"){activeShadeTab=val;renderShadeTab(val);}
    return;
  }
  if(e.target.id==="exportDataBtn"){
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`spade-system-save-${todayKey()}.json`;a.click();URL.revokeObjectURL(a.href);return;
  }
  if(e.target.id==="resetDataBtn"){if(confirm("Reset all SPADE SYSTEM data?")){localStorage.removeItem(STORAGE_KEY);location.reload();}}
});
document.addEventListener("submit",handleForms);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.getElementById("focusButton").addEventListener("click",()=>{
  const arr=["Balanced","School","Fitness","Music","Business","Skills","Personal"];data.daily.focus=arr[(arr.indexOf(data.daily.focus)+1)%arr.length];save();renderAll();
});

function initialize(){
  ensureTraining();ensureBossSystem();initSkills();syncUnsyncedPerformanceHistory();initDaily();initWeekly();reconcileCompletedQuestSkills();initNutrition();data.player.requiredXP=requiredXP(data.player.level);data.player.rank=rankFor(data.player.level);maybeSpawnSystemBoss();renderAll();console.log("♠ SPADE SYSTEM ONLINE",data);
}
initialize();
