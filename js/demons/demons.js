let analyzeList = [
	"Vishnu", "Slime", "Uriel", "Pixie", "Pixie [Starter]", "Dís"
];

let allAnalyzed = true;

let lastDemonSortType = "";
let demonSortDirection = 1;

function DrawDemonsPane ()
{
	let demonPaneContainer = DemonsView ();
	let searchRow = DivRow ();

	let demonSearchCol = BuildDemonSearch ();
	AddChildren (searchRow, [ demonSearchCol ]);

	let demonDataRow = DivRow ();

	let demonTableCol = DivCol (4);
	demonTableCol.style.display = "inline-block";
	demonTableCol.style.height = "1000px";
	demonTableCol.style.overflowY = "auto";


	let demonTable = CE ("table");
	demonTable.id = "DemonTable";
	demonTableCol.appendChild (demonTable);

	let demonCharacterSheetCol = DivCol (8);
	demonCharacterSheetCol.id = "DemonCharacterSheetCol";
	demonCharacterSheetCol.style.display = "inline-block";

	AddChildren (demonDataRow, [ demonTableCol, demonCharacterSheetCol ]);
	AddChildren (demonPaneContainer, [ searchRow, demonDataRow ]);

	FillDemonTable ();
}

function BuildDemonSearch ()
{
	let demonSearch = DivRow ();

	let nameSearch = BuildLabelAndField (1, 1, "search_demonName", "Name", "text");
	nameSearch[1].firstChild.addEventListener ("change", () => { FillDemonTable(); });

	let levelSearch = BuildLabelAndField (1, 1, "search_demonLevel", "Level", "number");
	levelSearch[1].firstChild.min = 0;
	levelSearch[1].firstChild.max = 99;
	levelSearch[1].firstChild.style.width = "3em";
	levelSearch[1].firstChild.addEventListener ("change", () => { FillDemonTable(); });

	let levelSearchSelect = CE ("select");
	levelSearchSelect.id = "search_levelSearchSelect";
	levelSearchSelect.style.margin = "0 1em";
	levelSearchSelect.addEventListener ("change", () => { FillDemonTable(); });
	levelSearch[1].insertBefore (levelSearchSelect, levelSearch[1].firstChild);

	[ "", "≥", ">", "=", "<", "≤" ].forEach ((operator) => {
		let option = CE ("option");
		option.name = operator;
		option.text = operator;
		option.value = operator;

		levelSearchSelect.appendChild (option);
	});


	let clanSearchLabelCol = DivCol (1);
	let clanSearch = Label ("search_demonClan", "Clan"); // ClanSearch is an option select.
	clanSearchLabelCol.appendChild (clanSearch);


	let clanSearchCol = DivCol (1);
	let clanSearchSelect = CE ("select");
	clanSearchSelect.id = "search_demonClan";
	clanSearchSelect.style.width = "100%";
	clanSearchSelect.addEventListener ("change", () => { FillDemonTable(); });
	clanSearchCol.appendChild (clanSearchSelect);

	let clans = [ ];

	// Fill the select with options.  Clans, sorted.
	demons.forEach ((demon) => {
		if (clans.indexOf (demon.Clan) == -1)
		{
			clans.push (demon.Clan);
		}
	});

	clans.sort ();
	clans.splice (0, null, "Any");

	clans.forEach ((clan) => {
		let clanOption = CE ("option");
		clanOption.name = clan;
		clanOption.text = clan;
		clanOption.value = clan;

		clanSearchSelect.appendChild (clanOption);
	});

	let onlyAnalyzedCol = DivCol (2);
	let onlyAnalyzedCheckbox = CE ("input");
	onlyAnalyzedCheckbox.type = "checkbox";
	onlyAnalyzedCheckbox.id = "search_onlyAnalyzed";
	onlyAnalyzedCheckbox.style.width = "1em";
	onlyAnalyzedCheckbox.style.marginLeft = "2em";
	onlyAnalyzedCheckbox.addEventListener ("change", () => { FillDemonTable(); });

	let onlyAnalyzedLabel = Label ("search_onlyAnalyzed", "Only Analyzed");

	AddChildren (onlyAnalyzedCol, [ onlyAnalyzedLabel, onlyAnalyzedCheckbox ]);

	AddClassesMult ( [ nameSearch[0], levelSearch[0], clanSearchLabelCol ], label_styles);
	AddClassesMult ( [ nameSearch[1], levelSearch[1], clanSearchCol ], input_styles);

	AddChildren (demonSearch, [ nameSearch, clanSearchLabelCol, clanSearchCol, levelSearch, onlyAnalyzedCol ]);

	return demonSearch;
}

