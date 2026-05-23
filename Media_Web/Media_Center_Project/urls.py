"""Media_Center_Project URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from MediaCenter import views
from MediaCenter.media_views import region_views
from MediaCenter.media_views import category_views
from MediaCenter.media_views import config_views
from MediaCenter.media_views import media_views
from MediaCenter.media_views import artist_views
from MediaCenter.media_views import douban_movie_views



urlpatterns = [
    path('favicon.ico', views.show_icon),
    path('admin/', admin.site.urls),
    path('', views.media_home),
    path('media/list_base_path_ajax/', config_views.list_base_path_ajax),
    path('media/new_base_path_ajax/', config_views.new_base_path_ajax),
    path('media/del_base_path_ajax/', config_views.del_base_path_ajax),
    path('media/modify_base_path_ajax/', config_views.modify_base_path_ajax),
    path('media/browse_base_path_ajax/', config_views.browse_base_path_ajax),


    path('media/list_region_ajax/', region_views.list_region_ajax),
    path('media/list_category_ajax/', category_views.list_category_ajax),

    path('media/get_media_ajax/', media_views.get_media_ajax),
    path('media/list_media_ajax/', media_views.list_media_ajax),
    path('media/del_media_ajax/', media_views.del_media_ajax),
    path('media/modify_media_ajax/', media_views.modify_media_ajax),
    path('media/get_media_refreshing_index_ajax/', media_views.get_media_refreshing_index_ajax),
    path('media/freshing_media_index_ajax/', media_views.freshing_media_index_ajax),

    path('media/list_artist_ajax/', artist_views.list_artist_ajax),
    path('media/filter_artist_ajax/', artist_views.filter_artist_ajax),

    path('media/add_artist_ajax/', artist_views.add_artist_ajax),
    path('media/modify_artist_ajax/', artist_views.modify_artist_ajax),
    path('media/del_artist_ajax/', artist_views.del_artist_ajax),

    path('media/add_artist_to_media_ajax/', artist_views.add_artist_to_media_ajax),
    path('media/remove_artist_from_media_ajax/', artist_views.remove_artist_from_media_ajax),
    path('douban/get_movie_info_from_douban_ajax/', douban_movie_views.get_movie_info_from_douban_ajax),
]
