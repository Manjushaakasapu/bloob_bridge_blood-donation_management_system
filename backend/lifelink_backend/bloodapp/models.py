from django.db import models
import random

class Donor(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    age = models.IntegerField()
    blood_group = models.CharField(max_length=5)
    area = models.CharField(max_length=100)
    password = models.CharField(max_length=255, null=True, blank=True)
    def __str__(self):
        return self.name


class BloodBank(models.Model):
    bloodbank_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    address = models.TextField()
    password = models.CharField(max_length=255, null=True, blank=True)
    def __str__(self):
        return self.bloodbank_name


class Hospital(models.Model):
    hospital_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    address = models.TextField()
    password = models.CharField(max_length=255, null=True, blank=True)    
    def __str__(self):
        return self.hospital_name
    

class EmergencyRequest(models.Model):
    patient_name = models.CharField(max_length=100)
    blood_group = models.CharField(max_length=5)
    units = models.IntegerField()
    hospital = models.CharField(max_length=100)
    contact = models.CharField(max_length=15)
    urgency = models.CharField(max_length=20)

    def __str__(self):
        return self.patient_name
    
def generate_donor_id():
    return "LL-" + str(random.randint(10000, 99999))


class BecomeDonor(models.Model):

    donor_id = models.CharField(
    max_length=20,
    default=generate_donor_id
)

    name = models.CharField(max_length=100)
    email = models.EmailField()
    age = models.IntegerField()
    blood_group = models.CharField(max_length=5)
    area = models.CharField(max_length=100)
    hospital = models.CharField(max_length=100)
    donation_date = models.DateField()

    def __str__(self):
        return self.name








    

class DonationSlot(models.Model):

    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Confirmed", "Confirmed"),
        ("Rejected", "Rejected"),
    ]

    donor = models.ForeignKey(
        Donor,
        on_delete=models.CASCADE
    )

    hospital = models.ForeignKey(
        Hospital,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    bloodbank = models.ForeignKey(
        BloodBank,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    date = models.DateField()
    time = models.TimeField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)