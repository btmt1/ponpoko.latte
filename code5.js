gdjs.GameOverCode = {};
gdjs.GameOverCode.localVariables = [];
gdjs.GameOverCode.idToCallbackMap = new Map();
gdjs.GameOverCode.GDover1Objects1= [];
gdjs.GameOverCode.GDover1Objects2= [];
gdjs.GameOverCode.GDover2Objects1= [];
gdjs.GameOverCode.GDover2Objects2= [];
gdjs.GameOverCode.GDBlcakObjects1= [];
gdjs.GameOverCode.GDBlcakObjects2= [];


gdjs.GameOverCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Blcak"), gdjs.GameOverCode.GDBlcakObjects1);
gdjs.copyArray(runtimeScene.getObjects("over2"), gdjs.GameOverCode.GDover2Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{for(var i = 0, len = gdjs.GameOverCode.GDover2Objects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDover2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameOverCode.GDBlcakObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDBlcakObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.5, false);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "気まずい時間.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("over2"), gdjs.GameOverCode.GDover2Objects1);
{for(var i = 0, len = gdjs.GameOverCode.GDover2Objects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDover2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 6;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Result", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Result", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Result", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}

}


};

gdjs.GameOverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameOverCode.GDover1Objects1.length = 0;
gdjs.GameOverCode.GDover1Objects2.length = 0;
gdjs.GameOverCode.GDover2Objects1.length = 0;
gdjs.GameOverCode.GDover2Objects2.length = 0;
gdjs.GameOverCode.GDBlcakObjects1.length = 0;
gdjs.GameOverCode.GDBlcakObjects2.length = 0;

gdjs.GameOverCode.eventsList0(runtimeScene);
gdjs.GameOverCode.GDover1Objects1.length = 0;
gdjs.GameOverCode.GDover1Objects2.length = 0;
gdjs.GameOverCode.GDover2Objects1.length = 0;
gdjs.GameOverCode.GDover2Objects2.length = 0;
gdjs.GameOverCode.GDBlcakObjects1.length = 0;
gdjs.GameOverCode.GDBlcakObjects2.length = 0;


return;

}

gdjs['GameOverCode'] = gdjs.GameOverCode;
