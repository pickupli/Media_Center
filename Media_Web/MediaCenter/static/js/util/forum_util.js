//判断一个文本中是否含有图片标签
function has_img_tag(html_content){
    var reg=/<img(.*?)(src)=["']?[^"'].*\/>/;   /*定义验证表达式*/
    return reg.test(html_content);     /*进行验证*/

}

//判断一个文本中是否含有链接标签
function has_a_tag(html_content){
    var reg=/<a[^>]+?href=["']?([^"']+)["']?[^>]*>([^<]+)<\/a>/;   /*定义验证表达式*/
    return reg.test(html_content);     /*进行验证*/

}

//判断一个文本中是否含有视频标签
function has_v_tag(html_content){
    var reg=/<video[^>]+?href=["']?([^"']+)["']?[^>]*>([^<]+)<\/video>/;   /*定义验证表达式*/
    return reg.test(html_content);     /*进行验证*/

}
