let common_pageRollerOption={
    pager_name :"",
    bootstrapMajorVersion: 3, //版本
    total_size: 0,//总数据数量
    currentPage: 1, //当前页数
    totalPages: 1, //总页数
    numberOfPages: 5,
    shouldShowPage:true,//是否显示该按钮
    size:'mini',
    page_size_items:[10,20,50,100,200],
    page_size_changed:undefined,
    onchange_page_size:function(event, page_size){},
    itemTexts: function (type, page, current) {
        switch (type) {
            case "first": return "首页";
            case "prev": return "上页";
            case "next": return "下页";
            case "last": return "末页";
            case "page": return page;
        }
    },//点击事件，用于通过Ajax来刷新整个list列表
    onchange_page:undefined,
    onPageClicked: function (event, originalEvent, type, page) {},
}
function set_pager_num(pager_name,index){
    $("[name='{0}_page_num']".format(pager_name)).val(index)
}
function get_pager_num(pager_name){
    if($("[name='{0}_page_num']".format(pager_name)).val()==undefined){
        return 1;
    }else{
        return $("[name='{0}_page_num']".format(pager_name)).val()
    }
}
function get_pager_size(pager_name,default_size){
    if($("[name='{0}_page_size']".format(pager_name)).val()==undefined){
        if(default_size != undefined){
            return default_size;
        }else{
            return 10;
        }
    }else{
        return $("[name='{0}_page_size']".format(pager_name)).val()
    }
}

function init_page_roller(target_pager_name,pager_container_name,page_status,onchange_size,onchange_page){
    let total_size=page_status[0],page_size=page_status[1],page_num=page_status[2];
    let buf_new_option = new Object()
    $.extend(true,buf_new_option,common_pageRollerOption)
    let pager_ctt = "<ul style='text-align:right;float:right;margin: 0px;padding: 0px;' name='{0}_page_roller'></ul>".format(target_pager_name)
    pager_ctt = pager_ctt+"<input name='{0}_page_size' type='hidden' value='{1}' /><input name='{0}_page_num' type='hidden' value='{2}' />".format(target_pager_name,page_size,page_num)
    if($("ul[name='{0}_page_roller']".format(target_pager_name)).length==0){
        $("#"+pager_container_name).append(pager_ctt)
    }
    buf_new_option.pager_name = target_pager_name
    buf_new_option.total_size=total_size
    buf_new_option.currentPageSize=page_size
    buf_new_option.currentPage=page_num
    buf_new_option.totalPages = Math.round(total_size/page_size+0.499999999999999)
    buf_new_option.onchange_page_size = function(event, page_size){
        $("[name='{0}_page_size']".format(target_pager_name)).val(page_size)
        $("[name='{0}_page_num']".format(target_pager_name)).val(1)
        if(typeof onchange_size === 'function'){
            onchange_size(event, page_size)
        }
    }
    buf_new_option.onPageClicked = function (event, originalEvent, type, page) {
        if($("[name='{0}_page_num']".format(target_pager_name)).val()!=page){
            $("[name='{0}_page_num']".format(target_pager_name)).val(page)
        }
        if(typeof onchange_page === 'function'){
            onchange_page(event, originalEvent, type, page)
        }
    }
    $("ul[name='{0}_page_roller']".format(target_pager_name)).bootstrapPaginator(buf_new_option)
    return buf_new_option
}