function AddClasses (domObject, className)
{
	domObject.classList.add (className);
}

function AddClassesMult (domObjects, classList)
{
	if (Array.isArray (classList))
	{
		classList.forEach ((classes) => { AddClassesMult (domObjects, classes )} );
	}
	else
	{
		domObjects.forEach ((domObject) => { AddClasses (domObject, classList); });
	}
}

function AddChildren (container, elements)
{
	if (Array.isArray (elements))
	{
		elements.forEach ((element) => AddChildren (container, element));
	}
	else
	{
		container.appendChild (elements);
	}
}

function DeleteAllChildren (container)
{
	while (container.firstChild !== undefined && container.firstChild !== null)
	{
		container.removeChild (container.firstChild);
	}
}

function GetValue (key, array, inputField, outputField)
{
	let result = "";

	array.forEach ((val) =>
	{
		if (val[inputField] === key)
		{
			result = val[outputField];
		}
	});

	return result;
}

function GetValues (key, array, inputField, outputField)
{
	let results = [ ];

	array.forEach ((val) => 
	{
		if (val[inputField] === key)
		{
			results.push (val[outputField]);
		}
	});

	return results;
}

function GetElements (key, array, inputField)
{
	let results = [ ];

	array.forEach ((val) => 
	{
		if (val[inputField] === key)
		{
			results.push (val);
		}
	});

	return results;
}

function UpdateValue (key, array, matchField, outputField, newValue)
{
	array.forEach ((val) =>
	{
		if (val[matchField] === key)
		{
			val[outputField] = isNaN (newValue) ? newValue : parseInt (newValue);
		}
	})
}

function Redraw (container, list)
{
	list.forEach (item => container.removeChild (item));
	list.forEach (item => container.appendChild (item));
}

function AddEventListeners (elements, listenerName, listenerFunc)
{
	elements.forEach ((element) => { element.addEventListener (listenerName, listenerFunc) });
}


function CE (elementName, elementId)
{
	var element = document.createElement (elementName);
	if (elementId !== undefined)
	{
		element.id = elementId;
	}

	return element;
}

function Text (words)
{
	return document.createTextNode (words);
}

function Container (divId)
{
	let container = CE ("div", divId);
	container.classList.add ("container");

	return container;
}

function DivRow ()
{
	let row = CE ("div");
	row.classList.add ("row");

	return row;
}

function DivCol (cols)
{
	let col = CE ("div");
	col.classList.add ("col-" + cols);

	return col;
}

function Label (forId, content)
{
	let label = null;

	if (forId === null)
	{
		label = CE ("span");
	}
	else
	{
		label = CE ("label");
		label.htmlFor = forId;
	}

	label.appendChild (Text (content));

	return label;
}

function LabelAndInput (fieldId, labelText)
{
	let label = Label (fieldId, labelText);
	let input = CE ("input");
	input.id = fieldId;

	return [ label, input ];
}

function AssignLabelAndInput (labelDiv, valueDiv, fields)
{
	labelDiv.appendChild (fields [0]);
	valueDiv.appendChild (fields [1]);
}

function BuildLabelAndField (labelWidth, valueWidth, fieldId, content, type)
{
	let labelDiv = DivCol (labelWidth);
	let valueDiv = DivCol (valueWidth);

	let fields = LabelAndInput (fieldId, content);
	fields[1].type = type;
	fields[1].style.width = "100%";

	AssignLabelAndInput (labelDiv, valueDiv, fields);

	return [ labelDiv, valueDiv ];
}

function BuildLabelAndValue (labelWidth, valueWidth, valueId, labelText, valueElement, valueType)
{
	let labelDiv = DivCol (labelWidth);
	let valueDiv = DivCol (valueWidth);

	// TIL that labels are *only* for input elements.  So, if not input, create span.
	let label = valueElement == "input" ? CE("label") : CE("span");
	AddChildren (label, [ Text (labelText) ]);

	if (valueElement == "input")
	{
		label.htmlFor = valueId;
	}

	let value = CE (valueElement);
	value.id = valueId;

	if (valueType !== undefined && valueType !== null)
	{
		value.type = valueType;
	}

	AddChildren (labelDiv, [ label ]);
	AddChildren (valueDiv, [ value ]);

	return [ labelDiv, valueDiv ];
}

function Number (id, min, max, value)
{
	let number = CE ("input");
	number.type = "number";
	number.id = id;

	if (min !== null) {	number.min = min; }
	if (max !== null) { number.max = max; }
	if (value !== null) { number.value = value; }

	return number;
}

function BuildSpacerRow ()
{
	let row = DivRow ();
	let col = DivCol (12);
	
	col.innerHTML = "&nbsp;";
	row.appendChild (col);
	
	return row;
}

