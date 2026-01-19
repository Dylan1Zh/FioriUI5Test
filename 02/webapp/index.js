// sap.ui.define([],
//     function (){
//         "use strict";
//         alert("ui5 app loaded successfully!")
//     }
//  )
sap.ui.definre([],
    function () {
        "use strict";
        return Controller.extend("sap.ui.demo.controller.App", {
            onInit: function () {
                alert("UI5 app loaded successfully!");
            }
        });
    })