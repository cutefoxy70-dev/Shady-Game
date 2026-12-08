gdjs.StartCode = {};
gdjs.StartCode.localVariables = [];
gdjs.StartCode.idToCallbackMap = new Map();
gdjs.StartCode.forEachIndex2 = 0;

gdjs.StartCode.forEachObjects2 = [];

gdjs.StartCode.forEachTemporary2 = null;

gdjs.StartCode.forEachTotalCount2 = 0;

gdjs.StartCode.GDStartObjects1= [];
gdjs.StartCode.GDStartObjects2= [];
gdjs.StartCode.GDStartObjects3= [];
gdjs.StartCode.GDStartObjects4= [];
gdjs.StartCode.GDExitObjects1= [];
gdjs.StartCode.GDExitObjects2= [];
gdjs.StartCode.GDExitObjects3= [];
gdjs.StartCode.GDExitObjects4= [];
gdjs.StartCode.GDArrowSelectObjects1= [];
gdjs.StartCode.GDArrowSelectObjects2= [];
gdjs.StartCode.GDArrowSelectObjects3= [];
gdjs.StartCode.GDArrowSelectObjects4= [];
gdjs.StartCode.GDCameraObjects1= [];
gdjs.StartCode.GDCameraObjects2= [];
gdjs.StartCode.GDCameraObjects3= [];
gdjs.StartCode.GDCameraObjects4= [];
gdjs.StartCode.GDCharacterSelectObjects1= [];
gdjs.StartCode.GDCharacterSelectObjects2= [];
gdjs.StartCode.GDCharacterSelectObjects3= [];
gdjs.StartCode.GDCharacterSelectObjects4= [];
gdjs.StartCode.GDCharacterObjects1= [];
gdjs.StartCode.GDCharacterObjects2= [];
gdjs.StartCode.GDCharacterObjects3= [];
gdjs.StartCode.GDCharacterObjects4= [];
gdjs.StartCode.GDLogoObjects1= [];
gdjs.StartCode.GDLogoObjects2= [];
gdjs.StartCode.GDLogoObjects3= [];
gdjs.StartCode.GDLogoObjects4= [];
gdjs.StartCode.GDTransitionObjects1= [];
gdjs.StartCode.GDTransitionObjects2= [];
gdjs.StartCode.GDTransitionObjects3= [];
gdjs.StartCode.GDTransitionObjects4= [];
gdjs.StartCode.GDTimerObjects1= [];
gdjs.StartCode.GDTimerObjects2= [];
gdjs.StartCode.GDTimerObjects3= [];
gdjs.StartCode.GDTimerObjects4= [];
gdjs.StartCode.GDBGObjects1= [];
gdjs.StartCode.GDBGObjects2= [];
gdjs.StartCode.GDBGObjects3= [];
gdjs.StartCode.GDBGObjects4= [];


gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDArrowSelectObjects1Objects = Hashtable.newFrom({"ArrowSelect": gdjs.StartCode.GDArrowSelectObjects1});
gdjs.StartCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ArrowSelect"), gdjs.StartCode.GDArrowSelectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDArrowSelectObjects1Objects);
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDArrowSelectObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.StartCode.GDExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Start"), gdjs.StartCode.GDStartObjects1);
{for(var i = 0, len = gdjs.StartCode.GDArrowSelectObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDArrowSelectObjects1[i].setY(57);
}
}
{for(var i = 0, len = gdjs.StartCode.GDStartObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDStartObjects1[i].setTint("255;222;0");
}
}
{for(var i = 0, len = gdjs.StartCode.GDExitObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDExitObjects1[i].setTint("255;255;255");
}
}
}

}


};gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDArrowSelectObjects1Objects = Hashtable.newFrom({"ArrowSelect": gdjs.StartCode.GDArrowSelectObjects1});
gdjs.StartCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ArrowSelect"), gdjs.StartCode.GDArrowSelectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDArrowSelectObjects1Objects);
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDArrowSelectObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.StartCode.GDExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Start"), gdjs.StartCode.GDStartObjects1);
{for(var i = 0, len = gdjs.StartCode.GDArrowSelectObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDArrowSelectObjects1[i].setY(72);
}
}
{for(var i = 0, len = gdjs.StartCode.GDExitObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDExitObjects1[i].setTint("255;222;0");
}
}
{for(var i = 0, len = gdjs.StartCode.GDStartObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDStartObjects1[i].setTint("255;255;255");
}
}
}

}


};gdjs.StartCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Camera"), gdjs.StartCode.GDCameraObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDCameraObjects3.length;i<l;++i) {
    if ( gdjs.StartCode.GDCameraObjects3[i].getVariableNumber(gdjs.StartCode.GDCameraObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDCameraObjects3[k] = gdjs.StartCode.GDCameraObjects3[i];
        ++k;
    }
}
gdjs.StartCode.GDCameraObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDCameraObjects3 */
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "Cam", (( gdjs.StartCode.GDCameraObjects3.length === 0 ) ? 0 :gdjs.StartCode.GDCameraObjects3[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "linear", 0.2);
}
}

}


};gdjs.StartCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ArrowSelect"), gdjs.StartCode.GDArrowSelectObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDArrowSelectObjects3.length;i<l;++i) {
    if ( gdjs.StartCode.GDArrowSelectObjects3[i].getY() == 57 ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDArrowSelectObjects3[k] = gdjs.StartCode.GDArrowSelectObjects3[i];
        ++k;
    }
}
gdjs.StartCode.GDArrowSelectObjects3.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}

{ //Subevents
gdjs.StartCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ArrowSelect"), gdjs.StartCode.GDArrowSelectObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDArrowSelectObjects2.length;i<l;++i) {
    if ( gdjs.StartCode.GDArrowSelectObjects2[i].getY() == 72 ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDArrowSelectObjects2[k] = gdjs.StartCode.GDArrowSelectObjects2[i];
        ++k;
    }
}
gdjs.StartCode.GDArrowSelectObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};gdjs.StartCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, "Start", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, "A", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16854700);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.StartCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Camera"), gdjs.StartCode.GDCameraObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDCameraObjects2.length;i<l;++i) {
    if ( gdjs.StartCode.GDCameraObjects2[i].getVariableNumber(gdjs.StartCode.GDCameraObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDCameraObjects2[k] = gdjs.StartCode.GDCameraObjects2[i];
        ++k;
    }
}
gdjs.StartCode.GDCameraObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDCameraObjects2 */
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "Cam", (( gdjs.StartCode.GDCameraObjects2.length === 0 ) ? 0 :gdjs.StartCode.GDCameraObjects2[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "linear", 0.2);
}
}

}


};gdjs.StartCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, "B", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "x");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16859236);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}