function Option (DOMselect, optionValue)
{
	let option = CE ("option");
	option.value = optionValue;
	option.text = optionValue;

	DOMselect.appendChild (option);
}

// statName: name of the stat
// prefix: ID prefix (search_demon_ for search_demon_strength, search_demon_magic, ...)
// includeBonus: true/false for including a space for the stat bonus.
function StatRow (statName, prefix, includeBonus)
{
	let row = DivRow ();
	let labelCol = DivCol (1);
	let statNumberCol = DivCol (1);
	let statBlocksCol = DivCol (3);

	let fieldName = prefix + statName;
	statBlocksCol.id = fieldName + "_blocks";

	let label = Label (fieldName, statName);
	let baseStatSpan = CE ("span", fieldName + "_base");
	let additionalStatSpans = [ ];

	if (includeBonus)
	{
		let plus = Text (" + ");
		let bonusStatSpan = CE ("span", fieldName + "_bonus");
		let equals = Text (" = ");
		let totalStatSpan = CE ("span", fieldName + "_total");

		additionalStatSpans.push (plus);
		additionalStatSpans.push (bonusStatSpan);
		additionalStatSpans.push (equals);
		additionalStatSpans.push (totalStatSpan);
	}

	AddClassesMult ([ labelCol ], label_styles);
	AddChildren (labelCol, label);

	AddChildren (statNumberCol, [ baseStatSpan, additionalStatSpans ]);

	AddChildren (row, [ labelCol, statNumberCol, statBlocksCol ]);
	return row;
}


function ShowSkillInformation (skillField)
{
	if (skillField.skillName == "" || skillField.skillName == "??")
	{
		return;
	}

	var evt = window.event;

	var posX = evt.clientX;
	var posY = evt.clientY;

	let container = Container ("skill_popup");
	container.classList.add ("skill_popup_floating");
	container.style.position = "absolute";
	container.style.width = "300px";
	container.style.left = (posX - 350) + "px";
	container.style.top = posY + "px";

	let headerRow = DivRow ();
	let headerCol = DivCol (12);
	let headerSpan = CE ("span");
	headerSpan.appendChild (Text (skillField.skillName));

	AddClassesMult ([ container ], [ "groupBorder" ]);
	AddClassesMult ([ headerCol ], [ "sectionHeader" ]);

	AddChildren (headerCol, [ headerSpan ]);
	AddChildren (headerRow, [ headerCol ]);
	AddChildren (container, [ headerRow ]);

	let skill = GetElements (skillField.skillName, skills, "Name")[0];
	if (skill === undefined)
	{
		skill = GetElements (skillField.skillName, talkSkills, "Name")[0];
	}

	if (skillField.demonName == "Surt" && skillField.skillName == "Basic Strike")
	{
		skill["Element"] = "Fire";
	}

	if (skill["Element"] !== null && skill["Element"] !== undefined && skill["Element"] !== "")
	{
		let elementSpan = CE ("span");
		elementSpan.style.float = "right";
		elementSpan.style.textAlign = "right";
		elementSpan.appendChild (Text ("[" + skill["Element"] + "]"));
		headerSpan.appendChild (elementSpan);
	}

	// function GetElements (key, array, inputField)
	let demonSkillData = GetElements (skillField.skillName, GetElements(skillField.demonName, demonSkills, "Demon"), "Skill Name")[0];

	if (demonSkillData["Learn Level"] !== undefined)
	{
		let learnLevelRow = DivRow ();
		let learnLevelLabelCol = DivCol (6);
		let learnLevelNumberCol = DivCol (6);
		let learnLevelLabel = Label (null, "Learn Level");
		let learnLevelNumber = CE ("span");

		AddClassesMult ([ learnLevelLabelCol ], label_styles);

		AddChildren (learnLevelNumber, Text (demonSkillData["Learn Level"]));
		AddChildren (learnLevelNumberCol, learnLevelNumber);

		AddChildren (learnLevelLabelCol, learnLevelLabel);
		AddChildren (learnLevelRow, [ learnLevelLabelCol, learnLevelNumberCol ]);

		AddChildren (container, learnLevelRow);
	}

	if (skill.HP !== undefined || skill.MP !== undefined)
	{
		let statusRow = DivRow ();
		let costCol = DivCol (6);
		let costNumberCol = DivCol (6);
		let costLabel = Label (null, (skill.HP !== undefined ? "HP Cost" : "MP Cost"));
		let costNumber = CE ("span");
		costNumber.appendChild (Text (skill.HP !== undefined ? skill.HP : skill.MP));

		AddClassesMult ([ costCol ], label_styles);

		AddChildren (costCol, [ costLabel ]);
		AddChildren (costNumberCol, [ costNumber ]);

		AddChildren (statusRow, [ costCol, costNumberCol ]);
		AddChildren (container, [ statusRow ]);
	}

	let descriptionRow = DivRow ();
	let descriptionCol = DivCol (12);
	descriptionCol.appendChild (Text (skill ["Effect"]));

	if (demonSkillData ["Notes"] !== undefined)
	{
		descriptionCol.appendChild (CE ("br"));
		descriptionCol.appendChild (Text (demonSkillData ["Notes"]));
	}

	AddChildren (descriptionRow, [ descriptionCol ]);
	AddChildren (container, [ descriptionRow ]);

	AddChildren (document.body, container);

	skillPopup = container;
}

