// Connecting to the server, saving and loading, receiving events that get fired off to other scripts.

const server = "localsmtserver.local";
const port = 7108;

const connection = new signalR.HubConnectionBuilder ()
							  .withUrl ("https://" + server + ":" + port + "/smt")
							  .configureLogging (signalR.LogLevel.Information)
							  .build ();


const getSHA256Hash = async (input) => {
	const textAsBuffer = new TextEncoder().encode (input);
	const hashBuffer = await window.crypto.subtle.digest ("SHA-256", textAsBuffer);
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	const hash = hashArray
		.map ((item) => item.toString(16).padStart(2, "0"))
		.join ("");
	return await hash;
}

// Connect to SignalR.
async function Connect ()
{
	try
	{
		let response = await connection.start();
		console.log ("Connecting to SignalR.  " + response);
	}
	catch (err)
	{
		console.log ("Error in SignalR connection: " + err);
		setTimeout (Connect, 5000);
	}
}

// Log in to the server with credentials.
async function SignalRLogin ()
{
	await Connect ();

	if (connection.state !== signalR.HubConnectionState.Connected)
	{
		WriteError ("Failed to connect to server.");
		return;
	}

	let username = document.getElementById ("username").value;
	let password = document.getElementById ("password").value;

	if (username == "" || password == "")
	{
		WriteError ("Username and password cannot be empty.");
		return;
	}

	password = await getSHA256Hash (password);

	let response = await connection.invoke ("Login", username, password);
	console.log (response);

	switch (response)
	{
		case "gms":
			ClearLoginScreen ();
			ClearErrorMessages ();

			await GetGMData ();
			await GetPlayerNotes ();

			LocalUpdateGMScreen ();
			break;
		case "players":
			ClearLoginScreen ();
			ClearErrorMessages ();

			await GetPlayerData ();
			await GetPlayerNotes ();

			BuildPlayerScreen ();

			UpdateGMScreen ();	// To get the connected player's character sheet to the GM.
			break;
		case "exception":
			WriteError ("An exception occurred while trying to connect to the server.  Refresh the page and try again.  If the problem persists, contact the GM.");
			break;
		case "wrong password":
			WriteError ("The wrong password was entered.");
			break;
		default:
			break;
	}
}

async function Exception (username, message)
{
	WriteStatus ("Username [" + username + "] caused exception " + message);
}

// Player functions for getting character sheet and notes.
async function GetPlayerData ()
{
	var data = await connection.invoke ("GetPlayerData");
	JsonData = await JSON.parse(data);

	BuildCharacterSheet ();
	FillCharacterSheet ();
}

async function GetPlayerNotes ()
{
	Notes = await connection.invoke ("GetPlayerNotes");
	FillNotes ();
}


// GM functions for ... stuff.  Maybe these should be split into different files.
async function GetGMData ()
{
	JsonData = await connection.invoke ("GetGMData");
	LocalUpdateGMScreen ();
}

async function UpdateGMScreen ()
{
	await connection.invoke ("UpdateGMScreen");
}

async function ReceiveDM (message)
{
	WriteStatus (message, "white");
}

async function SendDM (playerName, message)
{
	await connection.invoke ("SendDM", [ playerName, message ]);
}
