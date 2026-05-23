
from MediaCenter.models import region_mdl
from django.http import JsonResponse


def list_region_ajax(request):
    try:
        all_region_list = region_mdl.objects.all()
        all_region_dict_list = []
        for buf_d in all_region_list:
            buf_d_p =buf_d.to_region_dict()
            all_region_dict_list.append(buf_d_p)
        return JsonResponse({'AJAX_RESULT': True, "REGION_LIST": all_region_dict_list})
    except Exception as e:
        return JsonResponse({'AJAX_RESULT': False, 'Err_Msg': e.__str__()})