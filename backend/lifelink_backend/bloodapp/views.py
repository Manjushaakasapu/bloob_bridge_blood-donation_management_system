from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.hashers import make_password, check_password

from django.core.mail import send_mail
from .models import Donor
from .models import DonationSlot
from .serializers import EmergencyRequestSerializer
from .models import Donor, Hospital, BloodBank
from .serializers import (
    DonorSerializer,
    HospitalSerializer,
    BloodBankSerializer,
    BecomeDonorSerializer,
    DonationSlotSerializer
)
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['POST'])
def register_donor(request):

    data = request.data.copy()

    if request.data.get("password"):
        data["password"] = make_password(
            request.data.get("password")
        )

    serializer = DonorSerializer(data=data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    print("DONOR ERROR:", serializer.errors)
    return Response(serializer.errors, status=400)


@api_view(['POST'])
def register_hospital(request):

    data = request.data.copy()

    if request.data.get("password"):
        data["password"] = make_password(
            request.data.get("password")
        )

    serializer = HospitalSerializer(data=data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    print("HOSPITAL ERROR:", serializer.errors)
    return Response(serializer.errors, status=400)


@api_view(['POST'])
def register_bloodbank(request):

    data = request.data.copy()

    if request.data.get("password"):
        data["password"] = make_password(
            request.data.get("password")
        )

    serializer = BloodBankSerializer(data=data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    print("BLOODBANK ERROR:", serializer.errors)
    return Response(serializer.errors, status=400)


@api_view(['POST'])
def login_donor(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        donor = Donor.objects.get(email=email)

        if check_password(password, donor.password):
            return Response({
                "name": donor.name,
                "email": donor.email,
                "role": "donor"
            })

        return Response(
            {"error": "Invalid Password"},
            status=400
        )

    except Donor.DoesNotExist:
        return Response(
            {"error": "Donor Not Found"},
            status=404
        )


@api_view(['POST'])
def login_hospital(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        hospital = Hospital.objects.get(email=email)

        if check_password(password, hospital.password):
            return Response({
                "name": hospital.hospital_name,
                "email": hospital.email,
                "role": "hospital"
            })

        return Response(
            {"error": "Invalid Password"},
            status=400
        )

    except Hospital.DoesNotExist:
        return Response(
            {"error": "Hospital Not Found"},
            status=404
        )


@api_view(['POST'])
def login_bloodbank(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        bloodbank = BloodBank.objects.get(email=email)

        if check_password(password, bloodbank.password):
            return Response({
                "name": bloodbank.bloodbank_name,
                "email": bloodbank.email,
                "role": "bloodbank"
            })

        return Response(
            {"error": "Invalid Password"},
            status=400
        )

    except BloodBank.DoesNotExist:
        return Response(
            {"error": "Blood Bank Not Found"},
            status=404
        )
    
@api_view(['GET'])
def get_hospitals(request):

    hospitals = Hospital.objects.all()

    serializer = HospitalSerializer(
        hospitals,
        many=True
    )

    return Response(serializer.data)


@api_view(['GET'])
def get_bloodbanks(request):

    bloodbanks = BloodBank.objects.all()

    serializer = BloodBankSerializer(
        bloodbanks,
        many=True
    )

    return Response(serializer.data)

@api_view(['GET'])
def get_donors(request):

    donors = Donor.objects.all()

    serializer = DonorSerializer(
        donors,
        many=True
    )

    return Response(serializer.data)


@api_view(['POST'])
def become_donor(request):

    serializer = BecomeDonorSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


@api_view(['POST'])
def create_emergency(request):

    serializer = EmergencyRequestSerializer(
        data=request.data
    )

    if not serializer.is_valid():
        return Response(
            serializer.errors,
            status=400
        )

    emergency = serializer.save()

    donors = Donor.objects.exclude(
        email__isnull=True
    ).exclude(
        email=""
    )

    emails = [
        donor.email
        for donor in donors
    ]

    if emails:

        try:

            send_mail(
                subject="🚨 Emergency Blood Request",
                message=f"""
Emergency Blood Request

Patient Name: {emergency.patient_name}

Blood Group Needed: {emergency.blood_group}

Units Required: {emergency.units}

Hospital: {emergency.hospital}

Contact: {emergency.contact}

Urgency: {emergency.urgency}

Please donate if possible.
                """,
                from_email="manjushaakasapu0@gmail.com",
                recipient_list=emails,
                fail_silently=False
            )

            email_status = "Emergency alert sent to all donors"

        except Exception as e:

            print("EMAIL ERROR:", e)

            email_status = "Emergency request saved, but email could not be sent"

    else:

        email_status = "Emergency request saved, but no donor emails found"

    return Response(
        {
            "message": "Emergency Request Created Successfully",
            "email_status": email_status,
            "data": serializer.data
        },
        status=201
    )


@api_view(['DELETE'])
def delete_donor(request, id):

    try:
        donor = Donor.objects.get(id=id)
        donor.delete()

        return Response(
            {"message": "Donor Deleted Successfully"},
            status=200
        )

    except Donor.DoesNotExist:

        return Response(
            {"error": "Donor Not Found"},
            status=404
        )























@api_view(['POST'])
def book_donation_slot(request):

    donor_id = request.data.get("donor")
    hospital_id = request.data.get("hospital")
    bloodbank_id = request.data.get("bloodbank")
    date = request.data.get("date")
    time = request.data.get("time")

    try:

        donor = Donor.objects.get(id=donor_id)

        hospital = None
        bloodbank = None

        if hospital_id:
            hospital = Hospital.objects.get(id=hospital_id)

        if bloodbank_id:
            bloodbank = BloodBank.objects.get(id=bloodbank_id)

        booking = DonationSlot.objects.create(
            donor=donor,
            hospital=hospital,
            bloodbank=bloodbank,
            date=date,
            time=time,
            status="Pending"
        )

        serializer = DonationSlotSerializer(booking)

        return Response(
            serializer.data,
            status=201
        )

    except Donor.DoesNotExist:
        return Response(
            {"error": "Donor not found"},
            status=404
        )

    except Hospital.DoesNotExist:
        return Response(
            {"error": "Hospital not found"},
            status=404
        )

    except BloodBank.DoesNotExist:
        return Response(
            {"error": "Blood Bank not found"},
            status=404
        )