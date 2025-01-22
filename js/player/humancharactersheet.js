/* Human Character Sheet */

/*
	[ Character Block ]
	Name, Race
	Level | Exp | TNL (calculated) | Gender | Age | Subclass
	Spacer
	Background 1 | Background 2 | Contact
	Spacer
	Lawful | Chaos | Light | Neutral | Dark | Hee-Ho

	[ Endorsements Block ]
	Needs a name + a value, and a listener for creating more of them.

	[ Stats Block ]
	HP | Max HP (calculated) | some blank | Physical Power | Physical Resist
	MP | Max MP (calculated) | some blank | Magical Power | Magical Resist
	Spacer
	Resistances
	Spacer
	Raw Stats | some blank | Target Numbers
	Strength | Physical Attack (calculated)
	Magic | Magical Attack (calculated)
	Vitality | Save TN (calculated)
	Agility | Dodge TN (calculated)
	Luck | Negotiation TN (calculated)

	[ Skills Block ] -- note that for humans this is basically weapon attacks.  Humans can learn "real" skills, that should go into its own block of eight.
	Basic Strike
	Space for a weapon attack, generate more lines based on entry in previous line
	Spacer
	Space for eight magic skills

	[ Unequipped Skills ]
	In case this happens.
*/

function DisplayHumanCharacterSheet()
{
	FillHumanCharacterSheet ();
}


// Make this the entry point, actually.
function FillHumanCharacterSheet ()
{
	DrawHumanCharacterSheet ();

	FillCharacterSheet ("Human");

	WriteToNextLevel ();
	ResizeAlignments ();
	DrawMaxHp ();
	DrawMaxMp ();
}

function DrawHumanCharacterSheet ()
{
	DeleteAllChildren (PlayerView ());

	let sections = BuildHumanCharacterSheet ();

	sections.forEach ((section) => {
		AddChildren (PlayerView (), [ section, BuildSpacerRow () ]);
	});
}

function BuildHumanCharacterSheet ()
{
	return [
		h_BuildCharacterPanel (),
		h_BuildEndorsementsPanel (),
		a_BuildResistancesPanel (),
		h_BuildStatsPanel (),
		h_BuildHumanSkillsPanel (),
		h_BuildSkillsPanel (),
		a_BuildUnequippedSkillsPanel ()
	];
}

function h_BuildCharacterPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Character");

	let nameAndRaceRow = h_BuildNameAndRaceRow ();
	let levelGenderAgeSubclassRow = h_BuildLevelGenderAgeSubclassRow();
	let backgroundsRow = h_BuildBackgroundsRow ();
	let alignmentRow = h_BuildAlignmentRow ();

	AddChildren (panel, [ nameAndRaceRow, backgroundsRow, BuildSpacerRow (), levelGenderAgeSubclassRow, alignmentRow ]);

	return panel;
}

function h_BuildNameAndRaceRow ()
{
	let nameAndRaceRow = DivRow ();
	let nameDivs = BuildLabelAndValue (1, 9, "player_Name", "Name", "input", "text");
	nameDivs[1].firstChild.autocomplete = "off";

	let raceDivs = [ DivCol (1), DivCol (1) ];
	let raceLabel = Label ("player_Race", "Race");
	AddChildren (raceDivs[0], raceLabel);

	let races = a_BuildRaceDropdown ();
	AddChildren (raceDivs[1], races);

	SaveToJsonData (nameDivs[1].firstChild);
	SaveToJsonData (raceDivs[1].firstChild);

	AddClassesMult ([ nameDivs [0], raceDivs [0] ], label_styles);
	AddClassesMult ([ nameDivs [1], raceDivs [1] ], input_styles);

	AddChildren (nameAndRaceRow, [ nameDivs, raceDivs ]);

	return nameAndRaceRow;
}

