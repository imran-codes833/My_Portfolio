from django.urls import path
from .views import SkillList, ProjectList, ContactCreate, ExperienceList, ProfileDetail

urlpatterns = [
    path('skills/', SkillList.as_view(), name='skill-list'),
    path('projects/', ProjectList.as_view(), name='project-list'),
    path('contact/', ContactCreate.as_view(), name='contact-create'),
    path('experience/', ExperienceList.as_view(), name='experience-list'),
    path('profile/', ProfileDetail.as_view(), name='profile-detail'),
]
