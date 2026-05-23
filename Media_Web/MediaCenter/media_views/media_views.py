
from MediaCenter.models import media_mdl, media_rs_artist_mdl ,media_rs_category_mdl ,media_rs_region_mbl
from django.http import JsonResponse
from MediaCenter.media_views.ajax_wraper import portal_check
import os
from django.db.models.query import Q


def get_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_media = params['id_media']
        media_b = media_mdl.objects.get(id_media=id_media)
        return JsonResponse({'AJAX_RESULT': True, "MEDIA_INFO": media_b.to_media_dict()})
    return biz_view(request)


def list_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        page_size = params['page_size']
        page_num = params['page_num']
        start_index = page_size*(page_num-1)
        region_list = params['region_list']
        category_list = params['category_list']
        year_list = params['year_list']
        tag_list = params['tag_list']
        keyword = params['keyword']
        region_str = ""
        for buf_i in range(len(region_list)):
            if buf_i == len(region_list)-1:
                region_str += str(region_list[buf_i])
            else:
                region_str += str(region_list[buf_i])+','

        category_str = ""
        for buf_i in range(len(category_list)):
            if buf_i == len(category_list)-1:
                category_str += str(category_list[buf_i])
            else:
                category_str += str(category_list[buf_i])+','

        tag_str = ""
        for buf_i in range(len(tag_list)):
            if buf_i == len(tag_list)-1:
                tag_str += str(tag_list[buf_i])
            else:
                tag_str += str(tag_list[buf_i])+','

        year_str = ""
        for buf_i in range(len(year_list)):
            if buf_i == len(year_list)-1:
                year_str += "(create_year >= %d AND create_year<= %d) " % (year_list[buf_i]['span'][0],year_list[buf_i]['span'][1])
            else:
                year_str += "(create_year >= %d AND create_year<= %d) OR " % (year_list[buf_i]['span'][0],year_list[buf_i]['span'][1])

        where_sql = " ('media_tbl'.'id_media' IN ( select media_id from media_rs_region_tbl where region_id in(%s) ) \n" % region_str
        where_sql += " AND 'media_tbl'.'id_media' IN (select media_id from media_rs_category_tbl where category_id in(%s)) \n" % category_str
        where_sql += " AND 'media_tbl'.'tag' IN (%s) \n" % tag_str
        where_sql += " AND (%s) \n" % year_str
        where_sql += " AND 'media_tbl'.'media_index_txt' like '%"+keyword+"%' ) \n"
        base_sql = "SELECT *  FROM 'media_tbl' WHERE \n" + where_sql
        base_sql += " ORDER BY 'media_tbl'.'name_media' , 'media_tbl'.'id_media' ASC  LIMIT %d OFFSET %d " % (page_size,start_index)
        count_sql = "SELECT id_media,count(id_media)  total_count  FROM 'media_tbl' WHERE \n" + where_sql
        media_list = media_mdl.objects.raw(base_sql)
        total_size = list(media_mdl.objects.raw(count_sql))[0].total_count
        media_dict_list = []
        for buf_d in media_list:
            buf_d_p = buf_d.to_media_dict()
            media_dict_list.append(buf_d_p)
        return JsonResponse({'AJAX_RESULT': True, "MEDIA_LIST": media_dict_list,'total_size':total_size})
    return biz_view(request)


def list_media_ajax_bak(request):
    @portal_check
    def biz_view(req,params):
        page_size = params['page_size']
        page_num = params['page_num']
        start_index = page_size*(page_num-1)

        region_list = params['region_list']
        category_list = params['category_list']
        year_list = params['year_list']
        tag_list = params['tag_list']
        keyword = params['keyword']

        region_media_ids = []
        region_media_id_list = media_rs_region_mbl.objects.filter(region_id__in=region_list).values_list('media_id',flat=True)
        for buf_m in region_media_id_list:
            region_media_ids.append(buf_m)
        region_filter = Q(id_media__in = region_media_ids)

        category_media_ids = []
        category_media_id_list = media_rs_category_mdl.objects.filter(category_id__in=category_list).values_list('media_id',flat=True)
        for buf_m in category_media_id_list:
            category_media_ids.append(buf_m)
        category_filter = Q(id_media__in = category_media_ids)

        #年代过滤器 {'caption': '50年之前', 'span': [1900, 1950]}
        year_filter = Q()
        for buf_y_span in year_list:
            year_filter = Q(year_filter |( Q(create_year__gte=buf_y_span['span'][0]) &Q(create_year__lte=buf_y_span['span'][1])))

        tag_filter = Q(tag__in=tag_list)

        keyword_filter = Q(media_index_txt__contains=keyword)

        #media_list = media_mdl.objects.filter(region_filter)
        #media_list = media_list.filter(category_filter)
        #media_list = media_list.filter(category_filter).filter(tag_filter & year_filter & keyword_filter).order_by('name_media')[start_index:start_index + page_size]

        media_list = media_mdl.objects.select_related('id_media__media_id').filter(region_rs_media_id__region_id__in=region_list)

        #media_list = media_mdl.objects.filter(region_filter & category_filter& tag_filter & year_filter & keyword_filter).order_by('name_media')[start_index:start_index+page_size]
        #total_size = media_mdl.objects.filter(region_filter & category_filter & tag_filter & year_filter & keyword_filter).count()
        total_size = 100
        media_dict_list = []
        for buf_d in media_list:
            buf_d_p = buf_d.to_media_dict()
            media_dict_list.append(buf_d_p)
        return JsonResponse({'AJAX_RESULT': True, "MEDIA_LIST": media_dict_list,'total_size':total_size})
    return biz_view(request)


