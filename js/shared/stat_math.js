// For all players, this is how to get the values to calculate HP and MP.
function a_CalculateMaxHp ()
{
	let race = JsonData["Race"];
	let level = JsonData["Level"];
	let vitality = GetValue("Vitality", JsonData["Stats"], "Name", "Value");

	let equippedSkills = JsonData["Skills"].slice (0, 8);

	// May want/need a way to add bonus skills from equipment/effects.

	let lifeBonus = equippedSkills.indexOf ("Life Bonus") > -1;
	let lifeGain = equippedSkills.indexOf ("Life Gain") > -1;
	let lifeSurge = equippedSkills.indexOf ("Life Surge") > -1;

	return CalculateMaxHp (race, level, vitality, lifeBonus, lifeGain, lifeSurge);
}

function a_CalculateMaxMp ()
{
	let race = JsonData["Race"];
	let level = JsonData["Level"];
	let magic = GetValue("Magic", JsonData["Stats"], "Name", "Value");

	let equippedSkills = JsonData["Skills"].slice (0, 8);

	// May want/need a way to add bonus skills from equipment/effects.

	let manaBonus = equippedSkills.indexOf ("Mana Bonus") > -1;
	let manaGain = equippedSkills.indexOf ("Mana Gain") > -1;
	let manaSurge = equippedSkills.indexOf ("Mana Surge") > -1;

	return CalculateMaxMp (race, level, magic, manaBonus, manaGain, manaSurge);
}


// This way, demons with skills can use these too.
function CalculateMaxHp (race, level, vitality, hasLifeBonus, hasLifeGain, hasLifeSurge)
{
	let base = level + vitality;

	let lifeBonus = hasLifeBonus ? GetValue ("Life Bonus", c_hitPointMultipliers, "Skill", "Increase") : 0;
	let lifeGain = hasLifeGain ? GetValue ("Life Gain", c_hitPointMultipliers, "Skill", "Increase") : 0;
	let lifeSurge = hasLifeSurge ? GetValue ("Life Surge", c_hitPointMultipliers, "Skill", "Increase") : 0;

	let multiplier = GetValue (race, c_hitPointMultipliers, "Race", "Multiplier") + lifeBonus + lifeGain + lifeSurge;

	return base * multiplier;
}

function CalculateMaxMp (race, level, magic, hasManaBonus, hasManaGain, hasManaSurge)
{
	let base = level + magic;

	let manaBonus = hasManaBonus ? GetValue ("Mana Bonus", c_magicPointMultipliers, "Skill", "Increase") : 0;
	let manaGain = hasManaGain ? GetValue ("Mana Gain", c_magicPointMultipliers, "Skill", "Increase") : 0;
	let manaSurge = hasManaSurge ? GetValue ("Mana Surge", c_magicPointMultipliers, "Skill", "Increase") : 0;

	let multiplier = GetValue (race, c_magicPointMultipliers, "Race", "Multiplier") + manaBonus + manaGain + manaSurge;

	return base * multiplier;
}


// [ nl, tnl ]
function CalculateToNextLevel ()
{
	let level = JsonData["Level"];

	// Base next level value is (level + 1) ^ 3.
	let nextLevel = (level + 1) * (level + 1) * (level + 1);

	switch (JsonData["Race"])
	{
		case "Demon":
			nextLevel = Math.floor (nextLevel * 1.3);
			break;
		case "Human":
			nextLevel = Math.floor (nextLevel * 0.8);
			break;
	}

	return [ nextLevel, nextLevel - JsonData["Experience"] ]
}

function WriteToNextLevel ()
{
	let player_tnl = document.getElementById ("player_To_Next_Level");
	let retval = CalculateToNextLevel ();
	player_tnl.innerHTML = retval[0] + " (" + retval[1] + " to go)";
}


// Calculate TN based on stat name and values.
function CalculateTN (statName, value, level)
{
	let val = parseInt (value);
	let retval = 0;

	switch (statName)
	{
		case "Strength":
			retval = val * 5 + level;
			break;
		case "Magic":
			retval = val * 5 + level;
			break;
		case "Vitality":
			retval = val * 5 + level;
			break;
		case "Agility":
			retval = val + 10;
			break;
		case "Luck":
			retval = val * 2 + 20;
			break;
	}

	return retval;
}

function a_CalculatePhysicalPower ()
{
	return CalculatePhysicalPower (JsonData["Level"], GetValue ("Strength", JsonData["Stats"], "Name", "Value"));
}

function a_CalculateMagicalPower ()
{
	return CalculateMagicalPower (JsonData["Level"], GetValue ("Magic", JsonData["Stats"], "Name", "Value"));
}

function a_CalculatePhysicalResistance ()
{
	return CalculatePhysicalResistance (JsonData["Level"], GetValue ("Vitality", JsonData["Stats"], "Name", "Value"));
}

function a_CalculateMagicalResistance ()
{
	return CalculateMagicalResistance (JsonData["Level"], GetValue ("Magic", JsonData["Stats"], "Name", "Value"));
}

function a_CalculateFatePoints ()
{
	return CalculateFatePoints (GetValue ("Luck", JsonData["Stats"], "Name", "Value"));
}

function CalculatePhysicalPower (level, strength)
{
	return parseInt (level) + parseInt (strength);
}

function CalculateMagicalPower (level, magic)
{
	return parseInt (level) + parseInt (magic);
}

function CalculatePhysicalResistance (level, vitality)
{
	return Math.floor ((parseInt (level) + parseInt (vitality)) / 2);
}

function CalculateMagicalResistance (level, magic)
{
	return Math.floor ((parseInt (level) + parseInt (magic)) / 2);
}

function CalculateFatePoints (luck)
{
	return Math.floor (parseInt (luck) / 5) + 5;
}