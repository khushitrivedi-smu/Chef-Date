from django.contrib import admin

from .admin_forms import BookingAdminForm
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    form = BookingAdminForm
    list_display = ('id', 'customer_name', 'event_at', 'guest_count', 'status', 'assigned_chef')
    list_filter = ('status', 'event_at')
    list_select_related = ('assigned_chef',)
    ordering = ('-status', 'event_at', 'id')
    readonly_fields = ('preferred_chef',)
    fieldsets = (
        ('Assignment', {
            'fields': ('status', 'preferred_chef', 'assigned_chef'),
            'description': 'Check chef availability before confirming the booking.',
        }),
        ('Event details', {
            'fields': ('event_address', 'event_at', 'guest_count', 'cuisine_type', 'allergy_notes'),
        }),
        ('Contact details', {'fields': ('customer_name', 'customer_email', 'customer_phone')}),
    )
# VA
