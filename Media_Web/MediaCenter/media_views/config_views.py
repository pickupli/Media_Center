
from MediaCenter.models import base_path_mdl,media_mdl,media_rs_category_mdl,media_rs_region_mbl
from django.http import JsonResponse
from MediaCenter.media_views.ajax_wraper import portal_check
import os

def list_base_path_ajax(request):
    try:
        all_path_list = base_path_mdl.objects.all()
        all_path_dict_list = []
        for buf_d in all_path_list:
            buf_d_p =buf_d.to_base_path_dict()
            all_path_dict_list.append(buf_d_p)
        return JsonResponse({'AJAX_RESULT': True, "BASE_PATH_LIST": all_path_dict_list})
    except Exception as e:
        return JsonResponse({'AJAX_RESULT': False, 'Err_Msg': e.__str__()})


def new_base_path_ajax(request):
    @portal_check
    def biz_view(req,params):
        new_base_path = params['new_base_path']
        new_base_memo = params['new_base_memo']
        base_path_mdl.objects.create(
            base_path = new_base_path,
            comment_path = new_base_memo
        )
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def modify_base_path_ajax(request):
    @portal_check
    def biz_view(req,params):
        target_base_path = base_path_mdl.objects.get(id_base_path=params['id_base_path'])
        target_base_path.base_path = params['base_path']
        target_base_path.comment_path = params['comment_path']
        target_base_path.save_base()
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def del_base_path_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_path = params['id_path']
        base_path_mdl.objects.filter(id_base_path=id_path).delete()
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def browse_base_path_ajax(request):
    @portal_check
    def biz_view(req,params):
        base_path = params['base_path']
        deep_browse_dir(base_path,base_path)
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


default_region_id = 1
default_category_id = 1


def deep_browse_dir(base_path,path):
    allowed_media = [ 'wma', 'm3u', 'wav', 'mp4', 'mkv', 'rmvb', 'mpg', 'avi', 'iso', 'mov', 'vob','flv','rm']
    for dir in os.listdir(path):
        dir = os.path.join(path, dir)
        # 判断当前目录是否为文件夹
        if os.path.isdir(dir):
            if dir.endswith('BDMV'):
                relative_path = dir.replace(base_path, '')
                video_name = relative_path.replace(os.sep+'BDMV','').replace(os.sep+'BDMV','')
                video_name_start_index = video_name.rfind(os.sep)+1
                video_name = video_name[video_name_start_index:len(video_name)]
                try:
                    new_media = media_mdl.objects.create(
                        name_media=video_name,
                        e_name_media=video_name,
                        base_path=base_path,
                        path_media=relative_path,
                        file_name_media=video_name,
                        create_year=0,
                        tag=0,
                        media_index_txt=video_name
                    )
                    media_rs_category_mdl.objects.create(
                        media_id=new_media,
                        category_id_id=default_category_id
                    )
                    media_rs_region_mbl.objects.create(
                        media_id=new_media,
                        region_id_id=default_region_id
                    )
                except Exception as e:
                    pass
            else:
                deep_browse_dir(base_path,dir)
        else:
            media_size = 0
            try:
                media_file_info = os.stat(dir)
                media_size = media_file_info.st_size
            except:
                print('ERROR PATH:',dir)
                return
            relative_path = dir.replace(base_path,'')
            dot_pos = relative_path.rfind('.')
            if dot_pos < 0:
                return
            suffix = relative_path[dot_pos+1:len(relative_path)].lower()
            file_name_sindex = relative_path.rfind(os.sep)
            video_name = relative_path[file_name_sindex + 1:dot_pos]

            if allowed_media.__contains__(suffix) and (not video_name.lower().__contains__('sample')) :
                relative_path = relative_path[0:file_name_sindex]
                try:
                    new_media= media_mdl.objects.create(
                        name_media=video_name,
                        e_name_media=video_name,
                        base_path=base_path,
                        path_media=relative_path,
                        file_name_media=video_name+'.'+suffix,
                        create_year=0,
                        tag=0,
                        size_media = media_size,
                        media_index_txt = video_name
                    )
                    media_rs_category_mdl.objects.create(
                        media_id=new_media,
                        category_id_id=default_category_id
                    )
                    media_rs_region_mbl.objects.create(
                        media_id=new_media,
                        region_id_id=default_region_id
                    )
                except Exception as e:
                    pass
