gdjs.TitleCode = {};
gdjs.TitleCode.localVariables = [];
gdjs.TitleCode.idToCallbackMap = new Map();
gdjs.TitleCode.GDBG_9595TitleObjects1= [];
gdjs.TitleCode.GDBG_9595TitleObjects2= [];
gdjs.TitleCode.GDBG_9595Title_95952Objects1= [];
gdjs.TitleCode.GDBG_9595Title_95952Objects2= [];


gdjs.TitleCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BG_Title_2"), gdjs.TitleCode.GDBG_9595Title_95952Objects1);
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "BlinkOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutQuad", ""), 1, false);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BG_Title_2"), gdjs.TitleCode.GDBG_9595Title_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length;i<l;++i) {
    if ( gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").hasFinished("BlinkOut") ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDBG_9595Title_95952Objects1[k] = gdjs.TitleCode.GDBG_9595Title_95952Objects1[i];
        ++k;
    }
}
gdjs.TitleCode.GDBG_9595Title_95952Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBG_9595Title_95952Objects1 */
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").removeTween("BlinkOut");
}
}
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "BlinkIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutQuad", ""), 1, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BG_Title_2"), gdjs.TitleCode.GDBG_9595Title_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length;i<l;++i) {
    if ( gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").hasFinished("BlinkIn") ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDBG_9595Title_95952Objects1[k] = gdjs.TitleCode.GDBG_9595Title_95952Objects1[i];
        ++k;
    }
}
gdjs.TitleCode.GDBG_9595Title_95952Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBG_9595Title_95952Objects1 */
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").removeTween("BlinkIn");
}
}
{for(var i = 0, len = gdjs.TitleCode.GDBG_9595Title_95952Objects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBG_9595Title_95952Objects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "BlinkOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutQuad", ""), 1, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9653652);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "キラキラ効果音2.mp3", false, 30, 1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tittletimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11316972);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "キラキラ効果音2.mp3", false, 30, 1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tittletimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tittletimer") >= 1;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Prepare", false);
}
}

}


};

gdjs.TitleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TitleCode.GDBG_9595TitleObjects1.length = 0;
gdjs.TitleCode.GDBG_9595TitleObjects2.length = 0;
gdjs.TitleCode.GDBG_9595Title_95952Objects1.length = 0;
gdjs.TitleCode.GDBG_9595Title_95952Objects2.length = 0;

gdjs.TitleCode.eventsList0(runtimeScene);
gdjs.TitleCode.GDBG_9595TitleObjects1.length = 0;
gdjs.TitleCode.GDBG_9595TitleObjects2.length = 0;
gdjs.TitleCode.GDBG_9595Title_95952Objects1.length = 0;
gdjs.TitleCode.GDBG_9595Title_95952Objects2.length = 0;


return;

}

gdjs['TitleCode'] = gdjs.TitleCode;
