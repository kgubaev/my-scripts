Draw.loadPlugin(function (ui) {
    // Action: export current diagram as XML and download it
    function exportXml() {
        try {
            var xml = mxUtils.getXml(ui.editor.getGraphXml());

            // Use current filename if possible
            var name = (ui.editor.getOrCreateFilename
                ? ui.editor.getOrCreateFilename()
                : (ui.editor.filename || "diagram"));

            mxUtils.saveAs(xml, name + ".xml");
            console.log("[XML Hotkey] Exported:", name + ".xml");
        } catch (e) {
            console.error("[XML Hotkey] Error exporting XML:", e);
        }
    }

    // Register as an action
    ui.actions.addAction("exportXmlHotkey", exportXml, null, null, "Ctrl+Shift+X");

    // Bind Ctrl+Shift+X via draw.io’s own keyHandler
    // 88 = 'X' (ASCII), true = Ctrl, last true = Shift
    ui.keyHandler.bindAction(88, true, "exportXmlHotkey", true);

    console.log("[XML Hotkey] Plugin loaded – use Ctrl+Shift+X to export XML");
});
