gdjs.PrepareCode = {};
gdjs.PrepareCode.localVariables = [];
gdjs.PrepareCode.idToCallbackMap = new Map();
gdjs.PrepareCode.GDBarsObjects1= [];
gdjs.PrepareCode.GDBarsObjects2= [];
gdjs.PrepareCode.GDSiroObjects1= [];
gdjs.PrepareCode.GDSiroObjects2= [];


gdjs.PrepareCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PTimer");
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "ピロピロポップダンス (1).mp3", true, 20, 1);
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "アクション１.mp3", false, 30, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "PTimer");
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "アクション１.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "PTimer") > 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game1", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "PTimer") > 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "PTimer") > 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game3", false);
}
}

}


};

gdjs.PrepareCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PrepareCode.GDBarsObjects1.length = 0;
gdjs.PrepareCode.GDBarsObjects2.length = 0;
gdjs.PrepareCode.GDSiroObjects1.length = 0;
gdjs.PrepareCode.GDSiroObjects2.length = 0;

gdjs.PrepareCode.eventsList0(runtimeScene);
gdjs.PrepareCode.GDBarsObjects1.length = 0;
gdjs.PrepareCode.GDBarsObjects2.length = 0;
gdjs.PrepareCode.GDSiroObjects1.length = 0;
gdjs.PrepareCode.GDSiroObjects2.length = 0;


return;

}

gdjs['PrepareCode'] = gdjs.PrepareCode;
