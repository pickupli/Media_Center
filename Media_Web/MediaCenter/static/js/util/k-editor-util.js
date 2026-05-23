var _my_ke_editor_proxy
function create_forum_editor(ke_name,ke_option){
    _my_ke_editor_proxy=new Object();
    _my_ke_editor_proxy.name=ke_name;
    _my_ke_editor_proxy.switch_editor=_switch_editor;
    _my_ke_editor_proxy.init_k_editor=_init_k_editor;
    _my_ke_editor_proxy.init_switch=_init_switch;
    _my_ke_editor_proxy.switch_rich_btn=rich_btn;
    _my_ke_editor_proxy.switch_rich_cap=rich_caption;
    _my_ke_editor_proxy.switch_common_btn=common_btn;
    _my_ke_editor_proxy.switch_common_cap=common_caption;
    _my_ke_editor_proxy.option=ke_option;
    _my_ke_editor_proxy.prefer_editor_cockie_name=prefer_cockie_name
    _my_ke_editor_proxy.worker_editor=null;

    if( _my_ke_editor_proxy.switch_rich_cap== undefined){
        _my_ke_editor_proxy.switch_rich_cap=$("<div><div>")
    }
    if( _my_ke_editor_proxy.switch_common_cap== undefined){
        _my_ke_editor_proxy.switch_common_cap=$("<div><div>")
    }

    return _my_ke_editor_proxy;
}
//读取当前编辑器状态如果是普通编辑器为1 否则为0
function get_current_editor_type(){
    if($.cookie(_my_ke_editor_proxy.prefer_editor_cockie_name)=='rich') {
        return 1
    }else{
        return 0
    }
}
function _init_switch(){
    if($.cookie(_my_ke_editor_proxy.prefer_editor_cockie_name)=='rich'){
        _switch_editor(1)
    }else{
        $.cookie(_my_ke_editor_proxy.prefer_editor_cockie_name,'common',{path:"/",expires:7})
        _switch_editor(0)
    }
}
function _switch_editor(editor_type){
    if(editor_type==1){
        $.cookie(_my_ke_editor_proxy.prefer_editor_cockie_name,'rich',{path:"/",expires:7})
        if($("div.ke-container.ke-container-default").length>0){
            $("div.ke-container.ke-container-default").css('display','')
            _my_ke_editor_proxy.worker_editor.html($('#'+_my_ke_editor_proxy.name).val());
        }else{
            _init_k_editor(_my_ke_editor_proxy.name,_my_ke_editor_proxy.option);
        }
        $('#'+_my_ke_editor_proxy.name).css('display','none')
        _my_ke_editor_proxy.switch_common_btn.css('display','')
        _my_ke_editor_proxy.switch_common_cap.css('display','');
        _my_ke_editor_proxy.switch_rich_btn.css('display','none')
        _my_ke_editor_proxy.switch_rich_cap.css('display','none');

        //设定编辑器类型 hidden值
        $('#is_rich_txt_tag').val(1)
    }else{
        $.cookie(_my_ke_editor_proxy.prefer_editor_cockie_name,'common',{path:"/",expires:7})
        if($("div.ke-container.ke-container-default").length>0){
            $("div.ke-container.ke-container-default").css('display','none')
        }
        $('#'+_my_ke_editor_proxy.name).css('display','')
        _my_ke_editor_proxy.switch_common_btn.css('display','none')
        _my_ke_editor_proxy.switch_common_cap.css('display','none');
        _my_ke_editor_proxy.switch_rich_btn.css('display','')
        _my_ke_editor_proxy.switch_rich_cap.css('display','');

        $('#is_rich_txt_tag').val(0)
    }
}

function _init_k_editor(ke_name,ke_option){
    var ke_js_url="/static/js/kindeditor/kindeditor-all.js"
    _load_ke_editor(ke_name,ke_js_url,ke_option)
}
function _load_ke_editor(ke_name,url,ke_option){
    var script = document.createElement ("script")
    script.type = "text/javascript";
    if (script.readyState){
        script.onreadystatechange = function(){
            if (script.readyState == "loaded" || script.readyState == "complete"){
                script.onreadystatechange = null;
                _my_ke_editor_proxy.worker_editor=KindEditor.create('textarea[name="'+ke_name+'"]',ke_option);
            }
        };
    } else {
        script.onload = function(){
            _my_ke_editor_proxy.worker_editor=KindEditor.create('textarea[name="'+ke_name+'"]',ke_option);
        };
    }
    script.src = url;
    document.getElementsByTagName("head")[0].appendChild(script);
}
