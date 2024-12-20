function BuildFiendCharacterSheet ()
{
	let playerView = document.getElementById ("PlayerView");
	playerView.appendChild (BuildDescriptionContainer ());

	BuildFiendDescriptionBlock ();
}

function DisplayFiendDescriptionBlock ()
{
	let leftContainer = document.getElementById ("LeftDescription");

	let description_Name = DivRow ();
	description_Name.id = "Description_Name";

	let nameRow = f_BuildNameRow ();

	description_Name.appendChild (nameRow);
	leftContainer.appendChild (description_Name);
}

function f_BuildNameRow ()
{
	let nameRow = DivRow ();
	let nameLabelCol = DivCol (2);
	let nameValueCol = DivCol (10);
	AddClasses (nameLabelCol, [ "mx-0", "px-3", "b_w" ]);

	let nameLabel = Label ("name_character", "Name");

	let nameInput = CE ("input");
	nameInput.id = "name_character";
	nameInput.type = "text";

	nameLabelCol.appendChild (nameLabel);
	nameValueCol.appendChild (nameInput);

	nameRow.appendChild (nameLabelCol);
	nameRow.appendChild (nameValueCol);

	return nameRow;
}
