gdjs.ResultCode = {};
gdjs.ResultCode.localVariables = [];
gdjs.ResultCode.idToCallbackMap = new Map();
gdjs.ResultCode.GDResultObjects1= [];
gdjs.ResultCode.GDResultObjects2= [];
gdjs.ResultCode.GDScoreTextObjects1= [];
gdjs.ResultCode.GDScoreTextObjects2= [];
gdjs.ResultCode.GDRankTextObjects1= [];
gdjs.ResultCode.GDRankTextObjects2= [];
gdjs.ResultCode.GDRankText2Objects1= [];
gdjs.ResultCode.GDRankText2Objects2= [];


gdjs.ResultCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11630364);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].getBehavior("Text").setText("最高ナッツ！");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


};gdjs.ResultCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11633556);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].getBehavior("Text").setText("すごいナッツ");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


};gdjs.ResultCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11636740);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].getBehavior("Text").setText("いい感じナッツ");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


};gdjs.ResultCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11639932);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].getBehavior("Text").setText("まあまあナッツね");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


};gdjs.ResultCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11642940);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].getBehavior("Text").setText("ひどいナッツ");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


};gdjs.ResultCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("RankText2"), gdjs.ResultCode.GDRankText2Objects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.ResultCode.GDScoreTextObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
{for(var i = 0, len = gdjs.ResultCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDScoreTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankText2Objects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankText2Objects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "nexttimer");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.2;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11627116);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.ResultCode.GDScoreTextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7)));
}
{for(var i = 0, len = gdjs.ResultCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDScoreTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDScoreTextObjects1[i].getBehavior("Text").setText("SCORE : " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8))));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "キラキラ効果音.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() >= 2100);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11629180);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].getBehavior("Text").setText("RANK A");
}
}

{ //Subevents
gdjs.ResultCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() >= 1800);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() < 2100);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11632452);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].getBehavior("Text").setText("RANK B");
}
}

{ //Subevents
gdjs.ResultCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() >= 1400);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() < 1800);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11635588);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].getBehavior("Text").setText("RANK C");
}
}

{ //Subevents
gdjs.ResultCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() >= 700);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() < 1400);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11638828);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].getBehavior("Text").setText("RANK D");
}
}

{ //Subevents
gdjs.ResultCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsString()) >= 1.8;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() < 700);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11641796);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].getBehavior("Text").setText("RANK E");
}
}
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.ResultCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "blinkTimer") >= 0.4;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "blinkTimer") >= 0.4;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RankText"), gdjs.ResultCode.GDRankTextObjects1);
{for(var i = 0, len = gdjs.ResultCode.GDRankTextObjects1.length ;i < len;++i) {
    gdjs.ResultCode.GDRankTextObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "blinkTimer");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "nexttimer") >= 3;
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "キラキラ効果音2.mp3", false, 30, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "nexttimer") >= 3;
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "キラキラ効果音2.mp3", false, 30, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.ResultCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ResultCode.GDResultObjects1.length = 0;
gdjs.ResultCode.GDResultObjects2.length = 0;
gdjs.ResultCode.GDScoreTextObjects1.length = 0;
gdjs.ResultCode.GDScoreTextObjects2.length = 0;
gdjs.ResultCode.GDRankTextObjects1.length = 0;
gdjs.ResultCode.GDRankTextObjects2.length = 0;
gdjs.ResultCode.GDRankText2Objects1.length = 0;
gdjs.ResultCode.GDRankText2Objects2.length = 0;

gdjs.ResultCode.eventsList5(runtimeScene);
gdjs.ResultCode.GDResultObjects1.length = 0;
gdjs.ResultCode.GDResultObjects2.length = 0;
gdjs.ResultCode.GDScoreTextObjects1.length = 0;
gdjs.ResultCode.GDScoreTextObjects2.length = 0;
gdjs.ResultCode.GDRankTextObjects1.length = 0;
gdjs.ResultCode.GDRankTextObjects2.length = 0;
gdjs.ResultCode.GDRankText2Objects1.length = 0;
gdjs.ResultCode.GDRankText2Objects2.length = 0;


return;

}

gdjs['ResultCode'] = gdjs.ResultCode;
