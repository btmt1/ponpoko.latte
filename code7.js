gdjs.ClearCode = {};
gdjs.ClearCode.localVariables = [];
gdjs.ClearCode.idToCallbackMap = new Map();
gdjs.ClearCode.GDdrinkObjects1= [];
gdjs.ClearCode.GDdrinkObjects2= [];
gdjs.ClearCode.GDgoodObjects1= [];
gdjs.ClearCode.GDgoodObjects2= [];


gdjs.ClearCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("good"), gdjs.ClearCode.GDgoodObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{for(var i = 0, len = gdjs.ClearCode.GDgoodObjects1.length ;i < len;++i) {
    gdjs.ClearCode.GDgoodObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "アクション２.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 2;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11603716);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("good"), gdjs.ClearCode.GDgoodObjects1);
{for(var i = 0, len = gdjs.ClearCode.GDgoodObjects1.length ;i < len;++i) {
    gdjs.ClearCode.GDgoodObjects1[i].hide(false);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Prepare", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Prepare", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 4;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GoodEnd", false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
}

}


};

gdjs.ClearCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ClearCode.GDdrinkObjects1.length = 0;
gdjs.ClearCode.GDdrinkObjects2.length = 0;
gdjs.ClearCode.GDgoodObjects1.length = 0;
gdjs.ClearCode.GDgoodObjects2.length = 0;

gdjs.ClearCode.eventsList0(runtimeScene);
gdjs.ClearCode.GDdrinkObjects1.length = 0;
gdjs.ClearCode.GDdrinkObjects2.length = 0;
gdjs.ClearCode.GDgoodObjects1.length = 0;
gdjs.ClearCode.GDgoodObjects2.length = 0;


return;

}

gdjs['ClearCode'] = gdjs.ClearCode;
