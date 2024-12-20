/*
race_character								Option				Character's race
name_character								Text				Character's name
gender_character							Text				Character's gender
age_character								Number				Character's age

subclass_character							Text (list?)		Character's subclass (defined in book, maybe talk with GM)
background1_character						Text				Character's background 1 (defined in book, maybe talk with GM)
background2_character						Text				Character's background 2 (defined in book, maybe talk with GM)
contact_character							Text				Character's contact (defined in book, maybe talk with GM)

level_character								Number				Character's level
exp_character								Number				Character's current experience

endorsements_character						Array				Each is of type { "name": "text", "value": number }
alignments_character						Array				Each is of type { "name": "text", "value": number }

hp_character								Number				Player's current HP.  Max HP is raw math.
mp_character								Number				Player's current MP.  Max MP is raw math.

stats_character								Array				Each is of type { "name": "text", "value": number}

By using the same schema for all of the arrays, I only need one unroll method.
*/


function h_SaveCharacter ()
{
	// "Save" in this case means "persist to the JSON object".
	// Do this on a timer/interval (every second).
}

function h_LoadCharacter ()
{
	// "Load" in this case means "fill in the fields based on the JSON object".
	// That will happen as a result of a GM action forcing data to the player's page,
	// or as a result of connecting.

	// Block field updates until the load is over.
}

function DisplayHumanCharacterSheet ()
{
	let playerView = document.getElementById ("PlayerView");

	let characterContainer = a_BuildCharacterSheetSection ("Character");
	let characterElements = h_GenerateCharacterElements ();
	AddChildren (characterContainer, characterElements);

	let endorsementsContainer = a_BuildCharacterSheetSection ("Endorsements");	// Let this get populated later by player data and a + button.
	let statsContainer = a_BuildCharacterSheetSection ("Stats");
	let statsDivs = h_BuildStatsBlock();
	AddChildren (statsContainer, statsDivs);

	let skillsContainer = a_BuildCharacterSheetSection ("Skills");
	let playerSkills = a_BuildSkillsSection ("Human");
	AddChildren (skillsContainer, playerSkills);

	let unequippedSkillsContainer = a_BuildCharacterSheetSection ("Unequipped Skills");


	[
		characterContainer,
		endorsementsContainer,
		statsContainer,
		skillsContainer,
		unequippedSkillsContainer
	].forEach ((container) => {
		playerView.appendChild (container);
		playerView.appendChild (BuildSpacerRow ());
	});
}

/*

+=======================+===================+
| Name/Gender/Age block | Alignment Points  |
+-----------------------+                   |
| Background block      |                   |
+-----------------------+                   |
| Level, Exp, Endorse   | Fate Points       |
+=======================+===================+

*/
function h_GenerateCharacterElements ()
{
	let nameRow = h_BuildNameRow ();
	let detailsRow = h_BuildDetailsRow ();
	let backgroundRow = h_BuildBackgroundRow ();
	let alignmentRow = a_BuildAlignmentRow ();


	characterElements = [ ];
	characterElements.push (nameRow);
	characterElements.push (detailsRow);
	characterElements.push (BuildSpacerRow ());
	characterElements.push (backgroundRow);
	characterElements.push (alignmentRow);

	return characterElements;
}

function h_BuildNameRow ()
{
	let nameRow = DivRow ();
	let nameDivs = BuildLabelAndField (1, 9, "name_character", "Name", "text");

	let raceLabelDiv = DivCol (1);
	raceLabelDiv.appendChild (Label ("race_character", "Race"));

	let raceDropdownDiv = DivCol (1);
	raceDropdownDiv.appendChild (a_BuildRaceDropdown ());

	AddClassesMult ( [ nameDivs[0], raceLabelDiv ], label_styles);
	AddClassesMult ( [ nameDivs[1] ], input_styles);

	AddChildren (nameRow, [ nameDivs, raceLabelDiv, raceDropdownDiv ]);

	return nameRow;
}

function h_BuildPersonalDetails ()
{
	let genderDivs = BuildLabelAndField (1, 1, "gender_character", "Gender", "text");
	let ageDivs = BuildLabelAndField (1, 1, "age_character", "Age", "text");
	let subclassDivs = BuildLabelAndField (1, 1, "subclass_character", "Subclass", "text");

	AddClassesMult ( [ genderDivs[0], ageDivs[0], subclassDivs[0] ], label_styles);
	AddClassesMult ( [ genderDivs[1], ageDivs[1], subclassDivs[1] ], input_styles);

	return [ genderDivs, ageDivs, subclassDivs ];	
}

function h_BuildDetailsRow ()
{
	let detailsRow = DivRow ();

	let personalDetails = h_BuildPersonalDetails ();
	let levelDetails = a_BuildLevelDetails ("Human");

	AddChildren (detailsRow, [ levelDetails, personalDetails ]);

	return detailsRow;
}

