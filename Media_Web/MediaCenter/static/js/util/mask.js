//输入DIV ID 为要被覆盖的层
function maskFrame(){
    var maskDIV=$('#MASK_DIV');
    if(!maskDIV[0]){
        maskDIV=$('<div></div>');      //创建一个父div
        maskDIV.attr('id','MASK_DIV');     //给父div设置id
        maskDIV.addClass('mask_frame');    //添加css样式
        maskDIV.addClass('bottom_round');    //添加css样式
        maskDIV.addClass('top_round');    //添加css样式
        maskDIV.css('width','100%')
        maskDIV.css('height','100%')
        maskDIV.css('top','0px')
        maskDIV.css('left','0px')
        maskDIV.css('padding-top',$(window).height()/3)
        maskDIV.css('position','fixed')
        maskDIV.css('z-index','200000')
        var div_ctt="<div id='Mask_Msg' style='width:100%;text-align:center;font-size:30px;font-weight:bold;color:white;text-shadow: 2px 2px 2px #740000;'>&nbsp;</div>"
        div_ctt+="<div style='width: 100%;text-align: center;margin-top: 50px;'><img id='mask_loading_img' width='60' height='40' src='/static/image/loading.gif' /></div>"
        maskDIV.html(div_ctt);    //添加css样式
        $(document.body).prepend(maskDIV)
        //document.body.appendChild(maskDIV)
        //maskDIV.insertAfter(document.body);
    }
    $('#MASK_DIV').css('display','block');
    $('#MASK_DIV').css('min-height',$(window).height());
    $('#mask_loading_img').show();
    show_chaimen_msg()

}

function hide_pig(){
   $('#mask_loading_img').hide();
}

function hideMask(){
    var maskDIV=$('#MASK_DIV');
    if(maskDIV[0]){
        maskDIV.css('display','none')
    }
    showMaskMsg('');
}
function show_chaimen_msg(){
    var random_index = Math.round(Math.random()*30)
    $('#Mask_Msg').html("<img   src='/static/image/chairmen/"+random_index+".png' />");
}
function showMaskMsg(msg){
    $('#Mask_Msg').html(msg);
}

//后台管理用的等待层
function mask_admin_frame(mask_msg){
    var maskDIV=$('#ADMIN_MASK_DIV');
    if(!maskDIV[0]){
        maskDIV=$('<div></div>');      //创建一个父div
        maskDIV.attr('id','ADMIN_MASK_DIV');     //给父div设置id
        maskDIV.addClass('mask_frame');    //添加css样式
        maskDIV.css('background-color','rgba(0,0,0,0.05)');
        maskDIV.css('width','100%')
        maskDIV.css('height','100%')
        maskDIV.css('top','0px')
        maskDIV.css('left','0px')
        maskDIV.css('padding-top',$(window).height()/3)
        maskDIV.css('position','fixed')

        var mask_html ="<div style='width: 100%;'>"
        mask_html += "<div id='Admin_Mask_Msg' style='width:100%;text-align:center;font-size:30px;font-weight:bold;color:white;text-shadow: 2px 2px 2px #740000;'>等待后台处理任务</div>"
        mask_html+="<div style='width: 100%;text-align: center;margin-top: 50px;'><img id='admin_mask_loading_img' width='60' height='40' src='/static/image/loading.gif' /></div>"

        mask_html += "</div>"
        maskDIV.html(mask_html);    //添加css样式
        $(document.body).prepend(maskDIV)
        //document.body.appendChild(maskDIV)
        //maskDIV.insertAfter(document.body);
    }
    $('#ADMIN_MASK_DIV').css('display','block');
    var divHeight=200;
    //divHeight=document.body.offsetHeight;
    divHeight=$(document).height();
    if(divHeight<200){
        divHeight=200;
    }
    $('#ADMIN_MASK_DIV').css('min-height',divHeight+'px');
    $('#ADMIN_MASK_DIV').css('z-index',20000);
    if(mask_msg){
        $('#Admin_Mask_Msg').html(mask_msg);
    }else{
        $('#Admin_Mask_Msg').html('等待后台处理任务');
    }
}
function show_admin_mask_msg(msg_content){
     $('#Admin_Mask_Msg').html(msg_content);
}
function hide_admin_frame(){
    $('#ADMIN_MASK_DIV').hide();
}
function show_autoclose_msg_frame(alert_type,msg,timeout){
    //alert-success、.alert-info、.alert-warning、.alert-danger
    let a_type ="alert-info"
    switch(alert_type) {
         case "success":
            a_type ="alert-success"
            break;
         case "warning":
            a_type ="alert-warning"
            break;
         case "danger":
            a_type ="alert-error"
            break;
         case "error":
            a_type ="alert-danger"
            break;
         default:
            a_type ="alert-info"
    }
    var maskDIV=$('#ADMIN_MASK_ALERT_DIV');
    if(!maskDIV[0]){
        maskDIV=$('<div onclick="hide_autlclose_alert()"></div>');      //创建一个父div
        maskDIV.attr('id','ADMIN_MASK_ALERT_DIV');     //给父div设置id
        maskDIV.addClass('mask_frame');    //添加css样式
        maskDIV.css('background-color','rgba(0,0,0,0.05)');
        maskDIV.css('width','100%')
        maskDIV.css('height','100%')
        maskDIV.css('top','0px')
        maskDIV.css('left','0px')
        maskDIV.css('padding-top',$(window).height()/3)
        maskDIV.css('position','fixed')
        let mask_html ="<div style='width: 100%;text-align: center;　display: flex;justify-content: center;align-items: center;margin: 0 auto;'>"
        mask_html +="<div class='alert alert-dismissable {0}' onclick='block_hide_alert(event);' style='width:60%;margin: 0 auto;'><button type='button' class='close' data-dismiss='alert' aria-hidden='true' style='font-size: 40px;font-weight: bolder;margin-top: -3px;' onclick='hide_autlclose_alert()'>&times;</button><span style='font-size: 20px; font-weight: bolder;' id='ADMIN_MASK_ALERT_MSG'></span></div>".format(a_type)
        //mask_html +="<span id='ADMIN_MASK_ALERT_MSG'></span>"
        mask_html += "<div class='clearfloat'></div>"
        mask_html += "</div>"
        maskDIV.html(mask_html);    //添加css样式
        $(document.body).prepend(maskDIV)
        //document.body.appendChild(maskDIV)
        //maskDIV.insertAfter(document.body);
    }
    $('#ADMIN_MASK_ALERT_DIV').show();
    var divHeight=200;
    //divHeight=document.body.offsetHeight;
    divHeight=$(document).height();
    if(divHeight<200){
        divHeight=200;
    }
    $("#ADMIN_MASK_ALERT_MSG").html(msg)
    $('#ADMIN_MASK_ALERT_DIV').css('min-height',divHeight+'px');
    $('#ADMIN_MASK_ALERT_DIV').css('z-index',40000);
    if(timeout>0){
        window.setTimeout(function(){
            hide_autlclose_alert()
        },timeout);
    }
}
function block_hide_alert(e){
    //cancelBubble();
    //stopDefault();
    e.stopPropagation()
    window.event.cancelBubble=true;
}
function hide_autlclose_alert(){
        $('[data-dismiss="alert"]').alert('close');
        $('#ADMIN_MASK_ALERT_DIV').remove();
}