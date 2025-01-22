function FillNotes ()
{
	let row = DivRow ();
	let col = DivCol (12);

	let notesTextarea = CE ("textarea", "Notes");
	notesTextarea.style.width = "100%";
	notesTextarea.rows = "40";

	notesTextarea.value = Notes;

	notesTextarea.addEventListener ("change", () => {
		Notes = notesTextarea.value;
	});

	AddChildren (col, notesTextarea);
	AddChildren (row, col);
	AddChildren (NotesView (), row);
}