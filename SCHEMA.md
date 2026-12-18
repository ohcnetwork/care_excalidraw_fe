# Saved data

This describes how CARE Excalidraw stores drawings. For what the plugin does, see [README.md](README.md). For development, see [DEVELOPMENT.md](DEVELOPMENT.md).

Each drawing is a CARE **meta artifact**, stored through CARE's `/api/v1/meta_artifacts/` API. The plugin needs no backend of its own. TypeScript types are in `src/types/meta-artifact.ts`.

## Fields

| Field              | Value                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `associating_type` | `"encounter"` or `"patient"`: what the drawing belongs to                                |
| `associating_id`   | The encounter's or patient's id. Sent when the drawing is created; reads don't return it |
| `object_type`      | Always `"drawing"`                                                                       |
| `name`             | The drawing's name, required                                                             |
| `note`             | An optional note, shown on the drawing's card                                            |
| `object_value`     | The drawing itself (below)                                                               |

CARE adds `id`, `created_date`, `modified_date`, `created_by` and `updated_by`.

## `object_value`

```json
{
  "application": "excalidraw",
  "elements": [
    {
      "id": "…",
      "type": "rectangle",
      "x": 530,
      "y": 330,
      "width": 540,
      "height": 140,
      "strokeColor": "#1e1e1e",
      "…": "…"
    }
  ],
  "files": {}
}
```

- `application` is always `"excalidraw"`. The Drawings tab marks a drawing with another value as unsupported.
- `elements` is the Excalidraw scene: the element array from `@excalidraw/excalidraw` (rectangles, ellipses, arrows, lines, freehand strokes, text and images), in Excalidraw's own format.
- `files` holds the images placed in the drawing, keyed by file id, as Excalidraw `BinaryFiles` with data URLs. They are stored inside the drawing, so large images make the drawing large.

A new drawing starts as `{ "application": "excalidraw" }`, and **Save** writes the whole `object_value`.

## Listing

The Drawings tab lists drawings with:

```
GET /api/v1/meta_artifacts/?object_type=drawing&associating_type=<encounter|patient>&associating_id=<id>&name=<search>&limit=15&offset=<n>
```
