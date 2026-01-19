sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], function (UIComponent, JSONModel, ResourceModel) {
    "use strict";
    return UIComponent.extend("sap.ui5.walkthrough.Component", {
        metadata: {
            interfaces: ["sap.ui.core.IAsyncContentCreation"],
            manifest: "json", // Manifest file for the component
        },
        init: function () {
            UIComponent.prototype.init.apply(this, arguments); // Call the base class's init method
            var oData = {
                recipient: {
                    name: "Dialog test" // Initial data for the model
                }
            };      // Initial data for the model
            var oModel = new JSONModel(oData);
            this.setModel(oModel);

          // create the views based on the url/hash
		    this.getRouter().initialize();
        },
    });
});