from django.conf import settings
from django.core.mail import EmailMessage
import logging
from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status
from .models import Skill, Project, Contact, Experience, Profile
from .serializers import SkillSerializer, ProjectSerializer, ContactSerializer, ExperienceSerializer, ProfileSerializer


logger = logging.getLogger(__name__)

class SkillList(generics.ListAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer

class ProjectList(generics.ListAPIView):
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = ProjectSerializer

class ContactCreate(generics.CreateAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contact = serializer.save()
        email_sent = self.send_contact_email(contact)

        data = dict(serializer.data)
        data['email_sent'] = email_sent
        if not email_sent:
            data['email_message'] = (
                'Message saved, but email delivery is not configured. '
                f'Please email me directly at {settings.CONTACT_RECEIVER_EMAIL}.'
            )

        headers = self.get_success_headers(serializer.data)
        return Response(data, status=status.HTTP_201_CREATED, headers=headers)

    def send_contact_email(self, contact):
        receiver_email = getattr(settings, 'CONTACT_RECEIVER_EMAIL', '')
        if not receiver_email or not self.email_backend_is_configured():
            return False

        subject = f'Portfolio contact: {contact.subject}'
        body = (
            f'Name: {contact.name}\n'
            f'Email: {contact.email}\n'
            f'Subject: {contact.subject}\n\n'
            f'Message:\n{contact.message}'
        )

        try:
            message = EmailMessage(
                subject=subject,
                body=body,
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[receiver_email],
                reply_to=[contact.email],
            )
            message.send(fail_silently=False)
            return True
        except Exception:
            logger.exception('Unable to send contact email for message %s', contact.pk)
            return False

    def email_backend_is_configured(self):
        if settings.EMAIL_BACKEND != 'django.core.mail.backends.smtp.EmailBackend':
            return True

        return all([
            settings.EMAIL_HOST,
            settings.EMAIL_PORT,
            settings.EMAIL_HOST_USER,
            settings.EMAIL_HOST_PASSWORD,
        ])

class ExperienceList(generics.ListAPIView):
    queryset = Experience.objects.all().order_by('-start_date')
    serializer_class = ExperienceSerializer

class ProfileDetail(generics.RetrieveAPIView):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer

    def get(self, request, *args, **kwargs):
        profile = Profile.objects.first()
        if profile is None:
            return Response({})
        serializer = self.get_serializer(profile)
        return Response(serializer.data)

    def get_object(self):
        return Profile.objects.first()
