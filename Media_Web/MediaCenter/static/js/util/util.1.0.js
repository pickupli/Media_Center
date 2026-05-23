
function getHttpRequestObj(){
    var  xmlHttp = null;  
    if(window.ActiveXObject){//IE  
        try {  
         //IE6以及以后版本中可以使用  
        xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");  
      } catch (e) {  
        //IE5.5以及以后版本可以使用  
        xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");  
      }  
    }else if(window.XMLHttpRequest){  
        //Firefox，Opera 8.0+，Safari，Chrome  
        xmlHttp = new XMLHttpRequest();  
    }
    return xmlHttp;
}

//同步载入JS
function load_js_sync(id, url){  
    var  xmlHttp = getHttpRequestObj();
    //采用同步加载  
    xmlHttp.open("GET",url,false);  
    //发送同步请求，如果浏览器为Chrome或Opera，必须发布后才能运行，不然会报错  
    xmlHttp.send(null);  
    //4代表数据发送完毕  
    if( xmlHttp.readyState == 4 ){  
        //0为访问的本地，200到300代表访问服务器成功，304代表没做修改访问的是缓存  
    if((xmlHttp.status >= 200 && xmlHttp.status <300) || xmlHttp.status == 0 || xmlHttp.status == 304){  
            //var head = document.getElementsByTagName('head')[0];
            //var myBody = document.getElementsByTagName("BODY")[0];
            var myBody = document.body;
            var myScript = document.createElement( "script" );  
            myScript.language = "javascript";  
            myScript.type = "text/javascript";  
            myScript.id = id;  
            try{  
                //IE8以及以下不支持这种方式，需要通过text属性来设置  
                myScript.appendChild(document.createTextNode(xmlHttp.responseText));  
            }catch (ex){  
                myScript.text = xmlHttp.responseText;  
            }  
            myBody.appendChild(myScript);  
            return true;  
        }else{  
            return false;  
        }  
    }else{  
    return false;  
    }  
}

//动态载入JS
function dynamicLoadJs(url, callback) {
    var head = document.getElementsByTagName('head')[0];
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;
    if(typeof(callback)=='function'){
        script.onload = script.onreadystatechange = function () {
            if (!this.readyState || this.readyState === "loaded" || this.readyState === "complete"){
                callback();
                script.onload = script.onreadystatechange = null;
            }
        };
    }
    head.appendChild(script);
}

//动态载入JS
function dynamicNestLoadJs(nest_id,url, callback) {
    var head = document.getElementById(nest_id);
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;
    if(typeof(callback)=='function'){
        script.onload = script.onreadystatechange = function () {
            if (!this.readyState || this.readyState === "loaded" || this.readyState === "complete"){
                callback();
                script.onload = script.onreadystatechange = null;
            }
        };
    }
    head.appendChild(script);
}


function get_form_values(form) {
    var result = {}
    form.find('input').each(function(i, input) {
        result[input.name] = $(input).val()
    })
    form.find("input[type='radio']:checked").each(function(i, input) {
        result[input.name] = $(input).val()
    })
    form.find('select').each(function(i, input) {
        result[input.name] = $(input).val()
    })
    form.find('textarea').each(function(i, input) {
        result[input.name] = $(input).val()
    })
    return result
}
