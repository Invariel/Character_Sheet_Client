/*
	alignments = [
		"alignment_law_character",
		"alignment_chaos_character",
		"alignment_dark_character",
		"alignment_light_character",
		"alignment_neutral_character",
		"alignment_heeho_character"
	]
*/

// Player views
function PlayerView () { return document.getElementById ("PlayerView"); }
function InventoryView () { return document.getElementById ("InventoryView"); }
function EncounterView () { return document.getElementById ("EncounterView"); }
function NotesView () { return document.getElementById ("NotesView"); }
function SkillsView () { return document.getElementById ("SkillsView"); }
function DemonsView () { return document.getElementById ("DemonsView"); }
function CompendiumView () { return document.getElementById ("CompendiumView"); }



function a_BuildCharacterSheetSection (name)
{
	let container = Container (name);
	let headerRow = DivRow ();
	let headerCol = DivCol (12);

	AddClassesMult ( [ container ], [ "groupBorder" ]);
	AddClassesMult ( [ headerCol ], [ "sectionHeader" ]);

	headerCol.appendChild (Text (name));
	headerRow.appendChild (headerCol);
	container.appendChild (headerRow);

	return container;
}

function a_BuildRaceDropdown ()
{
	var race_character = CE ("select");
	race_character.id = "player_Race";
	race_character.name = "player_Race";
	race_character.addEventListener ("change", () => {
		JsonData ["Race"] = race_character.value;

		DeleteAllChildren (document.getElementById ("PlayerView"));

		switch (race_character.value)
		{
			case "Demon": DisplayDemonCharacterSheet (); break;
			case "Fiend": DisplayFiendCharacterSheet (); break;
			case "Human": DisplayHumanCharacterSheet (); break;
		}

		FillCharacterSheet ();
	});

	Option (race_character, "Demon");
	Option (race_character, "Fiend");
	Option (race_character, "Human");

	return race_character;
}

function a_BuildAlignmentRow ()
{
	let alignmentRow = DivRow ();

	let lawful = BuildLabelAndField (1, 1, "alignment_law_character", "Lawful", "number");
	let chaos = BuildLabelAndField (1, 1, "alignment_chaos_character", "Chaos", "number");
	let dark = BuildLabelAndField (1, 1, "alignment_dark_character", "Dark", "number");
	let light = BuildLabelAndField (1, 1, "alignment_light_character", "Light", "number");
	let neutral = BuildLabelAndField (1, 1, "alignment_neutral_character", "Neutral", "number");
	let heeho = BuildLabelAndField (1, 1, "alignment_heeho_character", "Hee-Ho", "number");

	AddClassesMult ( [ lawful[0], chaos[0], dark[0], light[0], neutral[0], heeho[0] ], label_styles);
	AddClassesMult ( [ lawful[1], chaos[1], dark[1], light[1], neutral[1], heeho[1] ], [ "mx-0", "px-0" ]);

	[ lawful, chaos, dark, light, neutral, heeho ].forEach ((block) =>
	{
		alignmentRow.appendChild (block[0]);
		alignmentRow.appendChild (block[1]);
		block[1].firstChild.value = 0;
		block[1].firstChild.minValue = 0;
	});

	return alignmentRow;
}

function a_BuildLevelDetails (className)
{
	let levelDivs = BuildLabelAndField (1, 1, "level_character", "Level", "number");
	let exp1Divs = BuildLabelAndField (1, 1, "exp_character", "Exp", "number");
	let exp2Divs = BuildLabelAndField (1, 1, "exp_tnl", "Next", "number"); // tnl = (newlev ^ 3 * 0.8 for humans.)

	AddClassesMult ( [ levelDivs [0], exp1Divs [0], exp2Divs [0] ], label_styles);
	AddClassesMult ( [ levelDivs [1], exp1Divs [1], exp2Divs [1] ], input_styles);

	levelDivs [1].firstChild.value = 1;
	exp1Divs [1].firstChild.value = 0;

	switch (className)
	{
		case "Demon": exp2Divs [1].firstChild.value = 10; break;
		case "Fiend": exp2Divs [1].firstChild.value = 8; break;
		case "Human": exp2Divs [1].firstChild.value = 6; break;
	}

	return [ levelDivs, exp1Divs, exp2Divs ];
}

