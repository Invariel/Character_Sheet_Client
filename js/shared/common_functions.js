

function AddClasses (domObject, classList)
{
	classList.forEach ((className) => { domObject.classList.add (className); });
}

function AddClassesMult (domObjects, classList)
{
	domObjects.forEach ((domObject) => { AddClasses (domObject, classList) });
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

function GetValue (key, array)
{
	let result = "";

	array.forEach ((val) =>
	{
		if (val.Name === key)
		{
			result = val.Value;
		}
		else if (val.name === key)
		{
			result = val.value;
		}
	});

	return result;
}

function Redraw (container, list)
{
	list.forEach (item => container.removeChild (item));
	list.forEach (item => container.appendChild (item));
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
	let container = CE ("div");
	container.id = divId;
	container.className = "container";

	return container;
}

function DivRow ()
{
	let row = CE ("div");
	row.className = "row";

	return row;
}

function DivCol (cols)
{
	let col = CE ("div");
	col.className = "col-" + cols;

	return col;
}

function Label (forId, content)
{
	let label = CE ("label");
	label.for = forId;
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