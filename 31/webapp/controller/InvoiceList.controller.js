sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, formatter, Filter, FilterOperator) {
    "use strict";
    return Controller.extend("sap.ui5.walkthrough.controller.InvoiceList", {
        formatter: formatter,
        onInit: function () {
            var oViewModel = new JSONModel({
                currency: "EUR"
            });
            this.getView().setModel(oViewModel, "view");
        },
        onFilterInvoices: function (oEvent) {
            // build filter array
            var aFilter = [];
            var sQuery = oEvent.getParameter("query");
            if (sQuery && sQuery.length > 0) {
                aFilter.push(new Filter("ProductName", FilterOperator.Contains, sQuery)); // Filter by InvoiceID
            }

            // filter binding
            var oList = this.byId("invoiceList"); // Get the list control by its ID
            var oBinding = oList.getBinding("items");
            oBinding.filter(aFilter);
        },
        onPress: function (oEvent) {
            // Navigate to detail view
            var oItem = oEvent.getSource(); // Get the item that was pressed
            var oRouter = this.getOwnerComponent().getRouter();
            
            var invoicePath = window.encodeURIComponent(oItem.getBindingContext("invoice").getPath().substr(1));
            oRouter.navTo("detail", {
                invoicePath: invoicePath // Pass the path of the selected invoice
            });
        },
});
});