function a_BuildSkillsSection (className)
{
	let outputDivs = [ ];

	if (className == "Human")
	{
		let weaponBlock = DivRow ();
		// melee: str TN; gun: agi TN, no +lev on dmg
		let titleColumn = DivCol (1);
		let restOfTable = DivCol (11);

		weaponBlock.appendChild (titleColumn);
		weaponBlock.appendChild (restOfTable);


		titleColumn.innerHTML = "Weapon<br />Attacks";
		AddClassesMult ([ titleColumn ], [ "b_w", "vertical" ]);

		let weaponHeaderRow = DivRow ();
		c_humanWeaponRowHeaders.forEach ((header) => {
			let headerCol = DivCol (header == "Notes" ? 2 : 1);
			headerCol.appendChild (Text (header));
			AddClassesMult ([ headerCol ], [ "mx-0", "px-0", "b_w" ]);
			weaponHeaderRow.appendChild (headerCol);
		});

		let basicStrikeRow = a_BuildHumanWeaponRow (true);
		let emptyRow = a_BuildHumanWeaponRow (false);

		restOfTable.appendChild (weaponHeaderRow);
		restOfTable.appendChild (basicStrikeRow);
		restOfTable.appendChild (emptyRow);

		outputDivs.push (weaponBlock);
		outputDivs.push (BuildSpacerRow ());
	}

	let skillBlock = DivRow ();

	outputDivs.push (skillBlock);

	return outputDivs;
}

function a_BuildHumanWeaponRow (isBasicStrike)
{
	let weaponRow = DivRow ();

	// Now the blank row.
	c_humanWeaponRowHeaders.forEach ((header) => {
		let weaponCol = DivCol (header == "Notes" ? 2 : 1);
		let field = CE ("input");

		field.type = (header == "Ammo" || header == "TN" || header == "Gear Power" || header == "Base Power" || header == "Total Power") ? "number": "text";
		field.name = header;	// To make it easier to work with later.

		if (isBasicStrike && header == "Name")
		{
			field.value = "Basic Strike";
		}

		// Apply any necessary styling here.
		AddClassesMult ([ weaponCol ], [ "mx-0", "px-0" ]);
		field.style.width = "100%";

		weaponCol.appendChild (field);
		weaponRow.appendChild (weaponCol);
	});

	return weaponRow;
}

function a_BuildStatLine (statName, tnName, raceName)
{
	// [ Stat Name Label ][ # | +magatama/equipment | total ][blocks][percent][spacer][ TN Label ][TN]

	// Build the row.
	let statRow = DivRow ();

	let statNameLabelCol = DivCol (1);
	let statCalculationCol = DivCol (1);
	let statBlocksCol = DivCol (3);
	let statPercentCol = DivCol (1);

	let baseId = "player_" + statName;

	// [ Stat Name Label ]
	let statNameLabel = Label (baseId + "_base", statName);
	statNameLabelCol.appendChild (statNameLabel);

	let actualStatValue = GetValue(statName, JsonData["Stats"], "Name", "Value") ?? 1

	// [ # + mag/eq = tot ]
	let actualStatNumber = Number (baseId + "_base", 1, 40, actualStatValue);
	actualStatNumber.style.width = "3em";
	// Add an on change event handler.

	let statBonus = CE ("span");
	statBonus.id = baseId + "_bonus";
	statBonus.appendChild (Text (" + 0 "));
	// Will an on change event handler work here, or does it go into the "when calculating, do stuff" code?
	// Or does it go into "equipping shit" code? May as well try it.  Add an on change event handler.

	let statTotal = CE ("span");
	statTotal.id = baseId + "_total";
	statTotal.appendChild (Text (" = 1"));
	// Will an on change event handler work here, or does it go into the "when calculating, do stuff" code?
	// May as well try it.  Add an on change event handler.

	AddChildren (statCalculationCol, [ actualStatNumber, statBonus, statTotal ]);

	// [ Blocks ]
	let statBlocks = CE ("p");
	statBlocks.id = baseId + "_blocks";
	statBlocksCol.appendChild (statBlocks);

	// [ Percent ]
	let statPercent = Number (baseId + "_Percent", 1, null, 1);
	statPercent.style.disabled = true;
	statPercentCol.appendChild (statPercent);

	let statTNs = BuildLabelAndField (1, 1, baseId + "_TargetNumber", tnName, "number");

	AddClassesMult ( [ statNameLabelCol, statTNs [0] ], label_styles);
	AddClassesMult ( [ actualStatNumber, statPercent, statTNs [1] ], input_styles);

	// Override the width: 100% with 3em because this needs to be not that wide.
	actualStatNumber.style.width = "3em";

	actualStatNumber.addEventListener ("change", () => {
		UpdateValue (statName, JsonData["Stats"], "Name", "Value", actualStatNumber.value);

		UpdateStatNumberVisualization (statName, statBlocks);
		UpdateStatPercent (statName, statPercent);
	});

	statBonus.addEventListener ("change", () => {
		UpdateStatNumberVisualization (statName, statBlocks);
		UpdateStatPercent (statName, statPercent);
	});

	AddChildren (statRow, [ statNameLabelCol, statCalculationCol, statBlocksCol, statPercentCol, statTNs ]);

	UpdateStatNumberVisualization (statName, statBlocks);
	UpdateStatPercent (statName, statPercent);

	return statRow;
}

