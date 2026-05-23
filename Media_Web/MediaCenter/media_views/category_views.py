
from MediaCenter.models import category_mdl
from django.http import JsonResponse


def list_category_ajax(request):
    try:
        all_category_list = category_mdl.objects.all()
        all_category_dict_list = []
        for buf_d in all_category_list:
            buf_d_p = buf_d.to_category_dict()
            all_category_dict_list.append(buf_d_p)
        return JsonResponse({'AJAX_RESULT': True, "CATEGORY_LIST": all_category_dict_list})
    except Exception as e:
        return JsonResponse({'AJAX_RESULT': False, 'Err_Msg': e.__str__()})