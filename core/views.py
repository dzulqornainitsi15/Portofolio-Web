from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import ContactForm
from .models import Project


def index(request):
    return render(request, 'core/index.html')


def about(request):
    return render(request, 'core/about.html')


def projects(request):
    all_projects = Project.objects.all()
    return render(request, 'core/projects.html', {'projects': all_projects})


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Terima kasih! Pesanmu sudah terkirim.')
            return redirect('contact')
    else:
        form = ContactForm()
    return render(request, 'core/contact.html', {'form': form})
