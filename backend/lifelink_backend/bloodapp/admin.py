from django.contrib import admin
from .models import Donor, Hospital, BloodBank, EmergencyRequest


@admin.register(Donor)
class DonorAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "blood_group",
        "area"
    )


@admin.register(Hospital)
class HospitalAdmin(admin.ModelAdmin):
    list_display = (
        "hospital_name",
        "email",
        "phone"
    )


@admin.register(BloodBank)
class BloodBankAdmin(admin.ModelAdmin):
    list_display = (
        "bloodbank_name",
        "email",
        "phone"
    )


@admin.register(EmergencyRequest)
class EmergencyRequestAdmin(admin.ModelAdmin):
    list_display = (
        "patient_name",
        "blood_group",
        "units",
        "hospital",
        "urgency"
    )