{ //Subevents
gdjs.StartCode.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, "A", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16862308);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.StartCode.GDTransitionObjects1);
{for(var i = 0, len = gdjs.StartCode.GDTransitionObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDTransitionObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.5, "Flash", "Forward", 0, null);
}
}
}

}


};gdjs.StartCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.StartCode.eventsList8 = function(runtimeScene) {

};gdjs.StartCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Start"), gdjs.StartCode.GDStartObjects1);
{gdjs.evtTools.window.setWindowSize(runtimeScene, 160 * 6, 90 * 6, false);
}
{gdjs.evtTools.window.centerWindow(runtimeScene);
}
{for(var i = 0, len = gdjs.StartCode.GDStartObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDStartObjects1[i].setTint("255;222;0");
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/2. Echoes of the Keep.mp3", 1, true, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, "Up", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, "Down", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.tween.sceneTweenIsPlaying(runtimeScene, "Cam"));
if (isConditionTrue_0) {

{ //Subevents
gdjs.StartCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Transition"), gdjs.StartCode.GDTransitionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDTransitionObjects1.length;i<l;++i) {
    if ( gdjs.StartCode.GDTransitionObjects1[i].getBehavior("FlashTransitionPainter").PaintEffectIsEnd(null) ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDTransitionObjects1[k] = gdjs.StartCode.GDTransitionObjects1[i];
        ++k;
    }
}
gdjs.StartCode.GDTransitionObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StageRoom", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BG"), gdjs.StartCode.GDBGObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDBGObjects1.length;i<l;++i) {
    if ( gdjs.StartCode.GDBGObjects1[i].getBehavior("Animation").getAnimationName() == "3" ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDBGObjects1[k] = gdjs.StartCode.GDBGObjects1[i];
        ++k;
    }
}
gdjs.StartCode.GDBGObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDBGObjects1 */
{for(var i = 0, len = gdjs.StartCode.GDBGObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDBGObjects1[i].setX(gdjs.StartCode.GDBGObjects1[i].getX() - (3 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BG"), gdjs.StartCode.GDBGObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDBGObjects1.length;i<l;++i) {
    if ( gdjs.StartCode.GDBGObjects1[i].getBehavior("Animation").getAnimationName() == "2" ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDBGObjects1[k] = gdjs.StartCode.GDBGObjects1[i];
        ++k;
    }
}
gdjs.StartCode.GDBGObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.StartCode.GDBGObjects1 */
{for(var i = 0, len = gdjs.StartCode.GDBGObjects1.length ;i < len;++i) {
    gdjs.StartCode.GDBGObjects1[i].setX(gdjs.StartCode.GDBGObjects1[i].getX() - (2 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BG"), gdjs.StartCode.GDBGObjects1);

for (gdjs.StartCode.forEachIndex2 = 0;gdjs.StartCode.forEachIndex2 < gdjs.StartCode.GDBGObjects1.length;++gdjs.StartCode.forEachIndex2) {
gdjs.StartCode.GDBGObjects2.length = 0;


gdjs.StartCode.forEachTemporary2 = gdjs.StartCode.GDBGObjects1[gdjs.StartCode.forEachIndex2];
gdjs.StartCode.GDBGObjects2.push(gdjs.StartCode.forEachTemporary2);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCode.GDBGObjects2.length;i<l;++i) {
    if ( gdjs.StartCode.GDBGObjects2[i].getX() <= -(160) ) {
        isConditionTrue_0 = true;
        gdjs.StartCode.GDBGObjects2[k] = gdjs.StartCode.GDBGObjects2[i];
        ++k;
    }
}
gdjs.StartCode.GDBGObjects2.length = k;
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.StartCode.GDBGObjects2.length ;i < len;++i) {
    gdjs.StartCode.GDBGObjects2[i].setX(159);
}
}
}
}

}


};

gdjs.StartCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.StartCode.GDStartObjects1.length = 0;
gdjs.StartCode.GDStartObjects2.length = 0;
gdjs.StartCode.GDStartObjects3.length = 0;
gdjs.StartCode.GDStartObjects4.length = 0;
gdjs.StartCode.GDExitObjects1.length = 0;
gdjs.StartCode.GDExitObjects2.length = 0;
gdjs.StartCode.GDExitObjects3.length = 0;
gdjs.StartCode.GDExitObjects4.length = 0;
gdjs.StartCode.GDArrowSelectObjects1.length = 0;
gdjs.StartCode.GDArrowSelectObjects2.length = 0;
gdjs.StartCode.GDArrowSelectObjects3.length = 0;
gdjs.StartCode.GDArrowSelectObjects4.length = 0;
gdjs.StartCode.GDCameraObjects1.length = 0;
gdjs.StartCode.GDCameraObjects2.length = 0;
gdjs.StartCode.GDCameraObjects3.length = 0;
gdjs.StartCode.GDCameraObjects4.length = 0;
gdjs.StartCode.GDCharacterSelectObjects1.length = 0;
gdjs.StartCode.GDCharacterSelectObjects2.length = 0;
gdjs.StartCode.GDCharacterSelectObjects3.length = 0;
gdjs.StartCode.GDCharacterSelectObjects4.length = 0;
gdjs.StartCode.GDCharacterObjects1.length = 0;
gdjs.StartCode.GDCharacterObjects2.length = 0;
gdjs.StartCode.GDCharacterObjects3.length = 0;
gdjs.StartCode.GDCharacterObjects4.length = 0;
gdjs.StartCode.GDLogoObjects1.length = 0;
gdjs.StartCode.GDLogoObjects2.length = 0;
gdjs.StartCode.GDLogoObjects3.length = 0;
gdjs.StartCode.GDLogoObjects4.length = 0;
gdjs.StartCode.GDTransitionObjects1.length = 0;
gdjs.StartCode.GDTransitionObjects2.length = 0;
gdjs.StartCode.GDTransitionObjects3.length = 0;
gdjs.StartCode.GDTransitionObjects4.length = 0;
gdjs.StartCode.GDTimerObjects1.length = 0;
gdjs.StartCode.GDTimerObjects2.length = 0;
gdjs.StartCode.GDTimerObjects3.length = 0;
gdjs.StartCode.GDTimerObjects4.length = 0;
gdjs.StartCode.GDBGObjects1.length = 0;
gdjs.StartCode.GDBGObjects2.length = 0;
gdjs.StartCode.GDBGObjects3.length = 0;
gdjs.StartCode.GDBGObjects4.length = 0;

gdjs.StartCode.eventsList9(runtimeScene);
gdjs.StartCode.GDStartObjects1.length = 0;
gdjs.StartCode.GDStartObjects2.length = 0;
gdjs.StartCode.GDStartObjects3.length = 0;
gdjs.StartCode.GDStartObjects4.length = 0;
gdjs.StartCode.GDExitObjects1.length = 0;
gdjs.StartCode.GDExitObjects2.length = 0;
gdjs.StartCode.GDExitObjects3.length = 0;
gdjs.StartCode.GDExitObjects4.length = 0;
gdjs.StartCode.GDArrowSelectObjects1.length = 0;
gdjs.StartCode.GDArrowSelectObjects2.length = 0;
gdjs.StartCode.GDArrowSelectObjects3.length = 0;
gdjs.StartCode.GDArrowSelectObjects4.length = 0;
gdjs.StartCode.GDCameraObjects1.length = 0;
gdjs.StartCode.GDCameraObjects2.length = 0;
gdjs.StartCode.GDCameraObjects3.length = 0;
gdjs.StartCode.GDCameraObjects4.length = 0;
gdjs.StartCode.GDCharacterSelectObjects1.length = 0;
gdjs.StartCode.GDCharacterSelectObjects2.length = 0;
gdjs.StartCode.GDCharacterSelectObjects3.length = 0;
gdjs.StartCode.GDCharacterSelectObjects4.length = 0;
gdjs.StartCode.GDCharacterObjects1.length = 0;
gdjs.StartCode.GDCharacterObjects2.length = 0;
gdjs.StartCode.GDCharacterObjects3.length = 0;
gdjs.StartCode.GDCharacterObjects4.length = 0;
gdjs.StartCode.GDLogoObjects1.length = 0;
gdjs.StartCode.GDLogoObjects2.length = 0;
gdjs.StartCode.GDLogoObjects3.length = 0;
gdjs.StartCode.GDLogoObjects4.length = 0;
gdjs.StartCode.GDTransitionObjects1.length = 0;
gdjs.StartCode.GDTransitionObjects2.length = 0;
gdjs.StartCode.GDTransitionObjects3.length = 0;
gdjs.StartCode.GDTransitionObjects4.length = 0;
gdjs.StartCode.GDTimerObjects1.length = 0;
gdjs.StartCode.GDTimerObjects2.length = 0;
gdjs.StartCode.GDTimerObjects3.length = 0;
gdjs.StartCode.GDTimerObjects4.length = 0;
gdjs.StartCode.GDBGObjects1.length = 0;
gdjs.StartCode.GDBGObjects2.length = 0;
gdjs.StartCode.GDBGObjects3.length = 0;
gdjs.StartCode.GDBGObjects4.length = 0;


return;

}

gdjs['StartCode'] = gdjs.StartCode;