function FillDemonTable ()
{
	let onlyAnalyzed = document.getElementById ("search_onlyAnalyzed").checked;

	let demonTable = document.getElementById ("DemonTable");
	DeleteAllChildren (demonTable);

	let header = CE ("thead");
	let headerRow = CE ("tr");

	let columns = [ "Name", "Clan", "Level" ];

	columns.forEach ((column) =>
	{
		let th = CE ("th");
		th.appendChild (Text (column));
		th.addEventListener ("click", () => { SortTable (column); FillDemonTable (); });
		headerRow.appendChild (th);
	});

	if (allAnalyzed) { analyzeList = [ ]; }

	demons.forEach ((demon) => {
		if (allAnalyzed)
		{
			analyzeList.push(demon.Name);
		}

		if (!onlyAnalyzed || onlyAnalyzed && analyzeList.indexOf (demon.Name) > -1)
		{
			if (Show (demon))
			{
				let tr = CE ("tr");
				let name = CE ("td");
				let clan = CE ("td");
				let level = CE ("td");

				name.addEventListener ("click", () => ShowDemonData (demon));

				let index = analyzeList.indexOf (demon.Name);

				let demonName = index > -1 ? demon.Name : "??";
				let demonClan = index > -1 ? demon.Clan : "??";
				let demonLevel = index > -1 ? demon.Level : "??";

				name.appendChild (Text (demonName));
				clan.appendChild (Text (demonClan));
				level.appendChild (Text (demonLevel));

				tr.appendChild (name);
				tr.appendChild (clan);
				tr.appendChild (level);

				demonTable.appendChild (tr);
			}
		}
	});

	header.appendChild (headerRow);
	demonTable.appendChild (header);
}

function Show (demon)
{
	let nameFilter = document.getElementById ("search_demonName").value.toLowerCase();

	let clanFilterTemp = document.getElementById ("search_demonClan");
	let clanFilter = clanFilterTemp.options[clanFilterTemp.selectedIndex].text;

	let levelFilter = document.getElementById ("search_demonLevel").value
	let levelFilterOperationTemp = document.getElementById ("search_levelSearchSelect")
	let levelFilterOperation = levelFilterOperationTemp.options[levelFilterOperationTemp.selectedIndex].text;

	if (nameFilter !== null && nameFilter !== undefined)
	{
		if (!demon.Name.toLowerCase().includes (nameFilter) &&
			(demon["Anglicized Name"] === undefined ||
			 !demon["Anglicized Name"].toLowerCase().includes (nameFilter)))
		{
			return false;
		}
	}

	if (clanFilter !== "Any")
	{
		if (demon.Clan !== clanFilter)
		{
			return false;
		}
	}

	if (levelFilter !== null && levelFilter !== undefined)
	{
		switch (levelFilterOperation)
		{
			case "≥":
				return demon.Level >= levelFilter;
			case ">":
				return demon.Level > levelFilter;
			case "=":
				return demon.Level == levelFilter;
			case "<":
				return demon.Level < levelFilter;
			case "≤":
				return demon.Level <= levelFilter;
			default:
				break;
		}
	}

	return true;
}

