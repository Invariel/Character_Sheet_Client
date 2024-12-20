function BuildDemonCharacterSheet ()
{
	let playerView = document.getElementById ("PlayerView");
	playerView.appendChild (BuildDescriptionContainer ());

	BuildDemonDescriptionBlock ();
}

function DisplayDemonDescriptionBlock ()
{
	let leftContainer = document.getElementById ("LeftDescription");

	let description_Name = DivRow ();
	description_Name.id = "Description_Name";

	let nameRow = d_BuildNameRow ();

	description_Name.appendChild (nameRow);
	leftContainer.appendChild (description_Name);
}

function d_BuildNameRow ()
{
	let nameRow = DivRow ();
	let nameLabelCol = DivCol (2);
	let nameValueCol = DivCol (4);
	let demonNameLabelCol = DivCol (2);
	let demonNameValueCol = DivCol (4);

	AddClasses (nameLabelCol, [ "mx-0", "px-3", "b_w" ]);
	AddClasses (demonNameLabelCol, [ "mx-0", "px-3", "b_w" ]);

	let nameLabel = Label ("name_character", "Name");
	nameLabel.classList.add ("b_w");

	let nameInput = CE ("input");
	nameInput.id = "name_character";
	nameInput.type = "text";

	nameLabelCol.appendChild (nameLabel);
	nameValueCol.appendChild (nameInput);

	nameRow.appendChild (nameLabelCol);
	nameRow.appendChild (nameValueCol);

	let demonNameLabel = Label ("name_demon", "Demon Name");
	demonNameLabel.classList.add ("b_w");

	let demonNameInput = CE ("input");
	demonNameInput.id = "demon_name_character";
	demonNameInput.type = "text";

	demonNameLabelCol.appendChild (demonNameLabel);
	demonNameValueCol.appendChild (demonNameInput);

	nameRow.appendChild (demonNameLabelCol);
	nameRow.appendChild (demonNameValueCol);

	return nameRow;
}