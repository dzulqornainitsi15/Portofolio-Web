from django.shortcuts import render
from .models import Project

def index(request):
    return render(request, 'core/index.html')


def about(request):
    return render(request, 'core/about.html')


def projects(request):
    all_projects = Project.objects.all()
    return render(request, 'core/projects.html', {'projects': all_projects})
