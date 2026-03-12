sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("smartcontrolsapp.controller.SecondView", {
        onInit() {
            //   var oRouter= sap.ui.core.UIComponent.getRouterFor(this);
            //   oRouter.getRoute("RouteSecondView").attachPatternMatched(this._onRouteMatch,this);
            this.getOwnerComponent().getRouter().getRoute("RouteSecondView").attachPatternMatched(this._onRouteMatch,this);
        },
        _onRouteMatch:function(oEvent){
            var sPath=decodeURIComponent(oEvent.getParameter('arguments').path);
            this.getView().bindElement({
                path:sPath
            })
            // var sCustomerID=oEvent.getParameter('arguments').customerID;
            // this.getView().bindProperty("/Customers("+sCustomerID+")");
       
    },
    onDelete:function(){
        var oContext=this.getView().getBindingContext();
        var sPath=oContext.getPath();
        var oModel=this.getView().getModel();
        var oRouter=this.getOwnerComponent().getRouter();
        oModel.remove(sPath,{
            success:function(){
                sap.m.MessageToast.show("Record deleted");
                oRouter.navTo("RouteFirstView")
            },
             error:function(){
                sap.m.MessageToast.show("deletion failed")
            }
        })
        // this.getOwnerComponent().getRoute("RouteFirstView")
    }
    });
});