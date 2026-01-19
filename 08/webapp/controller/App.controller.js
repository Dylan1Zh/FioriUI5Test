sap.ui.define(
    ["sap/ui/core/mvc/Controller", 
     "sap/m/MessageToast",
     "sap/ui/model/json/JSONModel", // Added JSONModel import
     "sap/ui/model/resource/ResourceModel" // Import ResourceModel for i18n support
    ],
    function (Controller,MessageToast,JSONModel,ResourceModel) {
        "use strict";
        return Controller.extend("sap.ui5.walkthrough.controller.App", {
            onInit: function () {
                var oData = {
                    recipient: {
                        name: "应用多语言国际化的支持"
                    }
                };      // Initial data for the model
                // Create a JSON model with initial data
                var oModel = new JSONModel(oData);
                // Set the model to the view
                this.getView().setModel(oModel);
                var i18nModel = new ResourceModel({
                    bundleName: "sap.ui5.walkthrough.i18n.i18n" // Path to the i18n resource bundle
                });
                this.getView().setModel(i18nModel, "dylani18n"); // Set the i18n model with a name
            },
            onShowHello: function () {
                // MessageToast.show("Hello World");
                // Use the i18n model to get a localized message
                var oBundle = this.getView().getModel("dylani18n").getResourceBundle();
                // var sMsg = oBundle.getText("helloMsg", [this.getView().getModel().getProperty("/recipient/name")]);
                var sRecipient = this.getView().getModel().getProperty("/recipient/name");
                var sMsg = oBundle.getText("helloMsg", [sRecipient]);
                // Show the message toast with the localized text
                MessageToast.show(sMsg)
            }
        });
    }
)