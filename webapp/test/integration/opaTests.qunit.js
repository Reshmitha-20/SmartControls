/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["smartcontrolsapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
