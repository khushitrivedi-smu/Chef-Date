from django import forms

from .models import Booking, BookingStatus


class BookingAdminForm(forms.ModelForm):
    class Meta:
        model = Booking
        fields = '__all__'

    def clean(self):
        original_status = self.instance.status
        cleaned_data = super().clean()
        if (
            cleaned_data.get('status') == BookingStatus.CONFIRMED
            and not cleaned_data.get('assigned_chef')
            and (original_status != BookingStatus.CONFIRMED or 'assigned_chef' in self.changed_data)
            and 'assigned_chef' not in self.errors
        ):
            self.add_error('assigned_chef', 'Assign a chef before confirming this booking.')
        return cleaned_data
