// Quick formatting for labels and input fields.
const label_styles = [ "mx-0", "px-1", "align-middle", "b_w" ];
const input_styles = [ "mx-0", "px-1" ];

// Stats, in order
const c_stats = [ "Strength", "Magic", "Vitality", "Agility", "Luck" ];

// Elemental resistances.
const c_resistances = [ "Physical", "Fire", "Ice", "Electric", "Force", "Light", "Dark", "Ruin", "Nerve", "Mind" ];

const c_elements =  [ "Physical", "Fire", "Ice", "Electric", "Force", "Light", "Dark", "Ruin", "Nerve", "Mind", "Almighty", "Healing", "Support", "Unique", "Speech" ];

// Alignments.
const c_alignments = [ "Light", "Lawful", "Neutral", "Chaos", "Dark", "Hee-Ho" ];

// Elemental resistance icons.
const c_resistanceIcons = {
	"Weak": "../images/resist_weak.png",
	"Neutral": "../images/resist_neutral.png",
	"Strong": "../images/resist_strong.png",
	"Null": "../images/resist_null.png",
	"Drain": "../images/resist_drain.png",
	"Repel": "../images/resist_repel.png",
	"Unknown": "../images/resist_unknown.png"
}

const c_hitPointMultipliers = [
	{ "Race": "Human", "Multiplier": 4 },
	{ "Race": "Demon", "Multiplier": 6 },
	{ "Race": "Fiend", "Multiplier": 6 },
	{ "Skill": "Life Bonus", "Increase": 1 },
	{ "Skill": "Life Gain", "Increase": 2 },
	{ "Skill": "Life Surge", "Increase": 3 }
];

const c_magicPointMultipliers = [
	{ "Race": "Human", "Multiplier": 2 },
	{ "Race": "Demon", "Multiplier": 3 },
	{ "Race": "Fiend", "Multiplier": 3 },
	{ "Skill": "Mana Bonus", "Increase": 1 },
	{ "Skill": "Mana Gain", "Increase": 2 },
	{ "Skill": "Mana Surge", "Increase": 3 }
];

// Weapon fields, for human characters.
const c_humanWeaponRowHeaders = [ "Name", "Type", "Target", "Ammo", "TN", "Gear Power", "Base Power", "Total Power", "Element", "Notes" ];

const c_pctRed = 0.25;
const c_pctYellow = 0.5;

// For popping up skill information when moused over.
let skillPopup = null;