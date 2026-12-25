from django.urls import path

from .views import (
    register_donor,
    register_hospital,
    register_bloodbank,
    login_donor,
    login_hospital,
    login_bloodbank,
    get_hospitals,
    get_bloodbanks,
    get_donors,
    become_donor,
    create_emergency,
    delete_donor,
    book_donation_slot,
)

urlpatterns = [

    path("register-donor/", register_donor),
    path("register-hospital/", register_hospital),
    path("register-bloodbank/", register_bloodbank),

    path("login-donor/", login_donor),
    path("login-hospital/", login_hospital),
    path("login-bloodbank/", login_bloodbank),

    path("hospitals/", get_hospitals),
    path("bloodbanks/", get_bloodbanks),
    path("donors/", get_donors),

    path("become-donor/", become_donor),

    path("emergency-request/", create_emergency),

    path("delete-donor/<int:id>/", delete_donor),
    path(
    "book-slot/",
    book_donation_slot
),
]