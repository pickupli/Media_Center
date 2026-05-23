from django.http import JsonResponse
import json


# 前端装饰器
def portal_check(view_biz):
    def _portal_check(request):
        try:
            request_params={}
            try:
                request_params = json.loads(request.body.decode("utf-8"))
            except:
                pass
            return view_biz(request, request_params)
        except Exception as e:
            import traceback
            traceback.print_exc()
            print(e)
            return JsonResponse({'AJAX_RESULT':False,'ERR_MSG':e.__str__()})
    return _portal_check


def wrap_pager(total_size, page_size, page_num):
    return {"PAGER": [total_size,page_size,page_num]}
