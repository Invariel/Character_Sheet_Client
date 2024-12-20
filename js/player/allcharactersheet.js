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

const label_styles = [ "mx-0", "px-1", "align-middle", "b_w" ];
const input_styles = [ "mx-0", "px-0" ];

const humanWeaponRowHeaders = [ "Name", "Type", "Target", "Ammo", "TN", "Gear Power", "Base Power", "Total Power", "Element", "Notes" ];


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
	race_character.id = "race_character";
	race_character.name = "race_character";
	race_character.addEventListener ("change", () => {
		JsonData ["race_character"] = race_character.value;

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
		humanWeaponRowHeaders.forEach ((header) => {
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
	humanWeaponRowHeaders.forEach ((header) => {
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
	let statName_l = statName.toLowerCase();

	let statNameLabelCol = DivCol (1);
	let statCalculationCol = DivCol (1);
	let statBlocksCol = DivCol (3);
	let statPercentCol = DivCol (1);

	// [ Stat Name Label ]
	let statNameLabel = Label (statName_l + "_character", statName);
	statNameLabelCol.appendChild (statNameLabel);

	// [ # + mag/eq = tot ]
	let actualStatNumber = Number (statName_l + "_character", 1, 40, 1);
	actualStatNumber.style.width = "3em";
	// Add an on change event handler.

	let statBonus = CE ("span");
	statBonus.id = statName_l + "_bonus";
	statBonus.appendChild (Text (" + 0 "));
	// Will an on change event handler work here, or does it go into the "when calculating, do stuff" code?
	// Or does it go into "equipping shit" code? May as well try it.  Add an on change event handler.

	let statTotal = CE ("span");
	statTotal.id = statName_l + "_total";
	statTotal.appendChild (Text (" = 1"));
	// Will an on change event handler work here, or does it go into the "when calculating, do stuff" code?
	// May as well try it.  Add an on change event handler.

	AddChildren (statCalculationCol, [ actualStatNumber, statBonus, statTotal ]);

	// [ Blocks ]
	let statBlocks = CE ("p");
	statBlocks.id = statName_l + "_blocks";
	statBlocksCol.appendChild (statBlocks);

	// [ Percent ]
	let statPercent = Number (statName_l + "Percent_character", 1, null, 1);
	statPercent.style.disabled = true;
	statPercentCol.appendChild (statPercent);

	let statTNs = BuildLabelAndField (1, 1, statName_l + "TargetNumber_character", tnName, "number");

	AddClassesMult ( [ statNameLabelCol, statTNs [0] ], label_styles);
	AddClassesMult ( [ actualStatNumber, statPercent, statTNs [1] ], input_styles);

	// Override the width: 100% with 3em because this needs to be not that wide.
	actualStatNumber.style.width = "3em";

	actualStatNumber.addEventListener ("change", () => {
		JsonData["stats_character"].forEach ((stat) => { if (stat.name == statName_l) { stat.value = actualStatNumber.value; } });

		UpdateStatNumberVisualization (statName_l, statBlocks);
		UpdateStatPercent (statName_l, statPercent);
	});

	statBonus.addEventListener ("change", () => {
		UpdateStatNumberVisualization (statName_l, statBlocks);
		UpdateStatPercent (statName_l, statPercent);
	});

	AddChildren (statRow, [ statNameLabelCol, statCalculationCol, statBlocksCol, statPercentCol, statTNs ]);

	UpdateStatNumberVisualization (statName_l, statBlocks);
	UpdateStatPercent (statName_l, statPercent);

	return statRow;
}

function CalculateEquipmentBonus (statName)
{
	// Obviously, replace this with something that looks at the player's equipment array and figure out the stat bonus.
	switch (statName)
	{
		case "strength": return 1;
		case "magic": return 3;
		case "vitality": return 5;
		case "agility": return 7;
		case "luck": return 10;
		default: return 4;
	}
}

function UpdateStatNumberVisualization (statName, statBlock)
{
	DeleteAllChildren (statBlock);
	let remaining = 40;

	let baseStat = 0;
	let bonusStat = CalculateEquipmentBonus (statName);

	JsonData["stats_character"].forEach ((stat) => { if (stat.name == statName) { baseStat = stat.value; } });

	for (let i = 1; i <= baseStat && remaining > 0; ++ i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▮"));
		AddClassesMult ([ span ], [ "stat", "stat-normal" ]);
		statBlock.appendChild (span);

		-- remaining;
	}

	for (let i = 1; i <= bonusStat && remaining > 0; ++ i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▮"));
		AddClassesMult ([ span ], [ "stat", "stat-bonus" ]);
		statBlock.appendChild (span);

		-- remaining;
	}

	for (let i = remaining; i > 0; -- i)
	{
		let span = CE ("span");
		span.appendChild (Text ("▯"));
		AddClassesMult ([ span ], [ "stat", "stat-empty" ]);
		statBlock.appendChild (span);

		-- remaining;
	}
}

function UpdateStatPercent (statName, field)
{
	let baseStat = 0;
	let bonusStat = CalculateEquipmentBonus (statName);

	JsonData["stats_character"].forEach ((stat) => { if (stat.name == statName) { baseStat = parseInt (stat.value); } });

	field.value = Math.min (baseStat + bonusStat, 40) * 5;
}