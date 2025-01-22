function SaveToJsonData (element)
{
	let fieldName = null;

	if (element.id.startsWith ("player_"))
	{
		fieldName = element.id.substring (7);
	}

	if (fieldName !== null)
	{
		element.addEventListener ("change", () => {
			JsonData[fieldName] = (isNaN (element.value) ? element.value : parseInt (element.value));
		});
	}
}

function SaveToJsonDataArrayValue (element, array, key)
{
	element.addEventListener ("change", () => {
		UpdateValue (key, array, "Name", "Value", element.value);
	});
}

function AffectAnotherElement (element, targetElement, func)
{
	element.addEventListener ("change", () => {
		if (targetElement !== null && targetElement !== undefined)
		{
			if (targetElement.tagName.toLowerCase() == "input")
			{
				targetElement.value = func (element.value);
			}
			else if (targetElement.tagName.toLowerCase() == "span")
			{
				targetElement.innerHTML = func (element.value);
			}
			else if (targetElement.tagName.toLowerCase() == "div")
			{
				DeleteAllChildren (targetElement);
				AddChildren (targetElement, func ());
			}
		}
		else
		{
			func ();
		}
	});
}