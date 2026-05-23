function send_post_ajax(url,data_obj,action_name,callback,error_callback,fatal_callback){
    mask_admin_frame();
    $.ajax({
		url:url,
		method:'POST',
        data:data_obj,
        beforeSend:function(){},
		success:function(data) {
			if(data.AJAX_RESULT==true){
			    callback(data)
			}else{
			    if(typeof error_callback === "function"){
                    error_callback(data)
                }
                hide_admin_frame();
                show_autoclose_msg_frame('error',action_name+"失败,原因:"+data.ERR_MSG,0)
			}
		},
		error:function(data){
            hide_admin_frame();
            show_autoclose_msg_frame('danger',action_name+"错误,原因{0}:{1}".format(data.status,data.statusText),0)
            if(typeof fatal_callback === "function"){
                fatal_callback(data)
            }
		}
	})
}
//后台刷新不显示遮罩层
function send_background_post_ajax(url,data_obj,action_name,callback,error_callback,fatal_callback){
    $.ajax({
		url:url,
		method:'POST',
        data:data_obj,
        beforeSend:function(){},
		success:function(data) {
			if(data.AJAX_RESULT==true){
			    callback(data)
			}else{
			    if(typeof error_callback === "function"){
                    error_callback(data)
                }else{
                    show_autoclose_msg_frame('error',action_name+"失败,原因:"+data.ERR_MSG,0)
                }
			}
		},
		error:function(data){
            show_autoclose_msg_frame('danger',action_name+"错误,原因:"+data,0)
            if(typeof fatal_callback === "function"){
                fatal_callback(data)
            }
		}
	})
}


function send_post_form_json_ajax(url, data_json, action_name, callback, error_callback, fatal_callback){
    mask_admin_frame();
    $.ajax({
		url:url,
		method:'POST',
        data:data_json,
        contentType:false,
        processData:false,
        dataType:"json",
        beforeSend:function(){},
		success:function(data) {
			if(data.AJAX_RESULT==true){
			    callback(data)
			}else{
                hide_admin_frame();
			    if(typeof error_callback === "function"){
                    error_callback(data)
                }
                show_autoclose_msg_frame('error',action_name+"失败,原因:"+data.ERR_MSG,0)
			}
		},
		error:function(data){
            hide_admin_frame();
            show_autoclose_msg_frame('danger',action_name+"错误,原因:"+data,0)
            if(typeof fatal_callback === "function"){
                fatal_callback(data)
            }
		}
	})
}


function send_post_json_ajax(url, data_json, action_name, callback, error_callback, fatal_callback,background_switch){
    if(background_switch!=true){
        maskFrame();
    }
    //data_json.append("csrfmiddlewaretoken",$.cookie('csrftoken'));
    let sending_data =JSON.stringify(data_json)
    //sending_data.csrfmiddlewaretoken=$.cookie('csrftoken')
    $.ajax({
		url:url,
		method:'POST',
        data:sending_data,
        contentType:'application/json',
        processData: false,
        dataType:"json",
        timeout:1000*60*5, //5分钟超时
        beforeSend:function(){},
		success:function(data) {
			if(data.AJAX_RESULT==true){
			    callback(data)
			}else{
                hideMask();
			    if(typeof error_callback === "function"){
                    error_callback(data)
                }
                show_autoclose_msg_frame('error',action_name+"失败,原因:"+data.ERR_MSG,0)
			}
		},
		error:function(data){
            hideMask();
            show_autoclose_msg_frame('danger',action_name+"错误,原因:"+data,0)
            if(typeof fatal_callback === "function"){
                fatal_callback(data)
            }
		}
	})
}

function get_url_page_ajax(url, callback, fatal_callback){
    $.ajax({
		url:url,
		method:'GET',
        processData: false,
        timeout:1000*60*5, //5分钟超时
        beforeSend:function(){},
		success:function(data) {
            callback(data)
		},
		error:function(data){
            hideMask();
            show_autoclose_msg_frame('danger',action_name+"错误,原因:"+data,0)
            if(typeof fatal_callback === "function"){
                fatal_callback(data)
            }
		}
	})
}