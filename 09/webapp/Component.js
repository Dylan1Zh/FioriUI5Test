sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], function (UIComponent, JSONModel, ResourceModel) {
    "use strict";
    return UIComponent.extend("sap.ui5.walkthrough.Component", {
        metadata: {
            "interfaces": ["sap.ui.core.IAsyncContentCreation"],
            "rootView": {
                "viewName": "sap.ui5.walkthrough.view.App",
                "type": "XML",
                "id": "app"
            },
        },
        init: function () {
            UIComponent.prototype.init.apply(this, arguments); // Call the base class's init method
            var oData = {
                recipient: {
                    name: "应用多语言国际化的支持"
                }
            };      // Initial data for the model
            var oModel = new JSONModel(oData);
            this.setModel(oModel);

            var i18nModel = new ResourceModel({
                bundleName: "sap.ui5.walkthrough.i18n.i18n" // Path to the i18n resource bundle
            });
            this.setModel(i18nModel, "i18n"); // Set the i18n model with a name
        },
    });
});