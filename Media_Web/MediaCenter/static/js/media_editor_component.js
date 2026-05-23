Vue.component('media-editor', {
    template:
    "<el-dialog title='媒体管理' width='98%' @opened='refresh_media' :visible.sync='visibilit_dict.show'>\n" +
        "        <el-descriptions :column='3'  border>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;' content-style='width:250px;' label='中文名'>\n" +
        "                <el-input size='medium' v-model.trim='media_info.name_media' placeholder='输入媒体中文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;'  label='英文名'>\n" +
        "                <el-input size='medium' v-model.trim='media_info.e_name_media' placeholder='输入媒体中文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item  label-style='align:right;width:100px;' content-style='width:200px;'  label='豆瓣ID'>\n" +
        "                <el-input style='width:150px;' size='medium' v-model.number.trim='media_info.douban_id' placeholder='' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;' content-style='width:250px;' label='根目录'>\n" +
        "                {[media_info.base_path]}\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='2' label-style='align:right;'  label='路径'>\n" +
        "                <el-input size='medium' v-model.trim='media_info.path_media' placeholder='媒体路径' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;' content-style='width:250px;' label='拍摄年度'>\n" +
        "                <el-input size='medium' v-model.trim.number='media_info.create_year' placeholder='拍摄年度' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;'  label='详情'>\n" +
        "                <el-input size='medium' v-model.trim='media_info.desc' placeholder='详情' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item  label-style='align:right;width:100px;' content-style='width:200px;'  label='字节'>\n" +
        "                <el-input size='medium' v-model.number.trim='media_info.size_media' placeholder='' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='3' label='国家/地区'>\n" +
        "                <el-checkbox-group v-model='media_info.region_ids'>\n" +
        "                    <el-checkbox v-for='buf_r in region_list' :key = 'buf_r.id_region'  :label='buf_r.id_region'>{[buf_r.name_region]}</el-checkbox>\n" +
        "                </el-checkbox-group>\n" +
        "            </el-descriptions-item>        \n" +
        "            <el-descriptions-item span='3' label='分类'>\n" +
        "                <el-checkbox-group v-model='media_info.category_ids'>\n" +
        "                    <el-checkbox v-for='buf_c in category_list' :key = 'buf_c.id_category'  :label='buf_c.id_category'>{[buf_c.name_category]}</el-checkbox>\n" +
        "                </el-checkbox-group>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='3' label='格式'>\n" +
        "                <table style='width:100%;'>\n" +
        "                        <tr>\n" +
        "                                <td><el-input size='medium' v-model.trim='media_info.media_format' placeholder='媒体格式' ></el-input> </td>\n" +
        "                                <td width='200px' align='right'><el-tag size='medium' type='primary' >{[media_info.m_size_media]}</el-tag> </td>                                \n" +
        "                        </tr>\n" +
        "                </table>                               \n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='3' label='导演'>\n" +
        "                <table style='width:100%;'>\n" +
        "                    <tr>\n" +
        "                        <td align='left'>\n" +
        "                            <el-tag\n" +
        "                              v-for='director in media_info.directors'\n" +
        "                              :key='director.id_artist'\n" +
        "                              closable\n" +
        "                              @close='remove_artist(director.id_artist,1)'\n" +
        "                              style='margin-right:3px;'\n" +
        "                              :disable-transitions='true'\n" +
        "                              type='warning'>\n" +
        "                              {[director.name_artist]}\n" +
        "                            </el-tag>                            \n" +
        "                        </td>\n" +
        "                        <td style='width:200px;' align='center'>\n" +
        "                            <el-autocomplete\n" +
        "                              v-model.trim='query_director_name'\n" +
        "                              :fetch-suggestions='queryArtist'\n" +
        "                              label='id_artist'\n" +
        "                              value-key='name_artist'\n" +
        "                              placeholder='导演名'\n" +
        "                              @select='directorSelected'\n" +
        "                            ></el-autocomplete>                            \n" +
        "                        </td>\n" +
        "                        <td style='width:80px;' align='center'><el-tag type='success'>{[selected_director.name_artist]}</el-tag></td>\n" +
        "                        <td style='width:80px;' align='right'><el-button :disabled='selected_director.id_artist==0' type='primary' @click='add_new_artist_to_media(1)'>关联</el-button> </td>\n" +
        "                    </tr>                    \n" +
        "                </table>              \n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='3' label='主演'>\n" +
        "                <table style='width:100%;'>\n" +
        "                    <tr>\n" +
        "                        <td align='left'>\n" +
        "                            <el-tag\n" +
        "                              v-for='actor in media_info.actors'\n" +
        "                              :key='actor.id_artist'\n" +
        "                              closable\n" +
        "                              @close='remove_artist(actor.id_artist,2)'\n" +
        "                              :disable-transitions='true'\n" +
        "                              style='margin-right:3px;'\n" +
        "                              type='warning'>\n" +
        "                              {[actor.name_artist]}\n" +
        "                            </el-tag>                                                        \n" +
        "                        </td>\n" +
        "                        <td style='width:200px;' align='center'>\n" +
        "                            <el-autocomplete\n" +
        "                              v-model.trim='query_actor_name'\n" +
        "                              :fetch-suggestions='queryArtist'\n" +
        "                              label='id_artist'\n" +
        "                              value-key='name_artist'\n" +
        "                              placeholder='主演名'\n" +
        "                              @select='actorSelected'\n" +
        "                            ></el-autocomplete>                            \n" +
        "                        </td>\n" +
        "                        <td style='width:80px;' align='center'><el-tag type='success'>{[selected_actor.name_artist]}</el-tag></td>\n" +
        "                        <td style='width:80px;' align='right'><el-button :disabled='selected_actor.id_artist==0' type='primary' @click='add_new_artist_to_media(2)'>关联</el-button> </td>\n" +
        "                    </tr>                    \n" +
        "                </table>              \n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='3' label='标记状态'>\n" +
        "                <el-switch\n" +
        "                  style='display: block'\n" +
        "                  v-model='media_info.tag'\n" +
        "                  :active-value='1'\n" +
        "                  :inactive-value='0'                  \n" +
        "                  active-color='#13ce66'\n" +
        "                  inactive-color='#ff4949'\n" +
        "                  active-text='已标记'\n" +
        "                  inactive-text='未标记'>\n" +
        "                </el-switch>\n" +
        "            </el-descriptions-item>            \n" +
        "            <el-descriptions-item span='3' label=''>\n" +
        "                <el-button type='success' @click='submit_modify_media'>提&nbsp;&nbsp;交</el-button>\n" +
        "            </el-descriptions-item>\n" +
        "        </el-descriptions>\n" +
        "        <el-dialog title='电影信息抓取' width='98%' @opened='refresh_movie_info' :append-to-body='true' :visible.sync='movie_info_visibility'>\n" +
        "\n" +
        "        </el-dialog>\n" +
        "</el-dialog>",
    delimiters: ["{[", "]}"], // 可自定义符号
    data(){
        return{
            media_info:cloneObject(dummy_media),
            query_director_name:'',
            selected_director:cloneObject(dummy_artist),
            query_actor_name:'',
            selected_actor:cloneObject(dummy_artist),
            movie_info_visibility:false
        }
    },
    props: {
        visibilit_dict:{
            type:Object,
            default: function(){return {show:false}}
        },
        src_media_info:{
            type:Object,
            default: function(){return cloneObject(dummy_media)}
        },
        region_list:{
            type:Array,
            default: function(){return []}
        },
        category_list:{
            type:Array,
            default: function(){return []}
        },
        modify_callback:{
            type:Function,
            default: function(){return function (){}}
        },

    },
    methods:{
        refresh_media:function (){
            this.media_info = cloneObject(this.src_media_info)
            let get_media_url='/media/get_media_ajax/?r={0}'.format(Math.random());
            let post_obj = this.src_media_info
            let that = this
            let get_media_callback = function (data){
                hideMask()
                that.media_info = data.MEDIA_INFO
            }
            send_post_json_ajax(get_media_url,post_obj,'读媒体详情',get_media_callback)
        },
        open_douban_info:function (){
            this.movie_info_visibility=true
        },
        refresh_movie_info:function (){
            //        "                <el-button  v-if='media_info.douban_id>0' icon='el-icon-info' @click='open_douban_info' ></el-button>\n" +
            let get_media_info_url= '/douban/get_movie_info_from_douban_ajax/?r={0}'.format(Math.random());
                //'https://movie.douban.com/subject/{0}/'.format(this.media_info.douban_id);
            let post_obj = new Object()
            post_obj.douban_id = this.media_info.douban_id
            let that = this
            let get_media_callback = function (data){
                console.log(data)
                hideMask()
            }
            send_post_json_ajax(get_media_info_url,post_obj,'读媒体详情',get_media_callback)
        },
        submit_modify_media:function (){
            let modify_media_url='/media/modify_media_ajax/?r={0}'.format(Math.random());
            let post_obj = this.media_info
            let that = this
            let modify_media_callback = function (data){
                hideMask()
                that.visibilit_dict.show = false
                that.modify_callback()
            }
            send_post_json_ajax(modify_media_url,post_obj,'修改媒体',modify_media_callback)
        },
        queryArtist:function (str,cb){
            let query_artist_url='/media/filter_artist_ajax/?r={0}'.format(Math.random());
            let post_obj = new Object()
            post_obj.keyword = str
            let that = this
            let modify_media_callback = function (data){
                hideMask()
                cb(data.ARTIST_LIST)
            }
            send_post_json_ajax(query_artist_url,post_obj,'查询导演',modify_media_callback)
        },
        directorSelected:function (src_name){
            this.selected_director = src_name
            this.query_director_name = ''
        },
        actorSelected:function (src_name){
            this.selected_actor = src_name
            this.query_actor_name = ''
        },

        add_new_artist_to_media:function (type_rs){
            let query_artist_url='/media/add_artist_to_media_ajax/?r={0}'.format(Math.random());
            let post_obj = new Object()
            post_obj.id_media = this.media_info.id_media
            post_obj.id_artist = type_rs==1 ? this.selected_director.id_artist :this.selected_actor.id_artist
            post_obj.type_rs = type_rs
            let that = this
            let modify_media_callback = function (data){
                hideMask()
                that.selected_director = cloneObject(dummy_artist)
                that.selected_actor = cloneObject(dummy_artist)
                if(type_rs==1){ //导演
                    that.media_info.directors = data.ARTIST_LIST
                }else{
                    that.media_info.actors = data.ARTIST_LIST
                }
                //that.refresh_media()
            }
            send_post_json_ajax(query_artist_url,post_obj,'为作品关联演职员',modify_media_callback)
            this.selected_director = cloneObject(dummy_artist)
        },
        remove_artist:function (id_artist,type){
            let query_artist_url='/media/remove_artist_from_media_ajax/?r={0}'.format(Math.random());
            let post_obj = new Object()
            post_obj.id_media = this.media_info.id_media
            post_obj.id_artist = id_artist
            post_obj.type_rs = type
            let that = this
            let modify_media_callback = function (data){
                hideMask()
                if(type==1){ //导演
                    that.media_info.directors = data.ARTIST_LIST
                }else{
                    that.media_info.actors = data.ARTIST_LIST
                }
                //that.refresh_media()
            }
            send_post_json_ajax(query_artist_url,post_obj,'取消演职员关联',modify_media_callback)
        }
    }
})
