sap.ui.define([
    "sap/m/Text"
], function (Text) {
    "use strict";
    new Text({
        text: "Hello, UI5!",
        toolbar: "Hello, toolbar!"
    }).placeAt("content");
    // var text = new Text({
    //     text: "Hello World",
    //     tooltip: "我是 Tooltip"
    // });
    // text.placeAt("content");
});