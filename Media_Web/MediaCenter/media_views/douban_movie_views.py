
from django.http import JsonResponse
from MediaCenter.media_views.ajax_wraper import portal_check
import urllib.request
import urllib.parse
from urllib.parse import urlparse
from bs4 import BeautifulSoup


def get_movie_info_from_douban_ajax(request_param):
    @portal_check
    def biz_view(req,params):
        id_media = params['douban_id']
        herders = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 6.1;WOW64) AppleWebKit/537.36 (KHTML,like GeCKO) Chrome/45.0.2454.85 Safari/537.36 115Broswer/6.0.3',
            'Referer': 'https://movie.douban.com/',
            'Connection': 'keep-alive'}
        url = 'https://movie.douban.com/subject/%d/' % id_media;
        req = urllib.request.Request(url, headers=herders)
        response = urllib.request.urlopen(req)
        html = response.read().decode('utf8')
        print(html)
        soup = BeautifulSoup(html, 'lxml')
        content_node = soup.find('div',attrs={'id':'content'})
        name_node = content_node.find('span',attrs={'property':'v:itemreviewed'})
        print(name_node)
        return JsonResponse({'AJAX_RESULT': True})
    return biz_view(request_param)
