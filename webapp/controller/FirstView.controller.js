sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("smartcontrolsapp.controller.FirstView", {
        onInit() {
        },
        handleselectionchange:function(oEvent){
            var oItem=oEvent.getParameter('listItem').getBindingContext();
            var sPath=oItem.getPath();
            var oRouter=new sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteSecondView",{
                path:encodeURIComponent(sPath)
                
            });
            // this.getOwnerComponent().getRouter().navTo("RouteSecondView",{
            //     customerID:oItem.CustomerID
            //     // path:encodeURIComponent(sPath)
            // })

        }
    });
});