import tempfile
from pathlib import Path

from django.core import mail
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient

from .models import Contact, Experience, Profile, Project, Skill


TEST_MEDIA_ROOT = tempfile.mkdtemp()


@override_settings(MEDIA_ROOT=TEST_MEDIA_ROOT)
class PortfolioApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_profile_endpoint_returns_404_when_no_profile_exists(self):
        response = self.client.get('/api/profile/')

        self.assertEqual(response.status_code, 404)

    def test_content_endpoints_return_seeded_data(self):
        profile = Profile.objects.create(
            name='Imran',
            bio='Full-stack developer',
        )
        Skill.objects.create(name='React')
        Experience.objects.create(
            company='Example Co',
            position='Developer',
            description='Built product features.',
            start_date='2025-01-01',
            is_current=True,
        )
        newer_project = Project.objects.create(
            title='New Project',
            description='Latest work',
            image=SimpleUploadedFile('new.jpg', b'new-image', content_type='image/jpeg'),
            technology_used='React, Django',
        )
        older_project = Project.objects.create(
            title='Old Project',
            description='Previous work',
            image=SimpleUploadedFile('old.jpg', b'old-image', content_type='image/jpeg'),
            technology_used='HTML, CSS',
        )
        Project.objects.filter(pk=older_project.pk).update(
            created_at=timezone.now() - timezone.timedelta(days=1)
        )

        projects_response = self.client.get('/api/projects/')
        skills_response = self.client.get('/api/skills/')
        experience_response = self.client.get('/api/experience/')
        profile_response = self.client.get('/api/profile/')

        self.assertEqual(projects_response.status_code, 200)
        self.assertEqual(skills_response.status_code, 200)
        self.assertEqual(experience_response.status_code, 200)
        self.assertEqual(profile_response.status_code, 200)

        self.assertEqual(projects_response.data[0]['title'], newer_project.title)
        self.assertEqual(projects_response.data[1]['title'], older_project.title)
        self.assertEqual(skills_response.data[0]['name'], 'React')
        self.assertEqual(experience_response.data[0]['company'], 'Example Co')
        self.assertEqual(profile_response.data['name'], profile.name)

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
        CONTACT_RECEIVER_EMAIL='owner@example.com',
        DEFAULT_FROM_EMAIL='owner@example.com',
    )
    def test_contact_endpoint_sends_email_when_backend_is_configured(self):
        response = self.client.post(
            '/api/contact/',
            {
                'name': 'Jane Client',
                'email': 'jane@example.com',
                'subject': 'Project inquiry',
                'message': 'Can we talk about a website?',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.data['email_sent'])
        self.assertEqual(Contact.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, ['owner@example.com'])
        self.assertEqual(mail.outbox[0].reply_to, ['jane@example.com'])

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.smtp.EmailBackend',
        EMAIL_HOST='smtp.gmail.com',
        EMAIL_PORT=587,
        EMAIL_HOST_USER='',
        EMAIL_HOST_PASSWORD='',
        CONTACT_RECEIVER_EMAIL='owner@example.com',
    )
    def test_contact_endpoint_reports_unconfigured_email(self):
        response = self.client.post(
            '/api/contact/',
            {
                'name': 'Jane Client',
                'email': 'jane@example.com',
                'subject': 'Project inquiry',
                'message': 'Can we talk about a website?',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 201)
        self.assertFalse(response.data['email_sent'])
        self.assertIn('email delivery is not configured', response.data['email_message'])
        self.assertEqual(Contact.objects.count(), 1)

    def tearDown(self):
        media_root = Path(TEST_MEDIA_ROOT)
        if media_root.exists():
            for path in sorted(media_root.rglob('*'), reverse=True):
                if path.is_file():
                    path.unlink()
                elif path.is_dir():
                    path.rmdir()
