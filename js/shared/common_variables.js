// Quick formatting for labels and input fields.
const label_styles = [ "mx-0", "px-1", "align-middle", "b_w" ];
const input_styles = [ "mx-0", "px-0" ];

// Stats, in order
const stats = [ "Strength", "Magic", "Vitality", "Agility", "Luck" ];

// Elemental resistances.
const resistances = [ "Physical", "Fire", "Ice", "Electric", "Force", "Light", "Dark", "Ruin", "Nerve", "Mind" ];

// Elemental resistance icons.
const resistanceIcons = {
	"Weak": "../images/resist_weak.png",
	"Neutral": "../images/resist_neutral.png",
	"Strong": "../images/resist_strong.png",
	"Null": "../images/resist_null.png",
	"Drain": "../images/resist_drain.png",
	"Repel": "../images/resist_repel.png",
	"Unknown": "../images/resist_unknown.png"
}

// Weapon fields, for human characters.
const humanWeaponRowHeaders = [ "Name", "Type", "Target", "Ammo", "TN", "Gear Power", "Base Power", "Total Power", "Element", "Notes" ];