function SortTable (sortType)
{
	if (sortType !== lastDemonSortType)
	{
		lastDemonSortType = sortType;
		demonSortDirection = 1;
	}
	else
	{
		demonSortDirection *= -1;
	}

	switch (sortType)
	{
		case "Name":
			demons.sort ((a, b) => {
				return (a.Name < b.Name ? -1 : 1) * demonSortDirection;
			});
			break;
		case "Level":
			demons.sort ((a, b) => {
				if (b.Level - a.Level == 0)
				{
					return (a.Name < b.Name ? -1 : 1) * demonSortDirection;
				}
				return (b.Level - a.Level) * demonSortDirection;
			});
			break;
		case "Clan":
		default:
			demons.sort ((a, b) => {
				if (b.Clan != a.Clan) { return (a.Clan < b.Clan ? -1 : 1) * demonSortDirection; }
				return (b.Level - a.Level) * demonSortDirection;
			});
			break;
	}

	// Then, filter demons to the top based on search criteria.
}


function DrawDemonCharacterSheet ()
{
	let demonCharacterSheetContainer = Container ("search_demon_character_sheet");
	let headerRow = DivRow ();
	let headerCol = DivCol (12);
	let headerSpan = CE ("span", "search_demon_header");
	headerSpan.classList.add ("demon_search");

	headerCol.appendChild (headerSpan);
	headerRow.appendChild (headerCol);
	demonCharacterSheetContainer.appendChild (headerRow);

	AddClassesMult ( [ demonCharacterSheetContainer ], [ "groupBorder" ]);
	AddClassesMult ( [ headerCol ], [ "sectionHeader" ]);

	AddChildren (document.getElementById ("DemonCharacterSheetCol"), [ demonCharacterSheetContainer ]);


	let dataRow = DivRow ();

	let pictureCol = DivCol (2);

	let picture = CE ("img");
	picture.id = "search_demon_picture";
	picture.style.maxWidth = "100%";
	picture.style.display = "inline-block";
	pictureCol.appendChild (picture);


	let dataCol = DivCol (10);

	let resistanceNames = DivRow ();
	let resistanceImages = DivRow ();

	c_resistances.forEach ((resistance) => {
		let labelCol = DivCol (1);
		AddClassesMult ( [ labelCol ], [ "resistanceName" ]);

		let imgCol = DivCol (1);
		AddClassesMult ( [ imgCol ], [ "resistanceValue" ]);


		let label = Label ("search_demon_resistance_" + resistance, resistance);

		let img = CE ("img");
		img.id = "search_demon_resistance_" + resistance + "_image";
		AddClassesMult ( [ img ], [ "resistanceImage" ]);

		labelCol.appendChild (label);
		imgCol.appendChild (img);

		AddChildren (resistanceNames, [ labelCol ]);
		AddChildren (resistanceImages, [ imgCol ]);
	});

	// [ HP ] [ MP ] [ Drop ]

	let statusRow = DivRow ();
	let hpCols = [ DivCol (1), DivCol (1) ];
	let mpCols = [ DivCol (1), DivCol (1) ];
	let dropCols = [ DivCol (1), DivCol (2) ];

	let hpLabel = Label ("search_demon_hp", "HP");
	let hpValue = CE ("span", "search_demon_hp");
	hpCols[0].appendChild (hpLabel);
	hpCols[1].appendChild (hpValue);

	let mpLabel = Label ("search_demon_mp", "MP");
	let mpValue = CE ("span", "search_demon_mp");
	mpCols[0].appendChild (mpLabel);
	mpCols[1].appendChild (mpValue);

	let dropLabel = Label ("search_demon_drop", "Drop");
	let dropValue = CE ("span", "search_demon_drop");
	dropCols[0].appendChild (dropLabel);
	dropCols[1].appendChild (dropValue);

	AddClassesMult ( [ hpCols [0], mpCols [0], dropCols [0] ], label_styles);
	AddClassesMult ( [ hpCols [1], mpCols [1], dropCols [1] ], [ "left_padding" ]);


	AddChildren (statusRow, [ hpCols, mpCols, dropCols ]);

	// Stats
	let statRowPrefix = "search_demon_";

	let strengthRow = StatRow ("Strength", statRowPrefix, false);
	let magicRow = StatRow ("Magic", statRowPrefix, false);
	let vitalityRow = StatRow ("Vitality", statRowPrefix, false);
	let agilityRow = StatRow ("Agility", statRowPrefix, false);
	let luckRow = StatRow ("Luck", statRowPrefix, false);



	// Skills
	let skillsRow = DivRow ();
	let skillsHeader = DivCol (6);
	let skillsLabel = Label (null, "Skills");
	AddChildren (skillsHeader, [ skillsLabel ]);
	AddClassesMult ([ skillsHeader ], label_styles);

	let skillRows = [ ];
	for (let i = 0; i < 2; ++ i)
	{
		let row = DivRow ();
		skillRows.push (row);

		for (let j = 0; j < 5; ++ j)
		{
			let skillName = DivCol (2);
			skillName.id = "search_demon_skill_" + (i * 5 + j);
			skillName.classList.add ("skillBorder");
			skillName.addEventListener ("mouseover", () => { ShowSkillInformation (skillName); });
			skillName.addEventListener ("mouseout", () => { DestroySkillPopup (); });
			row.appendChild (skillName);
		}
	}

	pictureCol.style.display = "inline-block";
	dataCol.style.display = "inline-block";

	AddChildren (dataCol, [ resistanceNames, resistanceImages, statusRow, strengthRow, magicRow, vitalityRow, agilityRow, luckRow ]);

	AddChildren (dataRow, [ pictureCol, dataCol, skillsRow, skillRows ]);
	AddChildren (demonCharacterSheetContainer, [ dataRow ]);
}

