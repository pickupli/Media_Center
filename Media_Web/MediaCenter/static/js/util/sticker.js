function show_sticker(msg){
    var buf_sticker= _get_sticker_div();
    buf_sticker.html(msg)
    buf_sticker.animate({left:'250px'},5000,'linear',function (){buf_sticker.hide()});
    //
}
//<div class='clearfloat'></div>
function _get_sticker_div(){
    var sticker_div=$('#PAGE_STICKER_DIV')
    if(sticker_div.length==0){
        sticker_div=$("<div id='PAGE_STICKER_DIV' style='position: fixed;font-size: 30px;font-weight:bolder;text-shadow: 2px 2px 2px darkred;;color:white;padding: 0px;line-height: 1;'>？</div>")
        $('body').append(sticker_div)
    }
    var body_height=$(window).height()
    sticker_div.css('top',(body_height/2-sticker_div.height())+'px')
    sticker_div.css('left','0px')

    sticker_div.show()
    return sticker_div
}
function show_auto_notice_sticker(msg,waiting){
    var buf_sticker= _get_notice_sticker_div();
    buf_sticker.html(msg)
    var body_width=$(window).width()
    buf_sticker.css('left',body_width/2-buf_sticker.width()/2)
    buf_sticker.css('top',($(window).height()*1/3-buf_sticker.height())+'px')
    if(waiting){
        setTimeout(function(){buf_sticker.fadeOut(600)},waiting)
    }else{
        setTimeout(function(){buf_sticker.fadeOut(600)},2000)
    }
}


function show_notice_sticker(msg){
    var buf_sticker= _get_notice_sticker_div();
    buf_sticker.html(msg)
    var body_width=$(window).width()
    buf_sticker.css('left',body_width/2-buf_sticker.width()/2)
    //buf_sticker.animate({top:'200px'},3000,'linear',function (){ setTimeout('hide_notice_sticker()',2000)});
    buf_sticker.animate({top:'200px'},3000,'linear',function (){ });
    //buf_sticker.fadeOut(2000)
}
function hide_notice_sticker() {
    _get_notice_sticker_div().hide()
}
function sticker_fade_out(obj){
    $("#"+obj.id).fadeOut(1000)
}
//<div class='clearfloat'></div>
function _get_notice_sticker_div(){
    var sticker_div=$('#PAGE_NOTICE_STICKER_DIV')
    if(sticker_div.length==0){
        sticker_div=$("<div id='PAGE_NOTICE_STICKER_DIV' style='position: fixed;font-size: 30px;font-weight:bolder;text-shadow: 2px 2px 2px #3a0000;;color:white;padding: 0px;line-height:1.2;" +
            "box-shadow:inset 0px 0px 30px #f5f5f5;margin: auto;background-color:#b20000;'>？</div>")
        sticker_div.css('box-shadow','inset 0px 0px 30px red;')
        sticker_div.css('padding','10px 20px 10px 20px')
        sticker_div.addClass('top_round')
        sticker_div.addClass('bottom_round')
        sticker_div.attr('onclick',"sticker_fade_out(this)")
        $('body').append(sticker_div)
    }
    var body_height=$(window).height()
    sticker_div.css('top',(body_height*3/4-sticker_div.height())+'px')
    sticker_div.show()
    return sticker_div
}