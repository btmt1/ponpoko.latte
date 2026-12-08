gdjs.Game3Code = {};
gdjs.Game3Code.localVariables = [];
gdjs.Game3Code.idToCallbackMap = new Map();
gdjs.Game3Code.GDStageObjects1= [];
gdjs.Game3Code.GDStageObjects2= [];
gdjs.Game3Code.GDStageObjects3= [];
gdjs.Game3Code.GDYajirusiObjects1= [];
gdjs.Game3Code.GDYajirusiObjects2= [];
gdjs.Game3Code.GDYajirusiObjects3= [];
gdjs.Game3Code.GDUIObjects1= [];
gdjs.Game3Code.GDUIObjects2= [];
gdjs.Game3Code.GDUIObjects3= [];
gdjs.Game3Code.GDPon1Objects1= [];
gdjs.Game3Code.GDPon1Objects2= [];
gdjs.Game3Code.GDPon1Objects3= [];
gdjs.Game3Code.GDdrop1Objects1= [];
gdjs.Game3Code.GDdrop1Objects2= [];
gdjs.Game3Code.GDdrop1Objects3= [];
gdjs.Game3Code.GDYbarObjects1= [];
gdjs.Game3Code.GDYbarObjects2= [];
gdjs.Game3Code.GDYbarObjects3= [];
gdjs.Game3Code.GDScoreTextObjects1= [];
gdjs.Game3Code.GDScoreTextObjects2= [];
gdjs.Game3Code.GDScoreTextObjects3= [];
gdjs.Game3Code.GDUI2Objects1= [];
gdjs.Game3Code.GDUI2Objects2= [];
gdjs.Game3Code.GDUI2Objects3= [];
gdjs.Game3Code.GDdrop2Objects1= [];
gdjs.Game3Code.GDdrop2Objects2= [];
gdjs.Game3Code.GDdrop2Objects3= [];
gdjs.Game3Code.GDdrop3Objects1= [];
gdjs.Game3Code.GDdrop3Objects2= [];
gdjs.Game3Code.GDdrop3Objects3= [];


