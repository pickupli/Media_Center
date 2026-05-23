from django.contrib import admin
from MediaCenter.models import category_mdl,region_mdl


class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name_category', 'e_name_category')  # list
    fieldsets = (
        ['Main', {
            'fields': ('name_category', 'e_name_category'),
        }],
    )

class RegionAdmin(admin.ModelAdmin):
    list_display = ('name_region', 'e_name_region')  # list
    fieldsets = (
        ['Main', {
            'fields': ('name_region', 'e_name_region'),
        }],
    )


admin.site.register(category_mdl,CategoryAdmin)
admin.site.register(region_mdl,RegionAdmin)