function h_BuildLevelGenderAgeSubclassRow ()
{
	let levelGenderAgeSubclassRow = DivRow ();

	let levelDivs = BuildLabelAndValue (1, 1, "player_Level", "Level", "input", "number");
	levelDivs[1].firstChild.min = 1;
	levelDivs[1].firstChild.max = 100;

	let expDivs = BuildLabelAndValue (1, 1, "player_Experience", "Experience", "input", "number");
	expDivs[1].firstChild.min = 0;
	expDivs[1].firstChild.max = 1000000;

	let nextDivs = BuildLabelAndValue (1, 1, "player_To_Next_Level", "Next", "span");
	let genderDivs = BuildLabelAndValue (1, 1, "player_Gender", "Gender", "input", "text");
	let ageDivs = BuildLabelAndValue (1, 1, "player_Age", "Age", "input", "number");
	let subclassDivs = BuildLabelAndValue (1, 1, "player_Subclass", "Subclass", "input", "type");

	SaveToJsonData (levelDivs[1].firstChild);
	SaveToJsonData (expDivs[1].firstChild);
	SaveToJsonData(genderDivs[1].firstChild);
	SaveToJsonData(ageDivs[1].firstChild);
	SaveToJsonData(subclassDivs[1].firstChild);

	AffectAnotherElement (levelDivs[1].firstChild, null, WriteToNextLevel);
	AffectAnotherElement (expDivs[1].firstChild, null, WriteToNextLevel);
	AffectAnotherElement (levelDivs[1].firstChild, null, CalculateMaxHp);
	AffectAnotherElement (levelDivs[1].firstChild, null, CalculateMaxMp);

	AddClassesMult ([ levelDivs[0], expDivs[0], nextDivs[0], genderDivs[0], ageDivs[0], subclassDivs[0] ], label_styles);
	AddClassesMult ([ levelDivs[1], expDivs[1], nextDivs[1], genderDivs[1], ageDivs[1], subclassDivs[1] ], input_styles);

	AddChildren (levelGenderAgeSubclassRow, [ levelDivs, expDivs, nextDivs, genderDivs, ageDivs, subclassDivs ]);

	return levelGenderAgeSubclassRow;
}

function h_BuildBackgroundsRow ()
{
	let backgroundsRow = DivRow ();

	let background1Divs = BuildLabelAndValue (1, 3, "player_Background 1", "Background 1", "input", "text");
	let background2Divs = BuildLabelAndValue (1, 3, "player_Background 2", "Background 2", "input", "text");
	let contactDivs = BuildLabelAndValue (1, 3, "player_Contact", "Contact", "input", "text");

	AddClassesMult ([ background1Divs[0], background2Divs[0], contactDivs[0] ], label_styles);
	AddClassesMult ([ background1Divs[1], background2Divs[1], contactDivs[1] ], input_styles);

	AddChildren (backgroundsRow, [ background1Divs, background2Divs, contactDivs ]);

	return backgroundsRow;
}

function h_BuildAlignmentRow ()
{
	let alignmentRow = DivRow ();

	c_alignments.forEach ((alignment) => {
		let columns = BuildLabelAndValue (1, 1, "player_alignment_" + alignment, alignment, "input", "number");
		columns[0].firstChild.id = "player_alignment_" + alignment + "_label";

		AddClassesMult ([ columns[0] ], [ label_styles, "alignment" ]);
		AddClassesMult ([ columns[1] ], input_styles);

		SaveToJsonDataArrayValue (columns[1].firstChild, JsonData["Alignments"], alignment);
		AffectAnotherElement (columns[1].firstChild, null, ResizeAlignments);

		AddChildren (alignmentRow, [ columns ]);
	});

	return alignmentRow;
}

function h_BuildEndorsementsPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Endorsements");

	// Call a_BuildEndorsement (factionName, factionPoints) to create an endorsement.

	return panel;
}

