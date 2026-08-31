from django.shortcuts import render, redirect
from .models import Student


def home(request):
    return render(request, "home.html")


def submit_form(request):
    if request.method == "POST":

        name = request.POST.get("name")
        email = request.POST.get("email")
        phone = request.POST.get("phone")
        roll_no = request.POST.get("roll_no")
        branch = request.POST.get("branch")
        year = request.POST.get("year")

        Student.objects.create(
            name=name,
            email=email,
            phone=phone,
            roll_no=roll_no,
            branch=branch,
            year=year
        )

        return render(request, "home.html", {
            "success": "Student registered successfully!"
        })

    return redirect("home")