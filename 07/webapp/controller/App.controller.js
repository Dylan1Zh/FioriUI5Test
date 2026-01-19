sap.ui.define(
    ["sap/ui/core/mvc/Controller", 
     "sap/m/MessageToast",
     "sap/ui/model/json/JSONModel" // Added JSONModel import
    ],
    function (Controller , MessageToast , JSONModel) {
        "use strict";
        return Controller.extend("sap.ui5.walkthrough.controller.App", {
            onInit: function () {
                var oData = {
                    recipient: {
                        name: "111"
                    }
                };      // Initial data for the model
                // Create a JSON model with initial data
                var oModel = new JSONModel(oData);
                // Set the model to the view
                this.getView().setModel(oModel);
            },
            onShowHello: function () {
                MessageToast.show("Hello World");
                var oInput = this.byId("myinput");
                console.log(oInput);
            }
        });
    }
)