
let media_center_vue =new Vue({
    el:'#media_center_div',
    delimiters: ["{[", "]}"], // 可自定义符号
    components:{},
    data(){
        return{
            user_agent:'',
            is_mobile:false,
            keyword:'',
            all_region_switch:true,
            region_list:[],
            target_region_list:[],
            all_category_switch:true,
            category_list:[],
            target_category_list:[],

            all_year_switch:true,
            year_list:[{caption:'50年之前',span:[0,1950]},{caption:'50年-70年',span:[1950,1979]},{caption:'80年代',span:[1980,1989]}
                      ,{caption:'90年代',span:[1990,1999]},{caption:'2000-2010年',span:[2000,2010]},{caption:'2010年以后',span:[2010,2100]}],
            target_year_list:[],
            tag_list:[0,1],

            total_media_size:0,
            page_size:20,
            media_page_num:1,
            media_list:[],
            loading:false,
            no_more:false,
            all_media_list:[],
            modify_media_visibility: {show:false},
            modify_media_info:cloneObject(dummy_media),
            drawer_title:'',
            drawer_url:'',
            drawer_visibility:false,
            freshing_media_index_indicator:0, //
            freshing_media_index_timer:undefined, //

        }
    },
    mounted:function(){
        this.target_year_list = this.year_list
        this.get_region_list()
        this.user_agent = navigator.userAgent.toLowerCase()
        if(this.user_agent.indexOf('micromessenger')>0 || this.user_agent.indexOf('iphone')>0 || this.user_agent.indexOf('android')>0 ){
            this.is_mobile = true
        }
    },
    methods:{
        refreshing_media_index:function (){
            let refreshing_media_index_url='/media/freshing_media_index_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            let that = this
            let refreshing_media_index_callback = function (data){
                that.freshing_media_index_indicator = data.index
                that.freshing_media_index_timer = window.setInterval(function (){that.refreshing_media_indicator()},2000)
            }
            send_background_post_ajax(refreshing_media_index_url,post_obj,'重新计算媒体索引数据',refreshing_media_index_callback)
        },
        refreshing_media_indicator:function (){
            let refreshing_media_index_url='/media/get_media_refreshing_index_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            let that = this
            let refreshing_media_index_callback = function (data){
                that.freshing_media_index_indicator = data.index
                if(that.freshing_media_index_indicator==0){
                    window.clearInterval(that.freshing_media_index_timer)
                }
            }
            send_background_post_ajax(refreshing_media_index_url,post_obj,'重新计算媒体索引数据',refreshing_media_index_callback)
        },

        get_region_list:function (){
            let get_regions_url='/media/list_region_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            let that = this
            let region_list_callback = function (data){
                that.region_list = data.REGION_LIST
                that.target_region_list = that.filter_region_id(data.REGION_LIST)
                that.get_category_list()
            }
            send_background_post_ajax(get_regions_url,post_obj,'读国家/地区列表',region_list_callback)
        },
        filter_region_id:function (list){
            let id_list = []
            for(let i=0;i<list.length;i++){
                id_list.push(list[i].id_region)
            }
            return id_list
        },
        handleCheckAllRegion:function (val){
            this.target_region_list = val ? this.filter_region_id(this.region_list) : [];
            this.all_region_switch = val;
            this.filter_changed()
        },
        filter_changed:function (){
            this.media_page_num = 1
            this.list_media()
        },
        target_region_selected:function(val) {
        },
        get_category_list:function (){
            let get_category_url='/media/list_category_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            let that = this
            let category_list_callback = function (data){
                that.category_list = data.CATEGORY_LIST
                that.target_category_list = that.filter_category_id(data.CATEGORY_LIST)
                that.list_media()
            }
            send_background_post_ajax(get_category_url,post_obj,'读分类列表',category_list_callback)
        },
        filter_category_id:function (list){
            let id_list = []
            for(let i=0;i<list.length;i++){
                id_list.push(list[i].id_category)
            }
            return id_list
        },

        handleCheckAllCategory:function (val){
            this.target_category_list = val ?  this.filter_category_id(this.category_list)  : [];
            this.all_category_switch = val;
            this.filter_changed()
        },
        handleCheckAllYear:function (val){
            this.target_year_list = val ?  this.year_list : [];
            this.all_year_switch = val;
            this.filter_changed()
        },
        goto_page:function (index){
            this.media_page_num = index
            this.list_media()
        },
        keyword_changed:function (){
            this.media_page_num = 1
        },
        list_media:function (){
            let get_medias_url='/media/list_media_ajax/?r={0}'.format(Math.random());
            let post_obj =new Object()
            post_obj.page_size = this.page_size
            post_obj.page_num = this.media_page_num
            post_obj.region_list = this.target_region_list
            post_obj.category_list = this.target_category_list
            post_obj.year_list = this.target_year_list
            post_obj.tag_list = this.tag_list
            post_obj.keyword = this.keyword
            let that = this
            let category_list_callback = function (data){
                that.media_list = data.MEDIA_LIST
                that.total_media_size = data.total_size
                hideMask()
            }
            send_post_json_ajax(get_medias_url,post_obj,'读媒体列表',category_list_callback)
        },
        open_douban:function(db_id,media_name){
            //window.open("https://movie.douban.com/subject/{0}/".format(db_id))
            this.drawer_title =media_name +''
            this.drawer_url = "https://movie.douban.com/subject/{0}/".format(db_id)
            this.drawer_visibility = true
        },
        del_media:function(media_info){
              let that = this
              this.$confirm('此操作将永久删除媒体{0}, 是否继续?'.format(media_info.name_media), '提示', {confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'}).
                  then(() => {
                    let del_media_url='/media/del_media_ajax/?r={0}'.format(Math.random());
                    let post_obj = media_info
                    let del_media_callback = function (data){
                        hideMask()
                        that.list_media()
                       that.$message({type: 'success', message: '删除成功!'});
                    }
                    send_post_json_ajax(del_media_url,post_obj,'删除媒体',del_media_callback)

               }).catch(() => {
                   this.$message({
                        type: 'info',
                        message: '已取消删除'
                  });
                });
        },
        show_edit_media:function(media_info){
            this.modify_media_visibility.show=true
            this.modify_media_info=cloneObject(media_info)
        }
    },
    watch:{
    },
})