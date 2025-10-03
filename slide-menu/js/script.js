$(function(){
    // 変数dis初期化
    let dis = 250;
// ボタンをクリック
$("button").click(function() {
    
    /*
    // nav要素のmargin-leftを-250pxから0に
    $("nav").animate ({"margin-left": 0}, 200);

    // header要素のmargin-leftを0から250pxに
    $("header").animate ({"margin-left":250}, 200);

    // mainの要素のmargin-leftを0から250pxに
    $("main").animate ({"margin-left": 250}, 200);
    */

    /*
    // bodyの子要素すべてのmargin-leftを0から250pxに
    $("body").children().animate({"margin-left": "+=250px"}, 200);
    */

    // bodyの子要素すべてのmargin-leftを、それぞれ変数disの値だけ動かす
    $("body").children().animate({"margin-left": "+=" + dis + "px"}, 200);

    // 変数disの値に-1を掛ける
    dis *= -1;
});
});