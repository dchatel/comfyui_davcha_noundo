import { app } from "/scripts/app.js"
import { api } from "/scripts/api.js"

const SETTING = "DavchaNoUndo.GraphUndo"
let patched = false

// The shortcuts and the menu commands all end up in these two methods of the workflow's change
// tracker. Its class isn't exposed, so it is taken from the workflow at its first
// recorded change: there is nothing to undo before.
function patch() {
    const tracker = app.extensionManager.workflow.activeWorkflow?.changeTracker
    if (patched || !tracker) return
    patched = true
    const proto = tracker.constructor.prototype
    for (const name of ["undo", "redo"]) {
        const original = proto[name]
        proto[name] = async function () {
            if (app.extensionManager.setting.get(SETTING)) await original.apply(this, arguments)
        }
    }
}

app.registerExtension({
    name: "comfyui_davcha_noundo",
    settings: [
        {
            id: SETTING,
            category: ["DavchaNoUndo", "Graph", "Undo"],
            name: "Allow undo and redo of the graph",
            type: "boolean",
            defaultValue: false,
        },
    ],
    setup() {
        api.addEventListener("graphChanged", patch)
    },
})
