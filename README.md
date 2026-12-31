# comfyui_davcha_noundo

Disables the undo and redo of the graph in ComfyUI, from the keyboard (Ctrl+Z, Ctrl+Y,
Ctrl+Shift+Z) and from the menu. They restore the whole workflow, and can lose recent changes.

Text fields and the editors with their own history, such as the mask editor, keep their undo.

## Installation

Clone this repository into `ComfyUI/custom_nodes` and restart ComfyUI:

```
cd ComfyUI/custom_nodes
git clone https://github.com/dchatel/comfyui_davcha_noundo
```

It adds no nodes and has no dependencies. To get the undo of the graph back, turn on
**Allow undo and redo of the graph** in the settings, under *DavchaNoUndo*. It applies at once.

## License

MIT
