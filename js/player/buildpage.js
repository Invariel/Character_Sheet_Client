// This file is for building the shared HTML elements that make up the page.

// Remove the "LoginContainer" part of the screen once someone has successfully logged in.
function ClearLoginScreen ()
{
	var loginContainer = document.getElementById ("LoginContainer");
	document.body.removeChild (loginContainer);
	DeleteAllChildren (loginContainer);
}

function ClearErrorMessages ()
{
	DeleteAllChildren (document.getElementById ("MessageWindow"));
}

// Build the login part of the page, and the PageContainer div, which is where everything else lives.
function BuildLoginPage ()
{
	let loginContainer = Container ("LoginContainer");
	let pageContainer = Container ("PageContainer");

	let messageWindow = CE ("div");
	messageWindow.id = "MessageWindow";
	pageContainer.appendChild (messageWindow);


	let spacers = [ ];
	// Spacer rows so that the username and password aren't at the very top of the screen.
	for (let i = 0; i < 8; ++ i)
	{
		spacers.push (BuildSpacerRow ());
	}

	AddChildren (loginContainer, spacers);

	// Create the username field.
	let usernameRow = DivRow ();
	let username = BuildLabelAndField (1, 1, "username", "Username", "text");

	let passwordRow = DivRow ();
	let password = BuildLabelAndField (1, 1, "password", "Password", "text");

	AddClassesMult ([ username [0], password [0] ], label_styles); //[ "mx-auto", "my-auto", "text-end" ]);
	AddClassesMult ([ username [1], password [1] ], input_styles); //[ "mx-auto", "my-auto", "float-start" ]);

	AddChildren (usernameRow, [ DivCol (5), username ]);
	AddChildren (passwordRow, [ DivCol (5), password ]);

	AddChildren (loginContainer, [ usernameRow, passwordRow ]);

	// Create the Log In button
	let buttonRow = DivRow();
	let buttonCol1 = DivCol(5);
	buttonCol1.className += " mx-auto my-auto";
	let buttonCol2 = DivCol(2);
	buttonCol2.className += " mx-auto my-auto justify-content-center align-items-center";
	let buttonCol3 = DivCol(5);
	buttonCol3.className += " mx-auto my-auto";

	let loginButton = CE ("button");
	loginButton.id = "login";
	loginButton.addEventListener ("click", SignalRLogin);
	loginButton.style = "position: relative; left: 50%;"
	loginButton.appendChild (Text ("Log In"));

	buttonCol2.appendChild (loginButton);
	buttonRow.appendChild (buttonCol1);
	buttonRow.appendChild (buttonCol2);
	buttonRow.appendChild (buttonCol3);
	loginContainer.appendChild (buttonRow);

	document.body.appendChild (loginContainer);
	document.body.appendChild (pageContainer);

	username[1].firstChild.focus();
}


function LocalUpdateGMScreen () { }
function LocalUpdatePlayerScreen () { }

function BuildCharacterSheet ()
{
	BuildTabbedContainer ();

	if (JsonData["new"] == true)
	{
		DisplayHumanCharacterSheet ();
	}
	else
	{
		switch (JsonData["Race"])
		{
			case "Human":
				DisplayHumanCharacterSheet ();
				break;
			case "Demon":
				DisplayDemonCharacterSheet ();
				break;
			case "Fiend":
				DisplayFiendCharacterSheet ();
				break;
		}
	}
}

function HighlightTab (tab, tabContainer)
{
	tabContainer.childNodes.forEach ((node) =>
	{
		node.tab.style.display = "none";

		node.classList.remove ("selectedTab");
		node.classList.add ("unselectedTab");
	});

	tab.classList.remove ("unselectedTab");
	tab.classList.add ("selectedTab");
	tab.tab.style.display = "block";
}

// Character sheets are built out of sections.
function BuildTabbedContainer ()
{
	let pageContainer = document.getElementById ("PageContainer");

	let tabs = [ "Player", "Inventory", "Encounter", "Notes", "Skills", "Demons", "Compendium" ];

	let tabContainer = Container ("TabContainer");
	let tabRow = DivRow ();
	let contentRow = DivRow ();

	AddChildren (tabContainer, [ tabRow, BuildSpacerRow (), contentRow ]);
	AddChildren (pageContainer, [ tabContainer ]);

	tabs.forEach ((tabName) => {
		let tab = Container (tabName + "View");

		let tabCol = DivCol (1);
		tabCol.id = "tab_" + tabName;
		tabCol.tabName = tabName;
		tabCol.tab = tab;
		tabCol.className += " unselectedTab";
		tabCol.addEventListener ("click", () => { HighlightTab (tabCol, tabRow); });
		tabCol.appendChild (Text (tabName));
		tabCol.classList.add ("tab")

		tabRow.appendChild (tabCol);
		contentRow.appendChild (tab);
	});

	/*

	 +----------------------------------+
	 | Tab1 | Tab2 | Tab3 | Tab4 | Tab5 |
	 +------+---------------------------+
	 | Tab 1 Content                    |
	 |                                  |
	 |                                  |
	 |                                  |
	 |                                  |
	 |                                  |
	 |                                  |
	 |                                  |
	 +----------------------------------+

	*/

	DrawInventoryPane ();
	DrawEncounterPane ();
	DrawNotesPane ();
	DrawSkillsPane ();
	DrawDemonsPane ();
	DrawCompendiumPane ();

	HighlightTab (tabRow.firstChild, tabRow)
}

function DrawInventoryPane () { }
function DrawEncounterPane () { }
function DrawNotesPane () { }
function DrawSkillsPane () { }
//function DrawDemonsPane () { }
function DrawCompendiumPane () { }
