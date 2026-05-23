from django.db import models


class base_path_mdl(models.Model):
    id_base_path = models.AutoField(primary_key=True)
    base_path = models.TextField(unique=True)  # This field type is a guess.
    comment_path = models.TextField(blank=True, null=True)  # This field type is a guess.

    class Meta:
        managed = False
        db_table = 'base_path_tbl'

    def to_base_path_dict(self):
        base_dict = {
            'id_base_path': self.id_base_path,
            'base_path': self.base_path,
            'comment_path': self.comment_path,
        }
        return base_dict


class media_mdl(models.Model):
    id_media = models.AutoField(primary_key=True)
    name_media = models.TextField(unique=True)  # This field type is a guess.
    e_name_media = models.TextField(default='')  # This field type is a guess.
    base_path = models.TextField(default='')  # This field type is a guess.
    path_media = models.TextField(unique=True)  # This field type is a guess.
    file_name_media = models.TextField(default='')  # This field type is a guess.
    desc = models.TextField(default='')  # This field type is a guess.
    tag = models.IntegerField(default=0)
    actors = models.TextField(blank=True, null=True)  # This field type is a guess.
    director = models.TextField(blank=True, null=True)  # This field type is a guess.
    create_year = models.IntegerField(default=0)
    media_index_txt = models.TextField(default='')
    media_format = models.TextField(default='')
    size_media = models.IntegerField(default=0)
    douban_id = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'media_tbl'

    def to_media_dict(self):
        category_list = []
        category_id_list = []
        cats = media_rs_category_mdl.objects.filter(media_id_id=self.id_media)
        for buf_c in cats :
            category_list.append(buf_c.category_id.to_category_dict())
            category_id_list.append(buf_c.category_id_id)

        region_list = []
        region_id_list = []
        regs = media_rs_region_mbl.objects.filter(media_id_id=self.id_media)
        for buf_r in regs:
            region_list.append(buf_r.region_id.to_region_dict())
            region_id_list.append(buf_r.region_id_id)

        director_list = []
        diretors = media_rs_artist_mdl.objects.filter(media_id_id=self.id_media,type_rs=1)
        for buf_d in diretors:
            director_list.append(buf_d.artist_id.to_artist_dict())

        actor_list = []
        actors = media_rs_artist_mdl.objects.filter(media_id_id=self.id_media,type_rs=2)
        for buf_d in actors:
            actor_list.append(buf_d.artist_id.to_artist_dict())
        # 文件大小处理
        size_media_format = ''
        m_size_media = int(float(self.size_media/1000000)*100)/100
        g_size_media = int(float(self.size_media/1000000000)*100)/100
        if g_size_media>1 :
            size_media_format = format(g_size_media,',') + 'G'
        else:
            size_media_format = format(m_size_media,',') + 'M'

        media_dict = {
            'id_media': self.id_media,
            'name_media': self.name_media,
            'e_name_media': self.e_name_media,
            'base_path': self.base_path,
            'path_media': self.path_media,
            'file_name_media': self.file_name_media,
            'desc': self.desc,
            'tag': self.tag,
            'tag_name': '完成' if self.tag==1 else '未定',
            'create_year': self.create_year,
            'region_ids': region_id_list,
            'regions': region_list,
            'category_ids': category_id_list,
            'categorys': category_list,
            'directors':director_list,
            'actors': actor_list,
            'media_format': self.media_format,
            'size_media': self.size_media,
            'm_size_media': size_media_format,
            'douban_id': self.douban_id,
        }
        return media_dict


class artist_mdl(models.Model):
    id_artist = models.AutoField(primary_key=True)
    name_artist = models.TextField(blank=True, null=True)  # This field type is a guess.
    e_name_artist = models.TextField(default='')  # This field type is a guess.
    id_country = models.IntegerField(default=0)
    gender_artist = models.IntegerField(default=0)
    douban_id = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'artist_tbl'

    def to_artist_dict(self):
        artist_dict = {
            'id_artist': self.id_artist,
            'name_artist': self.name_artist,
            'e_name_artist': self.e_name_artist,
            'gender_artist': self.gender_artist,
            'gender_name_artist': '男' if self.gender_artist==0 else '女' ,
            'douban_id': self.douban_id,
        }
        return artist_dict


class category_mdl(models.Model):
    id_category = models.AutoField(primary_key=True)
    name_category = models.TextField(blank=True, null=True)  # This field type is a guess.
    e_name_category = models.TextField(blank=True, null=True)  # This field type is a guess.

    class Meta:
        managed = True
        db_table = 'category_tbl'

    def to_category_dict(self):
        region_dict = {
            'id_category': self.id_category,
            'name_category': self.name_category,
            'e_name_category': self.e_name_category,
        }
        return region_dict


class region_mdl(models.Model):
    id_region = models.AutoField(primary_key=True)
    name_region = models.TextField(blank=True, null=True)  # This field type is a guess.
    e_name_region = models.TextField(blank=True, null=True)  # This field type is a guess.

    class Meta:
        managed = True
        db_table = 'region_tbl'

    def to_region_dict(self):
        region_dict = {
            'id_region': self.id_region,
            'name_region': self.name_region,
            'e_name_region': self.e_name_region,
        }
        return region_dict


class media_rs_artist_mdl(models.Model):
    id_rs = models.AutoField(primary_key=True)
    media_id = models.ForeignKey('media_mdl', models.DO_NOTHING, db_column='media_id', related_name='artist_rs_media_id')
    artist_id = models.ForeignKey('artist_mdl', models.DO_NOTHING, db_column='artist_id', related_name='media_rs_artist_id')
    type_rs = models.IntegerField(default=0)

    desc = models.TextField(blank=True, null=True)  # This field type is a guess.

    class Meta:
        managed = False
        db_table = 'media_rs_artist_tbl'


class media_rs_category_mdl(models.Model):
    id_rs = models.AutoField(primary_key=True)
    media_id = models.ForeignKey('media_mdl', models.DO_NOTHING, db_column='media_id', related_name='category_rs_media_id')
    category_id = models.ForeignKey('category_mdl', models.DO_NOTHING, db_column='category_id', related_name='media_rs_category_id')

    class Meta:
        managed = False
        db_table = 'media_rs_category_tbl'


class media_rs_region_mbl(models.Model):
    id_rs = models.AutoField(primary_key=True)
    media_id = models.ForeignKey('media_mdl', models.DO_NOTHING, db_column='media_id', related_name='region_rs_media_id')
    region_id = models.ForeignKey('region_mdl', models.DO_NOTHING, db_column='region_id', related_name='media_rs_region_id')
    desc = models.TextField(blank=True, null=True)  # This field type is a guess.

    class Meta:
        managed = False
        db_table = 'media_rs_region_tbl'
