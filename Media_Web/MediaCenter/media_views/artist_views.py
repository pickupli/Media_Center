
from MediaCenter.models import artist_mdl, media_rs_artist_mdl, media_mdl
from django.http import JsonResponse
from MediaCenter.media_views.ajax_wraper import portal_check
from MediaCenter.media_views import media_views


def filter_artist_ajax(request):
    @portal_check
    def biz_view(req,params):
        keyword = params['keyword']
        artist_list = artist_mdl.objects.filter(name_artist__contains=keyword)[0:20]
        artist_dict_list = []
        for buf_a in artist_list:
            buf_a_p = buf_a.to_artist_dict()
            artist_dict_list.append(buf_a_p)
        return JsonResponse({'AJAX_RESULT': True, "ARTIST_LIST": artist_dict_list})
    return biz_view(request)


def list_artist_ajax(request):
    @portal_check
    def biz_view(req,params):
        keyword = params['keyword']
        page_size = params['page_size']
        page_num = params['page_num']
        start_index = page_size*(page_num-1)
        if len(keyword)>0 :
            artist_list = artist_mdl.objects.filter(name_artist__contains=keyword)[start_index:start_index+page_size]
            total_size = artist_mdl.objects.filter(name_artist__contains=keyword).count()
        else:
            artist_list = artist_mdl.objects.all()[start_index:start_index+page_size]
            total_size = artist_mdl.objects.all().count()

        artist_dict_list = []
        for buf_a in artist_list:
            buf_a_p = buf_a.to_artist_dict()
            artist_dict_list.append(buf_a_p)
        return JsonResponse({'AJAX_RESULT': True, "ARTIST_LIST": artist_dict_list,'total_size':total_size})
    return biz_view(request)


def add_artist_ajax(request):
    @portal_check
    def biz_view(req,params):
        name_artist = params['name_artist']
        e_name_artist = params['e_name_artist']
        gender_artist = params['gender_artist']
        new_artist = artist_mdl.objects.create(
            name_artist=name_artist,
            e_name_artist=e_name_artist,
            gender_artist=gender_artist
        )
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def modify_artist_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_artist = params['id_artist']
        name_artist = params['name_artist']
        e_name_artist = params['e_name_artist']
        gender_artist = params['gender_artist']
        modify_artist = artist_mdl.objects.get(id_artist=id_artist)
        modify_artist.name_artist = name_artist
        modify_artist.e_name_artist = e_name_artist
        modify_artist.gender_artist = gender_artist
        modify_artist.save()

        rs_medias = media_rs_artist_mdl.objects.filter(artist_id_id=id_artist)
        for buf_m in rs_medias:
            media_views.recal_media_index(buf_m.media_id)
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def del_artist_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_artist = params['id_artist']
        modify_artist = artist_mdl.objects.get(id_artist=id_artist)
        modify_artist.delete()
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def add_artist_to_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_artist = params['id_artist']
        id_media = params['id_media']
        type_rs = params['type_rs']
        media_rs_artist_mdl.objects.create(
            media_id_id = id_media,
            artist_id_id = id_artist,
            type_rs = type_rs
        )
        target_media = media_mdl.objects.get(id_media=id_media)
        media_views.recal_media_index(target_media)

        artist_list = []
        artists = media_rs_artist_mdl.objects.filter(media_id_id=id_media,type_rs=type_rs)
        for buf_d in artists:
            artist_list.append(buf_d.artist_id.to_artist_dict())
        return JsonResponse({'AJAX_RESULT': True,'ARTIST_LIST':artist_list})
    return biz_view(request)


def remove_artist_from_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_artist = params['id_artist']
        id_media = params['id_media']
        type_rs = params['type_rs']
        target_rs = media_rs_artist_mdl.objects.get(
            media_id_id=id_media,
            artist_id_id=id_artist,
            type_rs=type_rs
        )
        target_rs.delete()
        target_media = media_mdl.objects.get(id_media=id_media)
        media_views.recal_media_index(target_media)
        artist_list = []
        artists = media_rs_artist_mdl.objects.filter(media_id_id=id_media,type_rs=type_rs)
        for buf_d in artists:
            artist_list.append(buf_d.artist_id.to_artist_dict())
        return JsonResponse({'AJAX_RESULT': True,'ARTIST_LIST':artist_list})
    return biz_view(request)

