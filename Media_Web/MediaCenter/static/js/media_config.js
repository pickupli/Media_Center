
let media_config_vue =new Vue({
    el:'#media_config_vue',
    delimiters: ["{[", "]}"], // 可自定义符号
    data(){
        return{
            keyword:'',
            config_visibility_dict:{show:false},
            new_base_visibility_dict:{show:false},
            modify_base_visibility_dict:{show:false},
            target_base_path:{id_base_path:0,base_path:'',comment_path:''},
            all_base_list:[],
            new_base_path:'',
            new_base_memo:'',
            artist_visibility_dict:{show:false}
        }
    },
    mounted:function(){
    },
    methods:{
        show_config:function (){
            this.config_visibility_dict.show = true
        },
        show_artist:function (){
            this.artist_visibility_dict.show = true
        },
        show_admin:function (){
            window.open('/admin')
        },
        refresh_config:function (){
            this.get_base_list()
        },
        show_new_base_path:function (){
            this.new_base_visibility_dict.show = true
        },
        show_edit_base_path:function (row_path){
            this.modify_base_visibility_dict.show = true
            this.target_base_path = cloneObject(row_path)
        },
        get_base_list:function (){
            let get_base_path_url='/media/list_base_path_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            let that = this
            let base_path_list_callback = function (data){
                hideMask()
                that.all_base_list = data.BASE_PATH_LIST
            }
            send_post_json_ajax(get_base_path_url,post_obj,'读根目录列表',base_path_list_callback)
        },
        submit_new_base_path:function (){
            let new_base_path_url='/media/new_base_path_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            post_obj.new_base_path = this.new_base_path
            post_obj.new_base_memo = this.new_base_memo
            if(this.new_base_path.length==0){
                alert('根目录不能为空')
                return
            }
            let that = this
            let base_path_list_callback = function (data){
                hideMask()
                that.new_base_visibility_dict.show = false
                that.get_base_list()
            }
            send_post_json_ajax(new_base_path_url,post_obj,'新增根目录',base_path_list_callback)
        },
        submit_edit_base_path:function(){
            let modify_base_path_url='/media/modify_base_path_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            post_obj = this.target_base_path
            let that = this
            let base_path_list_callback = function (data){
                hideMask()
                that.modify_base_visibility_dict.show = false
                that.get_base_list()
            }
            send_post_json_ajax(modify_base_path_url,post_obj,'编辑根目录',base_path_list_callback)
        },
        del_base_path:function(row_path){
            let del_base_path_url='/media/del_base_path_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            post_obj.id_path = row_path.id_base_path
            let that = this
            let base_path_list_callback = function (data){
                hideMask()
                that.get_base_list()
            }
            send_post_json_ajax(del_base_path_url,post_obj,'删除根目录',base_path_list_callback)
        },
        browse_base_path:function(row_path){
            let browse_base_path_url='/media/browse_base_path_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            post_obj = row_path
            let that = this
            let base_path_list_callback = function (data){
                hideMask()
            }
            send_post_json_ajax(browse_base_path_url,post_obj,'遍历根目录',base_path_list_callback)
        },


    },
    watch:{
    },
})