# CARE Excalidraw

Sketch it instead of describing it. CARE Excalidraw adds a **Drawings** tab to the files of every encounter and patient in CARE. Doctors and nurses draw examination findings, wounds and procedures, or simple instructions for a patient's family, on a whiteboard. Each drawing is saved with the patient's record.

![The Drawings tab of an encounter's files, with three saved drawings](https://raw.githubusercontent.com/ohcnetwork/care_excalidraw_fe/care-3.1/docs/screenshots/drawings-tab.png)

## What you can do

- **Draw on a whiteboard inside CARE.** Use shapes, arrows, lines, a freehand pen, text and colours. The hand-drawn style is quick to sketch with and easy to read.
- **Name each drawing and add a note.** The note shows on the drawing's card, so the list reads like a summary.
- **Find a drawing at a glance.** Every drawing has a thumbnail, and you can search by name. The newest drawings come first.
- **Come back to a drawing.** Open any drawing to add to it, then press **Save**.
- **Export a picture.** Choose **Export image...** in the editor's menu to save a copy as a PNG or SVG file.

![Creating a drawing: name it, sketch a sutured forearm laceration, and save it to the encounter](https://raw.githubusercontent.com/ohcnetwork/care_excalidraw_fe/care-3.1/docs/screenshots/new-drawing.gif)

## In the patient's record

- **Encounter drawings:** drawings made during a visit are in that encounter's **Files → Drawings**.
- **Patient drawings:** drawings that belong to the patient rather than to one visit are in the patient's own **Files → Drawings**.

Each card shows the drawing, its name and note, when it last changed and who created it. Select a card to open the drawing at full size.

![A saved abdominal examination drawing, open in the editor](https://raw.githubusercontent.com/ohcnetwork/care_excalidraw_fe/care-3.1/docs/screenshots/editor.png)

## Good to know

- **Saving:** a drawing is saved only when you press **Save**. If you close the editor or go to another page with unsaved changes, CARE asks before discarding them.
- **Closed encounters:** once an encounter is completed, cancelled or discontinued, no new drawings can be added to it. Its earlier drawings stay in the list.
- **Permissions:** adding a drawing needs permission to edit the encounter's clinical data, or to edit the patient for patient drawings. Seeing drawings needs permission to view clinical data.

## Getting started

CARE Excalidraw needs CARE 3.1 or later.

1. A CARE administrator installs **CARE Excalidraw** from the Apps page.
2. The **Drawings** tab appears under **Files** in every encounter and patient. There is nothing to add to your forms.
3. Clinicians open **Files → Drawings** and choose **New Drawing**.

Drawings are stored in CARE's own database, so no extra server setup is needed.

---

For developers: [DEVELOPMENT.md](https://github.com/ohcnetwork/care_excalidraw_fe/blob/care-3.1/DEVELOPMENT.md) covers setup, building and how the plugin fits into CARE, and [SCHEMA.md](https://github.com/ohcnetwork/care_excalidraw_fe/blob/care-3.1/SCHEMA.md) describes the saved data. Licensed under MIT.