function a_BuildEndorsement (factionName, factionPoints)
{
	let endorsementCol = DivCol (1);

	let endorsementName = CE ("span");
	endorsementName.id = "player_endorsement_" + factionName;
	endorsementName.classList.add ("w8");
	endorsementName.innerHTML = factionName;
	AddClassesMult ( [ endorsementName ], [ "w8" ]);

	let endorsementValue = CE ("span");
	endorsementValue.id = "player_endorsement_" + factionName + "_value";
	endorsementValue.innerHTML = factionPoints;
	AddClassesMult ( [ endorsementValue ], [ "w2" ]);

	AddChildren (endorsementCol, [ endorsementName, endorsementValue ]);

	return endorsementCol;
}

function CalculateEquipmentBonus (statName)
{
	// Obviously, replace this with something that looks at the player's equipment array and figure out the stat bonus.
	switch (statName)
	{
		case "Strength": return 1;
		case "Magic": return 3;
		case "Vitality": return 5;
		case "Agility": return 7;
		case "Luck": return 10;
		default: return 4;
	}
}

function UpdateStatNumberVisualization (statName, statBlock)
{
	DeleteAllChildren (statBlock);
	let remaining = 40;

	let baseStat = GetValue (statName, JsonData["Stats"], "Name", "Value");
	let bonusStat = CalculateEquipmentBonus (statName);

	let blocks = BuildStatBlocks (baseStat, bonusStat);

	AddChildren (statBlock, blocks);
}

function BuildStatBlocks (baseStat, bonusStat)
{
	let statBlocks = [ ];
	let remaining = 40;

	for (let i = 1; i <= baseStat && remaining > 0; ++ i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▮"));
		AddClassesMult ([ span ], [ "stat", "stat-normal" ]);
		statBlocks.push (span);

		-- remaining;
	}

	for (let i = 1; i <= bonusStat && remaining > 0; ++ i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▮"));
		AddClassesMult ([ span ], [ "stat", "stat-bonus" ]);
		statBlocks.push (span);

		-- remaining;
	}

	for (let i = remaining; i > 0; -- i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▯"));
		AddClassesMult ([ span ], [ "stat", "stat-empty" ]);
		statBlocks.push (span);

		-- remaining;
	}

	return statBlocks;
}

function UpdateStatPercent (statName, field)
{
	let baseStat = parseInt(GetValue (statName, JsonData["Stats"], "Name", "Value"));
	let bonusStat = CalculateEquipmentBonus (statName);

	field.value = Math.min (baseStat + bonusStat, 40) * 5;
}

function a_BuildResistancesPanel ()
{
	return a_BuildCharacterSheetSection ("Resistances");
}