function ShowDemonData (demon)
{
	if (document.getElementById ("DemonCharacterSheetCol").firstChild === null ||
		document.getElementById ("DemonCharacterSheetCol").firstChild === undefined)
	{
		DrawDemonCharacterSheet ();
	}

	// Need IDs into all of the demon data.

	// If demon is not analyzed, display a bunch of ??s.
	// Maybe add a search left, search right button?

	let demonHeader = document.getElementById ("search_demon_header");
	let demonImage = document.getElementById ("search_demon_picture");

	let demonHpField = document.getElementById ("search_demon_hp");
	let demonMpField = document.getElementById ("search_demon_mp");
	let demonDropField = document.getElementById ("search_demon_drop");


	let demonStrengthField = document.getElementById ("search_demon_Strength_base");
	let demonMagicField = document.getElementById ("search_demon_Magic_base");
	let demonVitalityField = document.getElementById ("search_demon_Vitality_base");
	let demonAgilityField = document.getElementById ("search_demon_Agility_base");
	let demonLuckField = document.getElementById ("search_demon_Luck_base");

	let demonStrengthBlocks = document.getElementById ("search_demon_Strength_blocks");
	let demonMagicBlocks = document.getElementById ("search_demon_Magic_blocks");
	let demonVitalityBlocks = document.getElementById ("search_demon_Vitality_blocks");
	let demonAgilityBlocks = document.getElementById ("search_demon_Agility_blocks");
	let demonLuckBlocks = document.getElementById ("search_demon_Luck_blocks");
	
	[
		demonStrengthBlocks,
		demonMagicBlocks,
		demonVitalityBlocks,
		demonAgilityBlocks,
		demonLuckBlocks,
	].forEach ((blocks) => {
		DeleteAllChildren (blocks);
	});

	for (let i = 0; i < 10; ++ i)
	{
		let field = document.getElementById ("search_demon_skill_" + i)
		field.skillName = "";
		field.demonName = "";
		DeleteAllChildren (field);
	}


	let isAnalyzed = analyzeList.includes (demon.Name);

	let demonName = isAnalyzed ? demon.Name : "??";
	let demonClan = isAnalyzed ? demon.Clan : "??";
	let demonLevel = isAnalyzed ? demon.Level : "??";

	let demonImageFile = isAnalyzed ? "../images/demon_" + demonName.toLowerCase () + ".png" : "../images/demon_not analyzed.png";

	let demonStrength = GetValue ("Strength", demon.Stats, "name", "value");
	let demonMagic = GetValue ("Magic", demon.Stats, "name", "value");
	let demonAgility = GetValue ("Agility", demon.Stats, "name", "value");
	let demonVitality = GetValue ("Vitality", demon.Stats, "name", "value");
	let demonLuck = GetValue ("Luck", demon.Stats, "name", "value");


	let demonHp = isAnalyzed ? (demonVitality + demon.Level) * 6 : "??";
	let demonMp = isAnalyzed ? (demonMagic + demon.Level) * 3 : "??";
	let demonDrop = isAnalyzed ? (demon["Drop Items"] ?? "None") : "??";

	let currentDemonSkills = GetElements (demon.Name, demonSkills, "Demon");

	demonHeader.innerHTML = demonClan + " " + demonName + " - Level " + demonLevel;
	demonImage.src = demonImageFile;

	c_resistances.forEach ((resistance) => {
		// Have to calculate the *actual* resistance based on the demon's skills.
		// Vishnu as repel phys, for example, so that needs to be corrected.

		let resistanceImage = document.getElementById ("search_demon_resistance_" + resistance + "_image");

		let demonResistance = "";

		demon.Resistances.forEach ((r) => {
			if (r.name == resistance)
			{
				demonResistance = isAnalyzed ? r.value : "Unknown";
			}
		});

		if (demonResistance != "Unknown")
		{
			let resistanceShortName = resistance;
			if (resistance == "Physical")
			{
				resistanceShortName = "Phys";
			}
			else if (resistance == "Electric")
			{
				resistanceShortName = "Elec";
			}

			let resistanceSkills = [ demonResistance ];

			[ "Anti-" + resistanceShortName,
			  "Null " + resistanceShortName,
			  resistanceShortName + " Drain",
			  resistanceShortName + " Repel" ].forEach ((res) => {
				let skill = GetValue (res, currentDemonSkills, "Skill Name", "Skill Name");
				if (skill !== null && skill !== undefined && skill !== "")
				{
					resistanceSkills.push (skill);
				}
			});

			demonResistance = GetBestResistance (resistanceSkills, resistanceShortName);
		}

		resistanceImage.src = c_resistanceIcons [demonResistance];
	});

	demonHpField.innerHTML = demonHp;
	demonMpField.innerHTML = demonMp;
	demonDropField.innerHTML = demonDrop;

	demonStrengthField.innerHTML = isAnalyzed ? demonStrength : "??";
	demonMagicField.innerHTML = isAnalyzed ? demonMagic : "??";
	demonVitalityField.innerHTML = isAnalyzed ? demonVitality : "??";
	demonAgilityField.innerHTML = isAnalyzed ? demonAgility : "??";
	demonLuckField.innerHTML = isAnalyzed ? demonLuck : "??";

	AddChildren (demonStrengthBlocks, BuildStatBlocks (isAnalyzed ? demonStrength : 0, 0));
	AddChildren (demonMagicBlocks, BuildStatBlocks (isAnalyzed ? demonMagic : 0, 0));
	AddChildren (demonVitalityBlocks, BuildStatBlocks (isAnalyzed ? demonVitality : 0, 0));
	AddChildren (demonAgilityBlocks, BuildStatBlocks (isAnalyzed ? demonAgility : 0, 0));
	AddChildren (demonLuckBlocks, BuildStatBlocks (isAnalyzed ? demonLuck : 0, 0));

	if (isAnalyzed)
	{
		for (let i = 0; i < 10; ++ i)
		{
			let field = document.getElementById ("search_demon_skill_" + i);
			if (currentDemonSkills[i] !== undefined)
			{
				field.appendChild (Text (currentDemonSkills[i]["Skill Name"]));
				field.demonName = demonName;
				field.skillName = currentDemonSkills[i]["Skill Name"];
			}
			else
			{
				field.innerHTML = "&nbsp;";
				field.demonName = demonName;
				field.skillName = "";
			}
		}
	}
	else
	{
		for (let i = 0; i < 9; ++ i)
		{
			let field = document.getElementById ("search_demon_skill_" + i);
			field.appendChild (Text ("??"));
			field.demonName = "??";
			field.skillName = "";
		}
	}
}