function h_BuildBackgroundRow ()
{
	let entireBackgroundRow = DivRow ();

	let background1Divs = BuildLabelAndField (1, 3, "background1_character", "Background 1", "text");
	let background2Divs = BuildLabelAndField (1, 3, "background2_character", "Background 2", "text");
	let contactDivs = BuildLabelAndField (1, 3, "contact_character", "Contact", "text");

	AddClassesMult ( [ background1Divs[0], background2Divs[0], contactDivs[0] ], label_styles);
	AddClassesMult ( [ background1Divs[1], background2Divs[1], contactDivs[1] ], input_styles);

	AddChildren (entireBackgroundRow, [ background1Divs, background2Divs, contactDivs ]);

	return entireBackgroundRow;
}

function h_BuildStatsBlock ()
{
	let healthTitleRow = DivRow ();
	let hpRow = DivRow ();
	let mpRow = DivRow ();



	// Build out the HP row.
	let healthTitleCol = DivCol (3);
	let healthTitleLabel = Label (null, "Vitals");
	AddClassesMult ([ healthTitleLabel ], label_styles);
	healthTitleCol.appendChild (healthTitleLabel);

	let hp = BuildLabelAndField (1, 1, "hp_character", "HP", "number");
	let physicalPower = BuildLabelAndField (1, 1, "physicalPower_character", "Physical Power", "number");
	let physicalResist = BuildLabelAndField (1, 1, "physicalResist_character", "Physical Resist", "number");

	AddClassesMult ([ hp[0], physicalPower[0], physicalResist[0] ], label_styles);
	AddClassesMult ([ hp[1], physicalPower[1], physicalResist[1] ], input_styles);

	let hpMaxCol = DivCol (1);
	let hpMax = CE ("input");
	hpMax.id = "hp_max_character";
	hpMax.type = "text";
	hpMax.value = "/ 5";
	hpMax.disabled = true;
	hpMaxCol.appendChild (hpMax);

	AddChildren (hpRow, [ hp, [ hpMaxCol ], DivCol (3), physicalPower, physicalResist ]);



	// Build out the MP row.
	let magicTitleCol = DivCol (3);
	let magicTitleLabel = Label (null, "Vitals");
	AddClassesMult ([ magicTitleLabel ], label_styles);
	magicTitleCol.appendChild (magicTitleLabel);

	let mp = BuildLabelAndField (1, 1, "mp_character", "MP", "number");
	let magicPower = BuildLabelAndField (1, 1, "magicPower_character", "Magic Power", "number");
	let magicResist = BuildLabelAndField (1, 1, "magicResist_character", "Magic Resist", "number");

	AddClassesMult ([ mp[0], magicPower[0], magicResist[0] ], label_styles);
	AddClassesMult ([ mp[1], magicPower[1], magicResist[1] ], input_styles);

	let mpMaxCol = DivCol (1);
	let mpMax = CE ("input");
	mpMax.id = "mp_max_character";
	mpMax.type = "text";
	mpMax.value = "/ 10";
	mpMax.disabled = true;
	mpMaxCol.appendChild (mpMax);

	AddChildren (mpRow, [ mp, [ mpMaxCol ], DivCol (3), magicPower, magicResist ]);



	// Build out the stats title row.
	let statsTitleRow = DivRow ();
	let rawStatsHeader = DivCol (6);
	let rawStatsLabel = Label (null, "Raw Stats");

	let targetNumberHeader = DivCol (2);
	let targetNumberLabel = Label (null, "Target Numbers");
	AddClassesMult ([ rawStatsHeader, targetNumberHeader ], label_styles);

	rawStatsHeader.appendChild (rawStatsLabel);
	targetNumberHeader.appendChild (targetNumberLabel);

	AddChildren (statsTitleRow, [ rawStatsHeader, targetNumberHeader ]);

	let strength = a_BuildStatLine ("Strength", "Physical Attack", false);
	let magic = a_BuildStatLine ("Magic", "Magic Attack", false);
	let vitality = a_BuildStatLine ("Vitality", "Save TN", false);
	let agility = a_BuildStatLine ("Agility", "Dodge TN", false);
	let luck = a_BuildStatLine ("Luck", "Negotiation TN", false);

	return [ healthTitleRow, hpRow, mpRow, BuildSpacerRow (), statsTitleRow, strength, magic, vitality, agility, luck ];
}



/*
	HP | # | Physical Power | # | Physical Resist | #
	MP | # | Magic Power    | # | Magic Resist    | #

    Raw Stats -----------+ Target Numbers --------------------+
	Str | 12 | =(12+5)*5 | Physical Attack   | =Str%
	Mag | 11 | =(11+5)*5 | Magic Attack      | =Mag%
	Vit |  9 | =(9+5)*5  | Save TN           | =Vit%
	Agi | 15 | =(15+5)*5 | Dodge TN          | =Agi+10
	Luc | 11 | =(11+5)*5 | Negotiation TN    | =(Luc*2)+20
	-----------------------------------------------------------
*/	
