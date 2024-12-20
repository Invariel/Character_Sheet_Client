// Taking the information from SignalR and putting it on the page.

let JsonData = { };
let Notes = "";


function SetField (fieldName, defaultValue)
{
	let value = JsonData [fieldName];
	if (value === undefined || value === null)
	{
		value = defaultValue;
	}

	let element = document.getElementById (fieldName);

	if (element !== null && element !== undefined)
	{
		element.value = value;
	}
}

function FillCharacterSheet ()
{
	SetField ("race_character", "Human");

	switch (JsonData["race_character"])
	{
		case "Demon":
			break;
		case "Fiend":
			break;
		case "Human":
		default:
			FillHumanFields ();
	}
}

function FillHumanFields ()
{
	SetField ("name_character", "");
	SetField ("gender_character", "");
	SetField ("age_character", 20);
	SetField ("subclass_character", "");
	SetField ("background1_character", "");
	SetField ("background2_character", "");
	SetField ("contact_character", "");
	SetField ("level_character", 5);
	SetField ("exp_character", 125);
	SetField ("exp_tnl", Math.floor (6*6*6*0.8));

	// Endorsements is an array.
	// Alignments is an array.
}