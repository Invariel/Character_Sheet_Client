// Taking the information from SignalR and putting it on the page.

let JsonData = { };
let Notes = "";

function FillCharacterSheet ()
{
	FillStandardFields ();
	FillArrays ();
}

function FillStandardFields ()
{
	let keys = Object.keys (JsonData);

	keys.forEach ((key) =>
	{
		var element = document.getElementById ("player_" + key);

		if (element !== null && element !== undefined)
		{
			element.value = JsonData[key];
		}
	});
}

function FillArrays ()
{
	// Alignments.
	c_alignments.forEach ((alignment) => {
		var element = document.getElementById ("player_alignment_" + alignment);
		element.value = parseInt (GetValue (alignment, JsonData["Alignments"], "Name", "Value"));
	});

	// Endorsements is an array.
	JsonData["Endorsements"].forEach ((endorsement) => {
		a_BuildEndorsement (endorsement.Name, endorsement.Value);
	});

	// Stats.
	c_stats.forEach ((stat) => {
		var element = document.getElementById ("player_" + stat);
		element.value = parseInt (GetValue (stat, JsonData["Stats"], "Name", "Value"));
	});

	// Weapons/gear is an array.
	// Skills is an array.
	// Unequipped skills is any skill after the 8th skill.

}