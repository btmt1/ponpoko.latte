gdjs.GoodEndCode = {};
gdjs.GoodEndCode.localVariables = [];
gdjs.GoodEndCode.idToCallbackMap = new Map();
gdjs.GoodEndCode.GDover1Objects1= [];
gdjs.GoodEndCode.GDover1Objects2= [];
gdjs.GoodEndCode.GDBlcakObjects1= [];
gdjs.GoodEndCode.GDBlcakObjects2= [];


gdjs.GoodEndCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Blcak"), gdjs.GoodEndCode.GDBlcakObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{for(var i = 0, len = gdjs.GoodEndCode.GDBlcakObjects1.length ;i < len;++i) {
    gdjs.GoodEndCode.GDBlcakObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.5, false);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "ステージクリア.mp3", false, 20, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 3;
if (isConditionTrue_0) {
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

gdjs.GoodEndCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GoodEndCode.GDover1Objects1.length = 0;
gdjs.GoodEndCode.GDover1Objects2.length = 0;
gdjs.GoodEndCode.GDBlcakObjects1.length = 0;
gdjs.GoodEndCode.GDBlcakObjects2.length = 0;

gdjs.GoodEndCode.eventsList0(runtimeScene);
gdjs.GoodEndCode.GDover1Objects1.length = 0;
gdjs.GoodEndCode.GDover1Objects2.length = 0;
gdjs.GoodEndCode.GDBlcakObjects1.length = 0;
gdjs.GoodEndCode.GDBlcakObjects2.length = 0;


return;

}

gdjs['GoodEndCode'] = gdjs.GoodEndCode;