def del_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_media = params['id_media']
        # 先删除关联关系
        media_rs_artist_mdl.objects.filter(media_id_id=id_media).delete()
        media_rs_category_mdl.objects.filter(media_id_id=id_media).delete()
        media_rs_region_mbl.objects.filter(media_id_id=id_media).delete()
        media_mdl.objects.get(id_media=id_media).delete()
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


def modify_media_ajax(request):
    @portal_check
    def biz_view(req,params):
        id_media = params['id_media']
        name_media = params['name_media']
        e_name_media = params['e_name_media']
        path_media = params['path_media']
        size_media = params['size_media']
        file_name_media = params['file_name_media']
        desc = params['desc']
        tag = params['tag']
        create_year = params['create_year']
        media_format = params['media_format']
        douban_id = params['douban_id']

        target_media = media_mdl.objects.get(id_media=id_media)
        target_media.name_media = name_media
        target_media.e_name_media = e_name_media
        target_media.path_media = path_media
        target_media.file_name_media = file_name_media
        target_media.desc = desc
        target_media.create_year = create_year
        target_media.tag = tag
        target_media.media_format = media_format
        target_media.size_media = size_media
        target_media.douban_id = douban_id

        target_media.save()
        recal_media_index(target_media)
        if len(params['region_ids']) == 0:
            raise Exception('起码要属于某一个地区')

        if len(params['category_ids']) == 0:
            raise Exception('起码要属于某一个分类')

        media_rs_category_mdl.objects.filter(media_id_id=id_media).delete()
        for buf_c in params['category_ids']:
            media_rs_category_mdl.objects.create(
                media_id_id = id_media,
                category_id_id = buf_c
            )
        media_rs_region_mbl.objects.filter(media_id_id=id_media).delete()
        for buf_r in params['region_ids']:
            media_rs_region_mbl.objects.create(
                media_id_id = id_media,
                region_id_id = buf_r
            )
        recal_media_index(target_media)
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request)


# 重新计算查询用索引
def recal_media_index(media_info):
    media_dict = media_info.to_media_dict()
    actors = media_dict['actors']
    directors = media_dict['directors']
    actor_txt = ''
    for buf_a in actors:
        actor_txt += buf_a['name_artist']+' '+buf_a['e_name_artist'] + ''
    director_txt = ''
    for buf_a in directors:
        director_txt += buf_a['name_artist']+' '+buf_a['e_name_artist'] + ''
    media_info.media_index_txt = "%s %s %s %s %s %s %s" % (str(media_info.name_media), str(media_info.e_name_media), str(media_info.file_name_media), str(media_info.desc), str(actor_txt), str(director_txt),media_info.path_media)
    media_info.save()


freshing_media_index_indicator = 0

import threading
class freshing_media_index_thread(threading.Thread):
    def run(self):
        global freshing_media_index_indicator
        all_media_list = media_mdl.objects.all()
        for buf_m in all_media_list:
            freshing_media_index_indicator += 1
            recal_media_index(buf_m)
        freshing_media_index_indicator = 0


def freshing_media_index_ajax(request):
    global freshing_media_index_indicator
    if freshing_media_index_indicator>0:
        return JsonResponse({'AJAX_RESULT': True, 'index':freshing_media_index_indicator})
    else:
        freshing_thread = freshing_media_index_thread()
        freshing_thread.start()
        return JsonResponse({'AJAX_RESULT': True, 'index':1})


def get_media_refreshing_index_ajax(request):
    return JsonResponse({'AJAX_RESULT': True, 'index':freshing_media_index_indicator})
