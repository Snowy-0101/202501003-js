$(function() {
    $(window).scroll(function() {
        // スクロール量が300pxを超えているかチェック
        if($(window).scrollTop() > 300) {
            // 超えている場合：headerにsmallクラスを追加
            $("header").addClass("small");
        } else {
            // 超えていない場合：headerのsmallクラスを削除
            $("header").removeClass("small");
        }
    });
});