function DestroySkillPopup ()
{
	if (skillPopup === null || skillPopup === undefined)
	{
		skillPopup = document.getElementById ("skill_popup");
	}

	if (skillPopup !== null && skillPopup !== undefined)
	{
		skillPopup.style.display = "none";
		DeleteAllChildren (skillPopup);
		skillPopup = null;
	}
}

function GetBestResistance (resistances, resistanceName)
{
	if (resistances.indexOf ("Repel") > -1 || resistances.indexOf (resistanceName + " Repel") > -1)
	{
		return "Repel"
	}

	if (resistances.indexOf ("Drain") > -1 || resistances.indexOf (resistanceName + " Drain") > -1)
	{
		return "Drain";
	}

	if (resistances.indexOf ("Null") > -1 || resistances.indexOf ("Null " + resistanceName) > -1)
	{
		return "Null";
	}

	if (resistances.indexOf ("Strong") > -1 || resistances.indexOf ("Anti-" + resistanceName) > -1)
	{
		return "Strong";
	}

	if (resistances.indexOf ("Neutral") > -1)
	{
		return "Neutral";
	}

	return "Weak";
}



// May need to revise this with a way to figure out which list "element" is in.
function MoveUp (list, element)
{
	let place = list.findIndex (elem => elem == element);
	let newPlace = Math.min (place + 1, list.length - 1);

	if (place != newPlace)
	{
		list.splice (place, 1);
		list.splice (newPlace, 0, element);
	}
}



function ResizeAlignments ()
{
	let playerAlignments = JsonData["Alignments"];

	// Sort in descending order.
	playerAlignments.sort ((a, b) => { return parseInt(b.Value) - parseInt(a.Value); });

	let max = playerAlignments[0].Value;
	let min = playerAlignments[playerAlignments.length - 1].Value;

	if (min == max)
	{
		for (let index = 0; index < playerAlignments.length; ++ index)
		{
			var label = document.getElementById ("player_alignment_" + playerAlignments[index].Name + "_label");
			label.style.fontSize = "16px";
			label.style.textDecoration = "none";
		}
	}
	else
	{
		for (let index = 0; index < playerAlignments.length; ++ index)
		{
			var label = document.getElementById ("player_alignment_" + playerAlignments[index].Name + "_label");
			let value = playerAlignments[index].Value;
			let px = (value / max) * 16 + 4;

			label.style.fontSize = px + "px";
			label.style.textDecoration = value == max ? "underline" : "none";

			label.style.verticalAlign = "middle";
		}
	}
}

function DrawMaxHp ()
{
	let maxHp = a_CalculateMaxHp();
	let span = document.getElementById ("player_MaxHP");
	span.innerHTML = "/ " + maxHp;
}

function DrawMaxMp ()
{
	let maxMp = a_CalculateMaxMp();
	let span = document.getElementById ("player_MaxMP");
	span.innerHTML = "/ " + maxMp;
}

function ColorSpan (span, val, maxVal)
{
	let pct = val / maxVal;

	span.classList.remove ("color_red");
	span.classList.remove ("color_white");
	span.classList.remove ("color_yellow");

	if (pct <= c_pctRed)
	{
		span.classList.add ("color_red");
	}
	else if (pct <= c_pctYellow)
	{
		span.classList.add ("color_yellow");
	}
	else
	{
		span.classList.add ("color_black");
	}
}





// For writing messages to clients.
function WriteStatus (message, color)
{
	let messageWindow = document.getElementById ("MessageWindow");

	let br = CE ("br");
	let span = CE ("span");
	span.style.color = color;
	span.style.textIndent = "5em";
	span.style.display = "inline-block";
	span.appendChild (Text (message));
	messageWindow.appendChild (br);
	messageWindow.appendChild (span);
}

function WriteMessage (message)
{
	WriteStatus (message, "black");
}

function WriteError (errorMessage)
{
	WriteStatus (errorMessage, "red");
}