gdjs.Game3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "asioto") >= 0.3;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "可愛い足音2.mp3", false, 20, 1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "asioto");
}
}

}


};gdjs.Game3Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 440);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects2);
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(440);
}
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects2.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects2[i].getBehavior("Animation").setAnimationName("C");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "ブヨッ.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString()) >= 1.5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameOver", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ybar"), gdjs.Game3Code.GDYbarObjects2);
{for(var i = 0, len = gdjs.Game3Code.GDYbarObjects2.length ;i < len;++i) {
    gdjs.Game3Code.GDYbarObjects2[i].getBehavior("Scale").setScaleX(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) / 440);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 340);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("UI2"), gdjs.Game3Code.GDUI2Objects2);
{for(var i = 0, len = gdjs.Game3Code.GDUI2Objects2.length ;i < len;++i) {
    gdjs.Game3Code.GDUI2Objects2[i].getBehavior("Tween").addObjectScaleTween3("pop", 1.3, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.2, false, true);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "kakudai");
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "kakudai") >= 0.1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("UI2"), gdjs.Game3Code.GDUI2Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDUI2Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDUI2Objects1[i].getBehavior("Tween").addObjectScaleTween3("pop", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.2, false, true);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "kakudai");
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
}

}


};gdjs.Game3Code.mapOfEmptyGDdrop1Objects = Hashtable.newFrom({"drop1": []});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop1Objects1Objects = Hashtable.newFrom({"drop1": gdjs.Game3Code.GDdrop1Objects1});
gdjs.Game3Code.mapOfEmptyGDdrop2Objects = Hashtable.newFrom({"drop2": []});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop2Objects1Objects = Hashtable.newFrom({"drop2": gdjs.Game3Code.GDdrop2Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects = Hashtable.newFrom({"Pon1": gdjs.Game3Code.GDPon1Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop1Objects1Objects = Hashtable.newFrom({"drop1": gdjs.Game3Code.GDdrop1Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects = Hashtable.newFrom({"Pon1": gdjs.Game3Code.GDPon1Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop2Objects1Objects = Hashtable.newFrom({"drop2": gdjs.Game3Code.GDdrop2Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects = Hashtable.newFrom({"Pon1": gdjs.Game3Code.GDPon1Objects1});
gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop3Objects1Objects = Hashtable.newFrom({"drop3": gdjs.Game3Code.GDdrop3Objects1});
gdjs.Game3Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Game3Code.GDScoreTextObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "gameTimer");
}
{for(var i = 0, len = gdjs.Game3Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game3Code.GDScoreTextObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "asioto");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "fallTimer2");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "dropTimer2");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].setX(gdjs.Game3Code.GDPon1Objects1[i].getX() + ((0.2 + runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() * 2) * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 120));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add((10 + runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() * 500) * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}

{ //Subevents
gdjs.Game3Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
}

}


{


gdjs.Game3Code.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getGame().getVariables().getFromIndex(2).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() * -1);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].setX((gdjs.Game3Code.GDPon1Objects1[i].getPointX("")) + runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() * 40 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").setAnimationName("B");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").setAnimationName("A");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game3Code.GDPon1Objects1.length;i<l;++i) {
    if ( gdjs.Game3Code.GDPon1Objects1[i].getX() >= 820 ) {
        isConditionTrue_0 = true;
        gdjs.Game3Code.GDPon1Objects1[k] = gdjs.Game3Code.GDPon1Objects1[i];
        ++k;
    }
}
gdjs.Game3Code.GDPon1Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDPon1Objects1 */
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Game3Code.GDScoreTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "gameTimer"));
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(Math.max(0, 1000 - Math.floor(runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() * 20)));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{for(var i = 0, len = gdjs.Game3Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game3Code.GDScoreTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game3Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game3Code.GDScoreTextObjects1[i].getBehavior("Text").setText("Score" + gdjs.evtTools.string.newLine() + " " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
{for(var i = 0, len = gdjs.Game3Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game3Code.GDScoreTextObjects1[i].getBehavior("Tween").addObjectPositionYTween2("jump", 250, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutCubic", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").pauseAnimation();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "かわいい動作、選択.mp3", false, 30, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString()) >= 1.5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Clear", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsString()) >= 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game3Code.mapOfEmptyGDdrop1Objects) == 0;
}
if (isConditionTrue_0) {
gdjs.Game3Code.GDdrop1Objects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop1Objects1Objects, 320, -50, "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
{for(var i = 0, len = gdjs.Game3Code.GDdrop1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop1Objects1[i].setAngle(gdjs.randomInRange(-90, 90));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "腑に落ちる.mp3", false, 25, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("drop1"), gdjs.Game3Code.GDdrop1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDdrop1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop1Objects1[i].setY((gdjs.Game3Code.GDdrop1Objects1[i].getPointY("")) + 200 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("drop1"), gdjs.Game3Code.GDdrop1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game3Code.GDdrop1Objects1.length;i<l;++i) {
    if ( gdjs.Game3Code.GDdrop1Objects1[i].getY() >= 1400 ) {
        isConditionTrue_0 = true;
        gdjs.Game3Code.GDdrop1Objects1[k] = gdjs.Game3Code.GDdrop1Objects1[i];
        ++k;
    }
}
gdjs.Game3Code.GDdrop1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDdrop1Objects1 */
{for(var i = 0, len = gdjs.Game3Code.GDdrop1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop1Objects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("drop1"), gdjs.Game3Code.GDdrop1Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDdrop1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop1Objects1[i].rotate(30, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "dropTimer2") >= 4.5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game3Code.mapOfEmptyGDdrop2Objects) == 0;
}
if (isConditionTrue_0) {
gdjs.Game3Code.GDdrop2Objects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop2Objects1Objects, 750, -50, "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "dropTimer2");
}
{for(var i = 0, len = gdjs.Game3Code.GDdrop2Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop2Objects1[i].setAngle(gdjs.randomInRange(-90, 90));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "腑に落ちる.mp3", false, 25, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("drop2"), gdjs.Game3Code.GDdrop2Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDdrop2Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop2Objects1[i].setY((gdjs.Game3Code.GDdrop2Objects1[i].getPointY("")) + 500 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("drop2"), gdjs.Game3Code.GDdrop2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game3Code.GDdrop2Objects1.length;i<l;++i) {
    if ( gdjs.Game3Code.GDdrop2Objects1[i].getY() >= 1350 ) {
        isConditionTrue_0 = true;
        gdjs.Game3Code.GDdrop2Objects1[k] = gdjs.Game3Code.GDdrop2Objects1[i];
        ++k;
    }
}
gdjs.Game3Code.GDdrop2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDdrop2Objects1 */
{for(var i = 0, len = gdjs.Game3Code.GDdrop2Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop2Objects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("drop2"), gdjs.Game3Code.GDdrop2Objects1);
{for(var i = 0, len = gdjs.Game3Code.GDdrop2Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDdrop2Objects1[i].rotate(30, runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("drop1"), gdjs.Game3Code.GDdrop1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects, gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop1Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDPon1Objects1 */
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").setAnimationName("C");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "ブヨッ.mp3", false, 30, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("drop2"), gdjs.Game3Code.GDdrop2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects, gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDPon1Objects1 */
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").setAnimationName("C");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "ブヨッ.mp3", false, 30, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pon1"), gdjs.Game3Code.GDPon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("drop3"), gdjs.Game3Code.GDdrop3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDPon1Objects1Objects, gdjs.Game3Code.mapOfGDgdjs_9546Game3Code_9546GDdrop3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game3Code.GDPon1Objects1 */
{for(var i = 0, len = gdjs.Game3Code.GDPon1Objects1.length ;i < len;++i) {
    gdjs.Game3Code.GDPon1Objects1[i].getBehavior("Animation").setAnimationName("C");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "ブヨッ.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(4).getAsString()) >= 1.5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameOver", false);
}
}

}


};

gdjs.Game3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game3Code.GDStageObjects1.length = 0;
gdjs.Game3Code.GDStageObjects2.length = 0;
gdjs.Game3Code.GDStageObjects3.length = 0;
gdjs.Game3Code.GDYajirusiObjects1.length = 0;
gdjs.Game3Code.GDYajirusiObjects2.length = 0;
gdjs.Game3Code.GDYajirusiObjects3.length = 0;
gdjs.Game3Code.GDUIObjects1.length = 0;
gdjs.Game3Code.GDUIObjects2.length = 0;
gdjs.Game3Code.GDUIObjects3.length = 0;
gdjs.Game3Code.GDPon1Objects1.length = 0;
gdjs.Game3Code.GDPon1Objects2.length = 0;
gdjs.Game3Code.GDPon1Objects3.length = 0;
gdjs.Game3Code.GDdrop1Objects1.length = 0;
gdjs.Game3Code.GDdrop1Objects2.length = 0;
gdjs.Game3Code.GDdrop1Objects3.length = 0;
gdjs.Game3Code.GDYbarObjects1.length = 0;
gdjs.Game3Code.GDYbarObjects2.length = 0;
gdjs.Game3Code.GDYbarObjects3.length = 0;
gdjs.Game3Code.GDScoreTextObjects1.length = 0;
gdjs.Game3Code.GDScoreTextObjects2.length = 0;
gdjs.Game3Code.GDScoreTextObjects3.length = 0;
gdjs.Game3Code.GDUI2Objects1.length = 0;
gdjs.Game3Code.GDUI2Objects2.length = 0;
gdjs.Game3Code.GDUI2Objects3.length = 0;
gdjs.Game3Code.GDdrop2Objects1.length = 0;
gdjs.Game3Code.GDdrop2Objects2.length = 0;
gdjs.Game3Code.GDdrop2Objects3.length = 0;
gdjs.Game3Code.GDdrop3Objects1.length = 0;
gdjs.Game3Code.GDdrop3Objects2.length = 0;
gdjs.Game3Code.GDdrop3Objects3.length = 0;

gdjs.Game3Code.eventsList2(runtimeScene);
gdjs.Game3Code.GDStageObjects1.length = 0;
gdjs.Game3Code.GDStageObjects2.length = 0;
gdjs.Game3Code.GDStageObjects3.length = 0;
gdjs.Game3Code.GDYajirusiObjects1.length = 0;
gdjs.Game3Code.GDYajirusiObjects2.length = 0;
gdjs.Game3Code.GDYajirusiObjects3.length = 0;
gdjs.Game3Code.GDUIObjects1.length = 0;
gdjs.Game3Code.GDUIObjects2.length = 0;
gdjs.Game3Code.GDUIObjects3.length = 0;
gdjs.Game3Code.GDPon1Objects1.length = 0;
gdjs.Game3Code.GDPon1Objects2.length = 0;
gdjs.Game3Code.GDPon1Objects3.length = 0;
gdjs.Game3Code.GDdrop1Objects1.length = 0;
gdjs.Game3Code.GDdrop1Objects2.length = 0;
gdjs.Game3Code.GDdrop1Objects3.length = 0;
gdjs.Game3Code.GDYbarObjects1.length = 0;
gdjs.Game3Code.GDYbarObjects2.length = 0;
gdjs.Game3Code.GDYbarObjects3.length = 0;
gdjs.Game3Code.GDScoreTextObjects1.length = 0;
gdjs.Game3Code.GDScoreTextObjects2.length = 0;
gdjs.Game3Code.GDScoreTextObjects3.length = 0;
gdjs.Game3Code.GDUI2Objects1.length = 0;
gdjs.Game3Code.GDUI2Objects2.length = 0;
gdjs.Game3Code.GDUI2Objects3.length = 0;
gdjs.Game3Code.GDdrop2Objects1.length = 0;
gdjs.Game3Code.GDdrop2Objects2.length = 0;
gdjs.Game3Code.GDdrop2Objects3.length = 0;
gdjs.Game3Code.GDdrop3Objects1.length = 0;
gdjs.Game3Code.GDdrop3Objects2.length = 0;
gdjs.Game3Code.GDdrop3Objects3.length = 0;


return;

}

gdjs['Game3Code'] = gdjs.Game3Code;
