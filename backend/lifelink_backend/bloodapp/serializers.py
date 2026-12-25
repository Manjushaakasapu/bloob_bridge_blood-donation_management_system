from rest_framework import serializers
from .models import (
    Donor,
    Hospital,
    BloodBank,
    EmergencyRequest,
    BecomeDonor, 
    DonationSlot
)
class DonorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Donor
        fields = "__all__"
        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }
class HospitalSerializer(serializers.ModelSerializer):

    class Meta:
        model = Hospital
        fields = "__all__"
        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }
class BloodBankSerializer(serializers.ModelSerializer):

    class Meta:
        model = BloodBank
        fields = "__all__"
        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }
class DonorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donor
        fields = "__all__"

class EmergencyRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyRequest
        fields = "__all__"

class BecomeDonorSerializer(serializers.ModelSerializer):

    class Meta:
        model = BecomeDonor
        fields = "__all__"





class DonationSlotSerializer(serializers.ModelSerializer):

    donor_name = serializers.CharField(
        source="donor.name",
        read_only=True
    )

    hospital_name = serializers.CharField(
        source="hospital.hospital_name",
        read_only=True
    )

    bloodbank_name = serializers.CharField(
        source="bloodbank.bloodbank_name",
        read_only=True
    )

    class Meta:
        model = DonationSlot
        fields = "__all__"