function h_BuildStatsPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Stats");

	let hpRow = DivRow ();
	let hpDivs = BuildLabelAndValue (1, 1, "player_HP", "HP", "input", "number");
	hpDivs[1].firstChild.min = 0;
	hpDivs[1].firstChild.max = 999;
	let maxHpSpan = CE ("span", "player_MaxHP");

	AddChildren (hpDivs[1], [ maxHpSpan ]);


	let physicalPowerDivs = BuildLabelAndValue (1, 1, "player_PhysicalPower", "Physical Power", "span");
	let physicalResistDivs = BuildLabelAndValue (1, 1, "player_PhysicalResist", "Physical Resist", "span");



	let mpRow = DivRow ();
	let mpDivs = BuildLabelAndValue (1, 1, "player_MP", "MP", "input", "number");
	mpDivs[1].firstChild.min = 0;
	mpDivs[1].firstChild.max = 999;
	let maxMpSpan = CE ("span", "player_MaxMP");

	AddChildren (mpDivs[1], [ maxMpSpan ]);

	let magicalPowerDivs = BuildLabelAndValue (1, 1, "player_MagicalPower", "Magical Power", "span");
	let magicalResistDivs = BuildLabelAndValue (1, 1, "player_MagicalResist", "Magical Resist", "span");



	AddClassesMult ([ hpDivs[0], mpDivs[0], physicalPowerDivs[0], physicalResistDivs[0], magicalPowerDivs[0], magicalResistDivs[0] ], label_styles);
	AddClassesMult ([ hpDivs[1], mpDivs[1], physicalPowerDivs[1], physicalResistDivs[1], magicalPowerDivs[1], magicalResistDivs[1] ], input_styles);
	AddClassesMult ([ hpDivs[1].firstChild, mpDivs[1].firstChild ], [ "w3", "center" ]);
	AddClassesMult ([ maxHpSpan, maxMpSpan ], [ "w5", "pl1" ]);

	AddChildren (hpRow, [ hpDivs, DivCol (4), physicalPowerDivs, physicalResistDivs ]);
	AddChildren (mpRow, [ mpDivs, DivCol (4), magicalPowerDivs, magicalResistDivs ]);





	AffectAnotherElement (hpDivs[1].firstChild, null, () => {
		ColorSpan (hpDivs[1].firstChild, hpDivs[1].firstChild.value, a_CalculateMaxHp ());
	});

	AffectAnotherElement (mpDivs[1].firstChild, null, () => {
		ColorSpan (mpDivs[1].firstChild, mpDivs[1].firstChild.value, a_CalculateMaxMp ());
	})

	let strengthRow = BuildStatRow ("Strength", "Physical Attack");
	let magicRow = BuildStatRow ("Magic", "Magic Attack");
	let vitalityRow = BuildStatRow ("Vitality", "Save TN");
	let agilityRow = BuildStatRow ("Agility", "Dodge TN");
	let luckRow = BuildStatRow ("Luck", "Negotiation TN");

	AddChildren (panel, [ hpRow, mpRow, BuildSpacerRow (), strengthRow, magicRow, vitalityRow, agilityRow, luckRow ]);


	return panel;
}

function BuildStatRow (statName, tnDescription)
{
	let statsPart = StatRow (statName, "player_", true);
	let statBlocks = BuildStatBlocks (GetValue (statName, JsonData["Stats"], "Name", "Value"), CalculateEquipmentBonus (statName));

	let statInput = CE ("input", "player_" + statName);
	statInput.type = "number";
	statInput.min = 1;
	statInput.max = 40;

	let targetNumbersCols = BuildLabelAndValue (1, 1, "player_" + statName + "_tn", tnDescription, "span");




	SaveToJsonDataArrayValue (statInput, JsonData["Stats"], statName);

	// If the stat is Strength, it also needs to update Physical Power and Physical Resist.
	// If the stat is Magic, it also needs to update Magical Power, Magical Resist, and max MP.
	// If the stat is Vitality, it also needs to update max HP.

	AffectAnotherElement (statInput, statsPart.children[2], () => {
		return BuildStatBlocks (GetValue (statName, JsonData["Stats"], "Name", "Value"), CalculateEquipmentBonus (statName));
	});

	AffectAnotherElement (statInput, targetNumbersCols[1].firstChild, () => {
		return CalculateTN (statName, parseInt(statInput.value) + CalculateEquipmentBonus (statName), JsonData["Level"]);
	});

	statsPart.children[1].insertBefore (statInput, statsPart.children[1].firstChild);

	AddChildren (statsPart.children[2], statBlocks);
	AddChildren (statsPart, [ DivCol (1), targetNumbersCols ]);

	AddClassesMult ([ statInput ], "w3");
	AddClassesMult ([ statsPart.firstChild, targetNumbersCols[0] ], label_styles);
	AddClassesMult ([ statsPart.children[1], statsPart.children[2], targetNumbersCols[1] ], input_styles);

	return statsPart;
}

function h_BuildHumanSkillsPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Weapons");

	return panel;
}

function h_BuildSkillsPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Skills");

	return panel;
}

function a_BuildUnequippedSkillsPanel ()
{
	let panel = a_BuildCharacterSheetSection ("Unequipped Skills");

	return panel;
}

// Look through JsonData["Gear"] (equipped) and JsonData["Weapons"] to get stat bonuses.
function CalculateEquipmentBonus (statName)
{
	return 0;
}