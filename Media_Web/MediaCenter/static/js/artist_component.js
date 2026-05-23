Vue.component('artist-component', {
    template:
        "<el-dialog title='' width='98%' @opened='refresh_artist' :visible.sync='visibility_dict.show'>\n" +
        "    <template slot='title'>\n" +
        "        演职员列表  <span style='width:200px;background:red;'><el-input  style='width:200px;' size='medium' suffix-icon='el-icon-user' @change='refresh_artist' v-model.trim='artist_name'  /></span>\n" +
        "    </template>\n" +
        "    <div>\n" +
        "        <el-table :data='artist_list' border>\n" +
        "            <el-table-column property='name_artist' label='中文名' width='250'></el-table-column>\n" +
        "            <el-table-column property='e_name_artist' label='英文名' ></el-table-column>\n" +
        "            <el-table-column property='gender_name_artist'   width='80' label='性别'></el-table-column>\n" +
        "            <el-table-column  label='操作' width='260px' label-style='background:yellow;' align='right'  >\n" +
        "                <template slot='header' slot-scope='scope'>\n" +
        "                    <el-button type='primary' size='mini' style='float: right;' @click='show_new_artist_dialog' >新增</el-button>\n" +
        "                </template>\n" +
        "                <template slot-scope='scope'>\n" +
        "                    <el-button type='primary' size='mini' @click='show_modify_artist_dialog(scope.row)'>编辑</el-button>\n" +
        "                    <el-button type='danger' size='mini' @click='del_artist(scope.row)'>删除</el-button>\n" +
        "                </template>\n" +
        "            </el-table-column>\n" +
        "        </el-table>\n" +
        "        <el-pagination background\n" +
        "              style='float:right;margin-top: 5px;'\n" +
        "              layout='total, prev, pager, next'\n" +
        "               @current-change='goto_page'\n" +
        "               @prev-click='goto_page'\n" +
        "               @next-click='goto_page'\n" +
        "               :page-size='page_size'\n" +
        "               :total='total_artist_size'>\n" +
        "        </el-pagination>\n" +
        "        <div class='clearfloat'></div>\n" +
        "    </div>\n" +
        "    <el-dialog title='新增演职员' width='500px' append-to-body @opened='clear_new_artist' :visible.sync='new_artist_visibility_dict.show'>\n" +
        "        <el-descriptions :column='1'  border>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;' content-style='width:250px;' label='中文名'>\n" +
        "                <el-input size='medium' v-model='new_artist_info.name_artist' placeholder='中文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;'  label='英文名'>\n" +
        "                <el-input size='medium' v-model='new_artist_info.e_name_artist' placeholder='英文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='2' label=''>\n" +
        "                <el-radio-group v-model='new_artist_info.gender_artist'>\n" +
        "                    <el-radio-button label='0'>男</el-radio-button>\n" +
        "                    <el-radio-button label='1'>女</el-radio-button>\n" +
        "                </el-radio-group>                \n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='2' label=''>\n" +
        "                <el-button type='success' @click='submit_new_artist'>提&nbsp;&nbsp;交</el-button>\n" +
        "            </el-descriptions-item>\n" +
        "        </el-descriptions>        \n" +
        "    </el-dialog>    \n" +
        "    <el-dialog title='编辑演职员' width='500px' append-to-body @opened='clear_new_artist' :visible.sync='modify_artist_visibility_dict.show'>\n" +
        "        <el-descriptions :column='1'  border>\n" +
        "            <el-descriptions-item label-style='align:right;width:100px;' content-style='width:250px;' label='中文名'>\n" +
        "                <el-input size='medium' v-model='modify_artist_info.name_artist' placeholder='中文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item label-style='align:right;'  label='英文名'>\n" +
        "                <el-input size='medium' v-model='modify_artist_info.e_name_artist' placeholder='英文名' ></el-input>\n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='2' label=''>\n" +
        "                <el-radio-group v-model='modify_artist_info.gender_artist'>\n" +
        "                    <el-radio-button label='0'>男</el-radio-button>\n" +
        "                    <el-radio-button label='1'>女</el-radio-button>\n" +
        "                </el-radio-group>                \n" +
        "            </el-descriptions-item>\n" +
        "            <el-descriptions-item span='2' label=''>\n" +
        "                <el-button type='success' @click='submit_modify_artist'>提&nbsp;&nbsp;交</el-button>\n" +
        "            </el-descriptions-item>\n" +
        "        </el-descriptions>        \n" +
        "    </el-dialog>    \n" +
        "</el-dialog>",

    delimiters: ["{[", "]}"], // 可自定义符号
    data(){
        return{
            artist_list:[],
            new_artist_visibility_dict:{show:false},
            new_artist_info:cloneObject(dummy_artist),
            modify_artist_visibility_dict:{show:false},
            modify_artist_info:cloneObject(dummy_artist),
            page_size:10,
            total_artist_size:0,
            artist_page_num:1,
            artist_name:'',
        }
    },
    props: {
        visibility_dict:{
            type:Object,
            default: function(){return {show:false}}
        },
    },
    methods:{
        refresh_artist:function (){
            let list_artist_url='/media/list_artist_ajax/?r={0}'.format(Math.random());
            let post_obj = new Object()
            post_obj.keyword = this.artist_name;
            post_obj.page_size = this.page_size;
            post_obj.page_num = this.artist_page_num
            let that = this
            let artist_list_callback = function (data){
                hideMask()
                that.artist_list = data.ARTIST_LIST
                that.total_artist_size = data.total_size
            }
            send_post_json_ajax(list_artist_url,post_obj,'读媒体详情',artist_list_callback)
        },
        goto_page:function (index){
            this.artist_page_num = index
            this.refresh_artist()
        },

        show_new_artist_dialog:function (){
            this.new_artist_visibility_dict.show = true
        },
        clear_new_artist:function (){
            this.new_artist_info = cloneObject(dummy_artist)
        },
        submit_new_artist:function (type){
            if(this.new_artist_info.name_artist.length==0){
                return
            }
            let add_artist_url='/media/add_artist_ajax/?r={0}'.format(Math.random());
            let post_obj = this.new_artist_info
            let that = this
            let add_artist_callback = function (data){
                hideMask()
                that.new_artist_visibility_dict.show = false
                that.refresh_artist()
            }
            send_post_json_ajax(add_artist_url,post_obj,'新增创作者',add_artist_callback)
        },
        show_modify_artist_dialog:function (src_artist){
            this.modify_artist_visibility_dict.show = true
            this.modify_artist_info = src_artist
        },
        submit_modify_artist:function (){
            if(this.modify_artist_info.name_artist.length==0){
                return
            }
            let modify_artist_url='/media/modify_artist_ajax/?r={0}'.format(Math.random());
            let post_obj = this.modify_artist_info
            let that = this
            let modify_artist_callback = function (data){
                hideMask()
                that.modify_artist_visibility_dict.show = false
                that.refresh_artist()
            }
            send_post_json_ajax(modify_artist_url,post_obj,'修改创作者',modify_artist_callback)
        },
        del_artist:function (src_artist){
            let del_artist_url='/media/del_artist_ajax/?r={0}'.format(Math.random());
            let post_obj = src_artist
            let that = this
            let del_artist_callback = function (data){
                hideMask()
                that.refresh_artist()
            }
            send_post_json_ajax(del_artist_url,post_obj,'修改媒体',del_artist_callback)
        },

    }
})
