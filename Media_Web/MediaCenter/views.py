from django.shortcuts import render
from django.http import HttpResponse
from Media_Center_Project import settings


def media_home(request):
    # 读出所有论坛列表
    return render(request, 'media_center_home.html')


def show_icon(request):
    ico_path = settings.BASE_DIR.joinpath(settings.STATIC_ROOT).joinpath('image/video.ico')
    file_one = open(ico_path, "rb")
    return HttpResponse(file_one.read(), content_type='image/jpg')
